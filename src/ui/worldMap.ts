import './worldMap.css';
import type { CampaignGraph, EquipRarity, HeroStatBonuses, RegionId, StageDef } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import {
  createDefaultCampaignGraph,
  OFFICIAL_STAGE_META,
  resolveOrderedCampaignStages,
  toRoman,
} from '../core/campaignGraph.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  EQUIPMENT,
  resolveEquipmentStats,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import {
  DEFAULT_STAGE_CLEAR_BONUS,
  ENEMY_DROP_TABLES,
  STAGE_CLEAR_BONUS_BY_ID,
} from '../data/drops.ts';
import { DEMO_EVOLUTION_LEVEL, getCardEquippedCount, findEquipmentOwner, isCampOpen } from '../core/progression.ts';
import { SHOP_OUTPOSTS, isShopOutpostUnlocked } from '../data/shops.ts';
import { isTowerUnlocked } from '../core/tower.ts';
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
  onOpenShop?: (outpostId?: string) => void;
  onStartTower?: () => void;
  onOpenCampaignFlow?: () => void;
  onOpenEditor?: (stageId?: string) => void;
  onOpenTitle?: () => void;
  onOpenGuide?: () => void;
  onOpenCodex?: () => void;
  onReplayPrologue?: () => void;
  onOpenSandbox?: () => void;
  onViewModeChange?: (mode: 'hub' | 'region') => void;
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

import {
  OFFICIAL_THUMBS_BY_ID,
  REGION_META,
  buildWorldMapOptionsDialog,
  populateWorldMapBagDialog,
  populateWorldMapCustomDialog,
  syncWorldMapOptionsDialogButtons,
  type MapDialogsHost,
  type RegionMeta,
} from './worldMap/mapDialogs.ts';

export class WorldMapUI implements MapDialogsHost {
  private hub: HTMLElement;
  private stageLayer: HTMLElement;
  public cb: WorldMapCallbacks;
  private selectedIdx = 0;
  private visible = false;

  private lastStages: StageDef[] = [];
  private lastEngine: TacticalEngine | null = null;
  private lastCustomFlags: boolean[] = [];
  private lastGraph: CampaignGraph | undefined;

  public optionsState: WorldMapOptionsState = {
    muted: false,
    musicMuted: false,
    fastMode: false,
  };

  private warnTimer: number | null = null;
  private bagDialog: HTMLDialogElement | null = null;
  private customDialog: HTMLDialogElement | null = null;
  public optionsDialog: HTMLDialogElement | null = null;

  // Bag minimalist UI state
  public bagTab: 'all' | 'equip' | 'card' = 'all';
  public bagKind: 'all' | 'weapon' | 'shield' | 'armor' = 'all';
  public bagSelectedKey: string | null = null;
  private docClickCleanup: (() => void) | null = null;
  private stageDrawerOpen = false;

  // Macro World Map Hub state
  private viewMode: 'hub' | 'region' = 'hub';
  private activeRegionId: RegionId = 'esgoto';
  private selectedHubRegion: RegionId = 'esgoto';
  private regionDrawerOpen = false;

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
    this.stageDrawerOpen = false;
    this.regionDrawerOpen = false;
    this.mapZoom = 1;
    this.mapPanX = 0;
    this.mapPanY = 0;
    this.docClickCleanup?.();
    this.docClickCleanup = null;
    this.closeAllDialogs();
    this.hub.classList.add('hidden');
  }

  getViewMode(): 'hub' | 'region' {
    return this.viewMode;
  }

  openHub(): void {
    this.viewMode = 'hub';
    this.stageDrawerOpen = false;
    this.regionDrawerOpen = false;
    this.mapZoom = 1;
    this.mapPanX = 0;
    this.mapPanY = 0;
    this.cb.onViewModeChange?.('hub');
    if (this.lastEngine && this.lastStages.length > 0) {
      this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
    }
  }

  openRegion(regionId: RegionId): void {
    this.activeRegionId = regionId;
    this.selectedHubRegion = regionId;
    this.viewMode = 'region';
    this.stageDrawerOpen = false;
    this.regionDrawerOpen = false;
    this.mapZoom = 1;
    this.mapPanX = 0;
    this.mapPanY = 0;
    this.cb.onViewModeChange?.('region');
    if (this.lastEngine && this.lastStages.length > 0) {
      this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
    }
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
    const activeEnemySpawns = activeStage.spawns.filter((s) => s.team === 'enemy');
    const activeEnemies = activeEnemySpawns.length;
    const activeBoss =
      activeEnemySpawns.find((s) => s.isBoss) ??
      activeEnemySpawns[0];
    const recLevel =
      activeEnemySpawns.length > 0
        ? Math.max(
            1,
            Math.round(
              activeEnemySpawns.reduce((sum, s) => sum + (s.lvl ?? 1), 0) /
                activeEnemySpawns.length
            )
          )
        : 1;
    const recPower = Math.max(
      120,
      activeEnemySpawns.reduce((sum, s) => sum + (s.lvl ?? 1) * 42 + (s.isBoss ? 110 : 35), 0)
    );
    const rankStars =
      activeRank === 'S' ? 3 : activeRank === 'A' ? 2 : activeDone || activeRank === 'B' ? 1 : 0;

    // Aggregate real reward preview from drops.ts
    const clearBonus = STAGE_CLEAR_BONUS_BY_ID[activeStage.id] ?? DEFAULT_STAGE_CLEAR_BONUS;
    let enemyGoldMin = 0;
    let enemyGoldMax = 0;
    const seenEquipDefs = new Set<string>();
    const rewardEquips: Array<{ icon: string; name: string; color: string; rarity: EquipRarity }> = [];
    let hasCardDrop = false;
    for (const sp of activeEnemySpawns) {
      const table = ENEMY_DROP_TABLES[sp.sprite];
      if (!table) continue;
      enemyGoldMin += table.goldMin;
      enemyGoldMax += table.goldMax;
      for (const entry of table.equipPool) {
        if (seenEquipDefs.has(entry.defId) || rewardEquips.length >= 4) continue;
        const eqDef = EQUIPMENT[entry.defId];
        if (!eqDef) continue;
        seenEquipDefs.add(entry.defId);
        const topRarity = entry.rarityWeights[entry.rarityWeights.length - 1]?.rarity ?? 'common';
        rewardEquips.push({
          icon: eqDef.icon,
          name: eqDef.name,
          color: EQUIP_RARITY_COLOR[topRarity] ?? '#d9b25e',
          rarity: topRarity,
        });
      }
      if (table.cardId) hasCardDrop = true;
    }
    const estGoldMin = clearBonus.baseGold + enemyGoldMin;
    const estGoldMax = clearBonus.baseGold + clearBonus.rankGold.S + enemyGoldMax;
    const goldRangeLabel = estGoldMax > estGoldMin ? `${estGoldMin}–${estGoldMax}` : `${estGoldMin}`;

    const heroIds = Object.keys(save.heroes);
    const avgLevel =
      heroIds.length > 0
        ? Math.round(
            heroIds.reduce((sum, hid) => sum + (save.heroes[hid]?.level ?? 1), 0) / heroIds.length
          )
        : 1;

    const canAnyEvolve = heroIds.some((hid) => engine.canEvolve(hid));
    const hasPendingPoints = heroIds.some((hid) => {
      const h = save.heroes[hid];
      if (!h) return false;
      return (h.statPoints ?? 0) > 0 || (h.skillPoints ?? 0) > 0 || engine.canEvolve(hid);
    });

    const stageIdxById = new Map<string, number>();
    stages.forEach((st, idx) => stageIdxById.set(st.id, idx));

    const getStageRegionId = (st: StageDef, nodeRegionId?: RegionId): RegionId =>
      nodeRegionId ?? st.regionId ?? OFFICIAL_STAGE_META[st.id]?.regionId ?? 'juno';

    const allMapNodes = orderedCampaign.map((entry) => {
      const idx = stageIdxById.get(entry.stage.id) ?? 0;
      const st = entry.stage;
      const unlocked = engine.isStageUnlocked(st.id);
      const done = save.completedStages.includes(st.id);
      const rank = save.bestRanks?.[st.id];
      const metaRegion = entry.node.region || OFFICIAL_STAGE_META[st.id]?.region || st.subtitle;
      const regionId = getStageRegionId(st, entry.node.regionId);
      const thumb =
        st.paintedBackdrop?.imageUrl ||
        OFFICIAL_THUMBS_BY_ID[st.id] ||
        './assets/bg/stage1-penhasco-clean.webp';
      return {
        idx,
        st,
        node: entry.node,
        regionId,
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

    const esgotoNodes = allMapNodes.filter((n) => n.regionId === 'esgoto');
    const junoNodes = allMapNodes.filter((n) => n.regionId === 'juno');
    const esgotoDone = esgotoNodes.filter((n) => n.done).length;
    const junoDone = junoNodes.filter((n) => n.done).length;
    const esgotoUnlocked = true;
    const junoUnlocked =
      save.completedStages.includes('esgoto-6-fosso-hidra') ||
      junoNodes.some((n) => n.unlocked || n.done) ||
      esgotoNodes.length === 0;

    // Regional nodes with per-region Roman numerals (I..VI for Esgoto, I..V for Juno)
    const regionNodesRaw =
      this.activeRegionId === 'esgoto' ? esgotoNodes : junoNodes;
    const mapNodes = regionNodesRaw.map((n, localIdx) => ({
      ...n,
      roman: toRoman(localIdx + 1),
    }));
    const nodeById = new Map(mapNodes.map((n) => [n.st.id, n]));

    const customStages = this.getCustomStages();
    const isHub = this.viewMode === 'hub';

    let routeSvg = '';
    if (isHub) {
      const e = REGION_META.esgoto;
      const j = REGION_META.juno;
      const mx = (e.hubX + j.hubX) / 2;
      const my = Math.min(e.hubY, j.hubY) + 4;
      routeSvg = `
        <path d="M ${e.hubX} ${e.hubY} Q ${mx} ${my} ${j.hubX} ${j.hubY}" class="wmh-route-shadow" />
        <path d="M ${e.hubX} ${e.hubY} Q ${mx} ${my} ${j.hubX} ${j.hubY}" class="wmh-route-line ${junoUnlocked ? 'lit' : 'locked'}" />
      `;
    } else {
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
      // Route spur to post-boss shop outpost (Ferreira Bruna) after Esgoto 6
      for (const op of SHOP_OUTPOSTS) {
        if (op.regionId !== this.activeRegionId || op.id !== 'shop-esgoto-2') continue;
        const fromNode = nodeById.get(op.unlockAfterStageId);
        if (!fromNode) continue;
        const lit = isShopOutpostUnlocked(save, op);
        routeSvg += `
          <path d="M ${fromNode.x} ${fromNode.y} L ${op.mapX} ${op.mapY}" class="wmh-route-shadow" />
          <path d="M ${fromNode.x} ${fromNode.y} L ${op.mapX} ${op.mapY}" class="wmh-route-line wmh-route-shop ${lit ? 'lit' : 'locked'}" />
        `;
      }
    }

    const activeLocalIdx = mapNodes.findIndex((n) => n.st.id === activeStage.id);
    const activeRegion =
      activeCampaignEntry?.node.region ||
      OFFICIAL_STAGE_META[activeStage.id]?.region ||
      activeStage.subtitle;
    const activeChapterCode = activeIsCustom
      ? 'CUSTOM'
      : `${REGION_META[getStageRegionId(activeStage, activeCampaignEntry?.node.regionId)].shortName.toUpperCase()} ${activeLocalIdx >= 0 ? toRoman(activeLocalIdx + 1) : (activeCampaignEntry?.roman ?? activeStage.number)}`;
    const activeMaxDeploy = Math.max(1, activeStage.maxDeploy ?? 3);

    const starsHtml = [0, 1, 2]
      .map(
        (i) =>
          `<span class="wmh-star ${i < rankStars ? 'on' : ''}" aria-hidden="true">${i < rankStars ? '★' : '☆'}</span>`
      )
      .join('');

    const rewardsHtml = `
      <div class="wmh-reward-tile gold" title="Ouro estimado na vitória">
        <span class="wmh-reward-ico">🪙</span>
        <span class="wmh-reward-tag">${escapeHtml(goldRangeLabel)}</span>
      </div>
      ${rewardEquips
        .map(
          (eq) => `
        <div class="wmh-reward-tile" style="--r-col:${escapeHtml(eq.color)}" title="${escapeHtml(eq.name)} (${escapeHtml(EQUIP_RARITY_LABEL[eq.rarity] ?? eq.rarity)})">
          <span class="wmh-reward-ico">${escapeHtml(eq.icon)}</span>
          <span class="wmh-reward-tag">Equip</span>
        </div>
      `
        )
        .join('')}
      ${
        hasCardDrop
          ? `<div class="wmh-reward-tile card" title="Chance de Carta de Monstro">
              <span class="wmh-reward-ico">🃏</span>
              <span class="wmh-reward-tag">Carta</span>
            </div>`
          : ''
      }
    `;

    const bgClass = isHub ? 'bg-hub' : this.activeRegionId === 'esgoto' ? 'bg-esgoto' : 'bg-juno';

    const hubNodesHtml = (['esgoto', 'juno'] as RegionId[])
      .map((rid) => {
        const meta = REGION_META[rid];
        const unlocked = rid === 'esgoto' ? esgotoUnlocked : junoUnlocked;
        const doneCount = rid === 'esgoto' ? esgotoDone : junoDone;
        const totalCount = rid === 'esgoto' ? esgotoNodes.length : junoNodes.length;
        const isSel = this.selectedHubRegion === rid;
        const showEvo = rid === 'juno' && (canAnyEvolve || (unlocked && avgLevel >= DEMO_EVOLUTION_LEVEL));
        return `
          <button
            type="button"
            class="wmh-region-node ${rid} ${isSel ? 'active' : ''} ${unlocked ? '' : 'locked'}"
            style="left:${meta.hubX}%;top:${meta.hubY}%"
            data-hub-region="${rid}"
            data-unlocked="${unlocked ? '1' : '0'}"
            title="${escapeHtml(meta.name)}"
            aria-label="${escapeHtml(meta.name)}${unlocked ? '' : ' — Conclua o Esgoto para liberar'}"
          >
            <div class="wmh-region-medallion">
              <img src="${escapeHtml(meta.mapThumb)}" alt="${escapeHtml(meta.name)}" />
              <span class="wmh-region-act">${escapeHtml(meta.actLabel)}</span>
              <span class="wmh-region-prog">${doneCount}/${totalCount}</span>
              ${unlocked ? '' : '<span class="wmh-region-lock" aria-hidden="true">🔒</span>'}
            </div>
            <div class="wmh-region-title-plate">
              <strong>${escapeHtml(meta.name)}</strong>
              <span>${escapeHtml(meta.levelRange)} • ${escapeHtml(meta.squadRange)}</span>
            </div>
            ${showEvo ? '<span class="wmh-evo-pill">★ Evolução Nvl 5</span>' : ''}
          </button>
        `;
      })
      .join('') +
      (() => {
        const towerUnlocked = isTowerUnlocked(save);
        const bestFloor = save.bestTowerFloor ?? 0;
        const progTxt = bestFloor > 0 ? `Andar ${bestFloor}` : 'Infinita';
        return `
          <button
            type="button"
            class="wmh-region-node tower ${towerUnlocked ? '' : 'locked'}"
            style="left:52%;top:72%"
            data-hub-tower="1"
            data-unlocked="${towerUnlocked ? '1' : '0'}"
            title="Torre de Ymir${towerUnlocked ? '' : ' — Conclua a campanha para liberar (ou use o Modo Teste)'}"
            aria-label="Torre de Ymir${towerUnlocked ? '' : ' — Bloqueada'}"
          >
            <div class="wmh-region-medallion tower">
              <img src="./assets/bg/intro-ymir.webp" alt="Torre de Ymir" />
              <span class="wmh-region-act tower">ENDLESS</span>
              <span class="wmh-region-prog">${escapeHtml(progTxt)}</span>
              ${towerUnlocked ? '' : '<span class="wmh-region-lock" aria-hidden="true">🔒</span>'}
            </div>
            <div class="wmh-region-title-plate tower">
              <strong>Torre de Ymir</strong>
              <span>Mini-Boss 3 • Boss 6 • Sem fim</span>
            </div>
          </button>
        `;
      })();

    const regionPinsHtml = mapNodes
      .map((n) => {
        const isSelected = n.idx === this.selectedIdx;
        const nStars =
          n.rank === 'S' ? 3 : n.rank === 'A' ? 2 : n.done || n.rank === 'B' ? 1 : 0;
        const miniStars = n.unlocked
          ? `<span class="wmh-node-stars" aria-hidden="true">${[0, 1, 2]
              .map((i) => `<i class="${i < nStars ? 'on' : ''}">★</i>`)
              .join('')}</span>`
          : '';
        const pinHtml = !n.unlocked
          ? '<span class="wmh-pin lock" aria-hidden="true">🔒</span>'
          : n.rank
          ? `<span class="wmh-pin ${escapeHtml(n.rank)}" title="Melhor Rank: ${escapeHtml(n.rank)}">${escapeHtml(n.rank)}</span>`
          : n.done
          ? '<span class="wmh-pin done" title="Concluída">✓</span>'
          : '';
        const bannerPin = isSelected && n.unlocked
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
            ${miniStars}
          </button>
        `;
      })
      .join('');

    const shopPinsHtml = SHOP_OUTPOSTS.filter((op) => op.regionId === this.activeRegionId)
      .map((op) => {
        const unlocked = isShopOutpostUnlocked(save, op);
        const lockPin = unlocked
          ? `<span class="wmh-shop-badge" aria-hidden="true">🏪</span>`
          : `<span class="wmh-pin lock" aria-hidden="true">🔒</span>`;
        const tip = unlocked
          ? `${op.name} — ${op.npcName} (Forja até ${EQUIP_RARITY_LABEL[op.maxForgeRarity]})`
          : `Conclua a fase anterior para liberar ${op.name}`;
        return `
          <button
            type="button"
            class="wmh-shop-node ${unlocked ? '' : 'locked'}"
            style="left:${op.mapX}%;top:${op.mapY}%"
            data-shop-outpost="${escapeHtml(op.id)}"
            data-unlocked="${unlocked ? '1' : '0'}"
            title="${escapeHtml(tip)}"
            aria-label="${escapeHtml(tip)}"
          >
            <div class="wmh-shop-ring">
              <img src="${escapeHtml(op.npcPortrait)}" alt="${escapeHtml(op.npcName)}" />
              ${lockPin}
            </div>
            <div class="wmh-shop-label">
              <span class="wmh-shop-tier">T${op.tier}</span>
              <span>${escapeHtml(op.npcName.split(' ').slice(-1)[0])}</span>
            </div>
          </button>
        `;
      })
      .join('');

    const selMeta = REGION_META[this.selectedHubRegion];
    const selRegionUnlocked = this.selectedHubRegion === 'esgoto' ? esgotoUnlocked : junoUnlocked;
    const selRegionDone = this.selectedHubRegion === 'esgoto' ? esgotoDone : junoDone;
    const selRegionTotal = this.selectedHubRegion === 'esgoto' ? esgotoNodes.length : junoNodes.length;

    const hubDrawerHtml =
      isHub && this.regionDrawerOpen
        ? `<aside class="wmh-drawer" aria-label="Detalhes da região ${escapeHtml(selMeta.name)}">
            <div class="wmh-drawer-head">
              <div class="wmh-drawer-kicker">
                <span>${escapeHtml(selMeta.actLabel)} • ${escapeHtml(selMeta.levelRange)}</span>
                <button id="wmDrawerCloseBtn" type="button" class="wmh-drawer-close" aria-label="Fechar painel">×</button>
              </div>
              <div class="wmh-drawer-title-row">
                <span class="wmh-drawer-emblem" aria-hidden="true">${selMeta.id === 'esgoto' ? '🐀' : '☁'}</span>
                <div class="wmh-drawer-title-meta">
                  <h2 class="wmh-drawer-title">${escapeHtml(selMeta.name)}</h2>
                  <div class="wmh-drawer-diff">
                    <span>Progresso <strong>${selRegionDone}/${selRegionTotal}</strong></span>
                    <span class="wmh-dot-sep">•</span>
                    <span>${escapeHtml(selMeta.squadRange)}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="wmh-drawer-body">
              <img class="wmh-region-thumb" src="${escapeHtml(selMeta.mapThumb)}" alt="${escapeHtml(selMeta.name)}" />
              <p class="wmh-region-desc">${escapeHtml(selMeta.desc)}</p>
              <div class="wmh-meta-chips">
                <span class="wmh-meta-chip">👥 ${escapeHtml(selMeta.squadRange)}</span>
                <span class="wmh-meta-chip">🗺 ${selRegionTotal} fases</span>
                ${selMeta.id === 'juno' ? `<span class="wmh-meta-chip evo">★ Evolução Nvl ${DEMO_EVOLUTION_LEVEL}</span>` : ''}
              </div>
            </div>
            <div class="wmh-drawer-foot">
              ${!selRegionUnlocked ? '<div class="wmh-drawer-lock">🔒 Conclua o Esgoto da Capital de Baixo para subir a Juno</div>' : ''}
              <button
                id="wmEnterRegionBtn"
                type="button"
                class="wmh-prep-btn juno-btn-gold"
                data-enter-region="${selMeta.id}"
                ${selRegionUnlocked ? '' : 'disabled title="Conclua as 6 fases do Esgoto para liberar"'}
              >
                🗺 EXPLORAR REGIÃO
              </button>
            </div>
          </aside>`
        : '';

    const stageDrawerHtml =
      !isHub && this.stageDrawerOpen
        ? `<aside class="wmh-drawer" aria-label="Detalhes da fase ${escapeHtml(activeDisplayName)}">
            <div class="wmh-drawer-head">
              <div class="wmh-drawer-kicker">
                <span>${escapeHtml(activeChapterCode)}${activeRegion ? ` • ${escapeHtml(activeRegion)}` : ''}</span>
                <button id="wmDrawerCloseBtn" type="button" class="wmh-drawer-close" aria-label="Fechar painel">×</button>
              </div>
              <div class="wmh-drawer-title-row">
                <span class="wmh-drawer-emblem" aria-hidden="true">⚔</span>
                <div class="wmh-drawer-title-meta">
                  <h2 class="wmh-drawer-title">${escapeHtml(activeDisplayName)}</h2>
                  <div class="wmh-drawer-diff">
                    <span>Nvl rec. <strong>${recLevel}</strong></span>
                    <span class="wmh-dot-sep">•</span>
                    <span>Poder <strong>${recPower}</strong></span>
                  </div>
                </div>
              </div>
            </div>

            <div class="wmh-drawer-stars">
              <span>Progresso</span>
              <div class="wmh-stars-row" aria-label="${rankStars} de 3 estrelas">
                ${starsHtml}
                ${activeRank ? `<b class="wmh-rank-badge ${escapeHtml(activeRank)}">${escapeHtml(activeRank)}</b>` : ''}
              </div>
            </div>

            <div class="wmh-drawer-body">
              <div class="wmh-meta-chips">
                <span class="wmh-meta-chip">👥 Até ${activeMaxDeploy} heróis</span>
                ${activeStage.id === 'esgoto-4-passarela' ? `<span class="wmh-meta-chip evo">★ Marco: Fragmento &amp; Evolução Nvl ${DEMO_EVOLUTION_LEVEL}</span>` : ''}
                ${canAnyEvolve && activeStage.regionId === 'juno' ? '<span class="wmh-meta-chip evo">★ Evolução pendente na Equipe!</span>' : ''}
              </div>
              <div class="wmh-cond-card win">
                <span class="wmh-cond-lbl">Vitória</span>
                <span class="wmh-cond-txt">Derrotar todos os inimigos (${activeEnemies})${activeBoss?.isBoss ? ` • ${escapeHtml(activeBoss.name)}` : ''}</span>
              </div>
              <div class="wmh-cond-card loss">
                <span class="wmh-cond-lbl">Derrota</span>
                <span class="wmh-cond-txt">Aliados derrotados ou passar de ${activeStage.turnLimit} turnos</span>
              </div>

              <div class="wmh-rewards-sec">
                <div class="wmh-rewards-lbl">Recompensas</div>
                <div class="wmh-rewards-grid">
                  ${rewardsHtml}
                </div>
              </div>
            </div>

            <div class="wmh-drawer-foot">
              ${!activeUnlocked ? '<div class="wmh-drawer-lock">🔒 Conclua a fase anterior para liberar</div>' : ''}
              <button
                id="wmPrepBattleBtn"
                type="button"
                class="wmh-prep-btn juno-btn-gold"
                ${activeUnlocked ? '' : 'disabled title="Conclua a fase anterior para liberar"'}
              >
                ⚔ INICIAR BATALHA
              </button>
            </div>
          </aside>`
        : '';

    this.stageLayer.innerHTML = `
      <div class="wmh-pan-surface" id="wmPanSurface">
        <div class="wmh-bg ${bgClass}" aria-hidden="true"></div>
        <div class="wmh-vignette" aria-hidden="true"></div>

        <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${routeSvg}
        </svg>

        <div class="wmh-nodes">
          ${isHub ? hubNodesHtml : `${regionPinsHtml}${shopPinsHtml}`}
        </div>
      </div>

      ${isHub ? '<div class="wmh-hub-hint">Selecione uma região para explorar • Duplo clique entra direto</div>' : ''}
      <div class="wmh-warn-banner" role="status" aria-live="polite"></div>

      <header class="wmh-top">
        <div class="wmh-top-left">
          <button
            id="wmTitleBtn"
            type="button"
            class="wmh-back-circle"
            title="${isHub ? 'Voltar para a Capa' : 'Voltar ao Mapa Geral'}"
            aria-label="${isHub ? 'Voltar para a Capa' : 'Voltar ao Mapa Geral'}"
          >←</button>
          ${
            isHub
              ? `<div class="wmh-brand-pill">
                   <strong>MAPA MUNDI</strong>
                   <span class="wmh-company-sub">Nvl ${avgLevel}${canAnyEvolve ? ' • ★' : ''}${(() => {
                     const totalDone = esgotoDone + junoDone;
                     const totalAll = esgotoNodes.length + junoNodes.length;
                     const rankSCount = Object.values(save.bestRanks ?? {}).filter((r) => r === 'S').length;
                     const endings = new Set([...(save.unlockedEndings ?? []), ...(save.demoEnding ? [save.demoEnding] : [])]).size;
                     const parts: string[] = [];
                     if (totalAll > 0) parts.push(`${totalDone}/${totalAll} Fases`);
                     if (rankSCount > 0) parts.push(`Rank S: ${rankSCount}`);
                     if (endings > 0) parts.push(`Finais ${endings}/2`);
                     return parts.length ? ` • ${parts.join(' • ')}` : '';
                   })()}</span>
                 </div>`
              : `<nav class="wmh-region-tabs" aria-label="Trocar região">
                   <button type="button" class="wmh-region-tab ${this.activeRegionId === 'esgoto' ? 'active' : ''}" data-switch-region="esgoto">
                     Esgoto (${esgotoDone}/${esgotoNodes.length})
                   </button>
                   <button type="button" class="wmh-region-tab ${this.activeRegionId === 'juno' ? 'active' : ''} ${junoUnlocked ? '' : 'locked'}" data-switch-region="juno" data-unlocked="${junoUnlocked ? '1' : '0'}">
                     ${junoUnlocked ? '' : '🔒 '}Juno (${junoDone}/${junoNodes.length})
                   </button>
                 </nav>`
          }
        </div>

        <div class="wmh-top-right">
          <div class="wmh-gold-bare" title="Ouro acumulado">
            <span aria-hidden="true">🪙</span>
            <strong>${save.gold}</strong>
          </div>
          ${(() => {
            const campOpen = isCampOpen(save);
            const showAttention = campOpen && hasPendingPoints;
            return `
              ${
                campOpen
                  ? `<button id="wmCampBtn" type="button" class="wmh-menu-btn attention" title="Acampamento aberto — preparar Equipe">
                       <span aria-hidden="true">🏕</span>
                       <span>Equipe</span>
                       ${showAttention ? '<span class="wmh-red-dot" aria-hidden="true"></span>' : ''}
                     </button>`
                  : ''
              }
              <button
                id="wmMenuBtn"
                type="button"
                class="wmh-menu-btn ${showAttention ? 'attention' : ''}"
                aria-haspopup="menu"
                aria-expanded="false"
                title="Abrir Menu"
              >
                <span aria-hidden="true">☰</span>
                <span>Menu</span>
                ${showAttention ? '<span class="wmh-red-dot" aria-hidden="true"></span>' : customStages.length > 0 ? '<span class="wmh-custom-dot" aria-hidden="true"></span>' : ''}
              </button>
            `;
          })()}
        </div>

        <div id="wmMenuDrop" class="wmh-menu-drop juno-scroll hidden" role="menu">
          ${
            isCampOpen(save)
              ? `<button id="wmSquadBtn" type="button" class="wmh-menu-item ${hasPendingPoints ? 'attention' : ''}" role="menuitem">
                   <span>⚔</span>
                   <span>Equipe${canAnyEvolve ? ' ★' : ''}</span>
                   ${hasPendingPoints ? '<span class="wmh-red-dot" aria-hidden="true"></span>' : ''}
                 </button>`
              : ''
          }
          <button id="wmBagBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>❖</span>
            <span>Baú</span>
          </button>
          <button id="wmCodexBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>📖</span>
            <span>Crônicas</span>
          </button>
          <button id="wmPrologueBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>🎬</span>
            <span>Rever Prólogo</span>
          </button>
          <button id="wmOptionsBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>♫</span>
            <span>Opções</span>
          </button>
          <button id="wmHelpBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>?</span>
            <span>Guia Tático</span>
          </button>
          <div class="wmh-menu-sep" role="separator"></div>
          <button id="wmFlowBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>◈</span>
            <span>Fluxograma</span>
          </button>
          <button id="wmEditorBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>🛠</span>
            <span>Editor</span>
          </button>
          <button id="wmCustomBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>🗺</span>
            <span>Custom</span>
            ${customStages.length > 0 ? '<span class="wmh-custom-dot" aria-hidden="true"></span>' : ''}
          </button>
          <button id="wmTestBtn" type="button" class="wmh-menu-item" role="menuitem">
            <span>🧪</span>
            <span>Teste (Sandbox)</span>
          </button>
        </div>
      </header>

      <div class="wmh-cam-controls" aria-label="Controles de zoom do mapa">
        <button id="wmZoomOutBtn" type="button" class="wmh-cam-btn" aria-label="Afastar mapa">−</button>
        <span id="wmZoomPct" class="wmh-zoom-pct">100%</span>
        <button id="wmZoomInBtn" type="button" class="wmh-cam-btn" aria-label="Aproximar mapa">+</button>
        <button id="wmZoomResetBtn" type="button" class="wmh-cam-btn reset" aria-label="Centralizar mapa">⟲</button>
      </div>

      ${hubDrawerHtml}${stageDrawerHtml}
    `;

    // Hub region node listeners
    let suppressNodeClick = false;
    this.stageLayer.querySelectorAll<HTMLButtonElement>('[data-hub-region]').forEach((btn) => {
      const rid = btn.dataset.hubRegion as RegionId;
      const unlocked = btn.dataset.unlocked === '1';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (suppressNodeClick) {
          suppressNodeClick = false;
          return;
        }
        this.selectedHubRegion = rid;
        this.regionDrawerOpen = true;
        if (this.lastEngine) {
          this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
        }
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua as 6 fases do Esgoto para liberar Juno');
        }
      });
      btn.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua as 6 fases do Esgoto para liberar Juno');
          return;
        }
        this.openRegion(rid);
      });
    });

    this.stageLayer.querySelector<HTMLButtonElement>('[data-hub-tower]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.currentTarget as HTMLButtonElement;
      const unlocked = btn.dataset.unlocked === '1';
      if (suppressNodeClick) {
        suppressNodeClick = false;
        return;
      }
      if (!unlocked) {
        this.showLockWarning('🔒 Conclua a campanha para liberar a Torre de Ymir (ou ative no Modo Teste)');
        return;
      }
      this.cb.onStartTower?.();
    });

    this.stageLayer.querySelector<HTMLButtonElement>('#wmEnterRegionBtn')?.addEventListener('click', (e) => {
      const rid = (e.currentTarget as HTMLButtonElement).dataset.enterRegion as RegionId | undefined;
      if (!rid) return;
      if (rid === 'juno' && !junoUnlocked) {
        this.showLockWarning('🔒 Conclua as 6 fases do Esgoto para liberar Juno');
        return;
      }
      this.openRegion(rid);
    });

    this.stageLayer.querySelectorAll<HTMLButtonElement>('[data-switch-region]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = btn.dataset.switchRegion as RegionId;
        if (rid === 'juno' && !junoUnlocked) {
          this.showLockWarning('🔒 Conclua as 6 fases do Esgoto para liberar Juno');
          return;
        }
        if (rid !== this.activeRegionId) {
          this.openRegion(rid);
        }
      });
    });

    // Stage Node listeners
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
        e.stopPropagation();
        if (suppressNodeClick) {
          e.preventDefault();
          suppressNodeClick = false;
          return;
        }
        if (!Number.isFinite(idx)) return;
        this.stageDrawerOpen = true;
        this.cb.onSelectStage(idx);
        if (this.lastEngine && this.lastStages.length > 0) {
          this.render(this.lastStages, idx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
        }
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        }
      });

      btn.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        if (!Number.isFinite(idx)) return;
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
          return;
        }
        this.cb.onStartStage(idx);
      });
    });

    this.stageLayer.querySelectorAll<HTMLButtonElement>('.wmh-shop-node').forEach((btn) => {
      const outpostId = btn.dataset.shopOutpost;
      const unlocked = btn.dataset.unlocked === '1';

      btn.addEventListener('mouseenter', () => {
        if (isTouchMode()) return;
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar este entreposto');
        }
      });

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (suppressNodeClick) {
          e.preventDefault();
          suppressNodeClick = false;
          return;
        }
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar este entreposto');
          return;
        }
        this.cb.onOpenShop?.(outpostId);
      });
    });

    // Camera strictly locked to the map image bounds (never zoom < 1, never pan outside image edges)
    const panSurface = this.stageLayer.querySelector<HTMLElement>('#wmPanSurface');
    const zoomResetBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomResetBtn');
    const zoomInBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomInBtn');
    const zoomOutBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomOutBtn');
    const zoomPctEl = this.stageLayer.querySelector<HTMLElement>('#wmZoomPct');
    const MAP_MIN_ZOOM = 1;
    const MAP_MAX_ZOOM = 2.2;
    const applyPanTransform = (): void => {
      if (!panSurface) return;
      this.mapZoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, this.mapZoom));
      const vw = this.stageLayer.clientWidth || window.innerWidth || 1;
      const vh = this.stageLayer.clientHeight || window.innerHeight || 1;
      const maxX = (vw * Math.max(0, this.mapZoom - 1)) / 2;
      const maxY = (vh * Math.max(0, this.mapZoom - 1)) / 2;
      this.mapPanX = Math.max(-maxX, Math.min(maxX, this.mapPanX));
      this.mapPanY = Math.max(-maxY, Math.min(maxY, this.mapPanY));
      const isDefault =
        Math.abs(this.mapZoom - 1) < 0.005 && Math.abs(this.mapPanX) < 1 && Math.abs(this.mapPanY) < 1;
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
      this.mapZoom = Math.max(MAP_MIN_ZOOM, +(this.mapZoom - 0.25).toFixed(2));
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
        } else if (activePts.size === 1 && this.mapZoom > 1.005) {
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

      // Clicking empty map surface closes the stage info drawer
      panSurface.addEventListener('click', (e) => {
        if (dragMoved || suppressNodeClick) return;
        const target = e.target as HTMLElement | null;
        if (target?.closest('.wmh-node') || target?.closest('.wmh-region-node')) return;
        if ((this.stageDrawerOpen || this.regionDrawerOpen) && this.lastEngine) {
          this.stageDrawerOpen = false;
          this.regionDrawerOpen = false;
          this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
        }
      });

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

    // Drawer close listener
    this.stageLayer.querySelector<HTMLButtonElement>('#wmDrawerCloseBtn')?.addEventListener('click', () => {
      this.stageDrawerOpen = false;
      this.regionDrawerOpen = false;
      if (this.lastEngine) {
        this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
      }
    });

    // Top bar & unified Menu listeners
    const wmMenuBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmMenuBtn');
    const wmMenuDrop = this.stageLayer.querySelector<HTMLElement>('#wmMenuDrop');
    this.docClickCleanup?.();
    this.docClickCleanup = null;
    const closeMenu = () => {
      wmMenuDrop?.classList.add('hidden');
      wmMenuBtn?.setAttribute('aria-expanded', 'false');
    };
    wmMenuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = wmMenuDrop?.classList.toggle('hidden') === false;
      wmMenuBtn.setAttribute('aria-expanded', String(open));
    });
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (wmMenuDrop && !wmMenuDrop.classList.contains('hidden')) {
        if (!wmMenuDrop.contains(target) && !wmMenuBtn?.contains(target)) {
          closeMenu();
        }
      }
    };
    document.addEventListener('click', onDocClick);
    this.docClickCleanup = () => document.removeEventListener('click', onDocClick);

    this.stageLayer.querySelector<HTMLButtonElement>('#wmCampBtn')?.addEventListener('click', () => {
      closeMenu();
      if (this.cb.onOpenSquad) this.cb.onOpenSquad();
      else this.cb.onOpenClasses?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmSquadBtn')?.addEventListener('click', () => {
      closeMenu();
      if (this.cb.onOpenSquad) this.cb.onOpenSquad();
      else this.cb.onOpenClasses?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmBagBtn')?.addEventListener('click', () => {
      closeMenu();
      this.openBagModal();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmOptionsBtn')?.addEventListener('click', () => {
      closeMenu();
      this.openOptionsModal();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmHelpBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onOpenGuide?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmFlowBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onOpenCampaignFlow?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmEditorBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onOpenEditor?.(activeStage.id);
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmCustomBtn')?.addEventListener('click', () => {
      closeMenu();
      this.openCustomModal();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmTestBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onOpenSandbox?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmCodexBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onOpenCodex?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmPrologueBtn')?.addEventListener('click', () => {
      closeMenu();
      this.cb.onReplayPrologue?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmTitleBtn')?.addEventListener('click', () => {
      closeMenu();
      if (this.viewMode === 'region') {
        this.openHub();
      } else {
        this.cb.onOpenTitle?.();
      }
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


  public populateBagDialog(dlg: HTMLDialogElement, engine: TacticalEngine): void {
    populateWorldMapBagDialog(this, dlg, engine);
  }

  private populateCustomDialog(
    dlg: HTMLDialogElement,
    customStages: Array<{ st: StageDef; idx: number }>
  ): void {
    populateWorldMapCustomDialog(this, dlg, customStages);
  }

  private buildOptionsDialog(): HTMLDialogElement {
    return buildWorldMapOptionsDialog(this);
  }

  public syncOptionsDialogButtons(): void {
    syncWorldMapOptionsDialogButtons(this);
  }
}
