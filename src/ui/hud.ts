import type { HeroAIRole, HeroClassId, ResolvedSkill, TileRef, Unit } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import { isTileBlocked } from '../core/rules.ts';
import {
  DEMO_EVOLUTION_LEVEL,
  RECOMMENDED_EVOLUTION_LEVEL,
  getClassChoicesForHero,
} from '../data/classes.ts';
import { DEFAULT_HERO_AI_ROLES, MAX_SKILL_LEVEL, xpForNextLevel } from '../core/progression.ts';
import { computeBattleRank } from '../core/ranks.ts';
import { PORTRAIT_URLS } from '../render/assets.ts';

const AI_ROLE_META: Array<{ id: HeroAIRole; icon: string; label: string }> = [
  { id: 'aggressive', icon: '⚔', label: 'Agressivo — foco total em dano e finalizações' },
  { id: 'tactical', icon: '🎯', label: 'Tático — busca altitude, flanqueamento e abismo' },
  { id: 'guardian', icon: '🛡', label: 'Guardião — protege aliados e usa escudos' },
  { id: 'support', icon: '✚', label: 'Suporte — prioriza cura, buffs e distância segura' },
];

export interface HudCallbacks {
  onSelectStage: (idx: number) => void;
  onStartBattle: () => void;
  onResetStage: () => void;
  onNextStage: () => void;
  onOpenSkillTree: () => void;
  onCloseSkillTree: () => void;
  onSelectTreeHero: (heroId: string) => void;
  onUpgradeSkill: (heroId: string, skillId: string) => void;
  onEvolveClass: (heroId: string, nextClassId: HeroClassId) => void;
  onOpenWorldMap: () => void;
  onResetSave: () => void;
  onToggleAuto: () => void;
  onToggleRolePanel: () => void;
  onSetHeroAIRole: (heroId: string, role: HeroAIRole) => void;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onToggleSpeed: () => void;
  onToggleHelp: () => void;
  onRotate: (dir: -1 | 1) => void;
  onToggleSkills: () => void;
  onSelectSkill: (skillId: string) => void;
  onTriggerUltimate: () => void;
  onReturnOrPass: () => void;
  onImportStageJson: (file: File) => void;
  onClearCustomStages: () => void;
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
  hoverTile: TileRef | null;
  stageIndex: number;
  totalStages: number;
  treeOpen: boolean;
  selectedTreeHero: string;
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
  private resetArmed = false;
  private lastCardUnitId: string | null = null;
  private lastCardHp = -1;
  private lastTargetUnitId: string | null = null;
  private lastTargetHp = -1;
  private cb: HudCallbacks;

  constructor(callbacks: HudCallbacks) {
    this.cb = callbacks;
    el('openTreeEndBtn').onclick = () => this.cb.onOpenSkillTree();
    el('openMapEndBtn').onclick = () => this.cb.onOpenWorldMap();
    el('closeTreeBtn').onclick = () => this.cb.onCloseSkillTree();
    el('resetSaveBtn').onclick = () => {
      if (!this.resetArmed) {
        this.resetArmed = true;
        el('resetSaveBtn').textContent = 'Confirmar Reset?';
        window.setTimeout(() => {
          this.resetArmed = false;
          el('resetSaveBtn').textContent = 'Resetar Save';
        }, 6500);
        return;
      }
      this.resetArmed = false;
      el('resetSaveBtn').textContent = 'Resetar Save';
      this.cb.onResetSave();
    };
    el('restartBtn').onclick = () => this.cb.onResetStage();
    el('nextStageBtn').onclick = () => this.cb.onNextStage();
    el('menuResetBtn').onclick = () => this.cb.onResetStage();
    el('autoBtn').onclick = () => this.cb.onToggleAuto();
    el('autoRolesBtn').onclick = () => this.cb.onToggleRolePanel();
    el('autoRoleCloseBtn').onclick = () => this.cb.onToggleRolePanel();
    el('muteBtn').onclick = () => this.cb.onToggleMute();
    el('musicBtn').onclick = () => this.cb.onToggleMusic();
    el('speedBtn').onclick = () => this.cb.onToggleSpeed();
    el('helpBtn').onclick = () => this.cb.onToggleHelp();
    el('rotLeftBtn').onclick = () => this.cb.onRotate(-1);
    el('rotRightBtn').onclick = () => this.cb.onRotate(1);
    el('actionBtn').onclick = () => this.cb.onToggleSkills();
    el('ultBtn').onclick = () => this.cb.onTriggerUltimate();
    el('returnBtn').onclick = () => this.cb.onReturnOrPass();

    // Discreet Admin menu on Title Screen
    const adminBtn = el('adminMenuBtn');
    const adminDrop = el('adminDropdown');
    const importInput = el<HTMLInputElement>('importStageInput');
    const closeAdmin = () => {
      adminDrop.classList.add('hidden');
      adminBtn.classList.remove('open');
      adminBtn.setAttribute('aria-expanded', 'false');
    };
    adminBtn.onclick = (e) => {
      e.stopPropagation();
      const willOpen = adminDrop.classList.contains('hidden');
      adminDrop.classList.toggle('hidden', !willOpen);
      adminBtn.classList.toggle('open', willOpen);
      adminBtn.setAttribute('aria-expanded', String(willOpen));
    };
    el('importStageBtn').onclick = () => {
      closeAdmin();
      importInput.value = '';
      importInput.click();
    };
    importInput.onchange = () => {
      const file = importInput.files?.[0];
      if (file) this.cb.onImportStageJson(file);
    };
    el('clearCustomBtn').onclick = () => {
      closeAdmin();
      this.cb.onClearCustomStages();
    };
    document.addEventListener('click', (e) => {
      if (!adminDrop.classList.contains('hidden')) {
        const target = e.target as Node;
        if (!adminDrop.contains(target) && !adminBtn.contains(target)) closeAdmin();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !adminDrop.classList.contains('hidden')) closeAdmin();
    });
  }

  renderStageChips(
    _names: string[],
    _completedIds: string[],
    _stageIds: string[],
    _activeIdx: number,
    _customFlags?: boolean[]
  ): void {
    // Stage selection is now handled by the interactive World Map UI
  }

  updateTitlePointsBadge(engine: TacticalEngine): void {
    const totalPts = Object.values(engine.save.heroes).reduce((acc, h) => acc + h.skillPoints, 0);
    const endBadge = el('endPtsBadge');
    if (totalPts > 0) {
      endBadge.textContent = `${totalPts} pts`;
      endBadge.classList.remove('hidden');
    } else {
      endBadge.classList.add('hidden');
    }
  }

  setDialogueHidden(hidden: boolean): void {
    document.body.classList.toggle('dialogue-active', hidden);
  }

  showBattleHUD(visible: boolean): void {
    el('titleOverlay').classList.toggle('hidden', visible);
    el('topLeftHud').classList.toggle('hidden', !visible);
    el('turnRibbon').classList.toggle('hidden', !visible);
    el('bottomLeftHud').classList.toggle('hidden', !visible);
    el('bottomRightHud').classList.toggle('hidden', !visible);
    if (!visible) {
      el('skillMenu').classList.add('hidden');
      el('targetHud').classList.add('hidden');
      el('autoRolePanel').classList.add('hidden');
    }
  }

  renderAutoRolePanel(engine: TacticalEngine, ui: HudState): void {
    const panel = el('autoRolePanel');
    if (!ui.started || !ui.showRolePanel) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    const box = el('autoRoleRows');
    box.innerHTML = '';
    for (const hid of ['h1', 'h2', 'h3']) {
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
    el('endModal').classList.add('hidden');
  }

  showEndModal(engine: TacticalEngine, stageIdx: number, totalStages: number, isCustom = false): void {
    const win = engine.state.winner === 'hero';
    el('endIcon').textContent = win ? '🏆' : '💀';
    el('endTitle').textContent = win ? 'Vitória em Juno!' : 'Derrota no Penhasco';
    el('endSubtitle').textContent = win
      ? isCustom
        ? `Fase customizada "${engine.state.stage.name}" concluída!`
        : stageIdx + 1 < totalStages
        ? `Fase ${stageIdx + 1} concluída! Distribua pontos antes do próximo platô.`
        : 'Você conquistou os céus de Juno e derrotou a Matriarca!'
      : 'Use altitude, pontes, barris explosivos e o abismo a seu favor.';
    el('statTurns').textContent = String(engine.state.turnNumber);
    el('statFalls').textContent = String(engine.state.fallKills);
    el('statColl').textContent = String(engine.state.collisionDamageTotal);
    el('statBarrels').textContent = String(engine.state.barrelExplosions);

    // Battle Rank medal (S / A / B)
    const rankRes = computeBattleRank(engine.state);
    const rankWrap = el('endRankWrap');
    if (win) {
      rankWrap.classList.remove('hidden');
      const medal = el('endRankMedal');
      medal.textContent = rankRes.rank;
      medal.className = `rank-medal ${rankRes.rank}`;
      el('endRankLabel').textContent = rankRes.label;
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
    }

    // XP gained summary per hero
    const xpBox = el('xpSummaryList');
    xpBox.innerHTML = '';
    for (const s of engine.getBattleXpSummaries()) {
      const row = document.createElement('div');
      row.className = 'xp-row';
      row.innerHTML = `
        <img src="${PORTRAIT_URLS[s.sprite]}" alt="${s.name}" />
        <div class="xp-row-meta">
          <div class="xp-row-name">${s.name} <span>Nvl ${s.newLevel}</span></div>
          <div class="xp-row-gain">+${s.xpGained} XP ${s.levelsGained > 0 ? `<strong class="lvl-pill">↑ +${s.levelsGained} pt</strong>` : ''}</div>
        </div>
      `;
      xpBox.appendChild(row);
    }

    this.updateTitlePointsBadge(engine);
    const nextBtn = el<HTMLButtonElement>('nextStageBtn');
    nextBtn.classList.toggle('hidden', !(win && !isCustom && stageIdx + 1 < totalStages));
    el('endModal').classList.remove('hidden');
  }

  renderSkillTree(engine: TacticalEngine, ui: HudState): void {
    const modal = el('skillTreeModal');
    if (!ui.treeOpen) {
      modal.classList.add('hidden');
      return;
    }
    modal.classList.remove('hidden');

    const tabs = el('treeHeroTabs');
    tabs.innerHTML = '';
    for (const hid of ['h1', 'h2', 'h3']) {
      const cls = engine.getHeroClass(hid);
      const prog = engine.save.heroes[hid];
      const canEv = engine.canEvolve(hid);
      const tab = document.createElement('button');
      tab.className = `tree-tab ${ui.selectedTreeHero === hid ? 'active' : ''}`;
      tab.innerHTML = `
        <img src="${PORTRAIT_URLS[cls.portrait]}" alt="${cls.name}" />
        <div class="tree-tab-info">
          <span class="tree-tab-name">${cls.name}${canEv ? ' <b style="color:#34d399">★</b>' : ''}</span>
          <span class="tree-tab-sub">Nvl ${prog.level}${prog.skillPoints > 0 ? ` • <b>${prog.skillPoints} pt</b>` : ''}</span>
        </div>
      `;
      tab.onclick = () => this.cb.onSelectTreeHero(hid);
      tabs.appendChild(tab);
    }

    const hid = ui.selectedTreeHero;
    const cls = engine.getHeroClass(hid);
    const prog = engine.save.heroes[hid];
    const needXp = xpForNextLevel(prog.level);

    el<HTMLImageElement>('treeHeroPortrait').src = PORTRAIT_URLS[cls.portrait];
    el('treeHeroName').textContent = `${cls.emblem} ${cls.name}`;
    el('treeHeroRole').textContent = `${cls.role} • Tier ${cls.tier} • Nível ${prog.level}`;
    el('treeHeroXpText').textContent = `${prog.xp}/${needXp} XP`;
    el('treeHeroXpBar').style.width = `${Math.min(100, (prog.xp / needXp) * 100)}%`;
    el('treePointsCount').textContent = String(prog.skillPoints);

    // Class Evolution Panel (Tier 1 -> 2 branching paths / Tier 2 switch)
    const evoBox = el('treeEvoPanel');
    const choices = getClassChoicesForHero(hid);
    const unlockedLvl = prog.level >= DEMO_EVOLUTION_LEVEL;
    evoBox.innerHTML = `
      <div class="evo-head">
        <span>⚡ Evolução de Classe ${cls.tier === 1 ? '(Escolha um Ramo)' : '(Ramo Ativo • Pode alternar)'}</span>
        <span class="evo-hint">Demo: Nvl ${DEMO_EVOLUTION_LEVEL} • Recomendado campanha: Nvl ${RECOMMENDED_EVOLUTION_LEVEL}</span>
      </div>
      <div class="evo-cards">
        ${choices
          .map((ch) => {
            const isCurrent = cls.id === ch.id;
            const bonusParts: string[] = [];
            if (ch.bonusHp) bonusParts.push(`+${ch.bonusHp} HP`);
            if (ch.bonusPm) bonusParts.push(`+${ch.bonusPm} PM`);
            if (ch.bonusSpd) bonusParts.push(`+${ch.bonusSpd} Vel`);
            if (ch.bonusJump) bonusParts.push(`+${ch.bonusJump} Salto`);
            const formBadge = ch.id === 'druid' ? '<span class="evo-special">🐺 Lobo / 🐻 Urso</span>' : '';
            return `
              <div class="evo-card ${isCurrent ? 'current' : ''} ${unlockedLvl && !isCurrent ? 'ready' : ''}" style="--cls-accent:${ch.accent}">
                <img src="${PORTRAIT_URLS[ch.portrait]}" alt="${ch.name}" />
                <div class="evo-card-body">
                  <div class="evo-card-name">${ch.emblem} ${ch.name} ${formBadge}</div>
                  <div class="evo-card-role">${ch.role}</div>
                  <div class="evo-card-tag">${ch.tagline}</div>
                  <div class="evo-card-bonus">${bonusParts.join(' • ')}</div>
                </div>
                <button type="button" class="evo-btn" data-evo-id="${ch.id}" ${!unlockedLvl || isCurrent ? 'disabled' : ''}>
                  ${isCurrent ? 'ATIVA' : unlockedLvl ? (cls.tier === 1 ? 'EVOLUIR!' : 'TROCAR') : `Nvl ${DEMO_EVOLUTION_LEVEL}`}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
    evoBox.querySelectorAll<HTMLButtonElement>('.evo-btn').forEach((btn) => {
      const targetId = btn.dataset.evoId as HeroClassId;
      btn.onclick = () => {
        if (targetId) this.cb.onEvolveClass(hid, targetId);
      };
    });

    const grid = el('treeSkillsGrid');
    grid.innerHTML = '';
    const skillIds = [...cls.skills, cls.passiveId];
    for (const sid of skillIds) {
      const def = engine.getSkillDef(sid);
      if (!def) continue;
      const lvl = prog.skills[sid] ?? 0;
      const maxed = lvl >= MAX_SKILL_LEVEL;
      const canUp = prog.skillPoints > 0 && !maxed;

      let pips = '';
      for (let i = 0; i < MAX_SKILL_LEVEL; i++) {
        pips += `<span class="sk-pip ${i < lvl ? 'on' : ''}"></span>`;
      }

      const curTxt = lvl > 0 ? def.levels[lvl - 1].summary : 'Bloqueada — invista 1 ponto para desbloquear';
      const nextTxt = !maxed
        ? `${lvl === 2 ? '★ Lv 3' : `Lv ${lvl + 1}`}: ${def.levels[lvl].summary}`
        : 'Nível Máximo!';

      const card = document.createElement('div');
      card.className = `tree-skill-card ${lvl > 0 ? 'unlocked' : 'locked'} ${def.isPassive ? 'passive' : ''}`;
      card.innerHTML = `
        <div class="tsc-top">
          <div class="tsc-icon">${def.icon}</div>
          <div class="tsc-title-wrap">
            <div class="tsc-name">${def.name}</div>
            <div class="tsc-kind-row">
              <span class="tsc-tag ${def.isPassive ? 'pas' : 'act'}">${def.isPassive ? 'Passiva' : 'Ativa'}</span>
              <span class="sk-pips">${pips}</span>
              <span class="tsc-lvl-txt">Lv ${lvl}/3</span>
            </div>
          </div>
        </div>
        <div class="tsc-desc">${def.desc}</div>
        <div class="tsc-cur">${curTxt}</div>
        <div class="tsc-next ${maxed ? 'max' : ''}">${nextTxt}</div>
        <button class="tsc-up-btn" ${canUp ? '' : 'disabled'}>${maxed ? 'MAX' : '+ Evoluir'}</button>
      `;
      const btn = card.querySelector('.tsc-up-btn') as HTMLButtonElement;
      btn.onclick = () => this.cb.onUpgradeSkill(hid, sid);
      grid.appendChild(card);
    }

    this.updateTitlePointsBadge(engine);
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
    el('stageBadge').textContent =
      engine.state.stage.number === 99 ? `★ ${engine.state.stage.name}` : `Fase ${ui.stageIndex + 1}`;
    el('autoLabel').textContent = ui.autoMode ? 'Auto' : 'Manual';
    el('autoBtn').classList.toggle('auto-on', ui.autoMode);
    this.renderAutoRolePanel(engine, ui);
    el('muteBtn').textContent = ui.muted ? '🔇' : '🔊';
    el('musicBtn').textContent = ui.musicMuted ? '🔇' : '♫';
    el('musicBtn').style.opacity = ui.musicMuted ? '0.52' : '1';
    el('speedBtn').textContent = ui.fastMode ? '2×' : '1×';
    el('speedBtn').classList.toggle('speed-on', ui.fastMode);
    const isPainted = Boolean(engine.state.stage.paintedBackdrop);
    el<HTMLButtonElement>('rotLeftBtn').disabled = isPainted;
    el<HTMLButtonElement>('rotRightBtn').disabled = isPainted;
    el<HTMLButtonElement>('rotLeftBtn').style.opacity = isPainted ? '0.35' : '1';
    el<HTMLButtonElement>('rotRightBtn').style.opacity = isPainted ? '0.35' : '1';

    this.updateTileInfo(engine, ui);

    // Turn order CT ribbon
    const ribbon = el('turnRibbon');
    ribbon.innerHTML = '';
    engine.getTurnRibbon(6).forEach((u, i) => {
      const chip = document.createElement('div');
      chip.className = `ct-chip ${u.team} ${i === 0 ? 'active' : ''}`;
      chip.title = `${u.name} (Vel ${u.spd})`;
      chip.innerHTML = `<img src="${PORTRAIT_URLS[u.sprite]}" alt="${u.name}" />`;
      ribbon.appendChild(chip);
    });

    const act = engine.getActive();
    if (!act) return;

    const portrait = el<HTMLImageElement>('cardPortrait');
    portrait.src = PORTRAIT_URLS[act.sprite];
    portrait.alt = act.name;
    el('cardEmblem').style.background = act.emblemBg;
    el('cardEmblemIcon').textContent = act.emblem;
    const formTag = act.classId === 'druid'
      ? (act.druidForm === 'wolf' ? ' • 🐺 Lobo' : act.druidForm === 'bear' ? ' • 🐻 Urso' : ' • 🌿')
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

    // Micro XP bar for heroes
    const xpWrap = el('cardXpTrack');
    if (act.team === 'hero') {
      xpWrap.classList.remove('hidden');
      const need = xpForNextLevel(act.lvl);
      el('cardXpBar').style.width = `${Math.min(100, (act.xp / need) * 100)}%`;
    } else {
      xpWrap.classList.add('hidden');
    }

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

    // Juno Fury & Ultimate diamond button
    const fury = Math.max(0, Math.min(100, Math.round(engine.getFury())));
    const ultBtn = el<HTMLButtonElement>('ultBtn');
    const ultSkill = engine.getActiveUltimate();
    const ultReady = isHero && Boolean(ultSkill) && fury >= 100;
    ultBtn.style.setProperty('--fury', `${fury}%`);
    ultBtn.classList.toggle('ready', ultReady);
    ultBtn.classList.toggle('enemy-wait', !isHero && !ultReady);
    ultBtn.disabled = !ultReady;
    el('ultPct').textContent = ultReady ? 'PRONTA!' : `${fury}%`;
    ultBtn.title = ultSkill
      ? `${ultSkill.name} (${fury}/100% Fúria • U) — ${ultSkill.summary}`
      : 'Arte Suprema (Fúria 100%)';

    el<HTMLButtonElement>('returnBtn').disabled = !isHero;
    if (ui.mode === 'skill' || ui.showSkills) {
      el('returnLabel').textContent = 'Voltar';
      el('returnIcon').textContent = '↩';
    } else if (canUndo) {
      el('returnLabel').textContent = 'Desfazer';
      el('returnIcon').textContent = '↶';
    } else {
      el('returnLabel').textContent = 'Passar';
      el('returnIcon').textContent = '⏭';
    }

    // Skill menu (only active unlocked skills Lv >= 1)
    const menu = el('skillMenu');
    menu.innerHTML = '';
    if (isHero && ui.showSkills) {
      menu.classList.remove('hidden');
      act.skills.forEach((sid, idx) => {
        const sk = engine.getActiveSkill(sid);
        if (!sk) return;
        const btn = this.makeSkillButton(sk, act, ui.selectedSkillId === sid, idx + 1);
        menu.appendChild(btn);
      });
      if (act.skills.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'soc-glass';
        empty.style.cssText = 'padding:8px 14px;border-radius:10px;font-size:12px;';
        empty.textContent = 'Nenhuma habilidade ativa desbloqueada.';
        menu.appendChild(empty);
      }
    } else {
      menu.classList.add('hidden');
    }

    this.updateTargetHUD(engine, ui);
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
    } else {
      tileBadge.textContent = 'A: Skills • U: Suprema • Z: Desfazer • H: Guia';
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

  private makeSkillButton(sk: ResolvedSkill, act: Unit, selected: boolean, hotkey: number): HTMLButtonElement {
    const b = document.createElement('button');
    b.className = `soc-skill-pill ${selected ? 'active' : ''}`;
    b.disabled = act.pa < sk.pa;
    const badges: string[] = [];
    if (sk.kb) badges.push(`<span class="badge kb">⇄ KB${sk.kb}</span>`);
    if (sk.aoe === 'cross') badges.push('<span class="badge aoe">AoE</span>');
    if (sk.element === 'light') badges.push('<span class="badge light">Luz</span>');
    b.innerHTML = `
      <span class="sk-icon">${sk.icon}</span>
      <span class="sk-meta">
        <span class="sk-name">[${hotkey}] ${sk.name} <em class="sk-lvl-em">Lv${sk.level}</em></span>
        <span class="sk-sub">${sk.pa} PA • Alc ${sk.minRange}–${sk.maxRange}</span>
      </span>
      <span class="sk-badges">${badges.join('')}</span>
    `;
    b.onclick = () => this.cb.onSelectSkill(sk.id);
    return b;
  }

  updateTargetHUD(engine: TacticalEngine, ui: HudState): void {
    const box = el('targetHud');
    let target: Unit | null = null;
    if (ui.hoverTile) {
      const u = engine.getUnitAt(ui.hoverTile.x, ui.hoverTile.y, ui.hoverTile.layerId);
      if (u && u.team === 'enemy') target = u;
    }
    if (!target) target = engine.getBoss();
    if (!target) {
      box.classList.add('hidden');
      return;
    }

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
    el('targetType').textContent = `${target.role} • Salto ${target.jump}`;
    el<HTMLImageElement>('targetPortrait').src = PORTRAIT_URLS[target.sprite];

    let prevText = '';
    const act = engine.getActive();
    if (act && act.team === 'hero' && ui.mode === 'skill' && ui.selectedSkillId && ui.hoverTile) {
      const pv = engine.preview(ui.selectedSkillId, ui.hoverTile);
      if (pv && pv.valid) {
        const ro = pv.knockbacks.find((k) => k.targetId === target!.id && k.outcome === 'ringout');
        const boom = pv.triggersBarrel;
        const chainCount = pv.chainBarrelTiles?.length ?? 0;
        if (ro) prevText = '💀 QUEDA NO ABISMO!';
        else if (boom) prevText = chainCount > 1 ? `🔥 CADEIA x${chainCount} + ~${pv.dmg ?? 0}` : `🔥 EXPLOSÃO + ~${pv.dmg ?? 0}`;
        else if (pv.dmg) {
          const tags: string[] = [];
          if (pv.facingTag === 'backstab') tags.push('COSTAS!');
          else if (pv.facingTag === 'flank') tags.push('FLANCO');
          if (pv.elevModPct > 0) tags.push(`ALT+${pv.elevModPct}%`);
          if (pv.lightBonus) tags.push('LUZ★');
          prevText = `Prev: -${pv.dmg}${tags.length ? ' • ' + tags.join(' ') : ''}`;
        }
      }
    }
    el('targetPreview').textContent = prevText;
    box.classList.remove('hidden');
  }
}
