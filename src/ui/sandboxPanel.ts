import './sandboxPanel.css';
import type { TacticalEngine } from '../core/engine.ts';
import { HERO_BASE_CLASS, HERO_CLASSES } from '../data/classes.ts';
import {
  evolveHeroClass,
  grantSandboxGear,
  isSandboxMode,
  resetHeroSkills,
  resetSave,
  setHeroLevel,
  unlockAllStagesInSave,
} from '../core/progression.ts';
import { applyTowerRecommendedBuild } from '../core/tower.ts';

export interface SandboxPanelCallbacks {
  getEngine: () => TacticalEngine;
  isInBattle: () => boolean;
  getAllStageIds: () => string[];
  onEnterSandbox: (openArena?: boolean) => void;
  onExitSandbox: () => void;
  onStartTrainingArena: () => void;
  onStartTower: (withRecommendedBuild?: boolean) => void;
  onSaveMutated: (toast: string) => void;
  onBattleFillFury: () => void;
  onBattleRestoreActive: () => void;
  onBattleRestoreAll: () => void;
  onBattleWinNow: () => void;
  onBattleRestart: () => void;
}

const HERO_ORDER = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

export class SandboxPanelUI {
  private cb: SandboxPanelCallbacks;
  private fab: HTMLButtonElement;
  private backdrop: HTMLDivElement | null = null;

  constructor(cb: SandboxPanelCallbacks) {
    this.cb = cb;
    this.fab = document.createElement('button');
    this.fab.type = 'button';
    this.fab.className = 'jsb-fab hidden';
    this.fab.title = 'Abrir Modo Teste (Sandbox)';
    this.fab.onclick = () => this.open();
    this.syncBadge();
  }

  syncBadge(): void {
    const active = isSandboxMode();
    this.fab.classList.toggle('is-sandbox', active);
    this.fab.textContent = active ? '🧪 SANDBOX' : '🧪 Teste';
  }

  open(): void {
    this.close();
    this.syncBadge();

    const backdrop = document.createElement('div');
    backdrop.className = 'jsb-backdrop';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) this.close();
    };

    const card = document.createElement('div');
    card.className = 'jsb-card';

    const head = document.createElement('div');
    head.className = 'jsb-head';
    const title = document.createElement('div');
    title.className = 'jsb-title';
    title.innerHTML = isSandboxMode()
      ? `<span>🧪 Modo Sandbox</span><span class="jsb-badge">Save Isolado</span>`
      : `<span>🧪 Modo de Teste</span><span class="jsb-badge">Seguro</span>`;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jsb-close';
    closeBtn.textContent = '✕';
    closeBtn.onclick = () => this.close();
    head.append(title, closeBtn);

    const body = document.createElement('div');
    body.className = 'jsb-body';

    if (!isSandboxMode()) {
      const note = document.createElement('p');
      note.className = 'jsb-note';
      note.innerHTML =
        'O <b>Modo Sandbox</b> usa um save separado (<code>sandbox</code>) para você testar níveis, classes evoluídas (Lanceiro, Berserk, Assassino, Monge…), equipamentos e a <b>Arena de Treino</b> sem alterar sua campanha real.';
      body.appendChild(note);

      const actions = document.createElement('div');
      actions.className = 'jsb-btn-row';

      const enterBtn = document.createElement('button');
      enterBtn.type = 'button';
      enterBtn.className = 'jsb-btn primary';
      enterBtn.textContent = '🧪 Entrar no Sandbox';
      enterBtn.onclick = () => {
        this.close();
        this.cb.onEnterSandbox(false);
        this.syncBadge();
      };

      const arenaBtn = document.createElement('button');
      arenaBtn.type = 'button';
      arenaBtn.className = 'jsb-btn gold';
      arenaBtn.textContent = '🏟 Ir p/ Arena de Treino';
      arenaBtn.onclick = () => {
        this.close();
        this.cb.onEnterSandbox(true);
        this.syncBadge();
      };

      const towerBtn = document.createElement('button');
      towerBtn.type = 'button';
      towerBtn.className = 'jsb-btn gold';
      towerBtn.textContent = '🗼 Torre de Ymir (Build Nvl 10)';
      towerBtn.onclick = () => {
        this.close();
        this.cb.onStartTower(true);
        this.syncBadge();
      };

      actions.append(enterBtn, arenaBtn, towerBtn);
      body.appendChild(actions);

      card.append(head, body);
      backdrop.appendChild(card);
      document.body.appendChild(backdrop);
      this.backdrop = backdrop;
      return;
    }

    const engine = this.cb.getEngine();
    const save = engine.save;

    // 1. Arena de Treino & Utilitários
    const quickSec = document.createElement('div');
    quickSec.innerHTML = `<div class="jsb-sec-label">Laboratório, Torre &amp; Recursos</div>`;
    const quickRow = document.createElement('div');
    quickRow.className = 'jsb-btn-row';

    const arenaBtn = document.createElement('button');
    arenaBtn.type = 'button';
    arenaBtn.className = 'jsb-btn gold';
    arenaBtn.textContent = '🏟 Arena de Treino';
    arenaBtn.onclick = () => {
      this.close();
      this.cb.onStartTrainingArena();
    };

    const towerStartBtn = document.createElement('button');
    towerStartBtn.type = 'button';
    towerStartBtn.className = 'jsb-btn primary';
    towerStartBtn.textContent = '🗼 Ir p/ Torre de Ymir';
    towerStartBtn.onclick = () => {
      this.close();
      this.cb.onStartTower(false);
    };

    const towerBuildBtn = document.createElement('button');
    towerBuildBtn.type = 'button';
    towerBuildBtn.className = 'jsb-btn gold';
    towerBuildBtn.textContent = '⚡ Build Torre (Nvl 10)';
    towerBuildBtn.onclick = () => {
      applyTowerRecommendedBuild(save);
      this.cb.onSaveMutated('Build recomendada da Torre aplicada (Nvl 10 • Tier 2 • Épicos & Cartas de Chefe)!');
      this.open();
    };

    const unlockBtn = document.createElement('button');
    unlockBtn.type = 'button';
    unlockBtn.className = 'jsb-btn';
    unlockBtn.textContent = '🔓 Destravar Fases';
    unlockBtn.onclick = () => {
      unlockAllStagesInSave(save, this.cb.getAllStageIds());
      this.cb.onSaveMutated('Todas as fases destravadas no Sandbox!');
      this.open();
    };

    const gearBtn = document.createElement('button');
    gearBtn.type = 'button';
    gearBtn.className = 'jsb-btn';
    gearBtn.textContent = '🎁 Itens & Ouro';
    gearBtn.onclick = () => {
      grantSandboxGear(save);
      this.cb.onSaveMutated('Pacote de equipamentos, cartas e 2500 ouro adicionado!');
      this.open();
    };

    quickRow.append(arenaBtn, towerStartBtn, towerBuildBtn, unlockBtn, gearBtn);
    quickSec.appendChild(quickRow);
    body.appendChild(quickSec);

    // 2. Nível da Equipe (Todos)
    const teamSec = document.createElement('div');
    teamSec.innerHTML = `<div class="jsb-sec-label">Nível da Equipe (Todos os 5 Heróis)</div>`;
    const teamRow = document.createElement('div');
    teamRow.className = 'jsb-btn-row';
    const applyTeamLevel = (label: string, fn: (hid: string) => void) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'jsb-btn';
      b.textContent = label;
      b.onclick = () => {
        for (const hid of HERO_ORDER) fn(hid);
        this.cb.onSaveMutated(`Equipe atualizada (${label})!`);
        this.open();
      };
      return b;
    };
    teamRow.append(
      applyTeamLevel('Todos Lv 1', (hid) => setHeroLevel(save, hid, 1)),
      applyTeamLevel('Todos +1 Nv', (hid) => setHeroLevel(save, hid, (save.heroes[hid]?.level ?? 1) + 1)),
      applyTeamLevel('Todos Lv 5', (hid) => setHeroLevel(save, hid, 5)),
      applyTeamLevel('Todos Lv 10', (hid) => setHeroLevel(save, hid, 10))
    );
    teamSec.appendChild(teamRow);
    body.appendChild(teamSec);

    // 3. Por Herói
    const heroSec = document.createElement('div');
    heroSec.innerHTML = `<div class="jsb-sec-label">Nível por Herói (+3 AP / +1 SP por nível)</div>`;
    const heroList = document.createElement('div');
    heroList.className = 'jsb-heroes';

    for (const hid of HERO_ORDER) {
      const hp = save.heroes[hid];
      if (!hp) continue;
      const cls = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[hid]];
      const row = document.createElement('div');
      row.className = 'jsb-hero-row';

      const info = document.createElement('div');
      info.className = 'jsb-hero-info';
      info.innerHTML = `
        <div class="jsb-hero-name">${cls.emblem} ${cls.name} — Nv ${hp.level}</div>
        <div class="jsb-hero-meta">${hp.statPoints ?? 0} AP • ${hp.skillPoints ?? 0} SP${hp.level >= 5 && cls.tier === 1 ? ' • ✦ Pode evoluir!' : ''}</div>
      `;

      const btns = document.createElement('div');
      btns.className = 'jsb-hero-btns';
      const mkMini = (lbl: string, target: number) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'jsb-btn mini';
        b.textContent = lbl;
        b.onclick = () => {
          setHeroLevel(save, hid, target);
          this.cb.onSaveMutated(`${cls.shortName} → Nv ${save.heroes[hid].level}!`);
          this.open();
        };
        return b;
      };
      const resetSpBtn = document.createElement('button');
      resetSpBtn.type = 'button';
      resetSpBtn.className = 'jsb-btn mini';
      resetSpBtn.title = 'Reembolsar pontos de habilidade (SP)';
      resetSpBtn.textContent = '↺ SP';
      resetSpBtn.onclick = () => {
        const ok = resetHeroSkills(save, hid);
        this.cb.onSaveMutated(ok ? `Skills de ${cls.shortName} resetadas (${save.heroes[hid].skillPoints} SP).` : `${cls.shortName} não tem SP extras gastos.`);
        this.open();
      };
      btns.append(
        mkMini('1', 1),
        mkMini('+1', hp.level + 1),
        mkMini('5', 5),
        mkMini('10', 10),
        resetSpBtn
      );

      const topRow = document.createElement('div');
      topRow.className = 'jsb-hero-top';
      topRow.append(info, btns);
      row.appendChild(topRow);

      if (hp.level >= 5) {
        const tier2Classes = Object.values(HERO_CLASSES).filter((c) => c.heroId === hid && c.tier === 2);
        if (tier2Classes.length > 0) {
          const evoRow = document.createElement('div');
          evoRow.className = 'jsb-hero-evo';
          for (const t2 of tier2Classes) {
            const eb = document.createElement('button');
            eb.type = 'button';
            eb.className = `jsb-btn mini ${cls.id === t2.id ? 'gold' : ''}`;
            eb.textContent = `${t2.emblem} ${t2.shortName}`;
            eb.onclick = () => {
              if (evolveHeroClass(save, hid, t2.id)) {
                this.cb.onSaveMutated(`${t2.shortName} selecionado!`);
                this.open();
              }
            };
            evoRow.appendChild(eb);
          }
          row.appendChild(evoRow);
        }
      }

      heroList.appendChild(row);
    }
    heroSec.appendChild(heroList);
    body.appendChild(heroSec);

    // 4. Controles de Batalha
    if (this.cb.isInBattle()) {
      const bSec = document.createElement('div');
      bSec.innerHTML = `<div class="jsb-sec-label">Controles em Batalha</div>`;
      const bRow = document.createElement('div');
      bRow.className = 'jsb-btn-row';

      const mkBattle = (lbl: string, cls: string, fn: () => void) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `jsb-btn ${cls}`;
        b.textContent = lbl;
        b.onclick = () => {
          fn();
          this.close();
        };
        return b;
      };
      bRow.append(
        mkBattle('🔥 Fúria 100%', 'gold', () => this.cb.onBattleFillFury()),
        mkBattle('✨ Restaurar Ativo', '', () => this.cb.onBattleRestoreActive()),
        mkBattle('👥 Restaurar Todos', '', () => this.cb.onBattleRestoreAll()),
        mkBattle('↺ Reiniciar', '', () => this.cb.onBattleRestart()),
        mkBattle('🏆 Vencer Fase', 'primary', () => this.cb.onBattleWinNow())
      );
      bSec.appendChild(bRow);
      body.appendChild(bSec);
    }

    // Rodapé
    const foot = document.createElement('div');
    foot.className = 'jsb-foot';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'jsb-btn danger';
    resetBtn.textContent = '↺ Resetar Sandbox';
    resetBtn.onclick = () => {
      engine.replaceSave(resetSave());
      this.cb.onSaveMutated('Save Sandbox zerado (campanha real intacta).');
      this.open();
    };

    const exitBtn = document.createElement('button');
    exitBtn.type = 'button';
    exitBtn.className = 'jsb-btn';
    exitBtn.textContent = '← Voltar à Campanha';
    exitBtn.onclick = () => {
      this.close();
      this.cb.onExitSandbox();
      this.syncBadge();
    };

    foot.append(resetBtn, exitBtn);
    card.append(head, body, foot);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    this.backdrop = backdrop;
  }

  close(): void {
    if (this.backdrop) {
      this.backdrop.remove();
      this.backdrop = null;
    }
  }
}
