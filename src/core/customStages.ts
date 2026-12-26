import type { Coord, PropType, ResolvedTile, StageDef, StageLayerDef, StageLayerTile } from './types.ts';

export const DRAFT_STAGE_KEY = 'cronicas-de-juno-editor-draft-v1';
export const CUSTOM_STAGES_KEY = 'cronicas-de-juno-custom-stages-v1';
export const SELECTED_STAGE_KEY = 'cronicas-de-juno-editor-selected-v1';

export function hasIndependentLayers(stage: StageDef): boolean {
  return Array.isArray(stage.layers) && stage.layers.length > 0;
}

export function tileKey(x: number, y: number, layerId?: string): string {
  return layerId ? `${layerId}:${x},${y}` : `${x},${y}`;
}

/** Parses either a scoped prop key ("layerId:x,y") or a legacy key ("x,y"). */
export function parsePropKey(key: string): { layerId?: string; x: number; y: number } | null {
  const colonIdx = key.lastIndexOf(':');
  const coordPart = colonIdx >= 0 ? key.slice(colonIdx + 1) : key;
  const parts = coordPart.split(',');
  if (parts.length !== 2) return null;
  const x = Number(parts[0]);
  const y = Number(parts[1]);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return colonIdx >= 0 ? { layerId: key.slice(0, colonIdx), x, y } : { x, y };
}

export function getLayerTileElev(layer: StageLayerDef, tile: StageLayerTile): number {
  return tile.elev ?? layer.elev;
}

export function getLayerTileOffsetZ(layer: StageLayerDef, tile: StageLayerTile): number {
  return (layer.offsetZ ?? 0) + (tile.offsetZ ?? 0);
}

/** Unified visual height score shared by editor, renderer, picking and elevMap sync. */
export function getLayerTileScore(
  elev: number,
  offsetZ: number,
  dzV: number | undefined,
  layerIdx: number
): number {
  const dzScale = Math.abs(dzV ?? -0.075) || 0.075;
  // Negative offsetZ lifts a tile UP visually, so subtracting offsetZ / dzScale increases score.
  return elev - offsetZ / dzScale + layerIdx * 0.0001;
}

/**
 * Returns every independent tile stacked at (x, y), sorted bottom-to-top (ascending score).
 * Falls back cleanly to a single synthesized tile from elevMap for legacy stages without layers.
 */
export function getStageTilesAt(
  stage: StageDef,
  x: number,
  y: number,
  elevMapOverride?: number[][]
): ResolvedTile[] {
  const size = stage.gridSize;
  if (x < 0 || y < 0 || x >= size || y >= size) return [];

  const k = `${x},${y}`;
  const legacyBlocked = Boolean(stage.blockedTiles?.some((b) => b.x === x && b.y === y));

  if (hasIndependentLayers(stage)) {
    const out: ResolvedTile[] = [];
    const dzV = stage.paintedBackdrop?.dzV;
    stage.layers!.forEach((layer, layerIdx) => {
      const tile = layer.tiles?.[k];
      if (!tile) return;
      const effElev = Math.max(0, Math.round(getLayerTileElev(layer, tile)));
      const offsetZ = getLayerTileOffsetZ(layer, tile);
      out.push({
        x,
        y,
        layerId: layer.id,
        layerName: layer.name,
        layerIdx,
        elev: effElev,
        offsetZ,
        score: getLayerTileScore(effElev, offsetZ, dzV, layerIdx),
        // Legacy blockedTiles only applies below as a top-tile fallback when undefined
        blocked: tile.blocked === true,
        terrain: tile.terrain,
        bridge: tile.bridge,
        stair: tile.stair,
      });
    });
    if (out.length > 1) out.sort((a, b) => a.score - b.score);
    // Apply legacy blockedTiles ONLY to the topmost tile when its explicit flag is undefined
    if (out.length > 0 && legacyBlocked) {
      const top = out[out.length - 1];
      const topLayer = stage.layers![top.layerIdx];
      const rawTopTile = topLayer?.tiles?.[k];
      if (rawTopTile && rawTopTile.blocked === undefined) {
        top.blocked = true;
      }
    }
    return out;
  }

  const map = elevMapOverride ?? stage.elevMap;
  const e = map[y]?.[x] ?? -1;
  if (e < 0) return [];
  const cfg = stage.paintedBackdrop;
  const offZ = cfg ? (cfg.elevOffsets?.[e] ?? 0) + (cfg.tileHeightOffsets?.[k] ?? 0) : 0;
  return [
    {
      x,
      y,
      layerId: '',
      layerName: stage.floorNames?.[e]?.trim() || `Andar ${e}`,
      layerIdx: 0,
      elev: e,
      offsetZ: offZ,
      score: getLayerTileScore(e, offZ, cfg?.dzV, 0),
      blocked: legacyBlocked,
    },
  ];
}

/** Returns every walkable/placed tile across all layers of the stage. */
export function getAllStageTiles(stage: StageDef, elevMapOverride?: number[][]): ResolvedTile[] {
  const size = stage.gridSize;
  const out: ResolvedTile[] = [];
  if (hasIndependentLayers(stage)) {
    const legacyBlocked = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
    const dzV = stage.paintedBackdrop?.dzV;
    const topByXY = new Map<string, ResolvedTile>();
    stage.layers!.forEach((layer, layerIdx) => {
      if (!layer.tiles) return;
      for (const tile of Object.values(layer.tiles)) {
        const { x, y } = tile;
        if (x < 0 || y < 0 || x >= size || y >= size) continue;
        const effElev = Math.max(0, Math.round(getLayerTileElev(layer, tile)));
        const offsetZ = getLayerTileOffsetZ(layer, tile);
        const resolved: ResolvedTile = {
          x,
          y,
          layerId: layer.id,
          layerName: layer.name,
          layerIdx,
          elev: effElev,
          offsetZ,
          score: getLayerTileScore(effElev, offsetZ, dzV, layerIdx),
          blocked: tile.blocked === true,
          terrain: tile.terrain,
          bridge: tile.bridge,
          stair: tile.stair,
        };
        out.push(resolved);
        const xy = `${x},${y}`;
        const prevTop = topByXY.get(xy);
        if (!prevTop || resolved.score >= prevTop.score) topByXY.set(xy, resolved);
      }
    });
    if (legacyBlocked.size > 0) {
      for (const xy of legacyBlocked) {
        const top = topByXY.get(xy);
        if (!top) continue;
        const rawTile = stage.layers![top.layerIdx]?.tiles?.[xy];
        if (rawTile && rawTile.blocked === undefined) top.blocked = true;
      }
    }
    return out;
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tiles = getStageTilesAt(stage, x, y, elevMapOverride);
      if (tiles.length > 0) out.push(tiles[0]);
    }
  }
  return out;
}

/**
 * Resolves a specific (x, y, layerId?) tile. If layerId is provided and exists at (x, y),
 * returns that exact layer's tile; otherwise falls back to the topmost tile at (x, y).
 */
export function resolveStageTile(
  stage: StageDef,
  x: number,
  y: number,
  layerId?: string,
  elevMapOverride?: number[][]
): ResolvedTile | null {
  const tiles = getStageTilesAt(stage, x, y, elevMapOverride);
  if (tiles.length === 0) return null;
  if (layerId) {
    const exact = tiles.find((t) => t.layerId === layerId);
    if (exact) return exact;
  }
  return tiles[tiles.length - 1];
}

/**
 * Looks up a prop strictly for the given layer tile, with backwards compatibility for
 * legacy unscoped "x,y" prop keys (which belong to the topmost tile at (x, y)).
 */
export function getLayerProp(
  props: Record<string, PropType>,
  stage: StageDef,
  x: number,
  y: number,
  layerId?: string
): { key: string; prop: PropType } | null {
  if (hasIndependentLayers(stage)) {
    const targetLayerId = layerId || resolveStageTile(stage, x, y)?.layerId;
    if (targetLayerId) {
      const scopedKey = tileKey(x, y, targetLayerId);
      const scopedProp = props[scopedKey];
      if (scopedProp) return { key: scopedKey, prop: scopedProp };
    }
    const legacyKey = `${x},${y}`;
    const legacyProp = props[legacyKey];
    if (!legacyProp) return null;
    if (!targetLayerId) return { key: legacyKey, prop: legacyProp };
    const top = resolveStageTile(stage, x, y);
    if (top && top.layerId === targetLayerId) {
      return { key: legacyKey, prop: legacyProp };
    }
    return null;
  }
  const k = `${x},${y}`;
  const prop = props[k];
  return prop ? { key: k, prop } : null;
}

/** Writes a prop strictly onto the given layer tile's unique key without overwriting other layers. */
export function setLayerProp(
  stage: StageDef,
  x: number,
  y: number,
  layerId: string,
  prop: PropType
): void {
  const legacyKey = `${x},${y}`;
  if (hasIndependentLayers(stage)) {
    // If migrating a legacy top-layer prop, move it explicitly to its layer key first
    if (stage.props[legacyKey]) {
      const top = resolveStageTile(stage, x, y);
      if (top) {
        if (top.layerId !== layerId) {
          const topScoped = tileKey(x, y, top.layerId);
          if (!stage.props[topScoped]) stage.props[topScoped] = stage.props[legacyKey];
        }
        delete stage.props[legacyKey];
      }
    }
    stage.props[tileKey(x, y, layerId)] = prop;
  } else {
    stage.props[legacyKey] = prop;
  }
}

/** Deletes a prop strictly from the given layer tile without touching other layers at (x, y). */
export function deleteLayerProp(
  stage: StageDef,
  x: number,
  y: number,
  layerId: string
): boolean {
  const legacyKey = `${x},${y}`;
  if (hasIndependentLayers(stage)) {
    const scopedKey = tileKey(x, y, layerId);
    if (stage.props[scopedKey]) {
      delete stage.props[scopedKey];
      return true;
    }
    if (stage.props[legacyKey]) {
      const top = resolveStageTile(stage, x, y);
      if (top && top.layerId === layerId) {
        delete stage.props[legacyKey];
        return true;
      }
    }
    return false;
  }
  if (stage.props[legacyKey]) {
    delete stage.props[legacyKey];
    return true;
  }
  return false;
}

/**
 * Guarantees every layer has a unique id and migrates any legacy unscoped "x,y" props,
 * blockedTiles, terrain arrays, bridges and stairs onto their exact owning layer tile
 * so layers never collide when adding or removing entities.
 */
export function ensureUniqueLayerMesh(stage: StageDef): void {
  const layers = ensureStageLayers(stage);
  const usedIds = new Set<string>();
  const renamed = new Map<string, string>();
  for (let i = 0; i < layers.length; i++) {
    const l = layers[i];
    const orig = l.id && l.id.trim() ? l.id.trim() : `layer-${i}`;
    let next = orig;
    let suffix = 1;
    while (usedIds.has(next)) {
      next = `${orig}-${suffix++}`;
    }
    if (next !== l.id) {
      renamed.set(l.id, next);
      l.id = next;
    }
    usedIds.add(next);
  }
  if (renamed.size > 0) {
    for (const s of stage.spawns) {
      if (s.layerId && renamed.has(s.layerId)) s.layerId = renamed.get(s.layerId);
    }
  }

  // Migrate legacy unscoped props ("x,y") onto the topmost tile's unique key ("layerId:x,y")
  const nextProps: Record<string, PropType> = {};
  for (const [k, prop] of Object.entries(stage.props ?? {})) {
    const parsed = parsePropKey(k);
    if (!parsed) {
      nextProps[k] = prop;
      continue;
    }
    if (parsed.layerId) {
      const lid = renamed.get(parsed.layerId) ?? parsed.layerId;
      nextProps[tileKey(parsed.x, parsed.y, lid)] = prop;
    } else {
      const top = resolveStageTile(stage, parsed.x, parsed.y);
      if (top?.layerId) {
        const scoped = tileKey(parsed.x, parsed.y, top.layerId);
        if (!nextProps[scoped]) nextProps[scoped] = prop;
      } else {
        nextProps[k] = prop;
      }
    }
  }
  stage.props = nextProps;

  // Migrate legacy blockedTiles onto the topmost tile when undefined
  for (const b of stage.blockedTiles ?? []) {
    const top = resolveStageTile(stage, b.x, b.y);
    if (!top?.layerId) continue;
    const rawTile = layers[top.layerIdx]?.tiles?.[`${b.x},${b.y}`];
    if (rawTile && rawTile.blocked === undefined) rawTile.blocked = true;
  }

  // Migrate legacy terrain, bridge and stair entries onto the topmost matching tile when undefined
  const applyTerrain = (list: Coord[] | undefined, terr: 'stone' | 'grass' | 'sand' | 'water') => {
    for (const c of list ?? []) {
      const top = resolveStageTile(stage, c.x, c.y);
      if (!top?.layerId) continue;
      const rawTile = layers[top.layerIdx]?.tiles?.[`${c.x},${c.y}`];
      if (rawTile && rawTile.terrain === undefined) rawTile.terrain = terr;
    }
  };
  applyTerrain(stage.waterTiles, 'water');
  applyTerrain(stage.stoneTiles, 'stone');
  applyTerrain(stage.grassTiles, 'grass');
  applyTerrain(stage.sandTiles, 'sand');
  for (const br of stage.bridges ?? []) {
    const top = resolveStageTile(stage, br.x, br.y);
    if (!top?.layerId) continue;
    const rawTile = layers[top.layerIdx]?.tiles?.[`${br.x},${br.y}`];
    if (rawTile && rawTile.bridge === undefined) rawTile.bridge = { axis: br.axis, style: br.style };
  }
  for (const st of stage.stairs ?? []) {
    const top = resolveStageTile(stage, st.x, st.y);
    if (!top?.layerId) continue;
    const rawTile = layers[top.layerIdx]?.tiles?.[`${st.x},${st.y}`];
    if (rawTile && rawTile.stair === undefined) rawTile.stair = st.dir;
  }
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
  const nextTopBlocked: Array<Array<boolean | undefined>> = [];

  for (let y = 0; y < size; y++) {
    nextMap.push(Array(size).fill(-1));
    nextTopElev.push(Array(size).fill(-1));
    nextTopScore.push(Array(size).fill(-Infinity));
    nextTopBlocked.push(Array(size).fill(undefined));
  }

  // Higher effective height (elev + lifted offset) wins as the legacy 2D fallback top surface
  const dzV = stage.paintedBackdrop?.dzV;
  layers.forEach((layer, layerIdx) => {
    for (const tile of Object.values(layer.tiles)) {
      const { x, y } = tile;
      if (x < 0 || y < 0 || x >= size || y >= size) continue;
      const effElev = Math.max(0, Math.round(getLayerTileElev(layer, tile)));
      const offZ = getLayerTileOffsetZ(layer, tile);
      const score = getLayerTileScore(effElev, offZ, dzV, layerIdx);
      if (score >= nextTopScore[y][x]) {
        nextTopScore[y][x] = score;
        nextTopElev[y][x] = effElev;
        nextMap[y][x] = effElev;
        nextTopBlocked[y][x] = tile.blocked;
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
  // Keep global blockedTiles consistent with the top tile's explicit boolean when defined;
  // otherwise preserve legacy blockedTiles entries.
  const legacyBlocked = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
  const mergedBlocked: Coord[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (nextMap[y][x] < 0) continue;
      const k = `${x},${y}`;
      const explicit = nextTopBlocked[y][x];
      if (explicit === true || (explicit === undefined && legacyBlocked.has(k))) {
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
    skyBackgroundUrl: './assets/bg/sky-clouds-juno.webp',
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
        maxPa: 2,
        maxPm: 4,
        spd: 13,
        jump: 1,
        flying: false,
        skills: ['estocada', 'impacto', 'investida_solar', 'bastiao'],
        passiveId: 'baluarte_juno',
        ultimateId: 'egide_aurora',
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
        maxPa: 2,
        maxPm: 4,
        spd: 16,
        jump: 2,
        flying: false,
        skills: ['flecha_alta', 'tiro_repulsor', 'chuva_flechas', 'salto_acrobatico'],
        passiveId: 'olho_altitude',
        ultimateId: 'tempestade_plumas',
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
        maxPa: 2,
        maxPm: 4,
        spd: 14,
        jump: 1,
        flying: false,
        skills: ['onda_solar', 'luz_curativa', 'julgamento_juno', 'bencao_celeste'],
        passiveId: 'aura_celestial',
        ultimateId: 'halito_sol',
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
  const waterSet = new Set((stage.waterTiles ?? []).map((w) => `${w.x},${w.y}`));
  const bridgeSet = new Set((stage.bridges ?? []).map((b) => `${b.x},${b.y}`));
  const layered = hasIndependentLayers(stage);

  let walkableTiles = 0;
  let ringoutEdgeTiles = 0;
  const allTiles = getAllStageTiles(stage);

  for (const t of allTiles) {
    if (!t.blocked) {
      walkableTiles++;
      if (
        getStageTilesAt(stage, t.x + 1, t.y).length === 0 ||
        getStageTilesAt(stage, t.x - 1, t.y).length === 0 ||
        getStageTilesAt(stage, t.x, t.y + 1).length === 0 ||
        getStageTilesAt(stage, t.x, t.y - 1).length === 0
      ) {
        ringoutEdgeTiles++;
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
    const tile = resolveStageTile(stage, s.x, s.y, s.layerId);
    if (s.layerId && layered && tile && tile.layerId !== s.layerId) {
      warnings.push(`${s.name} referencia layer "${s.layerId}" ausente em (${s.x},${s.y}); usando "${tile.layerName}".`);
    }
    const sk = tileKey(s.x, s.y, layered ? tile?.layerId : undefined);
    if (seenSpawns.has(sk)) errors.push(`Spawn duplicado em (${s.x},${s.y}) [${s.name}].`);
    seenSpawns.add(sk);

    if (!tile) errors.push(`${s.name} está em abismo (${s.x},${s.y}).`);
    else if (tile.blocked) errors.push(`${s.name} está em tile bloqueado (${s.x},${s.y}).`);
    else if (((tile.terrain === 'water') || (!tile.terrain && waterSet.has(k))) && !tile.bridge && !bridgeSet.has(k) && !s.flying) {
      warnings.push(`${s.name} inicia dentro da água (${s.x},${s.y}).`);
    }
    const propMatch = getLayerProp(stage.props, stage, s.x, s.y, tile?.layerId);
    const p = propMatch?.prop;
    if (p && ['pillar', 'pillar-broken', 'crate', 'barrel', 'barrel-explosive', 'boulder'].includes(p)) {
      errors.push(`${s.name} está sobre o prop "${p}" (${s.x},${s.y}).`);
    }
  }

  // BFS connectivity check from first hero across all stacked layers (Δ <= 1)
  if (heroes.length > 0 && enemies.length > 0) {
    const startHero = heroes[0];
    const startTile = resolveStageTile(stage, startHero.x, startHero.y, startHero.layerId);
    if (startTile) {
      const startKey = tileKey(startTile.x, startTile.y, startTile.layerId);
      const visited = new Set<string>([startKey]);
      const q: ResolvedTile[] = [startTile];
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (q.length > 0) {
        const cur = q.shift()!;
        for (const [dx, dy] of dirs) {
          const nx = cur.x + dx;
          const ny = cur.y + dy;
          if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
          for (const nt of getStageTilesAt(stage, nx, ny)) {
            if (nt.blocked || Math.abs(nt.elev - cur.elev) > 1) continue;
            const nk = tileKey(nt.x, nt.y, nt.layerId);
            if (visited.has(nk)) continue;
            visited.add(nk);
            q.push(nt);
          }
        }
      }
      const reachableEnemies = enemies.filter((e) => {
        const et = resolveStageTile(stage, e.x, e.y, e.layerId);
        return et ? visited.has(tileKey(et.x, et.y, et.layerId)) : false;
      });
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
      skyBackgroundUrl: typeof data.skyBackgroundUrl === 'string' ? data.skyBackgroundUrl : './assets/bg/sky-clouds-juno.webp',
      paintedBackdrop: data.paintedBackdrop ? { ...data.paintedBackdrop } : undefined,
      blockedTiles: Array.isArray(data.blockedTiles) ? data.blockedTiles : [],
      floorNames: data.floorNames && typeof data.floorNames === 'object' ? { ...data.floorNames } : {},
      layers: Array.isArray(data.layers)
        ? data.layers.map((l) => {
            const clonedTiles: Record<string, StageLayerTile> = {};
            if (l.tiles && typeof l.tiles === 'object') {
              for (const [k, t] of Object.entries(l.tiles)) {
                if (t && typeof t === 'object') clonedTiles[k] = { ...t };
              }
            }
            return { ...l, tiles: clonedTiles };
          })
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
      maxDeploy: typeof data.maxDeploy === 'number' ? Math.max(1, Math.floor(data.maxDeploy)) : undefined,
      deployTiles: Array.isArray(data.deployTiles) ? data.deployTiles.map((t) => ({ ...t })) : undefined,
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
