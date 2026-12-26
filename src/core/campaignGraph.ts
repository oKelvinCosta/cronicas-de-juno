import type { CampaignGraph, CampaignNode, StageDef } from './types.ts';
import { STAGES } from '../data/stages.ts';

export type { CampaignGraph, CampaignNode };

export interface OrderedCampaignEntry {
  stage: StageDef;
  node: CampaignNode;
  order: number;
  roman: string;
}

export const OFFICIAL_STAGE_META: Record<
  string,
  {
    mapX: number;
    mapY: number;
    flowX: number;
    flowY: number;
    region: string;
    regionId: 'esgoto' | 'juno';
    nextIds: string[];
    isStart?: boolean;
  }
> = {
  // ── ATO I: ESGOTO DA CAPITAL DE BAIXO (6 fases • Nvl 1 -> 5 • 3 -> 5 heróis) ──
  'esgoto-1-grade': {
    mapX: 11,
    mapY: 72,
    flowX: 60,
    flowY: 230,
    region: 'Dreno Sul • Nvl 1',
    regionId: 'esgoto',
    nextIds: ['esgoto-2-canal'],
    isStart: true,
  },
  'esgoto-2-canal': {
    mapX: 29,
    mapY: 66,
    flowX: 290,
    flowY: 230,
    region: 'Aqueduto • Nvl 2',
    regionId: 'esgoto',
    nextIds: ['esgoto-3-comportas'],
  },
  'esgoto-3-comportas': {
    mapX: 33,
    mapY: 36,
    flowX: 520,
    flowY: 230,
    region: 'Represa Alta • Nvl 3',
    regionId: 'esgoto',
    nextIds: ['esgoto-4-passarela'],
  },
  'esgoto-4-passarela': {
    mapX: 56,
    mapY: 22,
    flowX: 750,
    flowY: 230,
    region: 'Fosso Suspenso • Nvl 4',
    regionId: 'esgoto',
    nextIds: ['esgoto-5-cisterna'],
  },
  'esgoto-5-cisterna': {
    mapX: 60,
    mapY: 57,
    flowX: 980,
    flowY: 230,
    region: 'Anel da Cúpula • Nvl 4',
    regionId: 'esgoto',
    nextIds: ['esgoto-6-fosso-hidra'],
  },
  'esgoto-6-fosso-hidra': {
    mapX: 83,
    mapY: 48,
    flowX: 1210,
    flowY: 230,
    region: 'Câmara Real • Nvl 5',
    regionId: 'esgoto',
    nextIds: ['cliff-of-harpies'],
  },
  // ── ATO II: PLATÔS DE JUNO (5 fases • Nvl 5 -> 9 • 4 -> 5 heróis) ──
  'cliff-of-harpies': {
    mapX: 16,
    mapY: 62,
    flowX: 1460,
    flowY: 230,
    region: 'Borda Sul • Nvl 5',
    regionId: 'juno',
    nextIds: ['broken-wind-bridge'],
  },
  'broken-wind-bridge': {
    mapX: 36,
    mapY: 36,
    flowX: 1690,
    flowY: 230,
    region: 'Desfiladeiro • Nvl 6',
    regionId: 'juno',
    nextIds: ['shattered-sky-altar'],
  },
  'shattered-sky-altar': {
    mapX: 58,
    mapY: 52,
    flowX: 1920,
    flowY: 230,
    region: 'Cume Solar • Nvl 7',
    regionId: 'juno',
    nextIds: ['stage4-cidadela'],
  },
  'stage4-cidadela': {
    mapX: 73,
    mapY: 30,
    flowX: 2150,
    flowY: 230,
    region: 'Muralha Celeste • Nvl 8',
    regionId: 'juno',
    nextIds: ['stage5-santuario'],
  },
  'stage5-santuario': {
    mapX: 84,
    mapY: 60,
    flowX: 2380,
    flowY: 230,
    region: 'Disco Solar • Nvl 9',
    regionId: 'juno',
    nextIds: [],
  },
};

export function toRoman(num: number): string {
  const n = Math.max(1, Math.floor(num));
  const table: Array<[number, string]> = [
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let rem = n;
  let out = '';
  for (const [val, sym] of table) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function cloneCampaignGraph(graph: CampaignGraph): CampaignGraph {
  return {
    version: 1,
    nodes: graph.nodes.map((n) => ({
      ...n,
      nextIds: [...n.nextIds],
    })),
  };
}

export function createDefaultCampaignGraph(stages: StageDef[] = STAGES): CampaignGraph {
  const campaignStages = stages.filter((s) => s.number !== 99 || Boolean(OFFICIAL_STAGE_META[s.id]));
  const base = campaignStages.length > 0 ? campaignStages : STAGES;
  const nodes: CampaignNode[] = base.map((st, idx) => {
    const preset = OFFICIAL_STAGE_META[st.id];
    const nextStage = idx + 1 < base.length ? base[idx + 1].id : null;
    const regionId = preset?.regionId ?? st.regionId;
    return {
      stageId: st.id,
      flowX: preset?.flowX ?? 70 + idx * 300,
      flowY: preset?.flowY ?? 165,
      mapX: preset?.mapX ?? clamp(18 + idx * 24, 8, 92),
      mapY: preset?.mapY ?? clamp(58 - (idx % 2) * 22, 12, 86),
      nextIds: preset
        ? preset.nextIds.filter((nid) => base.some((b) => b.id === nid))
        : nextStage
        ? [nextStage]
        : [],
      ...(idx === 0 || preset?.isStart ? { isStart: true } : {}),
      ...(preset?.region ? { region: preset.region } : {}),
      ...(regionId ? { regionId } : {}),
    };
  });
  return { version: 1, nodes };
}

export function normalizeCampaignGraph(
  raw: unknown,
  availableStages?: StageDef[]
): CampaignGraph {
  if (!raw || typeof raw !== 'object') {
    return createDefaultCampaignGraph(availableStages ?? STAGES);
  }
  const obj = raw as { nodes?: unknown };
  if (!Array.isArray(obj.nodes)) {
    return createDefaultCampaignGraph(availableStages ?? STAGES);
  }

  const validStageIds = availableStages
    ? new Set(availableStages.map((s) => s.id))
    : null;
  const seen = new Set<string>();
  const rawNodes: CampaignNode[] = [];

  for (let i = 0; i < obj.nodes.length; i++) {
    const item = obj.nodes[i];
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const stageId = typeof rec.stageId === 'string' ? rec.stageId.trim() : '';
    if (!stageId || seen.has(stageId)) continue;
    if (validStageIds && !validStageIds.has(stageId)) continue;
    seen.add(stageId);

    const preset = OFFICIAL_STAGE_META[stageId];
    const flowX =
      typeof rec.flowX === 'number' && Number.isFinite(rec.flowX)
        ? clamp(Math.round(rec.flowX), 16, 4000)
        : preset?.flowX ?? 70 + rawNodes.length * 300;
    const flowY =
      typeof rec.flowY === 'number' && Number.isFinite(rec.flowY)
        ? clamp(Math.round(rec.flowY), 16, 2400)
        : preset?.flowY ?? 165;
    const mapX =
      typeof rec.mapX === 'number' && Number.isFinite(rec.mapX)
        ? clamp(Math.round(rec.mapX * 10) / 10, 4, 96)
        : preset?.mapX ?? 50;
    const mapY =
      typeof rec.mapY === 'number' && Number.isFinite(rec.mapY)
        ? clamp(Math.round(rec.mapY * 10) / 10, 8, 90)
        : preset?.mapY ?? 50;

    const rawNext = Array.isArray(rec.nextIds) ? rec.nextIds : [];
    const nextIds: string[] = [];
    for (const nid of rawNext) {
      if (typeof nid !== 'string') continue;
      const clean = nid.trim();
      if (!clean || clean === stageId || nextIds.includes(clean)) continue;
      nextIds.push(clean);
    }

    const region =
      typeof rec.region === 'string' && rec.region.trim()
        ? rec.region.trim()
        : preset?.region;
    const regionId =
      rec.regionId === 'esgoto' || rec.regionId === 'juno'
        ? rec.regionId
        : preset?.regionId;

    rawNodes.push({
      stageId,
      flowX,
      flowY,
      mapX,
      mapY,
      nextIds,
      ...(rec.isStart === true ? { isStart: true } : {}),
      ...(region ? { region } : {}),
      ...(regionId ? { regionId } : {}),
    });
  }

  const nodeIds = new Set(rawNodes.map((n) => n.stageId));
  for (const n of rawNodes) {
    n.nextIds = n.nextIds.filter((nid) => nodeIds.has(nid));
  }

  if (rawNodes.length > 0 && !rawNodes.some((n) => n.isStart)) {
    const indeg = new Map<string, number>();
    for (const n of rawNodes) indeg.set(n.stageId, 0);
    for (const n of rawNodes) {
      for (const nxt of n.nextIds) {
        indeg.set(nxt, (indeg.get(nxt) ?? 0) + 1);
      }
    }
    const root =
      rawNodes.find((n) => (indeg.get(n.stageId) ?? 0) === 0) ?? rawNodes[0];
    root.isStart = true;
  }

  return { version: 1, nodes: rawNodes };
}

export function parseCampaignGraphJson(
  text: string,
  availableStages?: StageDef[]
): { graph: CampaignGraph | null; error?: string } {
  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { nodes?: unknown }).nodes)) {
      return { graph: null, error: 'JSON de campanha inválido (esperado { version, nodes }).' };
    }
    return { graph: normalizeCampaignGraph(parsed, availableStages) };
  } catch (err) {
    return { graph: null, error: err instanceof Error ? err.message : String(err) };
  }
}

export function getStartStageIds(graph: CampaignGraph): string[] {
  const starts = graph.nodes.filter((n) => n.isStart).map((n) => n.stageId);
  if (starts.length > 0) return starts;
  const indeg = new Map<string, number>();
  for (const n of graph.nodes) indeg.set(n.stageId, 0);
  for (const n of graph.nodes) {
    for (const nxt of n.nextIds) {
      indeg.set(nxt, (indeg.get(nxt) ?? 0) + 1);
    }
  }
  const roots = graph.nodes.filter((n) => (indeg.get(n.stageId) ?? 0) === 0).map((n) => n.stageId);
  if (roots.length > 0) return roots;
  return graph.nodes.length > 0 ? [graph.nodes[0].stageId] : [];
}

export function getPreviousCampaignStageIds(graph: CampaignGraph, stageId: string): string[] {
  return graph.nodes
    .filter((n) => n.nextIds.includes(stageId))
    .map((n) => n.stageId);
}

export function getNextCampaignStageIds(graph: CampaignGraph, stageId: string): string[] {
  const node = graph.nodes.find((n) => n.stageId === stageId);
  return node ? [...node.nextIds] : [];
}

export function getOrderedCampaignNodes(graph: CampaignGraph): CampaignNode[] {
  if (graph.nodes.length === 0) return [];
  const byId = new Map<string, CampaignNode>();
  const indeg = new Map<string, number>();
  for (const n of graph.nodes) {
    byId.set(n.stageId, n);
    indeg.set(n.stageId, 0);
  }
  for (const n of graph.nodes) {
    for (const nxt of n.nextIds) {
      if (byId.has(nxt)) indeg.set(nxt, (indeg.get(nxt) ?? 0) + 1);
    }
  }

  // Topological sort (Kahn) prioritizing start nodes & left-to-right canvas layout
  const sortQueue = (arr: CampaignNode[]): void => {
    arr.sort((a, b) => {
      const aStart = a.isStart ? 0 : 1;
      const bStart = b.isStart ? 0 : 1;
      if (aStart !== bStart) return aStart - bStart;
      if (Math.abs(a.flowX - b.flowX) > 24) return a.flowX - b.flowX;
      return a.flowY - b.flowY;
    });
  };

  const ready: CampaignNode[] = graph.nodes.filter((n) => (indeg.get(n.stageId) ?? 0) === 0);
  sortQueue(ready);

  const ordered: CampaignNode[] = [];
  const visited = new Set<string>();

  while (ready.length > 0) {
    const cur = ready.shift()!;
    if (visited.has(cur.stageId)) continue;
    visited.add(cur.stageId);
    ordered.push(cur);

    for (const nxtId of cur.nextIds) {
      const nxt = byId.get(nxtId);
      if (!nxt || visited.has(nxtId)) continue;
      const nextDeg = (indeg.get(nxtId) ?? 1) - 1;
      indeg.set(nxtId, nextDeg);
      if (nextDeg <= 0) {
        ready.push(nxt);
        sortQueue(ready);
      }
    }
  }

  if (ordered.length < graph.nodes.length) {
    const rest = graph.nodes.filter((n) => !visited.has(n.stageId));
    sortQueue(rest);
    ordered.push(...rest);
  }

  return ordered;
}

export function resolveOrderedCampaignStages(
  graph: CampaignGraph,
  stages: StageDef[]
): OrderedCampaignEntry[] {
  const stageMap = new Map<string, StageDef>();
  for (const s of stages) stageMap.set(s.id, s);

  const ordered = getOrderedCampaignNodes(graph);
  const out: OrderedCampaignEntry[] = [];
  for (const node of ordered) {
    const stage = stageMap.get(node.stageId);
    if (!stage) continue;
    const order = out.length;
    out.push({
      stage,
      node,
      order,
      roman: toRoman(order + 1),
    });
  }
  return out;
}

export function wouldCreateCycle(
  graph: CampaignGraph,
  fromId: string,
  toId: string
): boolean {
  if (fromId === toId) return true;
  const byId = new Map(graph.nodes.map((n) => [n.stageId, n]));
  const stack = [toId];
  const seen = new Set<string>();
  while (stack.length > 0) {
    const cur = stack.pop()!;
    if (cur === fromId) return true;
    if (seen.has(cur)) continue;
    seen.add(cur);
    const node = byId.get(cur);
    if (!node) continue;
    for (const nxt of node.nextIds) {
      if (!seen.has(nxt)) stack.push(nxt);
    }
  }
  return false;
}

export function linkCampaignNodes(
  graph: CampaignGraph,
  fromId: string,
  toId: string
): { graph: CampaignGraph; ok: boolean; reason?: string } {
  const next = cloneCampaignGraph(graph);
  const fromNode = next.nodes.find((n) => n.stageId === fromId);
  const toNode = next.nodes.find((n) => n.stageId === toId);
  if (!fromNode || !toNode) {
    return { graph: next, ok: false, reason: 'Nó não encontrado no fluxograma.' };
  }
  if (fromId === toId) {
    return { graph: next, ok: false, reason: 'Uma fase não pode apontar para si mesma.' };
  }
  if (fromNode.nextIds.includes(toId)) {
    return { graph: next, ok: true };
  }
  if (wouldCreateCycle(next, fromId, toId)) {
    return {
      graph: next,
      ok: false,
      reason: 'Ligação recusada: formaria um ciclo no fluxograma da campanha.',
    };
  }
  fromNode.nextIds.push(toId);
  return { graph: next, ok: true };
}

export function unlinkCampaignNodes(
  graph: CampaignGraph,
  fromId: string,
  toId: string
): CampaignGraph {
  const next = cloneCampaignGraph(graph);
  const fromNode = next.nodes.find((n) => n.stageId === fromId);
  if (fromNode) {
    fromNode.nextIds = fromNode.nextIds.filter((id) => id !== toId);
  }
  return next;
}

export function addStageToCampaignGraph(
  graph: CampaignGraph,
  stage: StageDef,
  opts?: { afterStageId?: string; mapX?: number; mapY?: number; asStart?: boolean }
): CampaignGraph {
  const next = cloneCampaignGraph(graph);
  if (next.nodes.some((n) => n.stageId === stage.id)) {
    return next;
  }

  const ordered = getOrderedCampaignNodes(next);
  const preset = OFFICIAL_STAGE_META[stage.id];
  let parent: CampaignNode | undefined;
  if (opts?.afterStageId) {
    parent = next.nodes.find((n) => n.stageId === opts.afterStageId);
  } else if (ordered.length > 0) {
    // Attach after the last node that currently has no outgoing edge (or simply last ordered node)
    const leaf = [...ordered].reverse().find((n) => n.nextIds.length === 0);
    parent = leaf ?? ordered[ordered.length - 1];
  }

  const count = next.nodes.length;
  const siblingOffset = parent ? parent.nextIds.length * 165 : 0;
  const flowX = preset?.flowX ?? (parent ? parent.flowX + 300 : 70 + count * 280);
  const flowY = preset?.flowY ?? (parent ? clamp(parent.flowY + siblingOffset, 60, 700) : 165);
  const mapX =
    opts?.mapX ??
    preset?.mapX ??
    (parent ? clamp(parent.mapX + 16, 8, 92) : clamp(22 + count * 18, 8, 92));
  const mapY =
    opts?.mapY ??
    preset?.mapY ??
    (parent ? clamp(parent.mapY + (count % 2 === 0 ? 12 : -12), 12, 86) : 50);

  const isStart = opts?.asStart ?? (next.nodes.length === 0 || Boolean(preset?.isStart));
  const newNode: CampaignNode = {
    stageId: stage.id,
    flowX,
    flowY,
    mapX,
    mapY,
    nextIds: [],
    ...(isStart ? { isStart: true } : {}),
    ...(preset?.region ? { region: preset.region } : {}),
  };

  next.nodes.push(newNode);
  if (parent && !opts?.asStart && !wouldCreateCycle(next, parent.stageId, newNode.stageId)) {
    parent.nextIds.push(newNode.stageId);
  }
  return next;
}

export function removeStageFromCampaignGraph(
  graph: CampaignGraph,
  stageId: string
): CampaignGraph {
  const next = cloneCampaignGraph(graph);
  next.nodes = next.nodes
    .filter((n) => n.stageId !== stageId)
    .map((n) => ({
      ...n,
      nextIds: n.nextIds.filter((id) => id !== stageId),
    }));
  if (next.nodes.length > 0 && !next.nodes.some((n) => n.isStart)) {
    next.nodes[0].isStart = true;
  }
  return next;
}

export function autoLayoutCampaignFlow(graph: CampaignGraph): CampaignGraph {
  const next = cloneCampaignGraph(graph);
  if (next.nodes.length === 0) return next;

  const ordered = getOrderedCampaignNodes(next);
  const depthById = new Map<string, number>();
  const byId = new Map(next.nodes.map((n) => [n.stageId, n]));

  for (const n of ordered) {
    if (!depthById.has(n.stageId)) {
      depthById.set(n.stageId, 0);
    }
    const d = depthById.get(n.stageId) ?? 0;
    for (const nxtId of n.nextIds) {
      const prevD = depthById.get(nxtId) ?? 0;
      if (d + 1 > prevD) depthById.set(nxtId, d + 1);
    }
  }

  const colBuckets = new Map<number, CampaignNode[]>();
  for (const n of ordered) {
    const col = depthById.get(n.stageId) ?? 0;
    const list = colBuckets.get(col) ?? [];
    list.push(byId.get(n.stageId)!);
    colBuckets.set(col, list);
  }

  for (const [col, list] of colBuckets.entries()) {
    const totalH = (list.length - 1) * 168;
    const baseY = Math.max(70, Math.round(230 - totalH / 2));
    list.forEach((node, rowIdx) => {
      node.flowX = 70 + col * 290;
      node.flowY = baseY + rowIdx * 168;
    });
  }

  return next;
}
