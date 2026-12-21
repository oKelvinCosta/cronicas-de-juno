import type { StageDef } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import { DEMO_EVOLUTION_LEVEL, RECOMMENDED_EVOLUTION_LEVEL } from '../data/classes.ts';
import { PORTRAIT_URLS } from '../render/assets.ts';

export interface WorldMapCallbacks {
  onSelectStage: (idx: number) => void;
  onStartStage: (idx: number) => void;
  onOpenClasses: () => void;
}

const NODE_POS: Array<{ x: number; y: number; thumb: string; region: string }> = [
  { x: 20, y: 50, thumb: './assets/bg/stage1-penhasco-clean.jpg', region: 'Borda Sul • Manhã' },
  { x: 50, y: 31, thumb: './assets/bg/stage2-ponte-clean.jpg', region: 'Desfiladeiro • Vento' },
  { x: 80, y: 46, thumb: './assets/bg/stage3-altar-clean.jpg', region: 'Cume Solar • Ocaso' },
];

export class WorldMapUI {
  private root: HTMLElement;
  private cb: WorldMapCallbacks;
  private selectedIdx = 0;

  constructor(callbacks: WorldMapCallbacks) {
    this.cb = callbacks;
    this.root = document.getElementById('worldMapLayer') as HTMLElement;
  }

  render(
    stages: StageDef[],
    activeIdx: number,
    engine: TacticalEngine,
    customFlags: boolean[]
  ): void {
    this.selectedIdx = Math.max(0, Math.min(stages.length - 1, activeIdx));
    const save = engine.save;
    const activeStage = stages[this.selectedIdx];
    if (!activeStage) return;

    const totalPts = Object.values(save.heroes).reduce((acc, h) => acc + h.skillPoints, 0);
    const anyEvolve = ['h1', 'h2', 'h3'].some((hid) => engine.canEvolve(hid));

    // Layout node coordinates (official 3 along scenic arc; custom stages tucked neatly below)
    const nodes = stages.map((st, idx) => {
      if (idx < NODE_POS.length && !customFlags[idx]) {
        return {
          idx,
          st,
          x: NODE_POS[idx].x,
          y: NODE_POS[idx].y,
          thumb: st.paintedBackdrop?.imageUrl || NODE_POS[idx].thumb,
          region: NODE_POS[idx].region,
          isCustom: false,
        };
      }
      const cIdx = Math.max(0, idx - NODE_POS.length);
      return {
        idx,
        st,
        x: Math.min(84, 50 + (cIdx === 0 ? 0 : (cIdx % 2 === 1 ? -1 : 1) * Math.ceil(cIdx / 2) * 16)),
        y: 64,
        thumb: st.paintedBackdrop?.imageUrl || './assets/bg/sky-breezy-juno.jpg',
        region: 'Fase Customizada',
        isCustom: true,
      };
    });

    const routePts = nodes.filter((n) => !n.isCustom);
    let pathSvg = '';
    for (let i = 0; i < routePts.length - 1; i++) {
      const a = routePts[i];
      const b = routePts[i + 1];
      const mx = (a.x + b.x) / 2;
      const my = Math.min(a.y, b.y) - 10;
      const done = save.completedStages.includes(a.st.id);
      pathSvg += `
        <path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}"
              class="wm-route-bg" />
        <path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}"
              class="wm-route-dash ${done ? 'done' : ''}" />
      `;
    }

    const activeNode = nodes[this.selectedIdx];
    const bossSpawn = activeStage.spawns.find((s) => s.isBoss) ?? activeStage.spawns.find((s) => s.team === 'enemy');
    const enemyCount = activeStage.spawns.filter((s) => s.team === 'enemy').length;
    const isDone = save.completedStages.includes(activeStage.id);
    const bestRank = save.bestRanks?.[activeStage.id];

    const rosterHtml = ['h1', 'h2', 'h3']
      .map((hid) => {
        const cls = engine.getHeroClass(hid);
        const prog = save.heroes[hid];
        const canEv = engine.canEvolve(hid);
        return `
          <div class="wm-hero-chip ${canEv ? 'evo-ready' : ''}" title="${cls.name} • Nvl ${prog?.level ?? 1}">
            <img src="${PORTRAIT_URLS[cls.portrait]}" alt="${cls.name}" />
            <div class="wm-hero-meta">
              <strong style="color:${cls.accent}">${cls.shortName}</strong>
              <span>Nvl ${prog?.level ?? 1}${canEv ? ' • ★!' : ''}</span>
            </div>
          </div>
        `;
      })
      .join('');

    this.root.innerHTML = `
      <div class="wm-backdrop">
        <div class="wm-sky-glow"></div>
        <svg class="wm-routes" viewBox="0 0 100 100" preserveAspectRatio="none">
          ${pathSvg}
        </svg>

        <div class="wm-nodes-layer">
          ${nodes
            .map((n) => {
              const done = save.completedStages.includes(n.st.id);
              const rank = save.bestRanks?.[n.st.id];
              const isAct = n.idx === this.selectedIdx;
              return `
                <button type="button"
                  class="wm-node ${isAct ? 'active' : ''} ${done ? 'done' : ''} ${n.isCustom ? 'custom' : ''}"
                  style="left:${n.x}%;top:${n.y}%"
                  data-stage-idx="${n.idx}">
                  <div class="wm-island-ring">
                    <img src="${n.thumb}" alt="${n.st.name}" />
                    ${rank ? `<span class="wm-rank-pin ${rank}">${rank}</span>` : ''}
                    ${done && !rank ? `<span class="wm-done-pin">✓</span>` : ''}
                  </div>
                  <div class="wm-node-label">
                    <span class="wm-node-num">${n.isCustom ? '★' : `I`.repeat(n.idx + 1)}</span>
                    <span>${n.st.name}</span>
                  </div>
                  ${isAct ? `<div class="wm-squad-marker" title="Esquadrão selecionado">⚔</div>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="soc-card wm-drawer">
        <div class="wm-drawer-left">
          <div class="wm-preview-thumb">
            <img src="${activeNode.thumb}" alt="${activeStage.name}" />
            ${bestRank ? `<span class="wm-drawer-rank ${bestRank}">Rank ${bestRank}</span>` : ''}
          </div>
          <div class="wm-drawer-info">
            <div class="wm-drawer-kicker">
              ${activeNode.isCustom ? 'Fase Customizada' : `Capítulo ${activeStage.number}`} • ${activeNode.region}
              ${isDone ? ' • <b style="color:#6ee7b7">Concluída ✓</b>' : ''}
            </div>
            <h2 class="font-title wm-drawer-title">${activeStage.name}</h2>
            <div class="wm-drawer-sub">${activeStage.subtitle} • ${enemyCount} inimigos • Limite ${activeStage.turnLimit}t</div>
            ${bossSpawn ? `
              <div class="wm-boss-row">
                <img src="${PORTRAIT_URLS[bossSpawn.sprite]}" alt="${bossSpawn.name}" />
                <span>Alvo Principal: <strong>${bossSpawn.name}</strong> (Nvl ${bossSpawn.lvl})</span>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="wm-drawer-right">
          <div class="wm-roster-row">
            ${rosterHtml}
          </div>
          <div class="wm-actions">
            <button id="wmClassesBtn" type="button" class="btn-secondary wm-cls-btn ${anyEvolve ? 'evo-pulse' : ''}">
              <span>✦ Classes &amp; Skills</span>
              ${anyEvolve ? `<span class="wm-evo-pill">EVOLUIR!</span>` : totalPts > 0 ? `<span class="pts-badge">${totalPts} pts</span>` : ''}
            </button>
            <button id="wmStartBtn" type="button" class="font-title btn-primary wm-start-btn">INICIAR BATALHA</button>
          </div>
          <div class="wm-evo-note">
            Evolução de classe: <strong>Nvl ${DEMO_EVOLUTION_LEVEL}</strong> nesta demo (recomendado em campanha completa: <strong>Nvl ${RECOMMENDED_EVOLUTION_LEVEL}</strong>)
          </div>
        </div>
      </div>
    `;

    this.root.querySelectorAll<HTMLButtonElement>('.wm-node').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.stageIdx);
        if (Number.isFinite(idx)) {
          this.cb.onSelectStage(idx);
        }
      };
      btn.ondblclick = () => {
        const idx = Number(btn.dataset.stageIdx);
        if (Number.isFinite(idx)) {
          this.cb.onStartStage(idx);
        }
      };
    });

    const clsBtn = this.root.querySelector<HTMLButtonElement>('#wmClassesBtn');
    if (clsBtn) clsBtn.onclick = () => this.cb.onOpenClasses();
    const startBtn = this.root.querySelector<HTMLButtonElement>('#wmStartBtn');
    if (startBtn) startBtn.onclick = () => this.cb.onStartStage(this.selectedIdx);
  }
}
