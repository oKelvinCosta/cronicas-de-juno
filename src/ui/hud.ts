import type { HeroAIRole, ResolvedSkill, TileRef, Unit } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import { distM, getEffectiveKnockback, isTileBlocked, predictKnockback } from '../core/rules.ts';
import { CARDS } from '../data/cards.ts';
import { EQUIPMENT, EQUIP_RARITY_COLOR, EQUIP_RARITY_LABEL } from '../data/equipment.ts';
import { DEFAULT_HERO_AI_ROLES, canHeroEvolve, getNextTeamMilestoneLevel, isCampOpen } from '../core/progression.ts';
import { computeBattleRank } from '../core/ranks.ts';
import { PORTRAIT_URLS } from '../render/assets.ts';
import { cleanStageDisplayName } from './sharedStyles.ts';
import { attachSkillHoverTooltip, hideSkillTooltip, type SkillTooltipData } from './skillTooltip.ts';
import { isTouchMode } from '../platform/device.ts';
import { isLowQuality } from '../platform/quality.ts';

const AI_ROLE_META: Array<{ id: HeroAIRole; icon: string; label: string }> = [
  { id: 'aggressive', icon: '⚔', label: 'Agressivo — foco total em dano e finalizações' },
  { id: 'tactical', icon: '🎯', label: 'Tático — busca altitude, flanqueamento e abismo' },
  { id: 'guardian', icon: '🛡', label: 'Guardião — protege aliados e usa escudos' },
  { id: 'support', icon: '✚', label: 'Suporte — prioriza cura, buffs e distância segura' },
];

export interface HudCallbacks {
  onResetStage: () => void;
  onNextStage: () => void;
  onOpenSquadFromEnd: () => void;
  onOpenWorldMap: () => void;
  onExitWithoutSave?: () => void;
  onToggleAuto: () => void;
  onToggleRolePanel: () => void;
  onSetHeroAIRole: (heroId: string, role: HeroAIRole) => void;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onToggleSpeed: () => void;
  onToggleHelp: () => void;
  onToggleQuality?: () => void;
  onToggleFullscreen?: () => void;
  onCenterCam?: () => void;
  onZoom?: (delta: number) => void;
  onToggleHudCollapsed?: () => void;
  onConfirmPending?: () => void;
  onCancelPending?: () => void;
  onRotate: (dir: -1 | 1) => void;
  onToggleSkills: () => void;
  onSelectSkill: (skillId: string) => void;
  onTriggerUltimate: () => void;
  onConfirmUltimate: () => void;
  onCancelUltimate: () => void;
  onReturnOrPass: () => void;
  onPassTurn?: () => void;
  onSetFacing?: (screenDir: 'N' | 'E' | 'S' | 'W') => void;
}

export interface HudState {
  started: boolean;
  busy: boolean;
  autoMode: boolean;
  showRolePanel: boolean;
  muted: boolean;
  musicMuted: boolean;
  fastMode: boolean;
  mode: 'move' | 'skill';
  showSkills: boolean;
  selectedSkillId: string | null;
  pendingTargetTile: TileRef | null;
  hoverTile: TileRef | null;
  stageIndex: number;
  totalStages: number;
}

const TERRAIN_LABEL: Record<string, string> = {
  stone: 'Calcário',
  grass: 'Grama Dourada',
  sand: 'Lajota Antiga',
  water: 'Riacho (2 PM)',
  bridge: 'Ponte (1 PM)',
  abyss: 'Abismo',
};

function el<T extends HTMLElement = HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

export class GameHUD {
  private toastTimer: number | null = null;
  private lastCardUnitId: string | null = null;
  private lastCardHp = -1;
  private lastTargetUnitId: string | null = null;
  private lastTargetHp = -1;
  private lastTurnRibbonSig = '';
  private lastSkillMenuSig = '';
  private lastAutoRoleSig = '';
  private skillTooltipDisposers: Array<() => void> = [];
  private ultTooltipData: SkillTooltipData | null = null;
  private cb: HudCallbacks;

  constructor(callbacks: HudCallbacks) {
    this.cb = callbacks;
    el('openTreeEndBtn').onclick = () => this.cb.onOpenSquadFromEnd();
    el('openMapEndBtn').onclick = () => this.cb.onOpenWorldMap();
    el('restartBtn').onclick = () => this.cb.onResetStage();
    el('nextStageBtn').onclick = () => this.cb.onNextStage();

    const menuBtn = el('hudMenuBtn');
    const menuPopover = el('hudMenuPopover');
    const menuWrap = el('hudMenuWrap');

    menuBtn.onclick = (e) => {
      e.stopPropagation();
      const willOpen = menuPopover.classList.contains('hidden');
      menuPopover.classList.toggle('hidden', !willOpen);
      menuBtn.classList.toggle('open', willOpen);
      menuBtn.setAttribute('aria-expanded', String(willOpen));
    };

    el('menuResetBtn').onclick = () => {
      this.closeHudMenu();
      this.cb.onResetStage();
    };
    el('musicBtn').onclick = () => this.cb.onToggleMusic();
    el('muteBtn').onclick = () => this.cb.onToggleMute();
    el('autoRolesBtn').onclick = () => {
      this.closeHudMenu();
      this.cb.onToggleRolePanel();
    };
    el('helpBtn').onclick = () => {
      this.closeHudMenu();
      this.cb.onToggleHelp();
    };
    const qualityBtn = document.getElementById('qualityBtn');
    if (qualityBtn) qualityBtn.onclick = () => this.cb.onToggleQuality?.();
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    if (fullscreenBtn) {
      fullscreenBtn.onclick = () => {
        this.closeHudMenu();
        this.cb.onToggleFullscreen?.();
      };
    }
    const centerCamBtn = document.getElementById('centerCamBtn');
    if (centerCamBtn) centerCamBtn.onclick = () => this.cb.onCenterCam?.();
    const zoomInBtn = document.getElementById('zoomInBtn');
    if (zoomInBtn) zoomInBtn.onclick = () => this.cb.onZoom?.(0.2);
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    if (zoomOutBtn) zoomOutBtn.onclick = () => this.cb.onZoom?.(-0.18);
    const toggleHudBtn = document.getElementById('toggleHudBtn');
    if (toggleHudBtn) toggleHudBtn.onclick = () => this.cb.onToggleHudCollapsed?.();
    const tcbConfirm = document.getElementById('touchConfirmBtn');
    if (tcbConfirm) tcbConfirm.onclick = () => this.cb.onConfirmPending?.();
    const tcbCancel = document.getElementById('touchCancelBtn');
    if (tcbCancel) tcbCancel.onclick = () => this.cb.onCancelPending?.();
    el('menuMapBtn').onclick = () => {
      this.closeHudMenu();
      this.cb.onOpenWorldMap();
    };
    const exitNoSaveBtn = document.getElementById('menuExitNoSaveBtn');
    if (exitNoSaveBtn) {
      exitNoSaveBtn.onclick = () => {
        this.closeHudMenu();
        this.cb.onExitWithoutSave?.();
      };
    }

    el('autoBtn').onclick = () => this.cb.onToggleAuto();
    el('autoRoleCloseBtn').onclick = () => this.cb.onToggleRolePanel();
    el('speedBtn').onclick = () => this.cb.onToggleSpeed();
    el('rotLeftBtn').onclick = () => this.cb.onRotate(-1);
    el('rotRightBtn').onclick = () => this.cb.onRotate(1);
    el('actionBtn').onclick = () => this.cb.onToggleSkills();
    el('ultBtn').onclick = () => this.cb.onTriggerUltimate();
    el('ultConfirmBtn').onclick = () => this.cb.onConfirmUltimate();
    el('ultCancelBtn').onclick = () => this.cb.onCancelUltimate();
    const facingPad = this.createFacingPad();
    const bindHoldFacing = (btn: HTMLElement, isPassAction: () => boolean, normalClick: () => void) => {
      let timer: number | null = null;
      let openedByHold = false;
      const cancelHold = () => {
        if (timer !== null) {
          window.clearTimeout(timer);
          timer = null;
        }
      };
      btn.addEventListener('pointerdown', (e) => {
        if ((e as PointerEvent).button === 2) return;
        if (!isPassAction() || (btn as HTMLButtonElement).disabled) return;
        openedByHold = false;
        cancelHold();
        timer = window.setTimeout(() => {
          timer = null;
          openedByHold = true;
          this.openFacingPad(facingPad, btn);
        }, 320);
      });
      btn.addEventListener('pointerup', cancelHold);
      btn.addEventListener('pointerleave', cancelHold);
      btn.addEventListener('pointercancel', cancelHold);
      btn.addEventListener('contextmenu', (e) => {
        if (isPassAction() && !(btn as HTMLButtonElement).disabled) {
          e.preventDefault();
          openedByHold = true;
          this.openFacingPad(facingPad, btn);
        }
      });
      btn.onclick = () => {
        if (openedByHold) {
          openedByHold = false;
          return;
        }
        facingPad.classList.add('hidden');
        normalClick();
      };
    };

    const returnBtnEl = el('returnBtn');
    bindHoldFacing(
      returnBtnEl,
      () => el('returnLabel').textContent === 'Passar',
      () => this.cb.onReturnOrPass()
    );
    const passBtn = document.getElementById('passBtn');
    if (passBtn) {
      bindHoldFacing(
        passBtn,
        () => true,
        () => this.cb.onPassTurn?.()
      );
    }
    attachSkillHoverTooltip(el('ultBtn'), () => this.ultTooltipData, 1000);

    document.addEventListener('click', (e) => {
      const target = e.target as Node;
      if (!menuPopover.classList.contains('hidden')) {
        if (!menuWrap.contains(target)) this.closeHudMenu();
      }
      if (!facingPad.classList.contains('hidden')) {
        if (!facingPad.contains(target) && !returnBtnEl.contains(target) && (!passBtn || !passBtn.contains(target))) {
          facingPad.classList.add('hidden');
        }
      }
    });
    window.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && !facingPad.classList.contains('hidden')) {
          facingPad.classList.add('hidden');
          e.stopPropagation();
          return;
        }
        if (e.key === 'Escape' && !menuPopover.classList.contains('hidden')) {
          e.preventDefault();
          e.stopPropagation();
          this.closeHudMenu();
        }
      },
      true
    );
  }

  private closeHudMenu(): void {
    const menuPopover = document.getElementById('hudMenuPopover');
    const menuBtn = document.getElementById('hudMenuBtn');
    menuPopover?.classList.add('hidden');
    menuBtn?.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }

  updateTitlePointsBadge(engine: TacticalEngine): void {
    const endBadge = document.getElementById('endPtsBadge');
    if (!endBadge) return;
    const totalPts = Object.values(engine.save.heroes).reduce(
      (acc, h) => acc + h.skillPoints + (h.statPoints ?? 0),
      0
    );
    if (totalPts > 0) {
      endBadge.textContent = `${totalPts} pts`;
      endBadge.classList.remove('hidden');
    } else {
      endBadge.classList.add('hidden');
    }
  }

  private createFacingPad(): HTMLElement {
    const existing = document.getElementById('junoFacingPad');
    if (existing) existing.remove();
    const pad = document.createElement('div');
    pad.id = 'junoFacingPad';
    pad.className = 'juno-facing-pad hidden';
    pad.setAttribute('role', 'group');
    pad.setAttribute('aria-label', 'Escolher direção do personagem');
    const dirs: Array<{ id: 'W' | 'N' | 'S' | 'E'; icon: string; label: string }> = [
      { id: 'W', icon: '↖', label: 'Noroeste' },
      { id: 'N', icon: '↗', label: 'Nordeste' },
      { id: 'S', icon: '↙', label: 'Sudoeste' },
      { id: 'E', icon: '↘', label: 'Sudeste' },
    ];
    for (const d of dirs) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `juno-facing-btn dir-${d.id.toLowerCase()}`;
      b.textContent = d.icon;
      b.title = `Virar para ${d.label}`;
      b.setAttribute('aria-label', `Virar para ${d.label}`);
      b.onclick = (e) => {
        e.stopPropagation();
        this.cb.onSetFacing?.(d.id);
        pad.classList.add('hidden');
      };
      pad.appendChild(b);
    }
    document.body.appendChild(pad);
    return pad;
  }

  private openFacingPad(pad: HTMLElement, anchor: HTMLElement): void {
    const r = anchor.getBoundingClientRect();
    pad.classList.remove('hidden');
    const padW = 104;
    const padH = 92;
    const left = Math.max(8, Math.min(window.innerWidth - padW - 8, r.left + r.width / 2 - padW / 2));
    const top = Math.max(8, r.top - padH - 10);
    pad.style.left = `${Math.round(left)}px`;
    pad.style.top = `${Math.round(top)}px`;
  }

  setDialogueHidden(hidden: boolean): void {
    document.body.classList.toggle('dialogue-active', hidden);
  }

  hideTargetHUD(): void {
    const box = document.getElementById('targetHud');
    if (box) {
      box.classList.add('hidden');
      box.classList.remove('preview-docked');
    }
    this.lastTargetUnitId = null;
    this.lastTargetHp = -1;
  }

  showBattleHUD(visible: boolean): void {
    el('topLeftHud').classList.toggle('hidden', !visible);
    el('turnRibbon').classList.toggle('hidden', !visible);
    el('bottomLeftHud').classList.toggle('hidden', !visible);
    el('bottomRightHud').classList.toggle('hidden', !visible);
    if (!visible) {
      this.closeHudMenu();
      this.clearSkillMenuTooltips();
      this.ultTooltipData = null;
      this.lastTurnRibbonSig = '';
      this.lastSkillMenuSig = '';
      this.lastAutoRoleSig = '';
      this.lastCardUnitId = null;
      this.lastCardHp = -1;
      hideSkillTooltip();
      el('skillMenu').classList.add('hidden');
      el('skillMenu').innerHTML = '';
      el('ultConfirmBar').classList.add('hidden');
      document.getElementById('touchConfirmBar')?.classList.add('hidden');
      document.body.classList.remove('hud-collapsed');
      document.getElementById('toggleHudBtn')?.classList.remove('active');
      el('autoRolePanel').classList.add('hidden');
      this.hideTargetHUD();
    }
  }

  renderAutoRolePanel(engine: TacticalEngine, ui: HudState): void {
    const panel = el('autoRolePanel');
    if (!ui.started || !ui.showRolePanel) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    const heroIds = Object.keys(engine.save.heroes ?? {});
    const rolesSig = heroIds
      .map((hid) => {
        const cls = engine.getHeroClass(hid);
        const curRole: HeroAIRole =
          engine.save.heroes[hid]?.aiRole ?? DEFAULT_HERO_AI_ROLES[hid] ?? 'tactical';
        return `${hid}:${cls.portrait}:${cls.shortName}:${curRole}`;
      })
      .join('|');
    if (rolesSig === this.lastAutoRoleSig) return;
    this.lastAutoRoleSig = rolesSig;

    const box = el('autoRoleRows');
    box.innerHTML = '';
    for (const hid of heroIds) {
      const cls = engine.getHeroClass(hid);
      const curRole: HeroAIRole =
        engine.save.heroes[hid]?.aiRole ?? DEFAULT_HERO_AI_ROLES[hid] ?? 'tactical';
      const row = document.createElement('div');
      row.className = 'ar-row';
      row.innerHTML = `
        <div class="ar-hero">
          <img src="${PORTRAIT_URLS[cls.portrait]}" alt="${cls.name}" />
          <span>${cls.shortName}</span>
        </div>
        <div class="ar-roles"></div>
      `;
      const rolesBox = row.querySelector('.ar-roles') as HTMLElement;
      for (const r of AI_ROLE_META) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `ar-chip ${curRole === r.id ? 'active' : ''}`;
        btn.textContent = r.icon;
        btn.title = r.label;
        btn.onclick = () => this.cb.onSetHeroAIRole(hid, r.id);
        rolesBox.appendChild(btn);
      }
      box.appendChild(row);
    }
  }

  hideEndModal(): void {
    hideSkillTooltip();
    el('endModal').classList.add('hidden');
  }

  showEndModal(engine: TacticalEngine, stageIdx: number, totalStages: number, isCustom = false): void {
    hideSkillTooltip();
    el('ultConfirmBar').classList.add('hidden');
    const win = engine.state.winner === 'hero';
    const endId = engine.save.demoEnding;
    el('endIcon').textContent = win ? '🏆' : '💀';
    el('endTitle').textContent = win
      ? stageIdx + 1 >= totalStages && !isCustom && endId
        ? endId === 'pillars'
          ? 'Final A — Os Novos Pilares'
          : 'Final B — A Queda das Correntes'
        : 'Vitória!'
      : `Derrota — ${engine.state.stage.name}`;
    el('endSubtitle').textContent = win
      ? isCustom
        ? `Fase customizada "${engine.state.stage.name}" concluída!`
        : stageIdx + 1 < totalStages
        ? `Fase ${stageIdx + 1} concluída! Distribua pontos antes do próximo confronto.`
        : endId === 'pillars'
        ? 'Skadiheim foi estabilizada. Agora o esquadrão parte como armas vivas da ordem arcana.'
        : endId === 'chains'
        ? 'O selo caiu! Foragidos do céu e da Coroa, os cinco rumam ao continente.'
        : 'Você alcançou o coração de Skadiheim e concluiu a demo!'
      : 'Use altitude, pontes, barris explosivos e o abismo a seu favor.';
    el('statTurns').textContent = String(engine.state.turnNumber);
    el('statFalls').textContent = String(engine.state.fallKills);
    el('statColl').textContent = String(engine.state.collisionDamageTotal);
    el('statBarrels').textContent = String(engine.state.barrelExplosions);

    // Battle Rank medal (S / A / B) + New Record detection
    const rankRes = computeBattleRank(engine.state);
    const rankOrder: Record<'B' | 'A' | 'S', number> = { B: 1, A: 2, S: 3 };
    const prevRank = engine.state.previousBestRank ?? null;
    const isNewRecord = win && (!prevRank || rankOrder[rankRes.rank] > rankOrder[prevRank]);
    const rankWrap = el('endRankWrap');
    const newRecBadge = document.getElementById('endNewRecordBadge');
    if (win) {
      rankWrap.classList.remove('hidden');
      const medal = el('endRankMedal');
      medal.textContent = rankRes.rank;
      medal.className = `rank-medal ${rankRes.rank}`;
      el('endRankLabel').textContent = rankRes.label;
      if (newRecBadge) newRecBadge.classList.toggle('hidden', !isNewRecord);
      const bBox = el('endRankBadges');
      bBox.innerHTML = '';
      for (const h of rankRes.highlights) {
        const sp = document.createElement('span');
        sp.className = 'rank-badge';
        sp.textContent = h;
        bBox.appendChild(sp);
      }
    } else {
      rankWrap.classList.add('hidden');
      if (newRecBadge) newRecBadge.classList.add('hidden');
    }

    // MVP da Batalha card
    const mvpWrap = document.getElementById('endMvpWrap');
    if (mvpWrap) {
      const mvp = engine.getBattleMvp();
      if (win && mvp) {
        const img = document.getElementById('endMvpPortrait') as HTMLImageElement | null;
        if (img) {
          img.src = PORTRAIT_URLS[mvp.sprite];
          img.alt = mvp.name;
        }
        el('endMvpName').textContent = mvp.name;
        const parts: string[] = [];
        if (mvp.kills > 0) parts.push(`${mvp.kills} abate${mvp.kills === 1 ? '' : 's'}`);
        if (mvp.damage > 0) parts.push(`${mvp.damage} dano total`);
        el('endMvpStats').textContent = parts.join(' • ');
        mvpWrap.classList.remove('hidden');
      } else {
        mvpWrap.classList.add('hidden');
      }
    }

    // Camp Window / Evolution / Defeat Regroup callout
    const campOpen = isCampOpen(engine.save);
    const openTreeBtn = document.getElementById('openTreeEndBtn') as HTMLButtonElement | null;
    const btnLabelSpan = openTreeBtn?.querySelector('span:first-child');
    if (openTreeBtn) {
      const showBtn = (win && campOpen) || !win;
      openTreeBtn.classList.toggle('hidden', !showBtn);
      openTreeBtn.disabled = !showBtn;
      if (btnLabelSpan) {
        btnLabelSpan.textContent = win ? '🏕 Acampamento • Equipe & Build' : '🏕 Reagrupar & Ajustar Build';
      }
      if (!win) {
        document.getElementById('endPtsBadge')?.classList.add('hidden');
      }
    }

    const evolHint = document.getElementById('endEvolHint');
    if (evolHint) {
      const heroEntries = Object.entries(engine.save.heroes);
      const evolReadyIds = heroEntries.filter(([id]) => canHeroEvolve(engine.save, id));
      if (win && evolReadyIds.length > 0) {
        evolHint.textContent =
          evolReadyIds.length === 1
            ? '✨ 1 herói atingiu o Nível 5 e pode EVOLUIR de classe!'
            : `✨ ${evolReadyIds.length} heróis podem EVOLUIR de classe na Equipe!`;
        evolHint.classList.remove('hidden');
      } else if (win && campOpen) {
        evolHint.textContent =
          '🏕 Acampamento aberto! Ajuste atributos, skills, equipamentos e visite o Entreposto até a próxima luta.';
        evolHint.classList.remove('hidden');
      } else if (win && !campOpen && heroEntries.length > 0) {
        const nextMs = getNextTeamMilestoneLevel(engine.save);
        evolHint.textContent = `🔒 Próximo Acampamento de build no Marco (Nvl ${nextMs}) ou próximo Entreposto.`;
        evolHint.classList.remove('hidden');
      } else if (!win) {
        evolHint.textContent =
          '💀 Derrota não concede XP nem espólios. Use "Reagrupar" se precisar ajustar sua build.';
        evolHint.classList.remove('hidden');
      } else {
        evolHint.classList.add('hidden');
      }
    }

    // XP gained summary per hero (strictly 0 XP on defeat)
    const xpBox = el('xpSummaryList');
    xpBox.innerHTML = '';
    if (!win) {
      const row = document.createElement('div');
      row.className = 'xp-row';
      row.innerHTML = `
        <div class="xp-row-meta">
          <div class="xp-row-name">Sem ganho de XP na derrota</div>
          <div class="xp-row-gain">+0 XP • Nenhum espólio obtido</div>
        </div>
      `;
      xpBox.appendChild(row);
    } else {
      for (const s of engine.getBattleXpSummaries()) {
        const row = document.createElement('div');
        row.className = 'xp-row';
        row.innerHTML = `
          <img src="${PORTRAIT_URLS[s.sprite]}" alt="${s.name}" />
          <div class="xp-row-meta">
            <div class="xp-row-name">${s.name} <span>Nvl ${s.newLevel}</span></div>
            <div class="xp-row-gain">+${s.xpGained} XP ${
              s.skillPointsEarned > 0
                ? `<strong class="lvl-pill">★ MARCO! +${s.skillPointsEarned} SP</strong>`
                : s.levelsGained > 0
                ? `<strong class="lvl-pill">↑ +${s.levelsGained} Nvl</strong>`
                : ''
            }</div>
          </div>
        `;
        xpBox.appendChild(row);
      }
    }

    // Victory Loot Summary (Gold, Equipment & Cards)
    const lootBox = el('lootSummaryList');
    lootBox.innerHTML = '';
    if (win) {
      const loot = engine.getLastBattleLoot();
      const hasDrops = loot.gold > 0 || loot.equipment.length > 0 || loot.cards.length > 0;
      if (hasDrops) {
        const head = document.createElement('div');
        head.className = 'loot-head';
        head.innerHTML = `
          <span>Espólios da Vitória</span>
          ${loot.gold > 0 ? `<span class="loot-gold-pill">🪙 +${loot.gold} Ouro</span>` : ''}
        `;
        lootBox.appendChild(head);

        if (loot.equipment.length > 0 || loot.cards.length > 0) {
          const itemsWrap = document.createElement('div');
          itemsWrap.className = 'loot-items';
          for (const eq of loot.equipment) {
            const def = EQUIPMENT[eq.defId];
            const color = EQUIP_RARITY_COLOR[eq.rarity];
            const rarityLabel = EQUIP_RARITY_LABEL[eq.rarity];
            const chip = document.createElement('span');
            chip.className = 'loot-chip';
            chip.style.setProperty('--loot-col', color);
            chip.innerHTML = `<span>${def ? `${def.icon} ${def.name}` : eq.defId}</span><span class="loot-chip-rarity">(${rarityLabel})</span>`;
            itemsWrap.appendChild(chip);
          }
          for (const cid of loot.cards) {
            const card = CARDS[cid];
            const chip = document.createElement('span');
            chip.className = 'loot-chip';
            chip.style.setProperty('--loot-col', card?.accent ?? '#e9d5ff');
            chip.innerHTML = `<span>🃏 ${card ? card.name : cid}</span>`;
            itemsWrap.appendChild(chip);
          }
          lootBox.appendChild(itemsWrap);
        }
        lootBox.classList.remove('hidden');
      } else {
        lootBox.classList.add('hidden');
      }
    } else {
      lootBox.classList.add('hidden');
    }

    this.updateTitlePointsBadge(engine);
    const nextBtn = el<HTMLButtonElement>('nextStageBtn');
    const towerFloor = engine.state.towerFloor;
    if (towerFloor) {
      const restNote = towerFloor % 3 === 0 ? ' (Cura + Loja)' : '';
      nextBtn.textContent = `Andar ${towerFloor + 1}${restNote} ▶`;
      nextBtn.classList.toggle('hidden', !win);
    } else {
      nextBtn.textContent = 'Próxima Fase ▶';
      const graphNext = engine.campaignGraph?.nodes.find((n) => n.stageId === engine.state.stage.id)?.nextIds ?? [];
      const hasNext = engine.campaignGraph ? graphNext.length > 0 : stageIdx + 1 < totalStages;
      nextBtn.classList.toggle('hidden', !(win && !isCustom && hasNext));
    }
    el('endModal').classList.remove('hidden');
  }

  toast(msg: string, ms = 2100): void {
    const box = el('combatToast');
    box.textContent = msg;
    box.classList.remove('hidden');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => box.classList.add('hidden'), ms);
  }

  update(engine: TacticalEngine, ui: HudState): void {
    if (!ui.started) return;

    el('turnNum').textContent = `${String(engine.state.turnNumber).padStart(2, '0')}/${engine.state.stage.turnLimit}`;
    const cleanStageName = cleanStageDisplayName(engine.state.stage.name);
    el('stageBadge').textContent =
      engine.state.stage.number === 99
        ? `★ ${cleanStageName || engine.state.stage.name}`
        : cleanStageName || `Fase ${ui.stageIndex + 1}`;
    el('autoLabel').textContent = ui.autoMode ? 'Auto' : 'Manual';
    el('autoBtn').classList.toggle('auto-on', ui.autoMode);
    this.renderAutoRolePanel(engine, ui);

    el('musicIcon').textContent = ui.musicMuted ? '🔇' : '♫';
    const musicState = el('musicState');
    musicState.textContent = ui.musicMuted ? 'Mutada' : 'Ligada';
    musicState.classList.toggle('muted', ui.musicMuted);

    el('muteIcon').textContent = ui.muted ? '🔇' : '🔊';
    const muteState = el('muteState');
    muteState.textContent = ui.muted ? 'Mudo' : 'Ligado';
    muteState.classList.toggle('muted', ui.muted);

    el('speedBtn').textContent = ui.fastMode ? '2×' : '1×';
    el('speedBtn').classList.toggle('speed-on', ui.fastMode);

    const qState = document.getElementById('qualityState');
    if (qState) {
      const low = isLowQuality();
      qState.textContent = low ? 'Leve' : 'Alta';
      qState.classList.toggle('muted', low);
    }

    const isPainted = Boolean(engine.state.stage.paintedBackdrop);
    const rotLeftBtn = el<HTMLButtonElement>('rotLeftBtn');
    const rotRightBtn = el<HTMLButtonElement>('rotRightBtn');
    rotLeftBtn.classList.toggle('hidden', isPainted);
    rotRightBtn.classList.toggle('hidden', isPainted);
    rotLeftBtn.disabled = isPainted;
    rotRightBtn.disabled = isPainted;

    this.updateTileInfo(engine, ui);

    // Turn order CT ribbon (cached signature avoids destroying portraits on unrelated updates)
    const ribbon = el('turnRibbon');
    const turnUnits = engine.getTurnRibbon(6);
    const castByUnit = new Map<string, string>();
    for (const c of engine.state.pendingCasts ?? []) {
      castByUnit.set(c.casterId, c.skillName);
    }
    const ribbonSig = turnUnits
      .map((u, i) => `${u.id}:${u.sprite}:${i === 0 ? 1 : 0}:${castByUnit.has(u.id) ? 1 : 0}:${u.immuneToRingout ? 1 : 0}:${u.providesCover ? 1 : 0}`)
      .join('|');
    if (ribbonSig !== this.lastTurnRibbonSig) {
      this.lastTurnRibbonSig = ribbonSig;
      ribbon.innerHTML = '';
      turnUnits.forEach((u, i) => {
        const chip = document.createElement('div');
        const castName = castByUnit.get(u.id);
        chip.className = `ct-chip ${u.team} ${i === 0 ? 'active' : ''}${castName ? ' casting' : ''}`;
        const extras: string[] = [];
        if (castName) extras.push(`Conjurando ${castName}!`);
        if (u.immuneToRingout) extras.push('Imune ao abismo');
        if (u.providesCover) extras.push('Cobertura móvel');
        chip.title = `${u.name} (Vel ${u.spd})${extras.length ? ` • ${extras.join(' • ')}` : ''}`;
        const badge = castName ? '⏳' : u.immuneToRingout ? '🪽' : u.providesCover ? '🛡' : '';
        chip.innerHTML = `<img src="${PORTRAIT_URLS[u.sprite]}" alt="${u.name}" />${badge ? `<span class="ct-badge${castName ? ' cast' : ''}">${badge}</span>` : ''}`;
        ribbon.appendChild(chip);
      });
    }

    const act = engine.getActive();
    if (!act) return;

    const portrait = el<HTMLImageElement>('cardPortrait');
    portrait.src = PORTRAIT_URLS[act.sprite];
    portrait.alt = act.name;
    el('cardEmblem').style.background = act.emblemBg;
    el('cardEmblemIcon').textContent = act.emblem;
    const formTag = act.classId === 'druid'
      ? (act.druidForm === 'wolf' ? ' • 🐺 Lobo' : act.druidForm === 'bear' ? ' • 🐻 Urso' : ' • 🌿')
      : act.classId === 'draco'
      ? (act.druidForm === 'draco' ? ' • 🪽 Draco Voador' : ' • 🔥')
      : '';
    el('cardName').textContent = `${act.name}${formTag}`;
    el('cardLvl').textContent = `Nvl ${act.lvl}`;
    el('cardHpText').textContent = `${act.hp}/${act.maxHp}`;
    el('cardShieldText').textContent = act.statuses.shield > 0 ? `+${act.statuses.shield}` : '';
    el('cardPmText').textContent = `PM ${act.pm} • Salto ${act.jump}`;
    const hpPct = Math.max(0, (act.hp / act.maxHp) * 100);
    el('cardHpBar').style.width = `${hpPct}%`;
    const ghostBar = el('cardHpGhost');
    if (this.lastCardUnitId !== act.id) {
      ghostBar.style.transition = 'none';
      ghostBar.style.width = `${hpPct}%`;
      void ghostBar.offsetWidth;
      ghostBar.style.transition = '';
    } else {
      ghostBar.style.width = `${hpPct}%`;
      if (act.hp < this.lastCardHp) {
        const card = document.querySelector('.unit-card');
        if (card) {
          card.classList.remove('hud-shake');
          void (card as HTMLElement).offsetWidth;
          card.classList.add('hud-shake');
        }
      }
    }
    this.lastCardUnitId = act.id;
    this.lastCardHp = act.hp;
    el('cardShieldBar').style.width = `${Math.min(100, (act.statuses.shield / act.maxHp) * 100)}%`;
    this.renderStatusRow(el('cardStatusRow'), act);

    const paBox = el('cardPaDiamonds');
    paBox.innerHTML = '';
    for (let i = 0; i < act.maxPa; i++) {
      const d = document.createElement('span');
      d.className = `pa-gem ${i < act.pa ? 'on' : ''}`;
      paBox.appendChild(d);
    }

    const isHero = act.team === 'hero' && !ui.busy && !ui.autoMode && !engine.state.ended;
    const canUndo = isHero && engine.canUndoMove() && ui.mode === 'move' && !ui.showSkills;
    el<HTMLButtonElement>('actionBtn').disabled = !isHero;
    el<HTMLButtonElement>('actionBtn').classList.toggle('active', isHero && (ui.showSkills || ui.mode === 'skill'));

    // Juno Fury & Ultimate diamond button (shown only for Tier 2 heroes with ultimateId)
    const fury = Math.max(0, Math.min(100, Math.round(engine.getFury())));
    const ultBtn = el<HTMLButtonElement>('ultBtn');
    const ultSkill = engine.getActiveUltimate();
    const hasUltimate = act.team === 'hero' && Boolean(ultSkill);
    ultBtn.classList.toggle('hidden', !hasUltimate);
    if (hasUltimate && ultSkill) {
      const ultReady = isHero && fury >= 100;
      ultBtn.style.setProperty('--fury', `${fury}%`);
      ultBtn.classList.toggle('ready', ultReady);
      ultBtn.classList.toggle('enemy-wait', !isHero && !ultReady);
      ultBtn.disabled = false;
      ultBtn.setAttribute('aria-disabled', String(!ultReady));
      el('ultPct').textContent = ultReady ? 'PRONTA!' : `${fury}%`;
      const ultDef = engine.getSkillDef(ultSkill.id);
      this.ultTooltipData = ultDef
        ? {
            skill: ultDef,
            level: ultSkill.level,
            equipped: true,
            context: 'battle',
            note:
              fury >= 100
                ? 'Fúria 100% — clique ou aperte U para abrir o preview da Suprema'
                : `Fúria: ${fury}/100% (Atalho U)`,
          }
        : null;
      ultBtn.removeAttribute('title');
    } else {
      this.ultTooltipData = null;
      ultBtn.classList.remove('ready', 'enemy-wait');
    }

    el<HTMLButtonElement>('returnBtn').disabled = !isHero;
    const passBtnEl = document.getElementById('passBtn') as HTMLButtonElement | null;
    if (ui.mode === 'skill' || ui.showSkills) {
      el('returnLabel').textContent = 'Voltar';
      el('returnIcon').textContent = '↩';
      if (passBtnEl) {
        passBtnEl.classList.remove('hidden');
        passBtnEl.disabled = !isHero;
      }
    } else if (canUndo) {
      el('returnLabel').textContent = 'Desfazer';
      el('returnIcon').textContent = '↶';
      if (passBtnEl) {
        passBtnEl.classList.remove('hidden');
        passBtnEl.disabled = !isHero;
      }
    } else {
      el('returnLabel').textContent = 'Passar';
      el('returnIcon').textContent = '⏭';
      if (passBtnEl) {
        passBtnEl.classList.add('hidden');
      }
    }

    // Skill menu (1..5 active equipped skills Lv >= 1; cached signature avoids destroying active hover timers)
    const menu = el('skillMenu');
    const wasMenuOpen = !menu.classList.contains('hidden');
    if (isHero && ui.showSkills) {
      menu.classList.remove('hidden');
      const resolvedSkills = act.skills.map((sid) => ({
        sid,
        sk: engine.getActiveSkill(sid),
      }));
      const hasLockedTarget = Boolean(ui.mode === 'skill' && ui.pendingTargetTile);
      const targetKey = ui.pendingTargetTile ? `${ui.pendingTargetTile.x},${ui.pendingTargetTile.y}` : '';
      const skillMenuSig = `${act.id}|form=${act.druidForm ?? ''}|pa=${act.pa}|sel=${ui.selectedSkillId ?? ''}|tgt=${targetKey}|sk=${resolvedSkills
        .map(({ sid, sk }) => (sk ? `${sk.id}:${sk.level}:${sk.pa}:cd${act.skillCooldowns?.[sk.id] ?? 0}` : `${sid}:-`))
        .join(',')}`;

      if (skillMenuSig !== this.lastSkillMenuSig) {
        this.lastSkillMenuSig = skillMenuSig;
        this.clearSkillMenuTooltips();
        menu.innerHTML = '';
        let shownCount = 0;
        resolvedSkills.forEach(({ sid, sk }, idx) => {
          if (!sk) return;
          shownCount++;
          const btn = this.makeSkillButton(sk, act, ui.selectedSkillId === sid, idx + 1, hasLockedTarget && ui.selectedSkillId === sid);
          const def = engine.getSkillDef(sk.id);
          if (def) {
            const cdLeft = act.skillCooldowns?.[sk.id] ?? 0;
            const note =
              cdLeft > 0
                ? `Em recarga (${cdLeft} ${cdLeft === 1 ? 'turno' : 'turnos'})`
                : act.pa < sk.pa
                ? `PA insuficiente (${act.pa}/${sk.pa} PA)`
                : undefined;
            const dispose = attachSkillHoverTooltip(
              btn,
              () => ({
                skill: def,
                level: sk.level,
                equipped: true,
                context: 'battle',
                note,
              }),
              1000
            );
            this.skillTooltipDisposers.push(dispose);
          }
          menu.appendChild(btn);
        });
        if (shownCount === 0) {
          const empty = document.createElement('div');
          empty.className = 'soc-glass';
          empty.style.cssText = 'padding:8px 14px;border-radius:10px;font-size:12px;';
          empty.textContent = 'Nenhuma habilidade ativa desbloqueada.';
          menu.appendChild(empty);
        }
      }
    } else {
      if (wasMenuOpen) hideSkillTooltip();
      menu.classList.add('hidden');
      if (this.lastSkillMenuSig !== '' || this.skillTooltipDisposers.length > 0) {
        this.lastSkillMenuSig = '';
        this.clearSkillMenuTooltips();
        menu.innerHTML = '';
      }
    }

    this.updateTargetHUD(engine, ui);
    this.updateUltConfirmBar(engine, ui);
    this.updateTouchConfirmBar(engine, ui);
  }

  private clearSkillMenuTooltips(): void {
    for (const dispose of this.skillTooltipDisposers) dispose();
    this.skillTooltipDisposers = [];
  }

  updateTileInfo(engine: TacticalEngine, ui: HudState): void {
    const tileBadge = el('tileInfo');
    if (ui.hoverTile) {
      const { x, y, layerId } = ui.hoverTile;
      const elev = engine.getElev(x, y, layerId);
      if (elev >= 0) {
        const isBlocked = isTileBlocked(engine.state, x, y, layerId);
        const terr = TERRAIN_LABEL[engine.getTerrain(x, y, layerId)] ?? 'Pedra';
        const prop = engine.getProp(x, y, layerId);
        const propTag =
          isBlocked
            ? ' • Bloqueado'
            : prop === 'barrel-explosive'
            ? ' • Barril Explosivo'
            : prop === 'shrine'
            ? ' • Santuário (+12 HP)'
            : prop === 'crate'
            ? ' • Caixa Destrutível'
            : '';
        tileBadge.textContent = `${terr} • Elev ${elev}${propTag}`;
      } else {
        tileBadge.textContent = 'Abismo (Ring-Out!)';
      }
    } else if (isTouchMode()) {
      tileBadge.textContent = 'Toque: prever • 2×: agir • Segurar: info';
    } else {
      const hasUlt = Boolean(engine.getActiveUltimate());
      tileBadge.textContent = hasUlt
        ? 'A: Skills • U: Suprema • Z: Desfazer • H: Guia'
        : 'A: Skills • Espaço: Passar (segure p/ girar) • Z: Desfazer • H: Guia';
    }
  }

  private renderStatusRow(box: HTMLElement, u: Unit): void {
    const pills: string[] = [];
    if (u.statuses.shield > 0) pills.push(`<span class="st-pill shd">🛡 ${u.statuses.shield}</span>`);
    if (u.statuses.burn > 0) pills.push(`<span class="st-pill burn">🔥 Queima ${u.statuses.burn}t</span>`);
    if (u.statuses.vulnerable > 0) pills.push(`<span class="st-pill vuln">⚠ Vuln ${u.statuses.vulnerable}t</span>`);
    if (u.flying) pills.push('<span class="st-pill fly">✦ Voador</span>');
    box.innerHTML = pills.join('');
  }

  private makeSkillButton(sk: ResolvedSkill, act: Unit, selected: boolean, hotkey: number, readyToConfirm = false): HTMLButtonElement {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `soc-skill-pill ${selected ? 'active' : ''}`;
    const cdLeft = act.skillCooldowns?.[sk.id] ?? 0;
    const onCooldown = cdLeft > 0;
    const insufficientPa = act.pa < sk.pa;
    const unavailable = onCooldown || insufficientPa;
    b.disabled = false;
    b.setAttribute('aria-disabled', String(unavailable));
    const badges: string[] = [];
    if (readyToConfirm && !unavailable) badges.push('<span class="badge confirm">✓ Usar</span>');
    if (onCooldown) badges.push(`<span class="badge cd">CD ${cdLeft}t</span>`);
    if (sk.kb) badges.push(`<span class="badge kb">⇄ KB${sk.kb}</span>`);
    if (sk.aoe === 'cross' || sk.aoe === 'cross2' || sk.aoe === 'global' || sk.aoe === 'line' || sk.aoe === 'square3' || sk.aoe === 'diamond3') badges.push('<span class="badge aoe">AoE</span>');
    if (sk.element === 'light') badges.push('<span class="badge light">Luz</span>');
    b.innerHTML = `
      <span class="sk-icon">${sk.icon}</span>
      <span class="sk-meta">
        <span class="sk-name">${isTouchMode() ? '' : `[${hotkey}] `}${sk.name} <em class="sk-lvl-em">Lv${sk.level}</em></span>
        <span class="sk-sub">${sk.pa} PA • Alc ${sk.minRange}–${sk.maxRange}${sk.cooldown ? ` • CD ${sk.cooldown}t` : ''}</span>
      </span>
      <span class="sk-badges">${badges.join('')}</span>
    `;
    b.onclick = () => {
      if (unavailable) return;
      this.cb.onSelectSkill(sk.id);
    };
    return b;
  }

  updateTargetHUD(engine: TacticalEngine, ui: HudState, allowPreview = false): void {
    const box = el('targetHud');
    if (!ui.started && !allowPreview) {
      this.hideTargetHUD();
      return;
    }

    const previewOnly = !ui.started && allowPreview;
    let target: Unit | null = null;
    if (ui.hoverTile) {
      const u = engine.getUnitAt(ui.hoverTile.x, ui.hoverTile.y, ui.hoverTile.layerId);
      if (u && u.alive && u.team === 'enemy') target = u;
    }
    if (!target && !previewOnly) target = engine.getBoss();
    if (!target) {
      this.hideTargetHUD();
      return;
    }
    box.classList.toggle('preview-docked', previewOnly);

    el('targetLvl').textContent = `Nvl ${target.lvl}`;
    el('targetName').textContent = target.name;
    el('targetHpText').textContent = `${target.hp}/${target.maxHp} HP`;
    const tPct = Math.max(0, (target.hp / target.maxHp) * 100);
    el('targetHpBar').style.width = `${tPct}%`;
    const tGhost = el('targetHpGhost');
    if (this.lastTargetUnitId !== target.id) {
      tGhost.style.transition = 'none';
      tGhost.style.width = `${tPct}%`;
      void tGhost.offsetWidth;
      tGhost.style.transition = '';
    } else {
      tGhost.style.width = `${tPct}%`;
      if (target.hp < this.lastTargetHp) {
        const inner = box.querySelector('.target-inner');
        if (inner) {
          inner.classList.remove('hud-shake');
          void (inner as HTMLElement).offsetWidth;
          inner.classList.add('hud-shake');
        }
      }
    }
    this.lastTargetUnitId = target.id;
    this.lastTargetHp = target.hp;
    this.renderStatusRow(el('targetStatusRow'), target);
    const traitParts: string[] = [`${target.role} • Salto ${target.jump}`];
    if (target.immuneToRingout) traitParts.push('🪽 Imune abismo');
    if (target.providesCover) traitParts.push('🛡 Cobertura');
    if ((target.kbResist ?? 0) > 0) traitParts.push(`🧱 Res. KB ${target.kbResist}`);
    const activeCast = engine.state.pendingCasts?.find((c) => c.casterId === target!.id);
    if (activeCast) traitParts.push(`⏳ Conjurando ${activeCast.skillName}`);
    el('targetType').textContent = traitParts.join(' • ');
    el<HTMLImageElement>('targetPortrait').src = PORTRAIT_URLS[target.sprite];

    let prevText = '';
    const act = engine.getActive();
    const previewTile = ui.pendingTargetTile ?? ui.hoverTile;
    if (act && act.team === 'hero' && ui.mode === 'skill' && ui.selectedSkillId && previewTile) {
      const pv = engine.preview(ui.selectedSkillId, previewTile);
      const selSk = engine.getActiveSkill(ui.selectedSkillId);
      if (pv && pv.valid) {
        const ro = pv.knockbacks.find((k) => k.targetId === target!.id && k.outcome === 'ringout');
        const boom = pv.triggersBarrel;
        const chainCount = pv.chainBarrelTiles?.length ?? 0;
        const hitCount = Math.max(1, selSk?.hits ?? 1);
        const kbInfo = pv.knockbacks.find((k) => k.targetId === target!.id);
        const kbBonus = kbInfo ? (kbInfo.collisionDmg ?? 0) + (kbInfo.fallDmg ?? 0) : 0;
        const totalEst = (pv.dmg ?? 0) * hitCount + kbBonus;
        const isLethal = Boolean(ro) || (totalEst > 0 && totalEst >= target.hp + target.statuses.shield);
        if (ro) prevText = '💀 QUEDA NO ABISMO!';
        else if (boom) prevText = chainCount > 1 ? `🔥 CADEIA x${chainCount} + ~${totalEst}` : `🔥 EXPLOSÃO + ~${totalEst}`;
        else if (pv.dmg) {
          const tags: string[] = [];
          if (isLethal) tags.push('💀ABATE!');
          if (selSk?.cancelsCasts && activeCast) tags.push('⚡CANCELA!');
          if (pv.facingTag === 'backstab') tags.push('COSTAS!');
          else if (pv.facingTag === 'flank') tags.push('FLANCO');
          if (pv.elevModPct > 0) tags.push(`ALT+${pv.elevModPct}%`);
          if (pv.lightBonus) tags.push('VOA★');
          const hitStr = hitCount > 1 ? `-${pv.dmg}×${hitCount}` : `-${pv.dmg}`;
          prevText = `Prev: ${hitStr}${tags.length ? ' • ' + tags.join(' ') : ''}`;
        }
      }
    }
    el('targetPreview').textContent = prevText;
    box.classList.remove('hidden');
  }

  private updateUltConfirmBar(engine: TacticalEngine, ui: HudState): void {
    const bar = el('ultConfirmBar');
    const act = engine.getActive();
    const isHero = Boolean(act && act.team === 'hero' && !ui.busy && !ui.autoMode && !engine.state.ended);
    const selectedSkill =
      isHero && ui.mode === 'skill' && ui.selectedSkillId ? engine.getActiveSkill(ui.selectedSkillId) : null;

    if (!isHero || !act || !selectedSkill?.isUltimate) {
      bar.classList.add('hidden');
      return;
    }

    const titleEl = el('ultConfirmText');
    const statsEl = el('ultConfirmStats');
    const confirmBtn = el<HTMLButtonElement>('ultConfirmBtn');
    const cancelBtn = el<HTMLButtonElement>('ultCancelBtn');

    if (!ui.pendingTargetTile) {
      titleEl.textContent = `${selectedSkill.icon} ${selectedSkill.name} — Selecionar Alvo`;
      statsEl.innerHTML =
        '<span class="ucb-chip warn">☀ Escolha o tile alvo no mapa para visualizar o alcance/dano da Suprema</span>';
      confirmBtn.classList.add('hidden');
      cancelBtn.textContent = '✕ Cancelar (Esc)';
      bar.classList.remove('hidden');
      return;
    }

    const pv = engine.preview(selectedSkill.id, ui.pendingTargetTile);
    const affectedTiles = pv?.affectedTiles ?? [ui.pendingTargetTile];

    const enemyIds = new Set<string>();
    const allyIds = new Set<string>();
    for (const t of affectedTiles) {
      const u = engine.getUnitAt(t.x, t.y, t.layerId);
      if (!u || !u.alive) continue;
      if (u.team === 'enemy') enemyIds.add(u.id);
      else if (u.team === 'hero') allyIds.add(u.id);
    }

    const isSupportUlt = selectedSkill.kind === 'heal' || selectedSkill.kind === 'buff';
    if (!isSupportUlt && pv?.chainHitTargets) {
      for (const ch of pv.chainHitTargets) {
        const u = engine.state.units.find((unit) => unit.id === ch.unitId && unit.alive);
        if (u && u.team === 'enemy') enemyIds.add(u.id);
      }
    }

    let ringOutCount = pv ? pv.knockbacks.filter((k) => k.outcome === 'ringout').length : 0;
    let hasExplosion = Boolean(
      pv && (pv.triggersBarrel || pv.knockbacks.some((k) => k.outcome === 'barrel-boom'))
    );

    // Radial knockback Ultimates (ex.: Halito do Sol) push enemies within Manhattan <= 2 even when kind === 'heal'.
    let radialEnemies = 0;
    if (isSupportUlt && selectedSkill.kb) {
      const effectiveKb = getEffectiveKnockback(act, selectedSkill);
      const fromCoord: TileRef = { x: act.x, y: act.y, layerId: act.layerId };
      for (const u of engine.state.units) {
        if (!u.alive || u.team !== 'enemy') continue;
        if (distM(act.x, act.y, u.x, u.y) <= 2) {
          radialEnemies++;
          const kbPrev = predictKnockback(engine.state, fromCoord, u, effectiveKb, act);
          if (kbPrev.outcome === 'ringout') ringOutCount++;
          if (kbPrev.outcome === 'barrel-boom') hasExplosion = true;
        }
      }
    }

    const enemiesHit = isSupportUlt ? radialEnemies : enemyIds.size;
    const alliesBlessed =
      isSupportUlt || Boolean(selectedSkill.shield || selectedSkill.heal) ? allyIds.size : 0;

    titleEl.textContent = `${selectedSkill.icon} ${selectedSkill.name}`;
    const chips: string[] = [];
    if (enemiesHit > 0) {
      chips.push(
        `<span class="ucb-chip enemy">⚔ ${enemiesHit} inimigo${enemiesHit > 1 ? 's' : ''}</span>`
      );
    }
    if (alliesBlessed > 0) {
      const ico = selectedSkill.heal && selectedSkill.shield ? '💚🛡' : selectedSkill.shield ? '🛡' : '💚';
      const verb = selectedSkill.heal ? 'curado' : 'escudado';
      chips.push(
        `<span class="ucb-chip ally">${ico} ${alliesBlessed} aliado${alliesBlessed > 1 ? 's' : ''} ${verb}${alliesBlessed > 1 ? 's' : ''}</span>`
      );
    }
    if (ringOutCount > 0) {
      chips.push(
        `<span class="ucb-chip warn">💀 RING-OUT!${ringOutCount > 1 ? ` ×${ringOutCount}` : ''}</span>`
      );
    }
    if (hasExplosion) {
      chips.push('<span class="ucb-chip warn">🔥 EXPLOSÃO!</span>');
    }
    if (pv?.hpCost && pv.hpCost > 0) {
      chips.push(`<span class="ucb-chip warn">🩸 -${pv.hpCost} HP</span>`);
    }
    if (chips.length === 0) {
      chips.push(`<span class="ucb-chip">Área: ${affectedTiles.length} tiles (0 alvos no alcance)</span>`);
    }

    statsEl.innerHTML = chips.join('');
    // Confirm button removed per UX preference: confirm via 2nd tap on target or skill/ultimate button.
    confirmBtn.classList.add('hidden');
    cancelBtn.textContent = '✕ Cancelar';
    bar.classList.remove('hidden');
  }

  private updateTouchConfirmBar(engine: TacticalEngine, ui: HudState): void {
    const bar = document.getElementById('touchConfirmBar');
    if (!bar) return;
    const act = engine.getActive();
    const isHero = Boolean(act && act.team === 'hero' && !ui.busy && !ui.autoMode && !engine.state.ended);
    if (!isHero || !act || !ui.pendingTargetTile) {
      bar.classList.add('hidden');
      return;
    }

    const labelEl = document.getElementById('touchConfirmLabel');
    const confirmBtn = document.getElementById('touchConfirmBtn');

    if (ui.mode === 'skill' && ui.selectedSkillId) {
      const sk = engine.getActiveSkill(ui.selectedSkillId);
      // Ultimates use their own dedicated #ultConfirmBar.
      if (!sk || sk.isUltimate) {
        bar.classList.add('hidden');
        return;
      }
      const pv = engine.preview(sk.id, ui.pendingTargetTile);
      let extra = '';
      if (pv?.valid) {
        const parts: string[] = [];
        if (pv.knockbacks.some((k) => k.outcome === 'ringout')) parts.push('💀 QUEDA!');
        else if (pv.triggersBarrel) parts.push('🔥 BARRIL!');
        if (sk.selfCastOnly && pv.affectedTiles.length > 1) {
          const foes = pv.affectedTiles.reduce((n, t) => {
            const u = engine.getUnitAt(t.x, t.y, t.layerId);
            return u && u.alive && u.team === 'enemy' ? n + 1 : n;
          }, 0);
          parts.push(`⚔ ${foes} alvo${foes === 1 ? '' : 's'}`);
        } else if (pv.dmg) {
          parts.push(`-${pv.dmg} HP`);
        } else if (pv.heal) {
          parts.push(`+${pv.heal} HP`);
        }
        if (pv.hpCost && pv.hpCost > 0) parts.push(`🩸 -${pv.hpCost} HP`);
        if (parts.length > 0) extra = ` • ${parts.join(' • ')}`;
      }
      if (labelEl) labelEl.textContent = `${sk.icon} ${sk.name}${extra} • Toque no alvo p/ usar`;
      if (confirmBtn) confirmBtn.classList.add('hidden');
      bar.classList.remove('hidden');
      return;
    }

    if (ui.mode === 'move') {
      const { x, y } = ui.pendingTargetTile;
      if (labelEl) labelEl.textContent = `Mover para (${x}, ${y})`;
      if (confirmBtn) {
        confirmBtn.classList.remove('hidden');
        confirmBtn.textContent = '✓ Mover';
      }
      bar.classList.remove('hidden');
      return;
    }

    bar.classList.add('hidden');
  }
}
