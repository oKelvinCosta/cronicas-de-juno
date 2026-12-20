import type { Coord, StageDef, StageLayerDef, StageLayerTile } from './types.ts';

export const DRAFT_STAGE_KEY = 'cronicas-de-juno-editor-draft-v1';
export const CUSTOM_STAGES_KEY = 'cronicas-de-juno-custom-stages-v1';
export const SELECTED_STAGE_KEY = 'cronicas-de-juno-editor-selected-v1';

export function getLayerTileElev(layer: StageLayerDef, tile: StageLayerTile): number {
  return tile.elev ?? layer.elev;
}

export function getLayerTileOffsetZ(layer: StageLayerDef, tile: StageLayerTile): number {
  return (layer.offsetZ ?? 0) + (tile.offsetZ ?? 0);
}

/**
 * Ensures stage.layers exists by migrating legacy elevMap into independent layers.
 * Each distinct elevation becomes its own independent StageLayerDef.
 */
export function ensureStageLayers(stage: StageDef): StageLayerDef[] {
  if (Array.isArray(stage.layers) && stage.layers.length > 0) {
    for (const l of stage.layers) {
      if (!l.tiles || typeof l.tiles !== 'object') l.tiles = {};
      if (l.visible === undefined) l.visible = true;
      if (l.locked === undefined) l.locked = false;
    }
    return stage.layers;
  }

  const size = stage.gridSize;
  const byElev = new Map<number, Record<string, StageLayerTile>>();
  byElev.set(0, {});

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const e = stage.elevMap[y]?.[x] ?? -1;
      if (e < 0) continue;
      if (!byElev.has(e)) byElev.set(e, {});
      const k = `${x},${y}`;
      const tileOff = stage.paintedBackdrop?.tileHeightOffsets?.[k];
      byElev.get(e)![k] = {
        x,
        y,
        ...(tileOff ? { offsetZ: tileOff } : {}),
      };
    }
  }

  const layers: StageLayerDef[] = Array.from(byElev.entries())
    .sort(([a], [b]) => a - b)
    .map(([elev, tiles]) => {
      const offZ = stage.paintedBackdrop?.elevOffsets?.[elev];
      return {
        id: `layer-${elev}`,
        name: stage.floorNames?.[elev]?.trim() || `Layer ${elev}`,
        elev,
        ...(offZ ? { offsetZ: offZ } : {}),
        visible: true,
        locked: false,
        tiles,
      };
    });

  stage.layers = layers;
  return layers;
}

/**
 * Treats every layer index as a floor level (index 0 = Andar 0, ..., index N-1 = Andar N-1).
 * Reordering layers via drag-and-drop shifts floor elevations and immediately impacts
 * movement, high-ground bonuses, and the Archer's Olho da Altitude passive!
 */
export function reindexLayersAsFloors(stage: StageDef): void {
  const layers = ensureStageLayers(stage);
  layers.forEach((layer, idx) => {
    const oldElev = layer.elev;
    const delta = idx - oldElev;
    layer.elev = idx;
    if (delta !== 0) {
      for (const tile of Object.values(layer.tiles)) {
        if (tile.elev !== undefined) {
          const shifted = Math.max(0, tile.elev + delta);
          if (shifted === idx) delete tile.elev;
          else tile.elev = shifted;
        }
      }
    }
  });
  syncElevMapFromLayers(stage);
}

/**
 * Recomputes stage.elevMap (highest tile at each x,y across layers) and keeps
 * paintedBackdrop.tileHeightOffsets aligned with the topmost tile so the tactical
 * engine & renderer always match the edited independent layers.
 */
export function syncElevMapFromLayers(stage: StageDef): void {
  const layers = ensureStageLayers(stage);
  const size = stage.gridSize;
  const nextMap: number[][] = [];
  const nextTopOffsets: Record<string, number> = {};
  const nextTopElev: number[][] = [];
  const nextTopScore: number[][] = [];
  const nextTopBlocked: boolean[][] = [];

  for (let y = 0; y < size; y++) {
    nextMap.push(Array(size).fill(-1));
    nextTopElev.push(Array(size).fill(-1));
    nextTopScore.push(Array(size).fill(-Infinity));
    nextTopBlocked.push(Array(size).fill(false));
  }

  // Higher effective height (elev + lifted offset) wins as the walkable top surface
  const dzScale = Math.abs(stage.paintedBackdrop?.dzV ?? -0.075) || 0.075;
  layers.forEach((layer, layerIdx) => {
    for (const tile of Object.values(layer.tiles)) {
      const { x, y } = tile;
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      const effElev = Math.max(0, Math.round(getLayerTileElev(layer, tile)));
      const offZ = getLayerTileOffsetZ(layer, tile);
      // Higher effective vertical height (remember negative offsetZ is UP!) wins
      const score = effElev - offZ / dzScale + layerIdx * 0.0001;
      if (score >= nextTopScore[y][x]) {
        nextTopScore[y][x] = score;
        nextTopElev[y][x] = effElev;
        nextMap[y][x] = effElev;
        nextTopBlocked[y][x] = Boolean(tile.blocked);
        const k = `${x},${y}`;
        if (Math.abs(offZ) >= 0.0001) nextTopOffsets[k] = offZ;
        else delete nextTopOffsets[k];
      }
    }
  });

  stage.elevMap = nextMap;
  if (stage.paintedBackdrop) {
    stage.paintedBackdrop.elevOffsets = {};
    stage.paintedBackdrop.tileHeightOffsets = nextTopOffsets;
  }
  // Keep global blockedTiles consistent with any layer tile explicitly marked blocked
  const legacyBlocked = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
  const mergedBlocked: Coord[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (nextMap[y][x] < 0) continue;
      const k = `${x},${y}`;
      // If any layer defines tiles at (x,y), respect the top tile's explicit boolean when defined;
      // otherwise preserve legacy blockedTiles entries.
      if (nextTopBlocked[y][x] || legacyBlocked.has(k)) {
        mergedBlocked.push({ x, y });
      }
    }
  }
  stage.blockedTiles = mergedBlocked;
}

export function createLayer(elev: number, existing: StageLayerDef[], name?: string): StageLayerDef {
  let n = elev;
  let id = `layer-${n}`;
  while (existing.some((l) => l.id === id)) {
    n++;
    id = `layer-${n}-${Date.now().toString(36).slice(-3)}`;
  }
  return {
    id,
    name: name ?? `Layer ${elev}`,
    elev,
    offsetZ: 0,
    visible: true,
    locked: false,
    tiles: {},
  };
}

export interface StageValidationReport {
  walkableTiles: number;
  ringoutEdgeTiles: number;
  heroCount: number;
  enemyCount: number;
  barrelCount: number;
  errors: string[];
  warnings: string[];
}

export function cloneStage(stage: StageDef): StageDef {
  return JSON.parse(JSON.stringify(stage)) as StageDef;
}

export function createBlankStage(gridSize = 10): StageDef {
  const size = Math.max(4, Math.min(24, Math.floor(gridSize)));
  const elevMap: number[][] = [];
  for (let y = 0; y < size; y++) {
    const row: number[] = [];
    for (let x = 0; x < size; x++) {
      const edge = x === 0 || y === 0 || x === size - 1 || y === size - 1;
      row.push(edge ? -1 : 0);
    }
    elevMap.push(row);
  }
  return {
    id: `custom-stage-${Date.now().toString(36)}`,
    number: 99,
    name: 'Nova Fase',
    subtitle: 'Cenário Customizado',
    theme: 'morning',
    turnLimit: 15,
    gridSize: size,
    skyBackgroundUrl: './assets/bg/sky-clouds-juno.jpg',
    paintedBackdrop: {
      imageUrl: '',
      imageAspect: 16 / 9,
      originU: 0.5,
      originV: 0.25,
      vxU: 0.042,
      vxV: 0.028,
      vyU: -0.042,
      vyV: 0.028,
      dzV: -0.075,
      fitMode: 'contain',
      floorScale: 0.92,
      floorOffsetX: 0,
      floorOffsetY: 0,
      floorOpacity: 1,
      elevOffsets: {},
      tileHeightOffsets: {},
    },
    blockedTiles: [],
    elevMap,
    waterTiles: [],
    stoneTiles: [],
    grassTiles: [],
    sandTiles: [],
    stairs: [],
    bridges: [],
    walls: [],
    vines: [],
    waterfallEdges: [],
    props: {},
    spawns: [
      {
        id: 'h1',
        name: 'Cavaleiro Sagrado',
        lvl: 1,
        team: 'hero',
        role: 'Guardião • Luz',
        emblem: '🛡',
        emblemBg: '#0369a1',
        sprite: 'knight',
        x: Math.min(size - 2, 2),
        y: Math.min(size - 2, 4),
        facing: 'E',
        maxHp: 145,
        maxPa: 3,
        maxPm: 4,
        spd: 13,
        jump: 1,
        flying: false,
        skills: ['estocada', 'impacto', 'investida_solar', 'bastiao'],
        passiveId: 'baluarte_juno',
      },
      {
        id: 'h2',
        name: 'Arqueiro Real',
        lvl: 1,
        team: 'hero',
        role: 'Atirador • Vento',
        emblem: '🏹',
        emblemBg: '#15803d',
        sprite: 'archer',
        x: Math.min(size - 2, 2),
        y: Math.min(size - 2, 2),
        facing: 'E',
        maxHp: 105,
        maxPa: 3,
        maxPm: 4,
        spd: 16,
        jump: 2,
        flying: false,
        skills: ['flecha_alta', 'tiro_repulsor', 'chuva_flechas', 'salto_acrobatico'],
        passiveId: 'olho_altitude',
      },
      {
        id: 'h3',
        name: 'Sacerdotisa',
        lvl: 1,
        team: 'hero',
        role: 'Celeste • Luz',
        emblem: '✚',
        emblemBg: '#a16207',
        sprite: 'priestess',
        x: Math.min(size - 2, 3),
        y: Math.min(size - 2, 3),
        facing: 'E',
        maxHp: 100,
        maxPa: 3,
        maxPm: 4,
        spd: 14,
        jump: 1,
        flying: false,
        skills: ['onda_solar', 'luz_curativa', 'julgamento_juno', 'bencao_celeste'],
        passiveId: 'aura_celestial',
      },
      {
        id: 'e1',
        name: 'Harpia Vento',
        lvl: 1,
        team: 'enemy',
        role: 'Voador • Vento',
        emblem: '🪶',
        emblemBg: '#7e22ce',
        sprite: 'harpy-wind',
        x: Math.max(1, size - 3),
        y: Math.max(1, 3),
        facing: 'W',
        maxHp: 82,
        maxPa: 2,
        maxPm: 3,
        spd: 12,
        jump: 2,
        flying: true,
        skills: ['garras', 'rajada_vento'],
      },
    ],
  };
}

export function validateStage(stage: StageDef): StageValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const size = stage.gridSize;
  const blockedSet = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
  const waterSet = new Set((stage.waterTiles ?? []).map((w) => `${w.x},${w.y}`));
  const bridgeSet = new Set((stage.bridges ?? []).map((b) => `${b.x},${b.y}`));

  let walkableTiles = 0;
  let ringoutEdgeTiles = 0;
  const getE = (x: number, y: number): number => {
    if (x < 0 || y < 0 || x >= size || y >= size) return -1;
    return stage.elevMap[y]?.[x] ?? -1;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const e = getE(x, y);
      if (e < 0) continue;
      if (!blockedSet.has(`${x},${y}`)) {
        walkableTiles++;
        if (getE(x + 1, y) < 0 || getE(x - 1, y) < 0 || getE(x, y + 1) < 0 || getE(x, y - 1) < 0) {
          ringoutEdgeTiles++;
        }
      }
    }
  }

  const seenSpawns = new Set<string>();
  const heroes = stage.spawns.filter((s) => s.team === 'hero');
  const enemies = stage.spawns.filter((s) => s.team === 'enemy');

  if (heroes.length === 0) errors.push('Adicione pelo menos 1 herói.');
  if (enemies.length === 0) errors.push('Adicione pelo menos 1 inimigo.');
  if (walkableTiles === 0) errors.push('Nenhum tile caminhável (elev >= 0) definido.');

  for (const s of stage.spawns) {
    const k = `${s.x},${s.y}`;
    if (seenSpawns.has(k)) errors.push(`Spawn duplicado em (${s.x},${s.y}) [${s.name}].`);
    seenSpawns.add(k);

    const e = getE(s.x, s.y);
    if (e < 0) errors.push(`${s.name} está em abismo (${s.x},${s.y}).`);
    else if (blockedSet.has(k)) errors.push(`${s.name} está em tile bloqueado (${s.x},${s.y}).`);
    else if (waterSet.has(k) && !bridgeSet.has(k) && !s.flying) {
      warnings.push(`${s.name} inicia dentro da água (${s.x},${s.y}).`);
    }
    const p = stage.props[k];
    if (p && ['pillar', 'pillar-broken', 'crate', 'barrel', 'barrel-explosive', 'boulder'].includes(p)) {
      errors.push(`${s.name} está sobre o prop "${p}" (${s.x},${s.y}).`);
    }
  }

  // BFS connectivity check from first hero for ground units (Δ <= 1)
  if (heroes.length > 0 && enemies.length > 0) {
    const start = heroes[0];
    if (getE(start.x, start.y) >= 0) {
      const visited = new Set<string>([`${start.x},${start.y}`]);
      const q: Coord[] = [{ x: start.x, y: start.y }];
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (q.length > 0) {
        const cur = q.shift()!;
        const ce = getE(cur.x, cur.y);
        for (const [dx, dy] of dirs) {
          const nx = cur.x + dx;
          const ny = cur.y + dy;
          const nk = `${nx},${ny}`;
          if (visited.has(nk)) continue;
          const ne = getE(nx, ny);
          if (ne < 0 || blockedSet.has(nk)) continue;
          if (Math.abs(ne - ce) > 1) continue;
          visited.add(nk);
          q.push({ x: nx, y: ny });
        }
      }
      const reachableEnemies = enemies.filter((e) => visited.has(`${e.x},${e.y}`));
      if (reachableEnemies.length === 0) {
        warnings.push('Nenhum inimigo é alcançável a pé (Δ≤1) pelo 1º herói (verifique escadas/desníveis).');
      }
    }
  }

  const barrelCount = Object.values(stage.props).filter((p) => p === 'barrel-explosive').length;
  return {
    walkableTiles,
    ringoutEdgeTiles,
    heroCount: heroes.length,
    enemyCount: enemies.length,
    barrelCount,
    errors,
    warnings,
  };
}

export function parseStageJson(raw: string): { stage?: StageDef; error?: string } {
  try {
    const data = JSON.parse(raw) as Partial<StageDef>;
    if (!data || typeof data !== 'object') return { error: 'JSON inválido.' };
    if (typeof data.gridSize !== 'number' || data.gridSize < 4 || data.gridSize > 24) {
      return { error: 'Campo "gridSize" ausente ou fora do intervalo (4–24).' };
    }
    if (!Array.isArray(data.elevMap) || data.elevMap.length !== data.gridSize) {
      return { error: 'Campo "elevMap" precisa ser uma matriz gridSize × gridSize.' };
    }
    if (!Array.isArray(data.spawns)) {
      return { error: 'Campo "spawns" precisa ser uma lista de unidades.' };
    }
    const stage: StageDef = {
      id: typeof data.id === 'string' && data.id.trim() ? data.id.trim() : `import-${Date.now().toString(36)}`,
      number: typeof data.number === 'number' ? data.number : 99,
      name: typeof data.name === 'string' && data.name.trim() ? data.name.trim() : 'Fase Importada',
      subtitle: typeof data.subtitle === 'string' ? data.subtitle : 'Importada via JSON',
      theme: data.theme === 'breezy' || data.theme === 'sunset' ? data.theme : 'morning',
      turnLimit: typeof data.turnLimit === 'number' ? Math.max(5, Math.floor(data.turnLimit)) : 15,
      gridSize: Math.floor(data.gridSize),
      skyBackgroundUrl: typeof data.skyBackgroundUrl === 'string' ? data.skyBackgroundUrl : './assets/bg/sky-clouds-juno.jpg',
      paintedBackdrop: data.paintedBackdrop ? { ...data.paintedBackdrop } : undefined,
      blockedTiles: Array.isArray(data.blockedTiles) ? data.blockedTiles : [],
      floorNames: data.floorNames && typeof data.floorNames === 'object' ? { ...data.floorNames } : {},
      layers: Array.isArray(data.layers)
        ? data.layers.map((l) => ({
            ...l,
            tiles: l.tiles && typeof l.tiles === 'object' ? { ...l.tiles } : {},
          }))
        : undefined,
      elevMap: data.elevMap.map((r) => (Array.isArray(r) ? r.map((v) => (typeof v === 'number' ? Math.floor(v) : -1)) : [])),
      waterTiles: Array.isArray(data.waterTiles) ? data.waterTiles : [],
      stoneTiles: Array.isArray(data.stoneTiles) ? data.stoneTiles : [],
      grassTiles: Array.isArray(data.grassTiles) ? data.grassTiles : [],
      sandTiles: Array.isArray(data.sandTiles) ? data.sandTiles : [],
      stairs: Array.isArray(data.stairs) ? data.stairs : [],
      bridges: Array.isArray(data.bridges) ? data.bridges : [],
      walls: Array.isArray(data.walls) ? data.walls : [],
      vines: Array.isArray(data.vines) ? data.vines : [],
      waterfallEdges: Array.isArray(data.waterfallEdges) ? data.waterfallEdges : [],
      props: data.props && typeof data.props === 'object' ? { ...data.props } : {},
      spawns: data.spawns.map((s) => ({ ...s })),
    };
    return { stage };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Erro ao interpretar JSON.' };
  }
}

export function serializeStageToTS(stage: StageDef): string {
  const safe = cloneStage(stage);
  // Keep Data URLs readable note if massive
  if (safe.paintedBackdrop?.imageUrl?.startsWith('data:')) {
    safe.paintedBackdrop.imageUrl = './assets/bg/SEU_CHAO.png';
  }
  if (safe.skyBackgroundUrl?.startsWith('data:')) {
    safe.skyBackgroundUrl = './assets/bg/SEU_FUNDO.jpg';
  }
  return `// Cole dentro do array STAGES em src/data/stages.ts\n${JSON.stringify(safe, null, 2)},`;
}

export function downloadStageJson(stage: StageDef): void {
  const blob = new Blob([JSON.stringify(stage, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${stage.id || 'fase-juno'}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function saveDraftStage(stage: StageDef): { ok: boolean; error?: string } {
  try {
    if (typeof localStorage === 'undefined') return { ok: false, error: 'localStorage indisponível.' };
    localStorage.setItem(DRAFT_STAGE_KEY, JSON.stringify(stage));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Imagem muito grande para o localStorage (~5 MB). Exporte o JSON ou use uma imagem menor.',
    };
  }
}

export function loadDraftStage(): StageDef | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(DRAFT_STAGE_KEY);
    if (!raw) return null;
    return parseStageJson(raw).stage ?? null;
  } catch {
    return null;
  }
}

export function clearDraftStage(): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(DRAFT_STAGE_KEY);
  } catch {
    // ignore
  }
}

export function loadCustomStages(): StageDef[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(CUSTOM_STAGES_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .map((item) => parseStageJson(JSON.stringify(item)).stage)
      .filter((s): s is StageDef => Boolean(s));
  } catch {
    return [];
  }
}

export function upsertCustomStage(stage: StageDef): { ok: boolean; error?: string } {
  try {
    if (typeof localStorage === 'undefined') return { ok: false, error: 'localStorage indisponível.' };
    const list = loadCustomStages().filter((s) => s.id !== stage.id);
    list.push(stage);
    localStorage.setItem(CUSTOM_STAGES_KEY, JSON.stringify(list));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Limite do localStorage atingido (~5 MB). Exporte o JSON ou reduza a imagem.',
    };
  }
}

export function clearCustomStages(): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(CUSTOM_STAGES_KEY);
  } catch {
    // ignore
  }
}

export function saveSelectedStageRef(ref: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(SELECTED_STAGE_KEY, ref);
  } catch {
    // ignore
  }
}

export function loadSelectedStageRef(): string | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(SELECTED_STAGE_KEY);
  } catch {
    return null;
  }
}
