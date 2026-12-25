import './worldMap.css';
import type { CampaignGraph, EquipRarity, HeroStatBonuses, StageDef } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import {
  createDefaultCampaignGraph,
  OFFICIAL_STAGE_META,
  resolveOrderedCampaignStages,
} from '../core/campaignGraph.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  EQUIPMENT,
  resolveEquipmentStats,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import { getCardEquippedCount, findEquipmentOwner } from '../core/progression.ts';
import { createQualityCycleButton } from './qualityToggle.ts';
import {
  cleanStageDisplayName,
  enableDialogLightDismiss,
  ensureSharedUiStyles,
  escapeHtml,
} from './sharedStyles.ts';
import { isTouchMode } from '../platform/device.ts';

export interface WorldMapCallbacks {
  onSelectStage: (idx: number) => void;
  onStartStage: (idx: number) => void; // abre Preview da Fase!
  onOpenSquad?: () => void;
  onOpenCampaignFlow?: () => void;
  onOpenEditor?: (stageId?: string) => void;
  onOpenTitle?: () => void;
  onOpenGuide?: () => void;
  onToggleMusic?: () => void;
  onToggleMute?: () => void;
  onToggleSpeed?: () => void;
  onOpenClasses?: () => void; // compatibilidade temporária com main.ts antes da Wave B
}

export interface WorldMapOptionsState {
  muted: boolean;
  musicMuted: boolean;
  fastMode: boolean;
}

const HUB_ID = 'worldMapHub';

const OFFICIAL_THUMBS_BY_ID: Record<string, string> = {
  'cliff-of-harpies': './assets/bg/stage1-penhasco-clean.webp',
  'broken-wind-bridge': './assets/bg/stage2-ponte-clean.webp',
  'shattered-sky-altar': './assets/bg/stage3-altar-clean.webp',
  'stage4-cidadela': './assets/bg/stage4-cidadela-clean.webp',
  'stage5-santuario': './assets/bg/stage5-santuario-clean.webp',
};

const SLOT_LABEL: Record<string, string> = {
  weapon1h: 'Arma 1M',
  weapon2h: 'Arma 2M',
  shield: 'Escudo',
  armor: 'Armadura',
};

function formatStatBonuses(b: HeroStatBonuses): string[] {
  const out: string[] = [];
  if (b.maxHp) out.push(`+${b.maxHp} HP`);
  if (b.atk) out.push(`+${b.atk} ATK`);
  if (b.matk) out.push(`+${b.matk} MATK`);
  if (b.rangedAtk) out.push(`+${b.rangedAtk} DIST`);
  if (b.def) out.push(`+${b.def} DEF`);
  if (b.mdef) out.push(`+${b.mdef} DEFM`);
  if (b.spd) out.push(`+${b.spd} Vel`);
  if (b.jump) out.push(`+${b.jump} Salto`);
  if (b.maxPm) out.push(`+${b.maxPm} PM`);
  if (b.critPct) out.push(`+${b.critPct}% Crít`);
  if (b.evasionPct) out.push(`+${b.evasionPct}% Esq`);
  if (b.collisionBonusPct) out.push(`+${b.collisionBonusPct}% Colisão`);
  if (b.vsFlyingBonusPct) out.push(`+${b.vsFlyingBonusPct}% vs Voador`);
  if (b.elemDmgPct) out.push(`+${b.elemDmgPct}% Elem`);
  if (b.healBonusPct) out.push(`+${b.healBonusPct}% Cura`);
  if (b.furyGainPct) out.push(`+${b.furyGainPct}% Fúria`);
  if (b.startShield) out.push(`+${b.startShield} Escudo inicial`);
  if (b.regenPerTurn) out.push(`+${b.regenPerTurn} Regen/t`);
  if (b.kbBonus) out.push(`+${b.kbBonus} KB`);
  if (b.backstabBonusPct) out.push(`+${b.backstabBonusPct}% Costas`);
  if (b.highGroundBonusPct) out.push(`+${b.highGroundBonusPct}% Terreno Alto`);
  if (b.collisionDmgRedPct) out.push(`-${b.collisionDmgRedPct}% Colisão receb.`);
  if (b.turn1BonusPm) out.push(`+${b.turn1BonusPm} PM Turno 1`);
  return out;
}

export class WorldMapUI {
  private hub: HTMLElement;
  private stageLayer: HTMLElement;
  private cb: WorldMapCallbacks;
  private selectedIdx = 0;
  private visible = false;

  private lastStages: StageDef[] = [];
  private lastEngine: TacticalEngine | null = null;
  private lastCustomFlags: boolean[] = [];
  private lastGraph: CampaignGraph | undefined;

  private optionsState: WorldMapOptionsState = {
    muted: false,
    musicMuted: false,
    fastMode: false,
  };

  private warnTimer: number | null = null;
  private bagDialog: HTMLDialogElement | null = null;
  private customDialog: HTMLDialogElement | null = null;
  private optionsDialog: HTMLDialogElement | null = null;

  // Touch pan & zoom state for the map surface
  private mapZoom = 1;
  private mapPanX = 0;
  private mapPanY = 0;

  constructor(callbacks: WorldMapCallbacks) {
    this.cb = callbacks;
    this.ensureStyles();

    const existing = document.getElementById(HUB_ID);
    if (existing) existing.remove();

    const hub = document.createElement('div');
    hub.id = HUB_ID;

    const stageLayer = document.createElement('div');
    stageLayer.className = 'wmh-stage-layer';
    hub.appendChild(stageLayer);

    const legacyLayer = document.getElementById('worldMapLayer');
    if (legacyLayer) {
      legacyLayer.innerHTML = '';
      legacyLayer.appendChild(hub);
    } else {
      hub.classList.add('hidden');
      document.body.appendChild(hub);
    }
    this.hub = hub;
    this.stageLayer = stageLayer;
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
  }

  private hasHiddenAncestor(): boolean {
    let cur: HTMLElement | null = this.hub.parentElement;
    while (cur && cur !== document.body) {
      if (cur.classList.contains('hidden')) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  show(): void {
    this.visible = true;
    if (this.hub.parentElement !== document.body) {
      document.body.appendChild(this.hub);
    }
    this.hub.classList.remove('hidden');
    if (this.lastEngine && this.lastStages.length > 0) {
      this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
    }
  }

  hide(): void {
    this.visible = false;
    this.mapZoom = 1;
    this.mapPanX = 0;
    this.mapPanY = 0;
    this.closeAllDialogs();
    this.hub.classList.add('hidden');
  }

  isVisible(): boolean {
    return this.visible && !this.hub.classList.contains('hidden') && !this.hasHiddenAncestor();
  }

  setOptionsState(opts: WorldMapOptionsState): void {
    this.optionsState = { ...opts };
    this.syncOptionsDialogButtons();
  }

  private closeAllDialogs(): void {
    if (this.bagDialog?.open) this.bagDialog.close();
    if (this.customDialog?.open) this.customDialog.close();
    if (this.optionsDialog?.open) this.optionsDialog.close();
  }

  private showLockWarning(msg = '🔒 Conclua a fase anterior para liberar'): void {
    const banner = this.stageLayer.querySelector<HTMLElement>('.wmh-warn-banner');
    if (!banner) return;
    banner.textContent = msg;
    banner.classList.add('visible');
    if (this.warnTimer !== null) window.clearTimeout(this.warnTimer);
    this.warnTimer = window.setTimeout(() => {
      banner.classList.remove('visible');
    }, 2400);
  }

  private getCustomStages(): Array<{ st: StageDef; idx: number }> {
    return this.lastStages
      .map((st, idx) => ({ st, idx, isCustom: Boolean(this.lastCustomFlags[idx]) }))
      .filter((item) => item.isCustom);
  }

  private openBagModal(): void {
    if (!this.lastEngine) return;
    if (!this.bagDialog) {
      this.bagDialog = document.createElement('dialog');
      this.bagDialog.className = 'wmh-dialog';
      this.bagDialog.setAttribute('aria-labelledby', 'wmhBagTitle');
      enableDialogLightDismiss(this.bagDialog);
      this.hub.appendChild(this.bagDialog);
    }
    this.populateBagDialog(this.bagDialog, this.lastEngine);
    if (!this.bagDialog.open) this.bagDialog.showModal();
  }

  private openCustomModal(): void {
    if (!this.customDialog) {
      this.customDialog = document.createElement('dialog');
      this.customDialog.className = 'wmh-dialog narrow';
      this.customDialog.setAttribute('aria-labelledby', 'wmhCustomTitle');
      enableDialogLightDismiss(this.customDialog);
      this.hub.appendChild(this.customDialog);
    }
    this.populateCustomDialog(this.customDialog, this.getCustomStages());
    if (!this.customDialog.open) this.customDialog.showModal();
  }

  private openOptionsModal(): void {
    if (!this.optionsDialog) {
      this.optionsDialog = this.buildOptionsDialog();
      this.hub.appendChild(this.optionsDialog);
    }
    this.syncOptionsDialogButtons();
    if (!this.optionsDialog.open) this.optionsDialog.showModal();
  }

  render(
    stages: StageDef[],
    activeIdx: number,
    engine: TacticalEngine,
    customFlags: boolean[],
    campaignGraph?: CampaignGraph
  ): void {
    this.lastStages = stages;
    this.lastEngine = engine;
    this.lastCustomFlags = customFlags;
    this.lastGraph = campaignGraph ?? engine.campaignGraph ?? this.lastGraph;
    this.selectedIdx = Math.max(0, Math.min(stages.length - 1, activeIdx));

    const save = engine.save;
    const activeStage = stages[this.selectedIdx];
    if (!activeStage) return;

    const activeDisplayName = cleanStageDisplayName(activeStage.name);
    const graphToRender = this.lastGraph ?? createDefaultCampaignGraph(stages);
    const orderedCampaign = resolveOrderedCampaignStages(graphToRender, stages);
    const campaignEntryById = new Map(orderedCampaign.map((e) => [e.stage.id, e]));
    const activeCampaignEntry = campaignEntryById.get(activeStage.id);
    const activeIsCustom = Boolean(customFlags[this.selectedIdx]) && !activeCampaignEntry;
    const activeUnlocked = activeIsCustom || engine.isStageUnlocked(activeStage.id);
    const activeDone = save.completedStages.includes(activeStage.id);
    const activeRank = save.bestRanks?.[activeStage.id];
    const activeEnemies = activeStage.spawns.filter((s) => s.team === 'enemy').length;
    const activeBoss =
      activeStage.spawns.find((s) => s.isBoss) ??
      activeStage.spawns.find((s) => s.team === 'enemy');

    const heroIds = Object.keys(save.heroes);
    const avgLevel =
      heroIds.length > 0
        ? Math.round(
            heroIds.reduce((sum, hid) => sum + (save.heroes[hid]?.level ?? 1), 0) / heroIds.length
          )
        : 1;

    const hasPendingPoints = heroIds.some((hid) => {
      const h = save.heroes[hid];
      if (!h) return false;
      return (h.statPoints ?? 0) > 0 || (h.skillPoints ?? 0) > 0 || engine.canEvolve(hid);
    });

    const stageIdxById = new Map<string, number>();
    stages.forEach((st, idx) => stageIdxById.set(st.id, idx));

    const mapNodes = orderedCampaign.map((entry) => {
      const idx = stageIdxById.get(entry.stage.id) ?? 0;
      const st = entry.stage;
      const unlocked = engine.isStageUnlocked(st.id);
      const done = save.completedStages.includes(st.id);
      const rank = save.bestRanks?.[st.id];
      const metaRegion = entry.node.region || OFFICIAL_STAGE_META[st.id]?.region || st.subtitle;
      const thumb =
        st.paintedBackdrop?.imageUrl ||
        OFFICIAL_THUMBS_BY_ID[st.id] ||
        './assets/bg/stage1-penhasco-clean.webp';
      return {
        idx,
        st,
        node: entry.node,
        roman: entry.roman,
        displayName: cleanStageDisplayName(st.name),
        x: entry.node.mapX,
        y: entry.node.mapY,
        thumb,
        region: metaRegion,
        unlocked,
        done,
        rank,
      };
    });
    const nodeById = new Map(mapNodes.map((n) => [n.st.id, n]));

    const customStages = this.getCustomStages();

    let routeSvg = '';
    for (const fromNode of mapNodes) {
      for (const nextId of fromNode.node.nextIds) {
        const toNode = nodeById.get(nextId);
        if (!toNode) continue;
        const mx = (fromNode.x + toNode.x) / 2;
        const my = Math.min(fromNode.y, toNode.y) - 9;
        const lit = fromNode.done && toNode.unlocked;
        routeSvg += `
          <path d="M ${fromNode.x} ${fromNode.y} Q ${mx} ${my} ${toNode.x} ${toNode.y}" class="wmh-route-shadow" />
          <path d="M ${fromNode.x} ${fromNode.y} Q ${mx} ${my} ${toNode.x} ${toNode.y}" class="wmh-route-line ${lit ? 'lit' : 'locked'}" />
        `;
      }
    }

    const activeRegion =
      activeCampaignEntry?.node.region ||
      OFFICIAL_STAGE_META[activeStage.id]?.region ||
      activeStage.subtitle;
    const activeChapterText = activeIsCustom
      ? 'Fase Customizada'
      : `Capítulo ${activeCampaignEntry?.roman ?? activeStage.number}${activeRegion ? ` • ${activeRegion}` : ''}`;

    const statusBadge = !activeUnlocked
      ? '<span class="wmh-status-pill locked">🔒 Bloqueada</span>'
      : activeDone
      ? `<span class="wmh-status-pill done">✓ Concluída${activeRank ? ` • Rank ${escapeHtml(activeRank)}` : ''}</span>`
      : '<span class="wmh-status-pill open">✦ Liberada</span>';

    this.stageLayer.innerHTML = `
      <div class="wmh-pan-surface" id="wmPanSurface">
        <div class="wmh-bg" aria-hidden="true"></div>
        <div class="wmh-vignette" aria-hidden="true"></div>

        <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${routeSvg}
        </svg>

        <div class="wmh-nodes">
          ${mapNodes
            .map((n) => {
              const isSelected = n.idx === this.selectedIdx;
              const pinHtml = !n.unlocked
                ? '<span class="wmh-pin lock" aria-hidden="true">🔒</span>'
                : n.rank
                ? `<span class="wmh-pin ${escapeHtml(n.rank)}" title="Melhor Rank: ${escapeHtml(n.rank)}">${escapeHtml(n.rank)}</span>`
                : n.done
                ? '<span class="wmh-pin done" title="Concluída">✓</span>'
                : '';
              const bannerPin = isSelected
                ? '<span class="wmh-banner-pin" aria-hidden="true">⚔</span>'
                : '';
              const tip = n.unlocked
                ? `${n.displayName} (${n.region})`
                : 'Conclua a fase anterior para liberar';
              return `
                <button
                  type="button"
                  class="wmh-node ${isSelected ? 'active' : ''} ${n.done ? 'done' : ''} ${n.unlocked ? '' : 'locked'}"
                  style="left:${n.x}%;top:${n.y}%"
                  data-stage-idx="${n.idx}"
                  data-unlocked="${n.unlocked ? '1' : '0'}"
                  title="${escapeHtml(tip)}"
                  aria-label="${escapeHtml(n.displayName)}${n.unlocked ? '' : ' — Bloqueada: conclua a fase anterior para liberar'}"
                >
                  <div class="wmh-node-ring">
                    <img src="${escapeHtml(n.thumb)}" alt="${escapeHtml(n.displayName)}" />
                    ${bannerPin}
                    ${pinHtml}
                  </div>
                  <div class="wmh-node-label">
                    <span class="wmh-node-roman">${escapeHtml(n.roman)}</span>
                    <span>${escapeHtml(n.displayName)}</span>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="wmh-warn-banner" role="status" aria-live="polite"></div>

      <div class="wmh-cam-controls" aria-label="Controles de zoom do mapa">
        <button id="wmZoomInBtn" type="button" class="wmh-cam-btn" aria-label="Aproximar mapa">+</button>
        <span id="wmZoomPct" class="wmh-zoom-pct">100%</span>
        <button id="wmZoomOutBtn" type="button" class="wmh-cam-btn" aria-label="Afastar mapa">−</button>
        <button id="wmZoomResetBtn" type="button" class="wmh-cam-btn reset" aria-label="Centralizar mapa">⟲</button>
      </div>

      <div class="wmh-top">
        <div class="wmh-company-bar">
          <div class="wmh-company-name">
            <strong>UNIÃO DE JUNO</strong>
            <span>Nvl Médio ${avgLevel} • ${heroIds.length} Heróis</span>
          </div>
          <div class="wmh-gold-pill" title="Ouro acumulado">
            <span>💰</span>
            <span>${save.gold}</span>
          </div>
          <div class="wmh-top-actions">
            <div class="wmh-admin-wrap">
              <button id="wmAdminBtn" type="button" class="wmh-util-btn" aria-haspopup="menu" aria-expanded="false" title="Ferramentas de Administração">
                <span>⚙</span>
                <span>Admin ▾</span>
                ${customStages.length > 0 ? '<span class="wmh-custom-dot" aria-hidden="true"></span>' : ''}
              </button>
              <div id="wmAdminDrop" class="wmh-admin-drop hidden" role="menu">
                <button id="wmFlowBtn" type="button" class="wmh-util-btn" title="Fluxograma da Campanha &amp; Mapa">
                  <span>◈</span>
                  <span>Fluxograma</span>
                </button>
                <button id="wmEditorBtn" type="button" class="wmh-util-btn" title="Editor de Fases">
                  <span>🛠</span>
                  <span>Editor</span>
                </button>
                <button id="wmCustomBtn" type="button" class="wmh-util-btn" title="Fases Customizadas">
                  <span>🗺</span>
                  <span>Custom</span>
                  ${customStages.length > 0 ? '<span class="wmh-custom-dot" aria-hidden="true"></span>' : ''}
                </button>
              </div>
            </div>
            <button id="wmOptionsBtn" type="button" class="wmh-util-btn" title="Opções de Áudio &amp; Velocidade">
              <span>♫</span>
              <span>Opções</span>
            </button>
            <button id="wmTitleBtn" type="button" class="wmh-util-btn" title="Voltar para a Capa">
              <span>←</span>
              <span>Capa</span>
            </button>
            <button id="wmHelpBtn" type="button" class="wmh-help-btn" title="Guia Tático &amp; Atalhos (?)" aria-label="Guia Tático">?</button>
          </div>
        </div>
      </div>

      <div class="wmh-dock-wrap">
        <nav class="wmh-dock" aria-label="Ações do Mapa">
          <div class="wmh-dock-left">
            <button
              id="wmSquadBtn"
              type="button"
              class="wmh-dock-btn juno-btn-glass ${hasPendingPoints ? 'attention' : ''}"
              title="${hasPendingPoints ? 'Pontos de atributo, habilidade ou evolução disponíveis' : 'Gerenciar Equipe'}"
            >
              <span>⚔</span>
              <span>Equipe</span>
              ${
                hasPendingPoints
                  ? '<span class="wmh-squad-alert"><span class="wmh-gold-dot" aria-hidden="true"></span><span>✦ Pontos</span></span>'
                  : ''
              }
            </button>
            <button id="wmBagBtn" type="button" class="wmh-dock-btn juno-btn-glass">
              <span>❖</span>
              <span>Baú</span>
            </button>
          </div>

          <div class="wmh-dock-right">
            <section class="wmh-briefing" aria-label="Briefing da fase selecionada">
              <div class="wmh-brief-head">
                <span class="wmh-brief-chap">${escapeHtml(activeChapterText)}</span>
                <div class="wmh-brief-title-row">
                  <h2 class="wmh-brief-title">${escapeHtml(activeDisplayName)}</h2>
                  ${statusBadge}
                </div>
              </div>
              <div class="wmh-brief-meta">
                <span>${activeEnemies} Inimigos</span>
                ${activeBoss ? `<span>• Alvo: <strong>${escapeHtml(activeBoss.name)}</strong> (Nvl ${activeBoss.lvl})</span>` : ''}
                <span>• Limite ${activeStage.turnLimit} turnos</span>
                ${!activeUnlocked ? '<span class="wmh-brief-lock">• 🔒 Conclua a fase anterior</span>' : ''}
              </div>
            </section>

            <button
              id="wmPrepBattleBtn"
              type="button"
              class="wmh-prep-btn juno-btn-gold"
              ${activeUnlocked ? '' : 'disabled title="Conclua a fase anterior para liberar"'}
            >
              ▶ PREPARAR BATALHA
            </button>
          </div>
        </nav>
      </div>
    `;

    // Node listeners
    let suppressNodeClick = false;
    this.stageLayer.querySelectorAll<HTMLButtonElement>('.wmh-node').forEach((btn) => {
      const idx = Number(btn.dataset.stageIdx);
      const unlocked = btn.dataset.unlocked === '1';

      btn.addEventListener('mouseenter', () => {
        if (isTouchMode()) return;
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        }
      });

      btn.addEventListener('click', (e) => {
        if (suppressNodeClick) {
          e.preventDefault();
          e.stopPropagation();
          suppressNodeClick = false;
          return;
        }
        if (!Number.isFinite(idx)) return;
        this.cb.onSelectStage(idx);
        if (this.lastEngine && this.lastStages.length > 0) {
          this.render(this.lastStages, idx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
        }
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        }
      });

      btn.addEventListener('dblclick', () => {
        if (!Number.isFinite(idx)) return;
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
          return;
        }
        this.cb.onStartStage(idx);
      });
    });

    // Pan & zoom on map surface (works with 1-finger touch drag, mouse drag, 2-finger pinch, wheel, and +/−/⟲ buttons).
    const panSurface = this.stageLayer.querySelector<HTMLElement>('#wmPanSurface');
    const zoomResetBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomResetBtn');
    const zoomInBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomInBtn');
    const zoomOutBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomOutBtn');
    const zoomPctEl = this.stageLayer.querySelector<HTMLElement>('#wmZoomPct');
    const MAP_MIN_ZOOM = 0.65;
    const MAP_MAX_ZOOM = 2.5;
    const applyPanTransform = (): void => {
      if (!panSurface) return;
      const vw = this.stageLayer.clientWidth || window.innerWidth || 1;
      const vh = this.stageLayer.clientHeight || window.innerHeight || 1;
      const maxX = Math.max(vw * 0.45, (vw * Math.max(0, this.mapZoom - 1)) / 2 + vw * 0.25);
      const maxY = Math.max(vh * 0.45, (vh * Math.max(0, this.mapZoom - 1)) / 2 + vh * 0.25);
      this.mapPanX = Math.max(-maxX, Math.min(maxX, this.mapPanX));
      this.mapPanY = Math.max(-maxY, Math.min(maxY, this.mapPanY));
      const isDefault = Math.abs(this.mapZoom - 1) < 0.005 && Math.abs(this.mapPanX) < 1 && Math.abs(this.mapPanY) < 1;
      panSurface.style.transform = isDefault
        ? ''
        : `translate3d(${Math.round(this.mapPanX)}px, ${Math.round(this.mapPanY)}px, 0) scale(${this.mapZoom.toFixed(3)})`;
      if (zoomPctEl) zoomPctEl.textContent = `${Math.round(this.mapZoom * 100)}%`;
      zoomResetBtn?.classList.toggle('dim', isDefault);
    };
    applyPanTransform();

    zoomInBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.mapZoom = Math.min(MAP_MAX_ZOOM, +(this.mapZoom + 0.25).toFixed(2));
      applyPanTransform();
    });
    zoomOutBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.mapZoom = Math.max(MAP_MIN_ZOOM, +(this.mapZoom - 0.2).toFixed(2));
      applyPanTransform();
    });
    zoomResetBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.mapZoom = 1;
      this.mapPanX = 0;
      this.mapPanY = 0;
      applyPanTransform();
    });

    if (panSurface) {
      const activePts = new Map<number, { x: number; y: number }>();
      let prevDist = 0;
      let prevCx = 0;
      let prevCy = 0;
      let dragMoved = false;
      let startX = 0;
      let startY = 0;

      panSurface.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        activePts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePts.size === 1) {
          startX = e.clientX;
          startY = e.clientY;
          dragMoved = false;
        } else if (activePts.size === 2) {
          const [a, b] = Array.from(activePts.values());
          prevDist = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
          prevCx = (a.x + b.x) / 2;
          prevCy = (a.y + b.y) / 2;
          dragMoved = true;
        }
      });

      panSurface.addEventListener('pointermove', (e) => {
        if (!activePts.has(e.pointerId)) return;
        const prev = activePts.get(e.pointerId)!;
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        activePts.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePts.size === 2) {
          const [a, b] = Array.from(activePts.values());
          const dist = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
          const cx = (a.x + b.x) / 2;
          const cy = (a.y + b.y) / 2;
          const scale = dist / Math.max(1, prevDist);
          this.mapZoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, this.mapZoom * scale));
          this.mapPanX += cx - prevCx;
          this.mapPanY += cy - prevCy;
          prevDist = dist;
          prevCx = cx;
          prevCy = cy;
          dragMoved = true;
          panSurface.classList.add('is-dragging');
          applyPanTransform();
        } else if (activePts.size === 1) {
          if (!dragMoved && Math.hypot(e.clientX - startX, e.clientY - startY) > 8) {
            dragMoved = true;
            panSurface.classList.add('is-dragging');
          }
          if (dragMoved) {
            this.mapPanX += dx;
            this.mapPanY += dy;
            applyPanTransform();
          }
        }
      });

      const endPt = (e: PointerEvent) => {
        if (!activePts.has(e.pointerId)) return;
        activePts.delete(e.pointerId);
        if (dragMoved && activePts.size === 0) {
          suppressNodeClick = true;
          window.setTimeout(() => {
            suppressNodeClick = false;
          }, 90);
        }
        if (activePts.size === 0) panSurface.classList.remove('is-dragging');
        if (activePts.size < 2) prevDist = 0;
      };
      panSurface.addEventListener('pointerup', endPt);
      panSurface.addEventListener('pointercancel', endPt);
      panSurface.addEventListener('pointerleave', endPt);
      panSurface.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.14 : -0.14;
          this.mapZoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, +(this.mapZoom + delta).toFixed(3)));
          applyPanTransform();
        },
        { passive: false }
      );
    }

    // Top & Dock listeners
    this.stageLayer.querySelector<HTMLButtonElement>('#wmHelpBtn')?.addEventListener('click', () => {
      this.cb.onOpenGuide?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmSquadBtn')?.addEventListener('click', () => {
      if (this.cb.onOpenSquad) this.cb.onOpenSquad();
      else this.cb.onOpenClasses?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmBagBtn')?.addEventListener('click', () => {
      this.openBagModal();
    });
    const wmAdminBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmAdminBtn');
    const wmAdminDrop = this.stageLayer.querySelector<HTMLElement>('#wmAdminDrop');
    wmAdminBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = wmAdminDrop?.classList.toggle('hidden') === false;
      wmAdminBtn.setAttribute('aria-expanded', String(open));
    });
    const closeAdmin = () => {
      wmAdminDrop?.classList.add('hidden');
      wmAdminBtn?.setAttribute('aria-expanded', 'false');
    };
    this.stageLayer.querySelector<HTMLButtonElement>('#wmFlowBtn')?.addEventListener('click', () => {
      closeAdmin();
      this.cb.onOpenCampaignFlow?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmEditorBtn')?.addEventListener('click', () => {
      closeAdmin();
      this.cb.onOpenEditor?.(activeStage.id);
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmCustomBtn')?.addEventListener('click', () => {
      closeAdmin();
      this.openCustomModal();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmOptionsBtn')?.addEventListener('click', () => {
      this.openOptionsModal();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmTitleBtn')?.addEventListener('click', () => {
      this.cb.onOpenTitle?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmPrepBattleBtn')?.addEventListener('click', () => {
      if (!activeUnlocked) {
        this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        return;
      }
      this.cb.onStartStage(this.selectedIdx);
    });

    // Only refresh dialogs if currently open (avoid rebuilding closed <dialog> DOM on every render).
    if (this.bagDialog?.open) {
      this.populateBagDialog(this.bagDialog, engine);
    }
    if (this.customDialog?.open) {
      this.populateCustomDialog(this.customDialog, customStages);
    }
    if (this.optionsDialog?.open) {
      this.syncOptionsDialogButtons();
    }
  }

  private populateBagDialog(dlg: HTMLDialogElement, engine: TacticalEngine): void {
    const save = engine.save;

    const equipCardsHtml =
      save.ownedEquipment.length === 0
        ? '<div class="wmh-empty">Nenhum equipamento no baú.</div>'
        : `<div class="wmh-inv-grid">${save.ownedEquipment
            .map((owned) => {
              const def = EQUIPMENT[owned.defId];
              if (!def) return '';
              const rarity: EquipRarity = owned.rarity;
              const col = EQUIP_RARITY_COLOR[rarity] ?? '#cbd5e1';
              const rLabel = EQUIP_RARITY_LABEL[rarity] ?? 'Comum';
              const owner = findEquipmentOwner(save, owned.instanceId);
              const ownerName = owner ? engine.getHeroClass(owner.heroId).shortName : null;
              const ownerBadge = ownerName
                ? `<span class="wmh-owner-tag">Com: ${escapeHtml(ownerName)}</span>`
                : '<span class="wmh-owner-tag free">No Baú</span>';
              const stats = formatStatBonuses(resolveEquipmentStats(def.id, rarity));
              return `
                <div class="wmh-inv-card" style="--rarity-col:${col}">
                  <div class="wmh-inv-ico">${escapeHtml(def.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${escapeHtml(def.name)}</div>
                    <div class="wmh-inv-sub">
                      <span>${escapeHtml(rLabel)} • ${escapeHtml(SLOT_LABEL[def.kind] ?? def.slot)}</span>
                      ${ownerBadge}
                    </div>
                    <div class="wmh-inv-stats">${escapeHtml(stats.join(' • ') || def.desc)}</div>
                  </div>
                </div>
              `;
            })
            .join('')}</div>`;

    const validCards = Object.entries(save.ownedCards ?? {}).filter(
      ([cid, qty]) => qty > 0 && Boolean(CARDS[cid])
    );
    const cardsHtml =
      validCards.length === 0
        ? '<div class="wmh-empty">Nenhuma carta de monstro encontrada ainda.</div>'
        : `<div class="wmh-inv-grid">${validCards
            .map(([cid, qty]) => {
              const card = CARDS[cid];
              const col = EQUIP_RARITY_COLOR[card.rarity] ?? card.accent;
              const used = getCardEquippedCount(save, cid);
              const stats = formatStatBonuses(card.effects);
              return `
                <div class="wmh-inv-card" style="--rarity-col:${col}">
                  <div class="wmh-inv-ico">${escapeHtml(card.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${escapeHtml(card.name)} <span style="color:#fef08a">×${qty}</span></div>
                    <div class="wmh-inv-sub">
                      <span>${escapeHtml(EQUIP_RARITY_LABEL[card.rarity])} • ${escapeHtml(card.subtitle)}</span>
                      <span class="wmh-owner-tag ${used === 0 ? 'free' : ''}">Em uso: ${used}/${qty}</span>
                    </div>
                    <div class="wmh-inv-stats">${escapeHtml(stats.join(' • ') || card.desc)}</div>
                  </div>
                </div>
              `;
            })
            .join('')}</div>`;

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhBagTitle" class="wmh-dlg-title">❖ Baú &amp; Cartas da Companhia</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar baú">×</button>
        </div>

        <div>
          <h2 class="wmh-sec-title">Equipamentos (${save.ownedEquipment.length})</h2>
          ${equipCardsHtml}
        </div>

        <div>
          <h2 class="wmh-sec-title">Cartas Táticas (${validCards.reduce((a, [, q]) => a + q, 0)} unid.)</h2>
          ${cardsHtml}
        </div>

        <div class="wmh-dlg-foot">
          <span style="font-size:11.5px;color:#fde68a;font-weight:700">💰 Ouro: ${save.gold}</span>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
  }

  private populateCustomDialog(
    dlg: HTMLDialogElement,
    customStages: Array<{ st: StageDef; idx: number }>
  ): void {
    const listHtml =
      customStages.length === 0
        ? `<div class="wmh-empty">
             Nenhuma fase customizada encontrada.<br/>
             Crie arenas no Editor de Fases ou importe um JSON na Capa!
           </div>`
        : `<div style="display:flex;flex-direction:column;gap:8px">${customStages
            .map(({ st, idx }) => {
              const enemies = st.spawns.filter((s) => s.team === 'enemy').length;
              return `
                <div class="wmh-custom-row">
                  <div>
                    <strong>${escapeHtml(cleanStageDisplayName(st.name))}</strong>
                    <span>${escapeHtml(st.subtitle)} • ${st.gridSize}×${st.gridSize} • ${enemies} inimigos</span>
                  </div>
                  <button type="button" class="wmh-dlg-btn primary" data-play-custom="${idx}">▶ Jogar</button>
                </div>
              `;
            })
            .join('')}</div>`;

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhCustomTitle" class="wmh-dlg-title">🗺 Fases Customizadas</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar fases custom">×</button>
        </div>

        ${listHtml}

        <div class="wmh-dlg-foot">
          <button type="button" class="wmh-dlg-btn" data-open-flow>◈ Fluxograma &amp; Mapa</button>
          <button type="button" class="wmh-dlg-btn" data-open-editor>🛠 Abrir Editor de Fases</button>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-open-flow]')?.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenCampaignFlow?.();
    });
    dlg.querySelector('[data-open-editor]')?.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenEditor?.();
    });
    dlg.querySelectorAll<HTMLButtonElement>('[data-play-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.playCustom);
        dlg.close();
        if (Number.isFinite(idx)) {
          this.cb.onStartStage(idx);
        }
      });
    });
  }

  private buildOptionsDialog(): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'wmh-dialog narrow';
    dlg.setAttribute('aria-labelledby', 'wmhOptTitle');

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhOptTitle" class="wmh-dlg-title">⚙ Opções</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar opções">×</button>
        </div>

        <div class="wmh-opt-list">
          <div class="wmh-opt-row">
            <div><strong>♫ Música Ambiente</strong><span>Trilha atmosférica sintetizada</span></div>
            <button id="wmhOptMusic" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>🔊 Efeitos Sonoros (SFX)</strong><span>Feedback tático e impactos</span></div>
            <button id="wmhOptSfx" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>⚡ Velocidade de Batalha</strong><span>Ritmo de IA e animações</span></div>
            <button id="wmhOptSpeed" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row" id="wmhOptQualityRow">
            <div><strong>🖼 Qualidade de Imagem</strong><span>Auto (Alta no PC/S26), Alta ou 4G</span></div>
          </div>
          <div class="wmh-opt-row">
            <div><strong>? Guia Tático &amp; Atalhos</strong><span>Regras e teclas de combate</span></div>
            <button id="wmhOptGuide" type="button" class="wmh-dlg-btn">Abrir Guia</button>
          </div>
        </div>

        <div class="wmh-dlg-foot" style="justify-content:flex-end">
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    const qualRow = dlg.querySelector('#wmhOptQualityRow');
    if (qualRow) {
      qualRow.appendChild(createQualityCycleButton('wmh-dlg-btn'));
    }

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('#wmhOptMusic')?.addEventListener('click', () => {
      this.optionsState.musicMuted = !this.optionsState.musicMuted;
      this.syncOptionsDialogButtons();
      this.cb.onToggleMusic?.();
    });
    dlg.querySelector('#wmhOptSfx')?.addEventListener('click', () => {
      this.optionsState.muted = !this.optionsState.muted;
      this.syncOptionsDialogButtons();
      this.cb.onToggleMute?.();
    });
    dlg.querySelector('#wmhOptSpeed')?.addEventListener('click', () => {
      this.optionsState.fastMode = !this.optionsState.fastMode;
      this.syncOptionsDialogButtons();
      this.cb.onToggleSpeed?.();
    });
    dlg.querySelector('#wmhOptGuide')?.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenGuide?.();
    });

    enableDialogLightDismiss(dlg);
    return dlg;
  }

  private syncOptionsDialogButtons(): void {
    if (!this.optionsDialog) return;
    const mBtn = this.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptMusic');
    const sBtn = this.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptSfx');
    const spBtn = this.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptSpeed');

    if (mBtn) {
      const on = !this.optionsState.musicMuted;
      mBtn.textContent = on ? '♫ Ligada' : '🔇 Desligada';
      mBtn.classList.toggle('on', on);
      mBtn.setAttribute('aria-pressed', String(on));
    }
    if (sBtn) {
      const on = !this.optionsState.muted;
      sBtn.textContent = on ? '🔊 Ligado' : '🔇 Mudo';
      sBtn.classList.toggle('on', on);
      sBtn.setAttribute('aria-pressed', String(on));
    }
    if (spBtn) {
      const fast = this.optionsState.fastMode;
      spBtn.textContent = fast ? '2× Rápido' : '1× Normal';
      spBtn.classList.toggle('on', fast);
      spBtn.setAttribute('aria-pressed', String(fast));
    }
  }
}
