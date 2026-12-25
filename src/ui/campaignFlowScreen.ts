import './campaignFlowScreen.css';
import type { CampaignGraph, CampaignNode, StageDef } from '../core/types.ts';
import {
  addStageToCampaignGraph,
  autoLayoutCampaignFlow,
  cloneCampaignGraph,
  createDefaultCampaignGraph,
  getOrderedCampaignNodes,
  getPreviousCampaignStageIds,
  linkCampaignNodes,
  OFFICIAL_STAGE_META,
  removeStageFromCampaignGraph,
  toRoman,
  unlinkCampaignNodes,
  wouldCreateCycle,
} from '../core/campaignGraph.ts';
import { saveCampaignGraph } from '../core/campaignStorage.ts';
import { cleanStageDisplayName, ensureSharedUiStyles, escapeHtml } from './sharedStyles.ts';

export interface CampaignFlowCallbacks {
  onBack: () => void;
  onGraphSaved: (graph: CampaignGraph) => void;
  onOpenEditor: (stageId?: string) => void;
  onCreateNewStage: () => void;
  onOpenStagePreview: (stageId: string) => void;
  onToast?: (msg: string, ms?: number) => void;
  onPlaySfx?: (kind: 'click' | 'equip' | 'undo') => void;
}

type StudioViewMode = 'flow' | 'map';

const SCREEN_ID = 'campaignFlowOverlay';
const CARD_W = 224;
const CARD_H = 128;
const PORT_OFFSET_Y = 72;

export class CampaignFlowScreenUI {
  private cb: CampaignFlowCallbacks;
  private root: HTMLElement;
  private visible = false;
  private stages: StageDef[] = [];
  private projectStageIds = new Set<string>();
  private graph: CampaignGraph = createDefaultCampaignGraph();
  private viewMode: StudioViewMode = 'flow';
  private selectedId: string | null = null;
  private linkingFromId: string | null = null;
  private dirty = false;
  private saving = false;
  private mobilePanel: 'none' | 'library' | 'inspector' = 'none';

  // Dragging state (node in flow or pin on map, or connection wire)
  private dragNodeId: string | null = null;
  private dragStartMouseX = 0;
  private dragStartMouseY = 0;
  private dragOrigX = 0;
  private dragOrigY = 0;
  private dragMoved = false;

  private wireStartId: string | null = null;
  private wirePointerX = 0;
  private wirePointerY = 0;

  private mapDragId: string | null = null;
  private mapDragMoved = false;

  constructor(cb: CampaignFlowCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.root = this.buildRoot();
    document.body.appendChild(this.root);
    window.addEventListener('pointermove', this.onGlobalPointerMove);
    window.addEventListener('pointerup', this.onGlobalPointerUp);
    window.addEventListener('pointercancel', this.onGlobalPointerUp);
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
  }

  private buildRoot(): HTMLElement {
    const existing = document.getElementById(SCREEN_ID);
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = SCREEN_ID;
    el.className = 'hidden';
    return el;
  }

  show(opts: {
    stages: StageDef[];
    graph: CampaignGraph;
    projectStageIds?: Set<string>;
    focusStageId?: string;
    initialView?: StudioViewMode;
  }): void {
    this.stages = [...opts.stages];
    this.projectStageIds = new Set(opts.projectStageIds ?? []);
    this.graph = cloneCampaignGraph(opts.graph);
    this.viewMode = opts.initialView ?? this.viewMode;
    if (opts.focusStageId && this.graph.nodes.some((n) => n.stageId === opts.focusStageId)) {
      this.selectedId = opts.focusStageId;
    } else if (!this.selectedId || !this.graph.nodes.some((n) => n.stageId === this.selectedId)) {
      const ordered = getOrderedCampaignNodes(this.graph);
      this.selectedId = ordered[0]?.stageId ?? null;
    }
    this.linkingFromId = null;
    this.dirty = false;
    this.visible = true;
    this.root.classList.remove('hidden');
    this.render();
  }

  updateData(opts: {
    stages: StageDef[];
    graph?: CampaignGraph;
    projectStageIds?: Set<string>;
    focusStageId?: string;
  }): void {
    this.stages = [...opts.stages];
    if (opts.projectStageIds) this.projectStageIds = new Set(opts.projectStageIds);
    if (opts.graph) this.graph = cloneCampaignGraph(opts.graph);
    if (opts.focusStageId) this.selectedId = opts.focusStageId;
    if (this.visible) this.render();
  }

  hide(): void {
    this.visible = false;
    this.mobilePanel = 'none';
    this.linkingFromId = null;
    this.dragNodeId = null;
    this.wireStartId = null;
    this.mapDragId = null;
    this.root.classList.add('hidden');
  }

  isVisible(): boolean {
    return this.visible;
  }

  private getStageById(stageId: string): StageDef | undefined {
    return this.stages.find((s) => s.id === stageId);
  }

  private getThumb(stage?: StageDef): string {
    if (stage?.paintedBackdrop?.imageUrl) return stage.paintedBackdrop.imageUrl;
    if (stage && OFFICIAL_STAGE_META[stage.id]) {
      if (stage.id === 'cliff-of-harpies') return './assets/bg/stage1-penhasco-clean.webp';
      if (stage.id === 'broken-wind-bridge') return './assets/bg/stage2-ponte-clean.webp';
      if (stage.id === 'shattered-sky-altar') return './assets/bg/stage3-altar-clean.webp';
    }
    return './assets/bg/stage1-penhasco-clean.webp';
  }

  private announce(msg: string): void {
    const el = this.root.querySelector<HTMLElement>('.cfs-sr-live');
    if (el) el.textContent = msg;
  }

  private markDirty(skipRender = false): void {
    this.dirty = true;
    const pill = this.root.querySelector<HTMLElement>('#cfsDirtyPill');
    if (pill) {
      pill.textContent = '● Alterações não salvas';
      pill.classList.add('dirty');
    }
    if (!skipRender) this.render();
  }

  private async handleSave(): Promise<void> {
    if (this.saving) return;
    this.saving = true;
    this.cb.onPlaySfx?.('equip');
    const res = await saveCampaignGraph(this.graph);
    this.saving = false;
    if (res.ok) {
      this.dirty = false;
      this.cb.onGraphSaved(cloneCampaignGraph(this.graph));
      this.cb.onToast?.(
        res.savedToDisk
          ? '💾 Fluxograma e mapa salvos em assets/stages/campaign.json!'
          : '💾 Fluxograma salvo localmente no navegador!',
        3200
      );
      this.render();
    } else {
      this.cb.onToast?.(`Falha ao salvar campanha: ${res.error ?? 'erro desconhecido'}`, 3500);
    }
  }

  private buildBezier(x1: number, y1: number, x2: number, y2: number): { d: string; mx: number; my: number } {
    const dx = Math.max(55, Math.abs(x2 - x1) * 0.45);
    const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    return { d, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
  }

  private updateFlowEdgesInDom(): void {
    const svg = this.root.querySelector<SVGSVGElement>('#cfsEdgesSvg');
    if (!svg) return;
    const byId = new Map(this.graph.nodes.map((n) => [n.stageId, n]));
    let html = `
      <defs>
        <marker id="cfsArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7d98b" />
        </marker>
      </defs>
    `;
    for (const from of this.graph.nodes) {
      for (const toId of from.nextIds) {
        const to = byId.get(toId);
        if (!to) continue;
        const x1 = from.flowX + CARD_W;
        const y1 = from.flowY + PORT_OFFSET_Y;
        const x2 = to.flowX;
        const y2 = to.flowY + PORT_OFFSET_Y;
        const { d, mx, my } = this.buildBezier(x1, y1, x2, y2);
        html += `
          <g class="cfs-edge-group" data-edge-from="${escapeHtml(from.stageId)}" data-edge-to="${escapeHtml(toId)}">
            <path d="${d}" class="cfs-edge-hit" />
            <path d="${d}" class="cfs-edge-shadow" />
            <path d="${d}" class="cfs-edge-path" marker-end="url(#cfsArrow)" />
            <circle cx="${mx}" cy="${my}" r="9.5" class="cfs-edge-del-bg" />
            <text x="${mx}" y="${my}" class="cfs-edge-del-txt">×</text>
          </g>
        `;
      }
    }
    if (this.wireStartId) {
      const src = byId.get(this.wireStartId);
      if (src) {
        const { d } = this.buildBezier(
          src.flowX + CARD_W,
          src.flowY + PORT_OFFSET_Y,
          this.wirePointerX,
          this.wirePointerY
        );
        html += `<path d="${d}" class="cfs-wire-draft" />`;
      }
    }
    svg.innerHTML = html;
    svg.querySelectorAll<SVGGElement>('.cfs-edge-group').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        const fromId = g.dataset.edgeFrom;
        const toId = g.dataset.edgeTo;
        if (!fromId || !toId) return;
        this.cb.onPlaySfx?.('undo');
        this.graph = unlinkCampaignNodes(this.graph, fromId, toId);
        this.markDirty();
      });
    });
  }

  private updateMapRoutesInDom(): void {
    const svg = this.root.querySelector<SVGSVGElement>('#cfsMapRoutesSvg');
    if (!svg) return;
    const byId = new Map(this.graph.nodes.map((n) => [n.stageId, n]));
    let html = '';
    for (const a of this.graph.nodes) {
      for (const nxtId of a.nextIds) {
        const b = byId.get(nxtId);
        if (!b) continue;
        const mx = (a.mapX + b.mapX) / 2;
        const my = Math.min(a.mapY, b.mapY) - 9;
        html += `
          <path d="M ${a.mapX} ${a.mapY} Q ${mx} ${my} ${b.mapX} ${b.mapY}" class="cfs-map-line-bg" />
          <path d="M ${a.mapX} ${a.mapY} Q ${mx} ${my} ${b.mapX} ${b.mapY}" class="cfs-map-line" />
        `;
      }
    }
    svg.innerHTML = html;
  }

  private readonly onGlobalPointerMove = (e: PointerEvent): void => {
    if (!this.visible) return;

    if (this.dragNodeId) {
      const dx = e.clientX - this.dragStartMouseX;
      const dy = e.clientY - this.dragStartMouseY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) this.dragMoved = true;
      const node = this.graph.nodes.find((n) => n.stageId === this.dragNodeId);
      if (node) {
        node.flowX = Math.max(16, Math.min(1520 - CARD_W - 16, Math.round(this.dragOrigX + dx)));
        node.flowY = Math.max(16, Math.min(760 - CARD_H - 16, Math.round(this.dragOrigY + dy)));
        const card = this.root.querySelector<HTMLElement>(
          `.cfs-node-card[data-node-id="${CSS.escape(node.stageId)}"]`
        );
        if (card) {
          card.style.left = `${node.flowX}px`;
          card.style.top = `${node.flowY}px`;
          card.classList.add('dragging');
        }
        this.updateFlowEdgesInDom();
      }
      return;
    }

    if (this.wireStartId) {
      const board = this.root.querySelector<HTMLElement>('#cfsFlowBoard');
      if (board) {
        const rect = board.getBoundingClientRect();
        this.wirePointerX = e.clientX - rect.left;
        this.wirePointerY = e.clientY - rect.top;
        this.updateFlowEdgesInDom();
      }
      return;
    }

    if (this.mapDragId) {
      const mapEl = this.root.querySelector<HTMLElement>('#cfsMapStage');
      const node = this.graph.nodes.find((n) => n.stageId === this.mapDragId);
      if (mapEl && node) {
        const rect = mapEl.getBoundingClientRect();
        const xPct = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const yPct = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        node.mapX = Math.max(4, Math.min(96, Math.round(xPct * 10) / 10));
        node.mapY = Math.max(8, Math.min(90, Math.round(yPct * 10) / 10));
        this.mapDragMoved = true;
        const pin = this.root.querySelector<HTMLElement>(
          `.cfs-map-pin[data-map-id="${CSS.escape(node.stageId)}"]`
        );
        if (pin) {
          pin.style.left = `${node.mapX}%`;
          pin.style.top = `${node.mapY}%`;
          pin.classList.add('dragging');
        }
        this.updateMapRoutesInDom();
        const readout = this.root.querySelector<HTMLElement>('#cfsCoordsReadout');
        if (readout) {
          readout.textContent = `X ${node.mapX.toFixed(1)}% • Y ${node.mapY.toFixed(1)}%`;
        }
      }
    }
  };

  private readonly onGlobalPointerUp = (e: PointerEvent): void => {
    if (!this.visible) return;

    if (this.dragNodeId) {
      const moved = this.dragMoved;
      const nid = this.dragNodeId;
      this.dragNodeId = null;
      this.dragMoved = false;
      this.root.querySelectorAll('.cfs-node-card.dragging').forEach((el) => el.classList.remove('dragging'));
      if (moved) {
        this.markDirty(true);
        this.render();
        this.announce(`Nó ${nid} reposicionado.`);
      }
      return;
    }

    if (this.wireStartId) {
      const srcId = this.wireStartId;
      this.wireStartId = null;
      const elUnder = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const targetCard = elUnder?.closest<HTMLElement>('[data-node-id]');
      const targetId = targetCard?.dataset.nodeId ?? null;
      if (targetId && targetId !== srcId) {
        const res = linkCampaignNodes(this.graph, srcId, targetId);
        if (res.ok) {
          this.graph = res.graph;
          this.cb.onPlaySfx?.('equip');
          this.markDirty();
          this.announce(`Rota conectada.`);
        } else {
          this.cb.onToast?.(res.reason ?? 'Não foi possível ligar estas fases.', 2800);
          this.render();
        }
      } else {
        this.updateFlowEdgesInDom();
      }
      return;
    }

    if (this.mapDragId) {
      const moved = this.mapDragMoved;
      const nid = this.mapDragId;
      this.mapDragId = null;
      this.mapDragMoved = false;
      this.root.querySelectorAll('.cfs-map-pin.dragging').forEach((el) => el.classList.remove('dragging'));
      if (moved) {
        this.markDirty(true);
        this.render();
        this.announce(`Posição no mapa de ${nid} atualizada.`);
      }
    }
  };

  private render(): void {
    const orderedNodes = getOrderedCampaignNodes(this.graph);
    const orderById = new Map<string, { order: number; roman: string }>();
    orderedNodes.forEach((n, idx) => {
      orderById.set(n.stageId, { order: idx + 1, roman: toRoman(idx + 1) });
    });

    const nodeSet = new Set(this.graph.nodes.map((n) => n.stageId));
    const selectedNode = this.selectedId
      ? this.graph.nodes.find((n) => n.stageId === this.selectedId) ?? null
      : null;
    const selectedStage = selectedNode ? this.getStageById(selectedNode.stageId) : undefined;

    // 1. Left Library HTML
    const libraryHtml = this.stages
      .map((st) => {
        const inFlow = nodeSet.has(st.id);
        const ord = orderById.get(st.id);
        const isOfficial = Boolean(OFFICIAL_STAGE_META[st.id]);
        const onDisk = this.projectStageIds.has(st.id);
        const originLabel = onDisk ? 'Pasta' : isOfficial ? 'Oficial' : 'Custom';
        const enemyCount = st.spawns.filter((s) => s.team === 'enemy').length;
        const selectedCls = this.selectedId === st.id ? 'selected' : '';
        return `
          <div class="cfs-lib-card ${selectedCls}">
            <div class="cfs-lib-top">
              <img class="cfs-lib-thumb" src="${escapeHtml(this.getThumb(st))}" alt="" />
              <div class="cfs-lib-meta">
                <span class="cfs-lib-name">${escapeHtml(cleanStageDisplayName(st.name))}</span>
                <div class="cfs-lib-sub">
                  <span>${st.gridSize}×${st.gridSize} • ${enemyCount} in.</span>
                  <span class="cfs-badge ${inFlow ? 'in-flow' : 'off-flow'}">${
                    inFlow && ord ? `Cap. ${ord.roman}` : originLabel
                  }</span>
                </div>
              </div>
            </div>
            <div class="cfs-lib-actions">
              ${
                inFlow
                  ? `<button type="button" class="cfs-btn small" data-lib-select="${escapeHtml(st.id)}">Focar</button>`
                  : `<button type="button" class="cfs-btn small primary" data-lib-add="${escapeHtml(st.id)}">+ No Mapa</button>`
              }
              <button type="button" class="cfs-btn small" data-lib-edit="${escapeHtml(st.id)}">✎ Editar</button>
            </div>
          </div>
        `;
      })
      .join('');

    // 2. Center Workspace HTML
    let centerHtml = '';
    if (this.viewMode === 'flow') {
      const cardsHtml = this.graph.nodes
        .map((node) => {
          const st = this.getStageById(node.stageId);
          const ord = orderById.get(node.stageId);
          const displayName = st ? cleanStageDisplayName(st.name) : node.stageId;
          const enemies = st ? st.spawns.filter((s) => s.team === 'enemy').length : 0;
          const maxDep = st?.maxDeploy ?? 3;
          const isSelected = this.selectedId === node.stageId;
          const isLinkingTarget =
            Boolean(this.linkingFromId) &&
            this.linkingFromId !== node.stageId &&
            !wouldCreateCycle(this.graph, this.linkingFromId!, node.stageId);
          const isLinkingSource = this.linkingFromId === node.stageId;

          return `
            <article
              class="cfs-node-card ${isSelected ? 'selected' : ''} ${isLinkingTarget ? 'linking-target' : ''}"
              style="left:${node.flowX}px;top:${node.flowY}px"
              data-node-id="${escapeHtml(node.stageId)}"
              tabindex="0"
              aria-label="Capítulo ${ord?.roman ?? '?'} ${escapeHtml(displayName)}"
            >
              <button
                type="button"
                class="cfs-port in"
                data-port-in="${escapeHtml(node.stageId)}"
                title="Entrada de rota"
                aria-label="Entrada de rota de ${escapeHtml(displayName)}"
              ></button>
              <button
                type="button"
                class="cfs-port out"
                data-port-out="${escapeHtml(node.stageId)}"
                title="Arraste até outra fase para criar ligação"
                aria-label="Saída de rota de ${escapeHtml(displayName)}"
              ></button>

              <div class="cfs-node-ribbon">
                <span class="cfs-node-roman">CAP. ${ord?.roman ?? '?'}</span>
                <div class="cfs-node-tags">
                  ${node.isStart ? '<span class="cfs-start-seal">Início</span>' : ''}
                </div>
              </div>

              <div class="cfs-node-mid">
                <img class="cfs-node-thumb" src="${escapeHtml(this.getThumb(st))}" alt="" draggable="false" />
                <div class="cfs-node-text">
                  <div class="cfs-node-title">${escapeHtml(displayName)}</div>
                  <div class="cfs-node-sub">${st ? `${st.gridSize}×${st.gridSize} • ${enemies} in. • Máx ${maxDep}` : 'JSON ausente'}</div>
                </div>
              </div>

              <div class="cfs-node-foot">
                <button type="button" class="cfs-micro-btn" data-node-edit="${escapeHtml(node.stageId)}">✎ Editar</button>
                <button type="button" class="cfs-micro-btn ${isLinkingSource ? 'active' : ''}" data-node-link="${escapeHtml(node.stageId)}">
                  ${isLinkingSource ? 'Clique no destino...' : 'Ligar →'}
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      centerHtml = `
        <div class="cfs-canvas-bar">
          <span>
            <strong>Fluxograma de Rotas:</strong> Arraste os cards para ordenar • Arraste da bolinha dourada <strong>Saída</strong> para conectar • Clique em uma linha para remover
          </span>
          <span>${this.graph.nodes.length} fases no fluxo</span>
        </div>
        <div class="cfs-flow-scroll juno-scroll">
          <div id="cfsFlowBoard" class="cfs-flow-board">
            <svg id="cfsEdgesSvg" class="cfs-edges-svg" viewBox="0 0 1520 760"></svg>
            ${cardsHtml}
          </div>
        </div>
      `;
    } else {
      const pinsHtml = orderedNodes
        .map((node, idx) => {
          const st = this.getStageById(node.stageId);
          const displayName = st ? cleanStageDisplayName(st.name) : node.stageId;
          const isSelected = this.selectedId === node.stageId;
          return `
            <button
              type="button"
              class="cfs-map-pin ${isSelected ? 'selected' : ''}"
              style="left:${node.mapX}%;top:${node.mapY}%"
              data-map-id="${escapeHtml(node.stageId)}"
              aria-label="Mover ${escapeHtml(displayName)} no mapa"
            >
              <div class="cfs-map-ring">
                <img src="${escapeHtml(this.getThumb(st))}" alt="" draggable="false" />
              </div>
              <div class="cfs-map-label">
                <strong>${toRoman(idx + 1)}</strong>
                <span>${escapeHtml(displayName)}</span>
              </div>
            </button>
          `;
        })
        .join('');

      centerHtml = `
        <div class="cfs-canvas-bar">
          <span>
            <strong>Cartografia de Juno:</strong> Arraste os medalhões sobre o continente para escolher onde cada fase aparece no Mapa do Jogo
          </span>
          <span>${orderedNodes.length} marcadores ativos</span>
        </div>
        <div class="cfs-map-wrap">
          <div id="cfsMapStage" class="cfs-map-stage">
            <svg id="cfsMapRoutesSvg" class="cfs-map-routes" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
            ${pinsHtml}
          </div>
        </div>
      `;
    }

    // 3. Right Inspector HTML
    let inspectorHtml = '';
    if (!selectedNode) {
      inspectorHtml = `
        <div class="cfs-field" style="color:#94a3b8;font-size:12px;line-height:1.5">
          Selecione uma fase no fluxograma ou no mapa ao lado para configurar conexões, região, fase inicial e coordenadas no continente.
        </div>
      `;
    } else {
      const ord = orderById.get(selectedNode.stageId);
      const parents = getPreviousCampaignStageIds(this.graph, selectedNode.stageId);
      const linkCandidates = this.graph.nodes.filter(
        (n) =>
          n.stageId !== selectedNode.stageId &&
          !selectedNode.nextIds.includes(n.stageId) &&
          !wouldCreateCycle(this.graph, selectedNode.stageId, n.stageId)
      );

      inspectorHtml = `
        <div class="cfs-field">
          <span class="cfs-label">Capítulo ${ord?.roman ?? '?'}</span>
          <strong style="font-family:Georgia,serif;font-size:14.5px;color:#fff8e6">${escapeHtml(
            selectedStage ? cleanStageDisplayName(selectedStage.name) : selectedNode.stageId
          )}</strong>
          <div style="display:flex;gap:6px;margin-top:4px">
            <button id="cfsInspEditBtn" type="button" class="cfs-btn small" style="flex:1;justify-content:center">✎ Abrir Editor</button>
            <button id="cfsInspPreviewBtn" type="button" class="cfs-btn small primary" style="flex:1;justify-content:center">▶ Testar Fase</button>
          </div>
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Progressão &amp; Região</span>
          <label class="cfs-check">
            <input id="cfsInspStartCheck" type="checkbox" ${selectedNode.isStart ? 'checked' : ''} />
            <span>Liberada desde o início (Ponto Inicial)</span>
          </label>
          <input
            id="cfsInspRegionInput"
            type="text"
            class="cfs-input"
            placeholder="Ex: Borda Sul • Manhã"
            value="${escapeHtml(selectedNode.region ?? selectedStage?.subtitle ?? '')}"
          />
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Entradas (Desbloqueada por)</span>
          ${
            parents.length === 0
              ? '<span style="font-size:11px;color:#94a3b8">Nenhuma fase anterior (raiz).</span>'
              : parents
                  .map((pid) => {
                    const pStage = this.getStageById(pid);
                    const pOrd = orderById.get(pid);
                    return `<div class="cfs-route-chip"><span>${pOrd ? `Cap. ${pOrd.roman} — ` : ''}${escapeHtml(pStage ? cleanStageDisplayName(pStage.name) : pid)}</span></div>`;
                  })
                  .join('')
          }
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Saídas (Libera ao vencer)</span>
          ${
            selectedNode.nextIds.length === 0
              ? '<span style="font-size:11px;color:#94a3b8">Fim de rota. Escolha abaixo ou puxe a linha no fluxograma.</span>'
              : selectedNode.nextIds
                  .map((nid) => {
                    const nStage = this.getStageById(nid);
                    const nOrd = orderById.get(nid);
                    return `
                      <div class="cfs-route-chip">
                        <span>→ ${nOrd ? `Cap. ${nOrd.roman} — ` : ''}${escapeHtml(nStage ? cleanStageDisplayName(nStage.name) : nid)}</span>
                        <button type="button" data-unlink-to="${escapeHtml(nid)}" title="Remover ligação">×</button>
                      </div>
                    `;
                  })
                  .join('')
          }
          ${
            linkCandidates.length > 0
              ? `<div style="display:flex;gap:6px;margin-top:4px">
                   <select id="cfsAddNextSelect" class="cfs-select">
                     ${linkCandidates
                       .map((c) => {
                         const st = this.getStageById(c.stageId);
                         const cOrd = orderById.get(c.stageId);
                         return `<option value="${escapeHtml(c.stageId)}">${cOrd ? `Cap. ${cOrd.roman}: ` : ''}${escapeHtml(st ? cleanStageDisplayName(st.name) : c.stageId)}</option>`;
                       })
                       .join('')}
                   </select>
                   <button id="cfsAddNextBtn" type="button" class="cfs-btn small">+ Ligar</button>
                 </div>`
              : ''
          }
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Coordenada no Mapa</span>
          <div id="cfsCoordsReadout" class="cfs-coords-readout">
            X ${selectedNode.mapX.toFixed(1)}% • Y ${selectedNode.mapY.toFixed(1)}%
          </div>
          <div class="cfs-nudge-grid" role="group" aria-label="Ajuste fino no mapa">
            <span></span>
            <button type="button" data-nudge="0,-1.5" aria-label="Mover para cima">↑</button>
            <span></span>
            <button type="button" data-nudge="-1.5,0" aria-label="Mover para esquerda">←</button>
            <button type="button" id="cfsShowOnMapBtn" title="Ir para aba Mapa">📍</button>
            <button type="button" data-nudge="1.5,0" aria-label="Mover para direita">→</button>
            <span></span>
            <button type="button" data-nudge="0,1.5" aria-label="Mover para baixo">↓</button>
            <span></span>
          </div>
        </div>

        <button id="cfsRemoveNodeBtn" type="button" class="cfs-btn danger small" style="justify-content:center">
          ✕ Remover do Fluxo da Campanha
        </button>
      `;
    }

    this.root.innerHTML = `
      <div class="cfs-sr-live cfs-visually-hidden" aria-live="polite"></div>

      <header class="cfs-top">
        <div class="cfs-top-left">
          <button id="cfsBackBtn" type="button" class="cfs-btn">← Voltar ao Mapa</button>
          <div class="cfs-title-block">
            <span class="cfs-kicker">Warren Report • Cartografia</span>
            <h1 class="cfs-title">FLUXOGRAMA DE CAMPANHA</h1>
          </div>
          <div class="cfs-tabs" role="tablist" aria-label="Modo de edição da campanha">
            <button type="button" role="tab" aria-selected="${this.viewMode === 'flow'}" class="cfs-tab ${this.viewMode === 'flow' ? 'active' : ''}" data-view="flow">
              ◈ Fluxograma
            </button>
            <button type="button" role="tab" aria-selected="${this.viewMode === 'map'}" class="cfs-tab ${this.viewMode === 'map' ? 'active' : ''}" data-view="map">
              🗺 Mapa do Continente
            </button>
          </div>
        </div>

        <div class="cfs-top-right">
          <span id="cfsDirtyPill" class="cfs-status-pill ${this.dirty ? 'dirty' : ''}">
            ${this.dirty ? '● Alterações não salvas' : '✓ Sincronizado'}
          </span>
          <button id="cfsAutoLayoutBtn" type="button" class="cfs-btn" title="Reorganizar fluxograma automaticamente">
            ✦ Auto-Organizar
          </button>
          <button id="cfsResetGraphBtn" type="button" class="cfs-btn" title="Restaurar campanha oficial (I, II, III)">
            ↺ Padrão
          </button>
          <button id="cfsOpenEditorBtn" type="button" class="cfs-btn">
            ⚔ Editor de Fases
          </button>
          <button id="cfsSaveBtn" type="button" class="cfs-btn primary">
            💾 Salvar Campanha
          </button>
          <button id="cfsMobLibBtn" type="button" class="cfs-btn cfs-mob-toggle" aria-expanded="${this.mobilePanel === 'library'}">
            ☰ Fases
          </button>
          <button id="cfsMobInspBtn" type="button" class="cfs-btn cfs-mob-toggle" aria-expanded="${this.mobilePanel === 'inspector'}">
            ⚙ Inspetor
          </button>
        </div>
      </header>

      <div class="cfs-body">
        <div id="cfsDrawerScrim" class="cfs-drawer-scrim ${this.mobilePanel !== 'none' ? 'open' : ''}"></div>

        <aside class="cfs-side ${this.mobilePanel === 'library' ? 'open' : ''}" aria-label="Biblioteca de fases">
          <div class="cfs-side-head">
            <h2>Fases (${this.stages.length})</h2>
            <div style="display:flex;align-items:center;gap:6px">
              <button id="cfsNewStageBtn" type="button" class="cfs-btn small primary">+ Nova Fase</button>
              <button type="button" class="cfs-mob-close" data-close-drawer aria-label="Fechar biblioteca">×</button>
            </div>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${libraryHtml}
          </div>
        </aside>

        <main class="cfs-stage-area">
          ${centerHtml}
        </main>

        <aside class="cfs-side right ${this.mobilePanel === 'inspector' ? 'open' : ''}" aria-label="Propriedades do capítulo">
          <div class="cfs-side-head">
            <h2>Inspetor</h2>
            <button type="button" class="cfs-mob-close" data-close-drawer aria-label="Fechar inspetor">×</button>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${inspectorHtml}
          </div>
        </aside>
      </div>
    `;

    this.updateFlowEdgesInDom();
    this.updateMapRoutesInDom();
    this.bindEvents();
  }

  private bindEvents(): void {
    this.root.querySelector('#cfsBackBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      if (this.dirty) {
        // Auto-apply to live session cleanly while noting disk save hasn't run if not saved
        this.cb.onGraphSaved(cloneCampaignGraph(this.graph));
      }
      this.cb.onBack();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.view as StudioViewMode;
        if (v && v !== this.viewMode) {
          this.cb.onPlaySfx?.('click');
          this.viewMode = v;
          this.linkingFromId = null;
          this.render();
        }
      });
    });

    this.root.querySelector('#cfsAutoLayoutBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.graph = autoLayoutCampaignFlow(this.graph);
      this.markDirty();
    });

    this.root.querySelector('#cfsResetGraphBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('undo');
      this.graph = createDefaultCampaignGraph(this.stages);
      this.selectedId = this.graph.nodes[0]?.stageId ?? null;
      this.linkingFromId = null;
      this.markDirty();
    });

    this.root.querySelector('#cfsOpenEditorBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onOpenEditor(this.selectedId ?? undefined);
    });

    this.root.querySelector('#cfsNewStageBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onCreateNewStage();
    });

    this.root.querySelector('#cfsSaveBtn')?.addEventListener('click', () => {
      void this.handleSave();
    });

    this.root.querySelector('#cfsMobLibBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.mobilePanel = this.mobilePanel === 'library' ? 'none' : 'library';
      this.render();
    });
    this.root.querySelector('#cfsMobInspBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.mobilePanel = this.mobilePanel === 'inspector' ? 'none' : 'inspector';
      this.render();
    });
    this.root.querySelector('#cfsDrawerScrim')?.addEventListener('click', () => {
      this.mobilePanel = 'none';
      this.render();
    });
    this.root.querySelectorAll('[data-close-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mobilePanel = 'none';
        this.render();
      });
    });

    // Library actions
    this.root.querySelectorAll<HTMLButtonElement>('[data-lib-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedId = btn.dataset.libSelect ?? null;
        this.cb.onPlaySfx?.('click');
        this.render();
      });
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-lib-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.libAdd;
        const st = sid ? this.getStageById(sid) : undefined;
        if (!st) return;
        this.cb.onPlaySfx?.('equip');
        this.graph = addStageToCampaignGraph(this.graph, st, {
          afterStageId: this.selectedId ?? undefined,
        });
        this.selectedId = st.id;
        this.markDirty();
      });
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-lib-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.libEdit;
        this.cb.onPlaySfx?.('click');
        this.cb.onOpenEditor(sid);
      });
    });

    // Flow node dragging & linking
    this.root.querySelectorAll<HTMLElement>('.cfs-node-card').forEach((card) => {
      const nid = card.dataset.nodeId!;
      card.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const target = e.target as HTMLElement;
        if (target.closest('button')) return;

        if (this.linkingFromId && this.linkingFromId !== nid) {
          const res = linkCampaignNodes(this.graph, this.linkingFromId, nid);
          this.linkingFromId = null;
          if (res.ok) {
            this.graph = res.graph;
            this.cb.onPlaySfx?.('equip');
            this.markDirty();
          } else {
            this.cb.onToast?.(res.reason ?? 'Ligação recusada.', 2600);
            this.render();
          }
          return;
        }

        const node = this.graph.nodes.find((n) => n.stageId === nid);
        if (!node) return;
        this.selectedId = nid;
        this.dragNodeId = nid;
        this.dragStartMouseX = e.clientX;
        this.dragStartMouseY = e.clientY;
        this.dragOrigX = node.flowX;
        this.dragOrigY = node.flowY;
        this.dragMoved = false;
        this.root.querySelectorAll('.cfs-node-card').forEach((el) => {
          el.classList.toggle('selected', (el as HTMLElement).dataset.nodeId === nid);
        });
      });

      card.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        if (!this.dragMoved) {
          this.selectedId = nid;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-port-out]').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        const nid = btn.dataset.portOut!;
        this.wireStartId = nid;
        this.selectedId = nid;
        const board = this.root.querySelector<HTMLElement>('#cfsFlowBoard');
        if (board) {
          const rect = board.getBoundingClientRect();
          this.wirePointerX = e.clientX - rect.left;
          this.wirePointerY = e.clientY - rect.top;
          this.updateFlowEdgesInDom();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-node-edit]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cb.onPlaySfx?.('click');
        this.cb.onOpenEditor(btn.dataset.nodeEdit);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-node-link]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nid = btn.dataset.nodeLink!;
        this.linkingFromId = this.linkingFromId === nid ? null : nid;
        this.selectedId = nid;
        this.cb.onPlaySfx?.('click');
        this.render();
      });
    });

    // Map pin dragging + keyboard arrow nudge
    this.root.querySelectorAll<HTMLButtonElement>('.cfs-map-pin').forEach((pin) => {
      const nid = pin.dataset.mapId!;
      pin.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        this.selectedId = nid;
        this.mapDragId = nid;
        this.mapDragMoved = false;
        this.root.querySelectorAll('.cfs-map-pin').forEach((el) => {
          el.classList.toggle('selected', (el as HTMLElement).dataset.mapId === nid);
        });
      });

      pin.addEventListener('keydown', (e) => {
        const node = this.graph.nodes.find((n) => n.stageId === nid);
        if (!node) return;
        let dx = 0;
        let dy = 0;
        if (e.key === 'ArrowLeft') dx = -1.5;
        else if (e.key === 'ArrowRight') dx = 1.5;
        else if (e.key === 'ArrowUp') dy = -1.5;
        else if (e.key === 'ArrowDown') dy = 1.5;
        if (dx === 0 && dy === 0) return;
        e.preventDefault();
        node.mapX = Math.max(4, Math.min(96, Math.round((node.mapX + dx) * 10) / 10));
        node.mapY = Math.max(8, Math.min(90, Math.round((node.mapY + dy) * 10) / 10));
        this.markDirty();
      });
    });

    // Inspector bindings
    this.root.querySelector('#cfsInspEditBtn')?.addEventListener('click', () => {
      if (this.selectedId) this.cb.onOpenEditor(this.selectedId);
    });
    this.root.querySelector('#cfsInspPreviewBtn')?.addEventListener('click', () => {
      if (this.selectedId) {
        if (this.dirty) this.cb.onGraphSaved(cloneCampaignGraph(this.graph));
        this.cb.onOpenStagePreview(this.selectedId);
      }
    });
    this.root.querySelector<HTMLInputElement>('#cfsInspStartCheck')?.addEventListener('change', (e) => {
      const node = this.graph.nodes.find((n) => n.stageId === this.selectedId);
      if (!node) return;
      node.isStart = (e.target as HTMLInputElement).checked || undefined;
      if (!node.isStart && !this.graph.nodes.some((n) => n.isStart)) {
        node.isStart = true;
        (e.target as HTMLInputElement).checked = true;
        this.cb.onToast?.('Pelo menos uma fase precisa ser Ponto Inicial.', 2200);
      }
      this.markDirty();
    });
    this.root.querySelector<HTMLInputElement>('#cfsInspRegionInput')?.addEventListener('change', (e) => {
      const node = this.graph.nodes.find((n) => n.stageId === this.selectedId);
      if (!node) return;
      const val = (e.target as HTMLInputElement).value.trim();
      node.region = val || undefined;
      this.markDirty(true);
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-unlink-to]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.selectedId || !btn.dataset.unlinkTo) return;
        this.cb.onPlaySfx?.('undo');
        this.graph = unlinkCampaignNodes(this.graph, this.selectedId, btn.dataset.unlinkTo);
        this.markDirty();
      });
    });
    this.root.querySelector('#cfsAddNextBtn')?.addEventListener('click', () => {
      const sel = this.root.querySelector<HTMLSelectElement>('#cfsAddNextSelect');
      if (!this.selectedId || !sel?.value) return;
      const res = linkCampaignNodes(this.graph, this.selectedId, sel.value);
      if (res.ok) {
        this.graph = res.graph;
        this.cb.onPlaySfx?.('equip');
        this.markDirty();
      } else {
        this.cb.onToast?.(res.reason ?? 'Não foi possível ligar.', 2500);
      }
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-nudge]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const node = this.graph.nodes.find((n) => n.stageId === this.selectedId);
        if (!node || !btn.dataset.nudge) return;
        const [dx, dy] = btn.dataset.nudge.split(',').map(Number);
        node.mapX = Math.max(4, Math.min(96, Math.round((node.mapX + dx) * 10) / 10));
        node.mapY = Math.max(8, Math.min(90, Math.round((node.mapY + dy) * 10) / 10));
        this.markDirty();
      });
    });
    this.root.querySelector('#cfsShowOnMapBtn')?.addEventListener('click', () => {
      this.viewMode = 'map';
      this.render();
    });
    this.root.querySelector('#cfsRemoveNodeBtn')?.addEventListener('click', () => {
      if (!this.selectedId) return;
      if (this.graph.nodes.length <= 1) {
        this.cb.onToast?.('Mantenha pelo menos 1 fase na campanha.', 2200);
        return;
      }
      this.cb.onPlaySfx?.('undo');
      this.graph = removeStageFromCampaignGraph(this.graph, this.selectedId);
      const ordered = getOrderedCampaignNodes(this.graph);
      this.selectedId = ordered[0]?.stageId ?? null;
      this.markDirty();
    });
  }
}
