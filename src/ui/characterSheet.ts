import './characterSheet.css';
import type { TacticalEngine } from '../core/engine.ts';
import { MAX_EQUIPPED_SKILLS, xpForNextLevel } from '../core/progression.ts';
import {
  DEFAULT_HERO_SPAWN_BASE,
  RO_ATTR_KEYS,
  computeHeroDerivedStats,
  getBaseRoStatsForHero,
} from '../core/stats.ts';
import type {
  DerivedHeroStats,
  EquipSlot,
  HeroAIRole,
  HeroProgress,
  RoStats,
} from '../core/types.ts';
import { HERO_BASE_CLASS, HERO_CLASSES, type HeroClassDef } from '../data/classes.ts';
import { EQUIP_RARITY_COLOR, resolveOwnedEquipmentRef } from '../data/equipment.ts';
import { SKILLS } from '../data/skills.ts';
import { ILLUSTRATION_LAYOUT, ILLUSTRATION_URLS, PORTRAIT_URLS, SPRITE_URLS } from '../render/assets.ts';
import { resolveAssetUrl } from '../platform/quality.ts';
import { ensureSharedUiStyles, escapeHtml } from './sharedStyles.ts';
import type { SkillTilePreviewWidget } from './skillTilePreview.ts';
import { attachSkillHoverTooltip, hideSkillTooltip, type SkillTooltipData } from './skillTooltip.ts';
import {
  AI_ROLE_LABELS,
  EQUIP_SLOTS,
  SLOT_ICONS,
  SLOT_LABELS,
  getClassSkillListsForHero,
  runAutoEquipForHero,
  type CharacterSheetCallbacks,
  type SheetHost,
  type SheetTab,
} from './characterSheet/sheetHelpers.ts';
import { buildAttrsEquipDrawer, buildEquipPickerModal } from './characterSheet/attrsEquipDrawer.ts';
import { buildSkillsTreeDrawer } from './characterSheet/skillsDrawer.ts';
import { buildCardsDrawer, buildEvolutionModal, buildUnsavedModal } from './characterSheet/cardsAndModals.ts';

export type { CharacterSheetCallbacks };

const OVERLAY_ID = 'junoCharacterSheetOverlay';

function ensureStyles(): void {
  ensureSharedUiStyles();
}

export class CharacterSheetUI implements SheetHost {
  public cb: CharacterSheetCallbacks;
  private el: HTMLElement | null = null;
  private engine: TacticalEngine | null = null;
  public heroId = 'h1';
  private activeDrawer: SheetTab | null = null;
  public draftRoStats: RoStats | null = null;
  public detailsExpanded = false;
  public selectedSkillId: string | null = null;
  public selectedCardSlot: 0 | 1 | 2 = 0;
  public cardFilter: 'all' | 'owned' = 'all';
  public openEquipPickerSlot: EquipSlot | null = null;
  public evoModalOpen = false;
  public pendingLeaveAction: (() => void) | null = null;
  public previewWidget: SkillTilePreviewWidget | null = null;
  private tooltipCleanups: Array<() => void> = [];
  private escBound = false;

  constructor(cb: CharacterSheetCallbacks) {
    this.cb = cb;
  }

  public show(engine: TacticalEngine, heroId?: string): void {
    ensureStyles();
    this.engine = engine;
    const heroIds = Object.keys(engine.save.heroes);
    this.heroId = heroId && engine.save.heroes[heroId] ? heroId : (heroIds[0] ?? 'h1');
    this.draftRoStats = { ...(engine.save.heroes[this.heroId]?.roStats ?? getBaseRoStatsForHero(this.heroId)) };
    this.openEquipPickerSlot = null;
    this.evoModalOpen = false;
    this.pendingLeaveAction = null;
    this.activeDrawer = null;
    this.selectedSkillId = null;

    if (!this.el) {
      this.el = document.createElement('div');
      this.el.id = OVERLAY_ID;
      document.body.appendChild(this.el);
    }
    this.el.classList.remove('hidden');

    if (!this.escBound) {
      this.escBound = true;
      window.addEventListener('keydown', this.handleKeyDown);
    }
    this.render();
  }

  public hide(): void {
    this.clearTooltips();
    hideSkillTooltip();
    if (this.previewWidget) {
      this.previewWidget.destroy();
      this.previewWidget = null;
    }
    if (this.el) {
      this.el.classList.add('hidden');
    }
    this.openEquipPickerSlot = null;
    this.evoModalOpen = false;
    this.activeDrawer = null;
    this.pendingLeaveAction = null;
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (!this.el || this.el.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      if (this.pendingLeaveAction) {
        this.pendingLeaveAction = null;
        this.render();
      } else if (this.openEquipPickerSlot) {
        this.openEquipPickerSlot = null;
        this.render();
      } else if (this.evoModalOpen) {
        this.evoModalOpen = false;
        this.render();
      } else if (this.activeDrawer) {
        this.closeActiveDrawer();
      } else {
        this.requestLeave(() => {
          this.hide();
          this.cb.onBackToSquad();
        });
      }
    }
  };

  private closeActiveDrawer(): void {
    if (this.activeDrawer === 'attrs' && this.hasUnsavedDraft()) {
      this.requestLeave(() => {
        this.activeDrawer = null;
        this.render();
      });
      return;
    }
    this.activeDrawer = null;
    this.render();
  }

  public hasUnsavedDraft(): boolean {
    if (!this.engine || !this.draftRoStats) return false;
    const saved = this.engine.save.heroes[this.heroId]?.roStats ?? getBaseRoStatsForHero(this.heroId);
    return RO_ATTR_KEYS.some((k) => (this.draftRoStats![k] ?? 0) !== (saved[k] ?? 0));
  }

  public getDraftPointsRemaining(prog: HeroProgress): number {
    const saved = prog.roStats ?? getBaseRoStatsForHero(this.heroId);
    const draft = this.draftRoStats ?? saved;
    let spent = 0;
    for (const k of RO_ATTR_KEYS) {
      spent += (draft[k] ?? 0) - (saved[k] ?? 0);
    }
    return (prog.statPoints ?? 0) - spent;
  }

  private requestLeave(action: () => void): void {
    if (this.hasUnsavedDraft()) {
      this.pendingLeaveAction = action;
      this.render();
      return;
    }
    action();
  }

  private getSpawnBaseForHero(engine: TacticalEngine, heroId: string) {
    const spawn = engine.state.stage.spawns.find((s) => s.id === heroId && s.team === 'hero');
    if (spawn) return spawn;
    return DEFAULT_HERO_SPAWN_BASE[heroId] ?? { maxHp: 100, maxPa: 3, maxPm: 3, spd: 13, jump: 1 };
  }

  private clearTooltips(): void {
    for (const fn of this.tooltipCleanups) fn();
    this.tooltipCleanups = [];
  }

  public registerTooltip(el: HTMLElement, getData: () => SkillTooltipData | null): void {
    this.tooltipCleanups.push(attachSkillHoverTooltip(el, getData, 250));
  }


  public getClassSkillLists(heroId: string, prog: HeroProgress) {
    return getClassSkillListsForHero(heroId, prog);
  }

  public suppressEntryAnim = false;

  public render(): void {
    if (!this.el || !this.engine) return;
    const savedScrolls: Array<[string, number]> = [];
    for (const sel of ['.jcs-drawer-body', '.jcs-overview', '.jcs-tree-canvas', '.jcs-inspector']) {
      const node = this.el.querySelector(sel);
      if (node && node.scrollTop > 0) savedScrolls.push([sel, node.scrollTop]);
    }
    const noAnim = this.suppressEntryAnim;
    this.suppressEntryAnim = false;

    this.clearTooltips();
    hideSkillTooltip();
    if (this.previewWidget) {
      this.previewWidget.destroy();
      this.previewWidget = null;
    }

    const engine = this.engine;
    const prog = engine.save.heroes[this.heroId];
    if (!prog) return;

    if (!this.draftRoStats) {
      this.draftRoStats = { ...(prog.roStats ?? getBaseRoStatsForHero(this.heroId)) };
    }

    const spawnBase = this.getSpawnBaseForHero(engine, this.heroId);
    const curDerived = computeHeroDerivedStats(this.heroId, prog, spawnBase, engine.save.ownedEquipment);
    const draftProg: HeroProgress = { ...prog, roStats: this.draftRoStats };
    const nextDerived = computeHeroDerivedStats(this.heroId, draftProg, spawnBase, engine.save.ownedEquipment);
    const curCls = HERO_CLASSES[prog.classId ?? HERO_BASE_CLASS[this.heroId]];
    const canEvolve = engine.canEvolve(this.heroId);

    const frame = document.createElement('div');
    frame.className = noAnim ? 'jcs-frame jcs-overview-mode jcs-no-anim' : 'jcs-frame jcs-overview-mode';

    // Subtle Opção B atmospheric background elements
    const crestBg = document.createElement('div');
    crestBg.className = 'jcs-crest-bg';
    crestBg.setAttribute('aria-hidden', 'true');
    const horizon = document.createElement('div');
    horizon.className = 'jcs-horizon-band';
    horizon.setAttribute('aria-hidden', 'true');
    frame.append(crestBg, horizon);

    // Full-body illustration layer (position: absolute, behind UI panels, cropped above knee)
    const rawIllusUrl = ILLUSTRATION_URLS[curCls.sprite] ?? ILLUSTRATION_URLS[curCls.portrait];
    if (rawIllusUrl) {
      const layout = ILLUSTRATION_LAYOUT[curCls.sprite] ?? ILLUSTRATION_LAYOUT[curCls.portrait];
      const illusWrap = document.createElement('div');
      illusWrap.className = 'jcs-ov-hero-bg';
      illusWrap.setAttribute('aria-hidden', 'true');
      const illusImg = document.createElement('img');
      illusImg.className = 'jcs-ov-hero-illus';
      illusImg.src = resolveAssetUrl(rawIllusUrl);
      illusImg.alt = '';
      illusImg.decoding = 'async';
      if (layout?.top) illusImg.style.setProperty('--illus-top', layout.top);
      if (layout?.scale !== undefined) illusImg.style.setProperty('--illus-scale', String(layout.scale));
      if (layout?.offsetX) illusImg.style.setProperty('--illus-x', layout.offsetX);
      illusWrap.appendChild(illusImg);
      frame.appendChild(illusWrap);
      frame.classList.add('has-illus');
    }

    // Silent preload of neighboring heroes' full-body illustrations for smooth switching
    const allHeroIds = Object.keys(engine.save.heroes);
    const curIdx = allHeroIds.indexOf(this.heroId);
    if (curIdx >= 0 && allHeroIds.length > 1) {
      const neighborIds = [
        allHeroIds[(curIdx - 1 + allHeroIds.length) % allHeroIds.length],
        allHeroIds[(curIdx + 1) % allHeroIds.length],
      ];
      for (const nid of neighborIds) {
        const nhp = engine.save.heroes[nid];
        const ncls = HERO_CLASSES[nhp.classId ?? HERO_BASE_CLASS[nid]];
        const nRaw = ncls ? (ILLUSTRATION_URLS[ncls.sprite] ?? ILLUSTRATION_URLS[ncls.portrait]) : undefined;
        if (nRaw) {
          const pre = new Image();
          pre.decoding = 'async';
          pre.src = resolveAssetUrl(nRaw);
        }
      }
    }

    // Header (SOMENTE botão Voltar + listagem de personagens — sem abas no topo)
    const header = this.buildHeader(engine);
    frame.appendChild(header);

    // Overview principal (3 colunas no landscape / empilhado no portrait)
    const overview = this.buildOverview(engine, prog, curCls, curDerived, canEvolve);
    frame.appendChild(overview);

    // Drawer / Bottom Sheet para Atributos, Skills & Cartas
    if (this.activeDrawer) {
      const backdrop = document.createElement('div');
      backdrop.className = 'jcs-drawer-backdrop';
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          this.cb.onPlaySfx?.('undo');
          this.closeActiveDrawer();
        }
      });

      const drawer = document.createElement('div');
      drawer.className = `jcs-drawer jcs-drawer-${this.activeDrawer}`;

      const dHead = document.createElement('div');
      dHead.className = 'jcs-drawer-head';
      const titleMap: Record<SheetTab, string> = {
        attrs: `📊 Atributos — ${curCls.shortName}`,
        skills: `⚔ Skills & Árvore — ${curCls.shortName}`,
        cards: `🃏 Cartas Táticas — ${curCls.shortName}`,
      };
      const dTitle = document.createElement('h2');
      dTitle.className = 'jcs-drawer-title';
      dTitle.textContent = titleMap[this.activeDrawer];
      const dClose = document.createElement('button');
      dClose.type = 'button';
      dClose.className = 'jcs-drawer-close';
      dClose.setAttribute('aria-label', 'Fechar painel');
      dClose.textContent = '×';
      dClose.onclick = () => {
        this.cb.onPlaySfx?.('undo');
        this.closeActiveDrawer();
      };
      dHead.append(dTitle, dClose);

      const dBody = document.createElement('div');
      dBody.className = 'jcs-drawer-body juno-scroll';
      if (this.activeDrawer === 'attrs') {
        dBody.appendChild(buildAttrsEquipDrawer(this, engine, prog, curCls, curDerived, nextDerived, canEvolve));
      } else if (this.activeDrawer === 'skills') {
        dBody.appendChild(buildSkillsTreeDrawer(this, engine, prog, curCls, curDerived));
      } else {
        dBody.appendChild(buildCardsDrawer(this, engine, prog, curDerived));
      }

      drawer.append(dHead, dBody);
      backdrop.appendChild(drawer);
      frame.appendChild(backdrop);
    }

    // Existing Modals (Equip Picker, Evolution, Unsaved Changes)
    if (this.openEquipPickerSlot) {
      frame.appendChild(buildEquipPickerModal(this, engine, prog, curCls, this.openEquipPickerSlot, curDerived, spawnBase));
    }
    if (this.evoModalOpen) {
      frame.appendChild(buildEvolutionModal(this, engine, prog, curCls));
    }
    if (this.pendingLeaveAction) {
      frame.appendChild(buildUnsavedModal(this));
    }

    this.el.textContent = '';
    this.el.appendChild(frame);
    for (const [sel, top] of savedScrolls) {
      const node = this.el.querySelector(sel);
      if (node) node.scrollTop = top;
    }
  }

  private buildHeader(engine: TacticalEngine): HTMLElement {
    const hdr = document.createElement('div');
    hdr.className = 'jcs-header jcs-header-clean';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'juno-btn-back jcs-back-btn';
    backBtn.title = 'Voltar';
    backBtn.setAttribute('aria-label', 'Voltar para o Esquadrão');
    backBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H6"/><path d="M12 5l-7 7 7 7"/></svg>';
    backBtn.onclick = () => {
      this.cb.onPlaySfx?.('undo');
      this.requestLeave(() => {
        this.hide();
        this.cb.onBackToSquad();
      });
    };

    const heroStrip = document.createElement('div');
    heroStrip.className = 'jcs-hero-strip';
    for (const hid of Object.keys(engine.save.heroes)) {
      const hp = engine.save.heroes[hid];
      const cls = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[hid]];
      const hasPts = (hp.statPoints ?? 0) > 0 || (hp.skillPoints ?? 0) > 0 || engine.canEvolve(hid);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `jcs-hero-chip ${hid === this.heroId ? 'active' : ''}`;
      const pUrl = PORTRAIT_URLS[cls.portrait] ?? '';
      chip.innerHTML = `${pUrl ? `<img src="${escapeHtml(pUrl)}" alt="" />` : ''}<span>${escapeHtml(cls.shortName)}</span>${hasPts ? '<span class="jcs-red-badge" aria-label="Pontos ou evolução pendentes">!</span>' : ''}`;
      chip.onclick = () => {
        if (hid === this.heroId) return;
        this.cb.onPlaySfx?.('click');
        this.requestLeave(() => {
          this.heroId = hid;
          this.draftRoStats = { ...(engine.save.heroes[hid].roStats ?? getBaseRoStatsForHero(hid)) };
          this.selectedSkillId = null;
          this.openEquipPickerSlot = null;
          this.evoModalOpen = false;
          this.render();
        });
      };
      heroStrip.appendChild(chip);
    }

    hdr.append(backBtn, heroStrip);
    return hdr;
  }

  private buildOverview(
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    derived: DerivedHeroStats,
    canEvolve: boolean
  ): HTMLElement {
    const ov = document.createElement('main');
    ov.className = 'jcs-overview juno-scroll';

    const xpNext = xpForNextLevel(prog.level);
    const xpPct = Math.min(100, Math.round(((prog.xp ?? 0) / Math.max(1, xpNext)) * 100));
    const power = Math.round(
      derived.maxHp * 0.25 + derived.atk * 2.1 + derived.matk * 2.1 + derived.def * 1.4 + derived.mdef * 1.4 + derived.spd * 2
    );
    const freePts = prog.statPoints ?? 0;
    const cardCount = (prog.equippedCards ?? []).filter(Boolean).length;
    const spriteUrl = SPRITE_URLS[curCls.sprite] ?? PORTRAIT_URLS[curCls.portrait] ?? '';
    const portraitUrl = PORTRAIT_URLS[curCls.portrait] ?? spriteUrl;
    const aiOrder: HeroAIRole[] = ['guardian', 'tactical', 'aggressive', 'support'];
    const curAi = (prog.aiRole ?? 'tactical') as HeroAIRole;
    const tierStars = curCls.tier >= 2 ? '★★' : '★<span class="off">★</span>';
    const nextMilestone = prog.level % 2 === 1 ? prog.level + 2 : prog.level + 1;

    // ── COLUNA ESQUERDA ──────────────────────────────────────────────
    const left = document.createElement('section');
    left.className = 'jcs-ov-left';
    left.innerHTML = `
      <div class="jcs-ov-id-block">
        <div class="jcs-ov-hero-id">
          <div class="jcs-ov-crest">${curCls.tier >= 2 ? '👑' : '⚜'}</div>
          <div class="jcs-ov-id-text">
            <div class="jcs-ov-name">${escapeHtml(curCls.shortName)}</div>
            <div class="jcs-ov-sub">${escapeHtml(curCls.name)} • ${escapeHtml(curCls.role)}</div>
          </div>
        </div>

        <div class="jcs-ov-meta-row">
          <div class="jcs-ov-lv-card">
            <div><small>Nível • Marco ${nextMilestone}</small><b>${prog.level}</b></div>
            <button type="button" class="juno-btn-plus" data-open-drawer="attrs" title="Alocar atributos">+</button>
          </div>
          <div class="jcs-ov-lv-card">
            <div><small>Classe</small><b>Tier ${curCls.tier}</b></div>
            <button type="button" class="juno-btn-plus" data-open-evolve title="Evoluir classe" ${canEvolve || curCls.tier >= 2 ? '' : 'disabled'}>+</button>
          </div>
        </div>

        <div class="jcs-ov-power">
          <span>Poder Tático</span>
          <b>🔥 ${power}</b>
        </div>
      </div>

      <div class="jcs-ov-trait">
        <div class="jcs-ov-trait-orb">${spriteUrl ? `<img src="${escapeHtml(spriteUrl)}" alt="" />` : '⚔'}</div>
        <div class="jcs-ov-trait-info">
          <div class="jcs-ov-trait-label">Rank &amp; Postura IA</div>
          <div class="jcs-ov-stars">${tierStars}</div>
          <button type="button" class="jcs-ov-ai-pill" data-cycle-ai title="Trocar postura da IA">
            IA: ${escapeHtml(AI_ROLE_LABELS[curAi])} ↻
          </button>
        </div>
        ${
          canEvolve || curCls.tier >= 2
            ? '<button type="button" class="juno-btn-plus diamond" data-open-evolve title="Evoluir / Ramos"><span>+</span></button>'
            : ''
        }
      </div>

      <div class="jcs-ov-attrs-block">
        <div class="jcs-ov-sec-label">
          <span>✦ Atributos ${freePts > 0 ? `<span class="jcs-red-badge">${freePts}</span>` : ''}</span>
          <span class="jcs-ov-pts-hint ${freePts > 0 ? 'hot' : ''}">${freePts > 0 ? `${freePts} pts livres` : 'Toque p/ editar'}</span>
        </div>
        <button type="button" class="jcs-ov-attr-grid" data-open-drawer="attrs" aria-label="Abrir alocação de atributos">
          <span class="jcs-ov-stat"><span>ATK</span><b>${derived.atk}</b></span>
          <span class="jcs-ov-stat"><span>MATK</span><b>${derived.matk}</b></span>
          <span class="jcs-ov-stat"><span>DEF</span><b>${derived.def}</b></span>
          <span class="jcs-ov-stat"><span>DEFM</span><b>${derived.mdef}</b></span>
          <span class="jcs-ov-stat"><span>HP</span><b>${derived.maxHp}</b></span>
          <span class="jcs-ov-stat"><span>PM</span><b>${derived.maxPm}</b></span>
        </button>
      </div>
    `;

    // ── COLUNA CENTRO ────────────────────────────────────────────────
    const hasIllus = Boolean(ILLUSTRATION_URLS[curCls.sprite] ?? ILLUSTRATION_URLS[curCls.portrait]);
    const center = document.createElement('section');
    center.className = 'jcs-ov-center';
    center.innerHTML = `
      <div class="jcs-ov-art-wrap">
        ${!hasIllus && portraitUrl ? `<img class="jcs-ov-art" src="${escapeHtml(portraitUrl)}" alt="${escapeHtml(curCls.name)}" />` : ''}
      </div>
      ${!hasIllus ? '<div class="jcs-ov-shadow" aria-hidden="true"></div>' : ''}
      <div class="jcs-ov-center-actions">
        ${
          canEvolve || curCls.tier >= 2
            ? `<button type="button" class="juno-btn-ornate jcs-ov-evo-btn" data-open-evolve>${curCls.tier === 1 ? 'Evoluir' : 'Ramos'}${canEvolve ? ' <span class="jcs-red-badge">!</span>' : ''}</button>`
            : ''
        }
        <button type="button" class="juno-btn-chip" data-open-drawer="cards">🃏 ${cardCount}/3 Cartas</button>
      </div>
    `;

    // ── COLUNA DIREITA ───────────────────────────────────────────────
    const right = document.createElement('section');
    right.className = 'jcs-ov-right';

    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    const gearHtml = EQUIP_SLOTS.map((slot) => {
      const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], engine.save.ownedEquipment);
      const isOffBlocked = slot === 'offHand' && mainRef?.def.kind === 'weapon2h';
      const rCol = ref ? EQUIP_RARITY_COLOR[ref.rarity] : 'rgba(255,255,255,0.18)';
      const ico = ref ? ref.def.icon : isOffBlocked ? '🚫' : SLOT_ICONS[slot];
      const lbl = slot === 'mainHand' ? 'Principal' : slot === 'offHand' ? 'Secund.' : 'Armadura';
      return `
        <button
          type="button"
          class="jcs-ov-gear-slot ${ref ? 'filled' : ''}"
          style="--r-col:${escapeHtml(rCol)}"
          data-open-slot="${slot}"
          title="${escapeHtml(ref ? ref.def.name : SLOT_LABELS[slot])}"
        >
          <span class="jcs-ov-gear-ico">${escapeHtml(ico)}</span>
          <small>${escapeHtml(lbl)}</small>
        </button>
      `;
    }).join('');

    const eqSkills = prog.equippedSkills ?? [];
    const skOrbsHtml: string[] = [];
    for (let i = 0; i < MAX_EQUIPPED_SKILLS; i++) {
      const sid = eqSkills[i];
      const def = sid ? (engine.getSkillDef(sid) ?? SKILLS[sid]) : null;
      if (def) {
        const isUlt = Boolean(curCls.ultimateId && sid === curCls.ultimateId);
        skOrbsHtml.push(
          `<button type="button" class="jcs-ov-sk-orb ${isUlt ? 'ult' : ''}" data-open-skill="${escapeHtml(sid)}" title="${escapeHtml(def.name)}">${escapeHtml(def.icon)}</button>`
        );
      } else {
        skOrbsHtml.push(
          `<button type="button" class="jcs-ov-sk-orb empty" data-open-drawer="skills" aria-label="Equipar skill">+</button>`
        );
      }
    }

    right.innerHTML = `
      <div class="jcs-ov-mini-wrap">
        <div class="jcs-ov-sec-tag">Miniatura ✦</div>
        <div class="jcs-ov-sprite-card">
          ${spriteUrl ? `<img src="${escapeHtml(spriteUrl)}" alt="" />` : ''}
          <div class="jcs-ov-pedestal"></div>
          <div class="jcs-xp-bar" title="XP ${prog.xp}/${xpNext}"><div class="jcs-xp-fill" style="width:${xpPct}%"></div></div>
          <small>XP ${xpPct}%</small>
        </div>
      </div>

      <div class="jcs-ov-gear-block">
        <div class="jcs-ov-sec-tag" style="display:flex;align-items:center;justify-content:flex-end;gap:8px">
          <span>Equipamentos ✦</span>
          <button type="button" data-auto-equip="1" class="juno-btn-glass" style="padding:2px 8px;font-size:10px;font-weight:800;border-radius:999px;color:#fde047;border-color:rgba(250,204,21,0.5)" title="Equipa automaticamente os melhores itens livres da mochila">⚡ Otimizar</button>
        </div>
        <div class="jcs-ov-gear-row">${gearHtml}</div>
      </div>

      <div class="jcs-ov-skills-block">
        <div class="jcs-ov-sec-tag">Skills Equipadas ${prog.skillPoints > 0 ? `<span class="jcs-red-badge">${prog.skillPoints}</span>` : ''} ✦</div>
        <div class="jcs-ov-skills-dock">
          <button type="button" class="jcs-ov-sk-swap ${prog.skillPoints > 0 ? 'has-badge' : ''}" data-open-drawer="skills" title="Abrir árvore de skills" aria-label="Gerenciar skills">⇄${prog.skillPoints > 0 ? `<span class="jcs-red-badge float">${prog.skillPoints}</span>` : ''}</button>
          ${skOrbsHtml.join('')}
        </div>
      </div>
    `;

    ov.append(left, center, right);

    // Wire events
    ov.querySelectorAll<HTMLButtonElement>('[data-open-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = btn.dataset.openDrawer as SheetTab;
        this.cb.onPlaySfx?.('click');
        this.activeDrawer = d;
        this.render();
      });
    });
    ov.querySelectorAll<HTMLButtonElement>('[data-open-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedSkillId = btn.dataset.openSkill ?? null;
        this.cb.onPlaySfx?.('click');
        this.activeDrawer = 'skills';
        this.render();
      });
    });
    ov.querySelectorAll<HTMLButtonElement>('[data-open-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onPlaySfx?.('click');
        this.openEquipPickerSlot = btn.dataset.openSlot as EquipSlot;
        this.render();
      });
    });
    ov.querySelector<HTMLButtonElement>('[data-auto-equip]')?.addEventListener('click', () => {
      this.runAutoEquip(engine, curCls);
    });
    ov.querySelectorAll<HTMLButtonElement>('[data-open-evolve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onPlaySfx?.('click');
        this.evoModalOpen = true;
        this.render();
      });
    });
    ov.querySelector<HTMLButtonElement>('[data-cycle-ai]')?.addEventListener('click', () => {
      const nextRole = aiOrder[(aiOrder.indexOf(curAi) + 1) % aiOrder.length];
      engine.setAIRole(this.heroId, nextRole);
      this.cb.onPlaySfx?.('click');
      this.cb.onDataChanged();
      this.cb.onToast?.(`IA de ${curCls.shortName}: ${AI_ROLE_LABELS[nextRole]}`);
      this.render();
    });

    return ov;
  }

  public runAutoEquip(engine: TacticalEngine, curCls: HeroClassDef): void {
    runAutoEquipForHero(this, engine, curCls);
  }
}
