import './stagePreview.css';
import type { DeploymentEntry, HeroProgress, StageDef, TileRef } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import { resolveStageTile, tileKey } from '../core/customStages.ts';
import { computeHeroDerivedStats } from '../core/stats.ts';
import { isCampOpen } from '../core/progression.ts';
import { resolveOwnedEquipmentRef } from '../data/equipment.ts';
import { SKILLS } from '../data/skills.ts';
import { PORTRAIT_URLS, SPRITE_URLS } from '../render/assets.ts';
import { cleanStageDisplayName, ensureSharedUiStyles, escapeHtml } from './sharedStyles.ts';
import { isTouchMode } from '../platform/device.ts';

export interface StagePreviewCallbacks {
  onBackToMap: () => void;
  onPlayBattle: (deployment: DeploymentEntry[]) => void;
  onWatchIntro?: (deployment: DeploymentEntry[]) => void;
  onOpenSquad?: () => void;
  onDeploymentChanged?: (deployment: DeploymentEntry[]) => void;
  onSelectHeroChanged?: (heroId: string | null) => void;
  onToast?: (msg: string) => void;
  onPlaySfx?: (kind: 'click' | 'equip' | 'undo') => void;
}

const OVERLAY_ID = 'stagePreviewOverlay';

function getHeroRosterIds(heroes: Record<string, HeroProgress>): string[] {
  const keys = Object.keys(heroes);
  const preferred = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
  return [
    ...preferred.filter((k) => keys.includes(k)),
    ...keys.filter((k) => !preferred.includes(k)),
  ];
}

function sameTileRef(a: TileRef, b: TileRef): boolean {
  if (a.x !== b.x || a.y !== b.y) return false;
  if (a.layerId && b.layerId) return a.layerId === b.layerId;
  return true;
}

export class StagePreviewUI {
  private cb: StagePreviewCallbacks;
  private overlay: HTMLElement;
  private visible = false;
  private engine: TacticalEngine | null = null;
  private stage: StageDef | null = null;
  private maxDeploy = 3;
  private deployTiles: TileRef[] = [];
  private deployment: DeploymentEntry[] = [];
  private lastDeployment: DeploymentEntry[] = [];
  private selectedHeroId: string | null = null;
  private draggedHeroId: string | null = null;
  private keyBound = false;
  private menuDocCleanup: (() => void) | null = null;

  private readonly onWindowKeyDown = (e: KeyboardEvent): void => {
    if (!this.visible) return;
    if (document.querySelector('.jc-help-backdrop, dialog[open]')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.cb.onPlaySfx?.('click');
      this.cb.onBackToMap();
    }
  };

  constructor(cb: StagePreviewCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.overlay = this.buildOverlay();
    document.body.appendChild(this.overlay);
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
  }

  private buildOverlay(): HTMLElement {
    const existing = document.getElementById(OVERLAY_ID);
    if (existing) existing.remove();
    const root = document.createElement('div');
    root.id = OVERLAY_ID;
    root.className = 'hidden';
    return root;
  }

  private bindKeys(bind: boolean): void {
    if (bind && !this.keyBound) {
      window.addEventListener('keydown', this.onWindowKeyDown, true);
      this.keyBound = true;
    } else if (!bind && this.keyBound) {
      window.removeEventListener('keydown', this.onWindowKeyDown, true);
      this.keyBound = false;
    }
  }

  private resolveStageDeployTiles(engine: TacticalEngine, stage: StageDef): TileRef[] {
    const source: TileRef[] =
      Array.isArray(stage.deployTiles) && stage.deployTiles.length > 0
        ? stage.deployTiles
        : stage.spawns
            .filter((s) => s.team === 'hero')
            .map((s) => ({ x: s.x, y: s.y, layerId: s.layerId }));

    const out: TileRef[] = [];
    const seen = new Set<string>();
    for (const dt of source) {
      const resolved = resolveStageTile(stage, dt.x, dt.y, dt.layerId, engine.state.elevMap);
      if (!resolved || resolved.blocked) continue;
      const lid = resolved.layerId || undefined;
      const k = tileKey(resolved.x, resolved.y, lid);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(lid ? { x: resolved.x, y: resolved.y, layerId: lid } : { x: resolved.x, y: resolved.y });
    }
    return out;
  }

  private findDeployTile(tile: TileRef): TileRef | null {
    return this.deployTiles.find((dt) => sameTileRef(dt, tile)) ?? null;
  }

  private filterValidLastDeployment(raw: DeploymentEntry[] | undefined): DeploymentEntry[] {
    if (!this.engine || !Array.isArray(raw) || raw.length === 0) return [];
    const heroes = this.engine.save.heroes;
    const usedHeroes = new Set<string>();
    const usedTiles = new Set<string>();
    const out: DeploymentEntry[] = [];

    for (const entry of raw) {
      if (!entry || !heroes[entry.heroId] || usedHeroes.has(entry.heroId)) continue;
      const validTile = this.findDeployTile({ x: entry.x, y: entry.y, layerId: entry.layerId });
      if (!validTile) continue;
      const tk = tileKey(validTile.x, validTile.y, validTile.layerId);
      if (usedTiles.has(tk)) continue;
      usedHeroes.add(entry.heroId);
      usedTiles.add(tk);
      out.push({
        heroId: entry.heroId,
        x: validTile.x,
        y: validTile.y,
        ...(validTile.layerId ? { layerId: validTile.layerId } : {}),
      });
      if (out.length >= this.maxDeploy) break;
    }
    return out;
  }

  private pickFirstUnplacedHeroId(): string | null {
    if (!this.engine) return null;
    const roster = getHeroRosterIds(this.engine.save.heroes);
    return roster.find((hid) => !this.deployment.some((d) => d.heroId === hid)) ?? null;
  }

  private notifySelectionChanged(): void {
    this.cb.onSelectHeroChanged?.(this.selectedHeroId);
  }

  private notifyDeploymentChanged(): void {
    this.cb.onDeploymentChanged?.(this.getDeployment());
  }

  private syncCardSelectionClasses(): void {
    this.overlay.querySelectorAll<HTMLElement>('.jsp-hero-card').forEach((card) => {
      const hid = card.dataset.heroId ?? null;
      const isSelected = Boolean(hid && this.selectedHeroId === hid);
      card.classList.toggle('selected', isSelected);
      card.classList.toggle('dragging', Boolean(hid && this.draggedHeroId === hid));
    });
  }

  show(
    engine: TacticalEngine,
    stage: StageDef,
    initialLastDeployment?: DeploymentEntry[]
  ): void {
    this.engine = engine;
    this.stage = stage;
    this.maxDeploy = Math.max(1, stage.maxDeploy ?? 3);
    this.deployTiles = this.resolveStageDeployTiles(engine, stage);
    this.lastDeployment = (initialLastDeployment ?? engine.save.lastDeployment ?? []).map((d) => ({ ...d }));

    const validLast = this.filterValidLastDeployment(this.lastDeployment);
    this.deployment = validLast;
    if (this.deployment.length === 0) {
      // First entry (or invalid/empty saved deployment): pre-populate up to maxDeploy automatically
      this.populateAutoDeployment(false);
    }
    this.draggedHeroId = null;
    this.selectedHeroId =
      this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;

    this.visible = true;
    this.overlay.classList.remove('hidden');
    this.bindKeys(true);
    this.render();
  }

  hide(): void {
    this.visible = false;
    this.draggedHeroId = null;
    this.menuDocCleanup?.();
    this.menuDocCleanup = null;
    this.overlay.classList.add('hidden');
    this.bindKeys(false);
  }

  isVisible(): boolean {
    return this.visible;
  }

  getDeployment(): DeploymentEntry[] {
    return this.deployment.map((d) => ({ ...d }));
  }

  getDeployTiles(): TileRef[] {
    return this.deployTiles.map((t) => ({ ...t }));
  }

  getSelectedHeroId(): string | null {
    return this.selectedHeroId;
  }

  private removeHero(heroId: string): boolean {
    const idx = this.deployment.findIndex((d) => d.heroId === heroId);
    if (idx === -1) return false;
    this.deployment.splice(idx, 1);
    this.selectedHeroId = heroId;
    this.cb.onPlaySfx?.('undo');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
    return true;
  }

  private populateAutoDeployment(preferLastDeployment: boolean): void {
    if (!this.engine || !this.stage) return;
    if (preferLastDeployment) {
      const validLast = this.filterValidLastDeployment(this.lastDeployment);
      if (this.deployment.length === 0 && validLast.length > 0) {
        this.deployment = validLast;
      }
    }

    const usedHeroes = new Set(this.deployment.map((d) => d.heroId));
    const usedTiles = new Set(
      this.deployment.map((d) => tileKey(d.x, d.y, d.layerId))
    );
    const roster = getHeroRosterIds(this.engine.save.heroes);

    // First try matching stage default hero spawns onto valid deployTiles when empty
    if (this.deployment.length === 0) {
      for (const hid of roster) {
        if (this.deployment.length >= this.maxDeploy) break;
        const sp = this.stage.spawns.find((s) => s.team === 'hero' && s.id === hid);
        if (!sp) continue;
        const dt = this.findDeployTile({ x: sp.x, y: sp.y, layerId: sp.layerId });
        if (!dt) continue;
        const tk = tileKey(dt.x, dt.y, dt.layerId);
        if (usedTiles.has(tk)) continue;
        usedHeroes.add(hid);
        usedTiles.add(tk);
        this.deployment.push({
          heroId: hid,
          x: dt.x,
          y: dt.y,
          ...(dt.layerId ? { layerId: dt.layerId } : {}),
        });
      }
    }

    // Fill any remaining slots with first available heroes & deployTiles
    for (const hid of roster) {
      if (this.deployment.length >= this.maxDeploy) break;
      if (usedHeroes.has(hid)) continue;
      const freeTile = this.deployTiles.find(
        (dt) => !usedTiles.has(tileKey(dt.x, dt.y, dt.layerId))
      );
      if (!freeTile) break;
      usedHeroes.add(hid);
      usedTiles.add(tileKey(freeTile.x, freeTile.y, freeTile.layerId));
      this.deployment.push({
        heroId: hid,
        x: freeTile.x,
        y: freeTile.y,
        ...(freeTile.layerId ? { layerId: freeTile.layerId } : {}),
      });
    }
  }

  private applyAutoDeployment(): void {
    if (!this.engine || !this.stage) return;
    this.populateAutoDeployment(true);

    this.selectedHeroId =
      this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;
    this.cb.onPlaySfx?.('equip');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
  }

  private clearDeployment(): void {
    if (!this.engine || this.deployment.length === 0) return;
    this.deployment = [];
    this.selectedHeroId = this.pickFirstUnplacedHeroId();
    this.cb.onPlaySfx?.('undo');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
  }

  private placeOrSwapHeroOnTile(heroId: string, validTile: TileRef): boolean {
    if (!this.engine || !this.engine.save.heroes[heroId]) return false;

    const srcEntry = this.deployment.find((d) => d.heroId === heroId) ?? null;
    const occEntry =
      this.deployment.find((d) =>
        sameTileRef({ x: d.x, y: d.y, layerId: d.layerId }, validTile)
      ) ?? null;

    if (occEntry && srcEntry && occEntry.heroId === srcEntry.heroId) {
      // Clicked same tile where selected hero already stands -> deselect
      this.selectedHeroId = null;
      this.cb.onPlaySfx?.('click');
      this.notifySelectionChanged();
      this.render();
      return true;
    }

    if (occEntry && srcEntry) {
      // Swap two already-placed heroes
      const oldX = srcEntry.x;
      const oldY = srcEntry.y;
      const oldLayer = srcEntry.layerId;
      srcEntry.x = occEntry.x;
      srcEntry.y = occEntry.y;
      srcEntry.layerId = occEntry.layerId;
      occEntry.x = oldX;
      occEntry.y = oldY;
      occEntry.layerId = oldLayer;
      this.selectedHeroId = null;
    } else if (occEntry && !srcEntry) {
      // Replace occupant on tile with unplaced hero
      occEntry.heroId = heroId;
      this.selectedHeroId =
        this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;
    } else if (!occEntry && srcEntry) {
      // Move already-placed hero to empty deployTile
      srcEntry.x = validTile.x;
      srcEntry.y = validTile.y;
      srcEntry.layerId = validTile.layerId;
      this.selectedHeroId = null;
    } else {
      // Place unplaced hero onto empty deployTile
      if (this.deployment.length >= this.maxDeploy) {
        this.cb.onToast?.(
          `Limite de ${this.maxDeploy} heróis atingido! Clique num herói em campo para trocar ou remova com botão direito.`
        );
        return false;
      }
      this.deployment.push({
        heroId,
        x: validTile.x,
        y: validTile.y,
        ...(validTile.layerId ? { layerId: validTile.layerId } : {}),
      });
      this.selectedHeroId =
        this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;
    }

    this.cb.onPlaySfx?.('equip');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
    return true;
  }

  handleCanvasClick(tile: TileRef | null): boolean {
    if (!this.visible || !tile || !this.engine) return false;

    const clickedPlaced =
      this.deployment.find((d) =>
        sameTileRef({ x: d.x, y: d.y, layerId: d.layerId }, tile)
      ) ?? null;

    if (clickedPlaced && !this.selectedHeroId) {
      // Select placed hero so player can move or swap them
      this.selectedHeroId = clickedPlaced.heroId;
      this.cb.onPlaySfx?.('click');
      this.notifySelectionChanged();
      this.render();
      return true;
    }

    const validTile = this.findDeployTile(tile);
    if (!validTile) {
      if (this.selectedHeroId) {
        this.cb.onToast?.('Posicione nos tiles azuis de respawn.');
      }
      return false;
    }

    if (!this.selectedHeroId) {
      this.cb.onToast?.(
        isTouchMode()
          ? 'Toque em um herói abaixo e depois em um tile azul (segure para remover).'
          : 'Selecione um herói na barra inferior (ou arraste até um tile azul).'
      );
      return false;
    }

    return this.placeOrSwapHeroOnTile(this.selectedHeroId, validTile);
  }

  handleCanvasRightClick(tile: TileRef | null): boolean {
    if (!this.visible || !tile) return false;
    const placed = this.deployment.find((d) =>
      sameTileRef({ x: d.x, y: d.y, layerId: d.layerId }, tile)
    );
    if (!placed) return false;
    return this.removeHero(placed.heroId);
  }

  handleCanvasDrop(tile: TileRef | null, heroIdFromTransfer?: string): boolean {
    const hid = heroIdFromTransfer || this.draggedHeroId || this.selectedHeroId;
    this.draggedHeroId = null;
    if (!this.visible || !tile || !hid) {
      this.syncCardSelectionClasses();
      return false;
    }
    const validTile = this.findDeployTile(tile);
    if (!validTile) {
      this.cb.onToast?.('Solte o herói em um tile azul de respawn.');
      this.syncCardSelectionClasses();
      return false;
    }
    return this.placeOrSwapHeroOnTile(hid, validTile);
  }

  private render(): void {
    if (!this.engine || !this.stage) return;
    const engine = this.engine;
    const stage = this.stage;
    const save = engine.save;

    const placedCount = this.deployment.length;
    const displayStageName = cleanStageDisplayName(stage.name) || stage.name;
    const roster = getHeroRosterIds(save.heroes);

    const counterCls =
      placedCount === 0 ? 'empty' : placedCount >= this.maxDeploy ? 'full' : '';

    const computeHeroPower = (hid: string): number => {
      const prog = save.heroes[hid];
      const derived = computeHeroDerivedStats(hid, prog, undefined, save);
      return Math.max(
        10,
        Math.round(
          derived.maxHp * 0.45 +
            (derived.atk + derived.matk + derived.rangedAtk) * 1.1 +
            (derived.def + derived.mdef) * 0.9 +
            derived.spd * 2
        )
      );
    };

    const cardsHtml = roster
      .map((hid) => {
        const prog = save.heroes[hid];
        const cls = engine.getHeroClass(hid);
        const isPlaced = this.deployment.some((d) => d.heroId === hid);
        const isSelected = this.selectedHeroId === hid;
        const heroPower = computeHeroPower(hid);
        const statusAria = isPlaced
          ? isSelected
            ? 'Em campo, selecionado'
            : 'Em campo'
          : isSelected
          ? 'Selecionado'
          : 'Disponível';

        return `
          <div
            class="jsp-hero-card ${isPlaced ? 'placed' : ''} ${isSelected ? 'selected' : ''}"
            data-hero-id="${escapeHtml(hid)}"
            draggable="true"
            role="button"
            tabindex="0"
            aria-pressed="${isSelected ? 'true' : 'false'}"
            aria-label="${escapeHtml(`${cls.name} LV ${prog.level} — ${statusAria}`)}"
            title="${escapeHtml(`${cls.name} • LV ${prog.level} • Poder ${heroPower}`)}"
            style="--cls-accent:${escapeHtml(cls.accent)}"
          >
            <div class="jsp-sprite-stage">
              <span class="jsp-cls-gem" aria-hidden="true"></span>
              <div class="jsp-pedestal" aria-hidden="true">
                <span class="jsp-ped-top"></span>
                <span class="jsp-ped-front">${prog.level}</span>
              </div>
              <img class="jsp-sprite-img" src="${escapeHtml(SPRITE_URLS[cls.sprite])}" alt="${escapeHtml(cls.name)}" draggable="false" />
              ${isPlaced ? '<span class="jsp-deployed-tag">Em campo</span>' : ''}
              ${
                isPlaced
                  ? `<button type="button" class="jsp-remove-btn" data-remove-hero="${escapeHtml(hid)}" aria-label="Remover ${escapeHtml(cls.name)} do campo" title="Remover do campo">×</button>`
                  : ''
              }
            </div>
            <span class="jsp-card-name">${escapeHtml(cls.shortName)}</span>
            <span class="jsp-card-power">⚡ ${heroPower}</span>
          </div>
        `;
      })
      .join('');

    // Build right-side hero inspection panel when a hero is selected
    const inspectedId = this.selectedHeroId && save.heroes[this.selectedHeroId] ? this.selectedHeroId : null;
    let inspectorHtml = '';
    if (inspectedId) {
      const prog = save.heroes[inspectedId];
      const cls = engine.getHeroClass(inspectedId);
      const derived = computeHeroDerivedStats(inspectedId, prog, undefined, save);
      const heroPower = computeHeroPower(inspectedId);

      const equipSlots: Array<{ label: string; emptyIco: string; id?: string | null }> = [
        { label: 'Arma', emptyIco: '⚔', id: prog.equipped.mainHand },
        { label: 'Secundário', emptyIco: '🛡', id: prog.equipped.offHand },
        { label: 'Armadura', emptyIco: '❖', id: prog.equipped.armor },
      ];
      const equipHtml = equipSlots
        .map((sl) => {
          const ref = sl.id ? resolveOwnedEquipmentRef(sl.id, save) : null;
          const def = ref?.def ?? null;
          return def
            ? `<div class="jsp-eq-slot filled" title="${escapeHtml(def.name)}">${escapeHtml(def.icon)}</div>`
            : `<div class="jsp-eq-slot" title="${escapeHtml(sl.label)} vazio">${sl.emptyIco}</div>`;
        })
        .join('');

      const skillIds: string[] = (
        prog.equippedSkills && prog.equippedSkills.length > 0
          ? prog.equippedSkills
          : Object.keys(prog.skills).filter((id) => (prog.skills[id] ?? 0) > 0)
      ).slice(0, 4);
      const skillsHtml = skillIds
        .map((sid) => {
          const sk = SKILLS[sid];
          if (!sk) return '';
          return `<div class="jsp-sk-orb" title="${escapeHtml(sk.name)}">${escapeHtml(sk.icon)}</div>`;
        })
        .join('');

      inspectorHtml = `
        <aside class="jsp-inspector" aria-label="Detalhes de ${escapeHtml(cls.name)}">
          <div class="jsp-insp-head">
            <div class="jsp-insp-meta">
              <div class="jsp-insp-title-row">
                <span class="jsp-insp-lvl">${prog.level}</span>
                <strong class="jsp-insp-name">${escapeHtml(cls.shortName)}</strong>
                <button id="jspInspCloseBtn" type="button" class="jsp-insp-close" aria-label="Fechar painel">×</button>
              </div>
              <div class="jsp-insp-hp-txt">HP ${derived.maxHp}/${derived.maxHp}</div>
              <div class="jsp-insp-hp-bar"><i style="width:100%"></i></div>
              <div class="jsp-insp-cls">${escapeHtml(cls.name)}</div>
            </div>
            <img class="jsp-insp-portrait" src="${escapeHtml(PORTRAIT_URLS[cls.portrait])}" alt="${escapeHtml(cls.name)}" />
          </div>

          <div class="jsp-insp-power-row">
            <span class="jsp-insp-power">⚡ ${heroPower}</span>
            ${isCampOpen(engine.save) && this.cb.onOpenSquad ? `<button id="jspInspDetailsBtn" type="button" class="jsp-insp-details-btn">Detalhes</button>` : ''}
          </div>

          <div class="jsp-insp-stats">
            <div class="jsp-stat-pill"><span>ATK</span><b>${derived.atk}</b></div>
            <div class="jsp-stat-pill"><span>MATK</span><b>${derived.matk}</b></div>
            <div class="jsp-stat-pill"><span>DEF</span><b>${derived.def}</b></div>
            <div class="jsp-stat-pill"><span>DEFM</span><b>${derived.mdef}</b></div>
            <div class="jsp-stat-pill"><span>VEL</span><b>${derived.spd}</b></div>
            <div class="jsp-stat-pill"><span>PM</span><b>${derived.maxPm}</b></div>
          </div>

          <div class="jsp-insp-eq-row">
            ${equipHtml}
          </div>

          ${
            skillsHtml
              ? `<div class="jsp-insp-skills">
                  <div class="jsp-insp-sk-row">${skillsHtml}</div>
                  <div class="jsp-insp-sk-lbl">Habilidades</div>
                </div>`
              : ''
          }
        </aside>
      `;
    }

    this.overlay.innerHTML = `
      <header class="jsp-top">
        <div class="jsp-top-left">
          <button id="jspBackBtn" type="button" class="jsp-back-circle" aria-label="Voltar ao Mapa" title="Voltar ao Mapa">←</button>
          <div class="jsp-stage-info">
            <h1 class="jsp-stage-title">Posicionamento</h1>
            <span class="jsp-stage-sub">${escapeHtml(displayStageName)}${(() => {
              const bestRank = engine.save.bestRanks?.[engine.state.stage.id];
              const hasCastBoss = engine.state.stage.spawns.some(
                (sp) => sp.team === 'enemy' && (sp.skills ?? []).some((sid) => SKILLS[sid]?.levels.some((l) => (l.castTurns ?? 0) > 0))
              );
              const extras: string[] = [];
              if (bestRank) extras.push(`Rank ${bestRank}`);
              if (hasCastBoss) extras.push('⏳ Conjuração em área');
              return extras.length ? ` • ${extras.join(' • ')}` : '';
            })()}</span>
          </div>
        </div>

        <div class="jsp-top-right">
          <button id="jspMenuBtn" type="button" class="jsp-menu-btn" aria-haspopup="menu" aria-expanded="false" title="Menu">
            <span aria-hidden="true">☰</span>
            <span>Menu</span>
          </button>
          <div id="jspMenuDrop" class="jsp-menu-drop hidden" role="menu">
            ${isCampOpen(engine.save) && this.cb.onOpenSquad ? `<button id="jspSquadBtn" type="button" class="jsp-menu-item" role="menuitem"><span>✦</span><span>Equipe / Ficha</span></button>` : ''}
            ${this.cb.onWatchIntro ? `<button id="jspWatchIntroBtn" type="button" class="jsp-menu-item" role="menuitem"><span>🎬</span><span>Ver Cena</span></button>` : ''}
            <button id="jspAutoBtn" type="button" class="jsp-menu-item" role="menuitem"><span>↻</span><span>Auto-posicionar</span></button>
            <button id="jspClearBtn" type="button" class="jsp-menu-item" role="menuitem" ${placedCount === 0 ? 'disabled' : ''}><span>✕</span><span>Limpar campo</span></button>
          </div>
        </div>
      </header>

      ${inspectorHtml}

      <section class="jsp-strip" aria-label="Escolha sua formação">
        <button id="jspScrollLeftBtn" type="button" class="jsp-strip-arrow left" aria-label="Rolar para esquerda">‹</button>
        <div class="jsp-heroes juno-scroll" id="jspHeroesTrack">
          ${cardsHtml}
        </div>
        <button id="jspScrollRightBtn" type="button" class="jsp-strip-arrow right" aria-label="Rolar para direita">›</button>

        <div class="jsp-start-wrap">
          <button
            id="jspPlayBtn"
            type="button"
            class="jsp-play-diamond"
            ${placedCount === 0 ? 'disabled' : ''}
            aria-label="Iniciar Batalha (${placedCount}/${this.maxDeploy})"
          >
            <span class="jsp-play-ico" aria-hidden="true">⚔</span>
            <span class="jsp-play-txt">Iniciar</span>
          </button>
          <div class="jsp-counter ${counterCls}" aria-live="polite">
            <span aria-hidden="true">♟</span>
            <strong>${placedCount}/${this.maxDeploy}</strong>
          </div>
        </div>
      </section>
    `;

    this.overlay.querySelector<HTMLButtonElement>('#jspBackBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onBackToMap();
    });

    const menuBtn = this.overlay.querySelector<HTMLButtonElement>('#jspMenuBtn');
    const menuDrop = this.overlay.querySelector<HTMLElement>('#jspMenuDrop');
    this.menuDocCleanup?.();
    this.menuDocCleanup = null;
    const closeMenu = () => {
      menuDrop?.classList.add('hidden');
      menuBtn?.setAttribute('aria-expanded', 'false');
    };
    menuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menuDrop?.classList.toggle('hidden') === false;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (menuDrop && !menuDrop.classList.contains('hidden')) {
        if (!menuDrop.contains(target) && !menuBtn?.contains(target)) {
          closeMenu();
        }
      }
    };
    document.addEventListener('click', onDocClick);
    this.menuDocCleanup = () => document.removeEventListener('click', onDocClick);

    this.overlay.querySelector<HTMLButtonElement>('#jspSquadBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onPlaySfx?.('click');
      this.cb.onOpenSquad?.();
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspWatchIntroBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onPlaySfx?.('click');
      this.cb.onWatchIntro?.(this.deployment.map((d) => ({ ...d })));
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspInspDetailsBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onOpenSquad?.();
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspInspCloseBtn')?.addEventListener('click', () => {
      this.selectedHeroId = null;
      this.cb.onPlaySfx?.('click');
      this.notifySelectionChanged();
      this.render();
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspClearBtn')?.addEventListener('click', () => {
      closeMenu();
      this.clearDeployment();
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspAutoBtn')?.addEventListener('click', () => {
      closeMenu();
      this.applyAutoDeployment();
    });

    const track = this.overlay.querySelector<HTMLElement>('#jspHeroesTrack');
    this.overlay.querySelector<HTMLButtonElement>('#jspScrollLeftBtn')?.addEventListener('click', () => {
      track?.scrollBy({ left: -220, behavior: 'smooth' });
    });
    this.overlay.querySelector<HTMLButtonElement>('#jspScrollRightBtn')?.addEventListener('click', () => {
      track?.scrollBy({ left: 220, behavior: 'smooth' });
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspPlayBtn')?.addEventListener('click', () => {
      if (this.deployment.length === 0) return;
      this.cb.onPlaySfx?.('click');
      this.cb.onPlayBattle(this.getDeployment());
    });

    this.overlay.querySelectorAll<HTMLButtonElement>('[data-remove-hero]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const hid = btn.dataset.removeHero;
        if (hid) this.removeHero(hid);
      });
    });

    this.overlay.querySelectorAll<HTMLElement>('.jsp-hero-card').forEach((card) => {
      const hid = card.dataset.heroId;
      if (!hid) return;

      const selectCard = () => {
        this.selectedHeroId = this.selectedHeroId === hid ? null : hid;
        this.cb.onPlaySfx?.('click');
        this.notifySelectionChanged();
        this.render();
      };

      card.addEventListener('click', () => {
        selectCard();
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target !== card) return;
          e.preventDefault();
          selectCard();
        }
      });

      card.addEventListener('dragstart', (e) => {
        this.draggedHeroId = hid;
        this.selectedHeroId = hid;
        if (e.dataTransfer) {
          e.dataTransfer.setData('text/plain', hid);
          e.dataTransfer.effectAllowed = 'move';
        }
        // IMPORTANT: mutate only classes (do not rebuild DOM during dragstart!)
        this.syncCardSelectionClasses();
        this.notifySelectionChanged();
      });

      card.addEventListener('dragend', () => {
        this.draggedHeroId = null;
        this.syncCardSelectionClasses();
      });
    });
  }
}
