import type {
  BridgeDef,
  Coord,
  Direction,
  ElementType,
  GameState,
  KnockbackPreview,
  PropType,
  ResolvedSkill,
  ResolvedTile,
  SkillDef,
  SkillLevelSpec,
  SkillPreview,
  TerrainType,
  TileRef,
  Unit,
} from './types.ts';
import { SKILLS, resolveSkill } from '../data/skills.ts';
import {
  getAllStageTiles,
  getLayerProp,
  getStageTilesAt,
  hasIndependentLayers,
  resolveStageTile,
  tileKey,
} from './customStages.ts';

export const BLOCKING_PROPS = new Set<PropType>([
  'pillar',
  'pillar-broken',
  'crate',
  'barrel',
  'barrel-explosive',
  'boulder',
]);

export const TALL_LOS_PROPS = new Set<PropType>(['pillar', 'pillar-broken', 'boulder']);

export const DESTRUCTIBLE_PROPS = new Set<PropType>(['crate', 'barrel', 'barrel-explosive']);

function refOf(x: number, y: number, layerId?: string): TileRef {
  return layerId ? { x, y, layerId } : { x, y };
}

export function keyOf(x: number, y: number): string {
  return `${x},${y}`;
}

export function distM(x1: number, y1: number, x2: number, y2: number): number {
  return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}

export function getTilesAt(state: GameState, x: number, y: number): ResolvedTile[] {
  return getStageTilesAt(state.stage, x, y, state.elevMap);
}

export function getTileAt(state: GameState, x: number, y: number, layerId?: string): ResolvedTile | null {
  return resolveStageTile(state.stage, x, y, layerId, state.elevMap);
}

export function getUnitTile(state: GameState, u: Unit): ResolvedTile | null {
  return getTileAt(state, u.x, u.y, u.layerId);
}

export function getUnitElev(state: GameState, u: Unit): number {
  return getUnitTile(state, u)?.elev ?? -1;
}

export function getElev(state: GameState, x: number, y: number, layerId?: string): number {
  if (x < 0 || y < 0 || x >= state.gridSize || y >= state.gridSize) return -1;
  if (layerId !== undefined && hasIndependentLayers(state.stage)) {
    const exact = getTilesAt(state, x, y).find((t) => t.layerId === layerId);
    return exact ? exact.elev : -1;
  }
  return state.elevMap[y][x];
}

export function pickStepTile(
  state: GameState,
  x: number,
  y: number,
  refElev: number,
  preferredLayerId?: string
): ResolvedTile | null {
  const tiles = getTilesAt(state, x, y);
  if (tiles.length === 0) return null;
  if (tiles.length === 1) return tiles[0];
  let best = tiles[0];
  let bestDiff = Math.abs(best.elev - refElev);
  for (let i = 1; i < tiles.length; i++) {
    const t = tiles[i];
    const diff = Math.abs(t.elev - refElev);
    if (diff < bestDiff) {
      best = t;
      bestDiff = diff;
    } else if (diff === bestDiff) {
      const tPref = preferredLayerId !== undefined && t.layerId === preferredLayerId;
      const bPref = preferredLayerId !== undefined && best.layerId === preferredLayerId;
      if (tPref && !bPref) best = t;
      else if (tPref === bPref && t.elev < best.elev) best = t;
      else if (tPref === bPref && t.elev === best.elev && t.score > best.score) best = t;
    }
  }
  return best;
}

export function getBridgeAt(state: GameState, x: number, y: number, layerId?: string): BridgeDef | null {
  if (hasIndependentLayers(state.stage)) {
    const tile = getTileAt(state, x, y, layerId);
    if (tile?.bridge) return { x, y, axis: tile.bridge.axis, style: tile.bridge.style };
  }
  return state.stage.bridges.find((b) => b.x === x && b.y === y) ?? null;
}

export function getTerrain(state: GameState, x: number, y: number, layerId?: string): TerrainType {
  const tile = getTileAt(state, x, y, layerId);
  if (!tile) return 'abyss';
  const e = tile.elev;
  if (e < 0) return 'abyss';
  if (tile.bridge || getBridgeAt(state, x, y, layerId)) return 'bridge';
  if (tile.terrain) return tile.terrain;
  if (state.stage.waterTiles.some((w) => w.x === x && w.y === y)) return 'water';
  if (state.stage.stoneTiles?.some((s) => s.x === x && s.y === y)) return 'stone';
  if (state.stage.grassTiles?.some((g) => g.x === x && g.y === y)) return 'grass';
  if (state.stage.sandTiles?.some((s) => s.x === x && s.y === y)) return 'sand';
  if (e >= 3) return 'stone';
  if ((x + y) % 3 === 0 || e === 0) return 'grass';
  return 'sand';
}

export function getProp(state: GameState, x: number, y: number, layerId?: string): PropType | null {
  return getLayerProp(state.props, state.stage, x, y, layerId)?.prop ?? null;
}

export function isTileBlocked(state: GameState, x: number, y: number, layerId?: string): boolean {
  const tile = getTileAt(state, x, y, layerId);
  if (tile) return tile.blocked;
  return Boolean(state.stage.blockedTiles?.some((b) => b.x === x && b.y === y));
}

export function isPropBlocking(state: GameState, x: number, y: number, layerId?: string): boolean {
  if (isTileBlocked(state, x, y, layerId)) return true;
  const p = getProp(state, x, y, layerId);
  return p !== null && BLOCKING_PROPS.has(p);
}

export function getUnitAt(state: GameState, x: number, y: number, layerId?: string): Unit | null {
  const matches = state.units.filter((u) => u.alive && !u.falling && u.x === x && u.y === y);
  if (matches.length === 0) return null;
  if (layerId !== undefined && hasIndependentLayers(state.stage)) {
    return matches.find((u) => getUnitTile(state, u)?.layerId === layerId) ?? null;
  }
  if (matches.length === 1) return matches[0];
  let best = matches[0];
  let bestScore = getUnitTile(state, best)?.score ?? -Infinity;
  for (let i = 1; i < matches.length; i++) {
    const sc = getUnitTile(state, matches[i])?.score ?? -Infinity;
    if (sc >= bestScore) {
      best = matches[i];
      bestScore = sc;
    }
  }
  return best;
}

export function getUnitById(state: GameState, id: string): Unit | null {
  return state.units.find((u) => u.id === id) ?? null;
}

export function getActiveUnit(state: GameState): Unit | null {
  const id = state.turnOrder[state.activeIdx];
  return state.units.find((u) => u.id === id) ?? null;
}

export function getUnitSkill(
  unit: Unit,
  skillId: string,
  skillsMap: Record<string, SkillDef> = SKILLS
): ResolvedSkill | null {
  const def = skillsMap[skillId];
  if (!def) return null;
  const lvl = unit.skillLevels[skillId] ?? (def.isUltimate || unit.team === 'enemy' ? 1 : 0);
  if (lvl <= 0) return null;
  return resolveSkill(def, lvl);
}

export function getPassiveSpec(
  unit: Unit,
  passiveId: string,
  skillsMap: Record<string, SkillDef> = SKILLS
): SkillLevelSpec | null {
  const isEquipped = Array.isArray(unit.equippedPassives)
    ? unit.equippedPassives.includes(passiveId)
    : unit.passiveId === passiveId;
  if (!isEquipped) return null;
  const lvl = unit.skillLevels[passiveId] ?? 0;
  if (lvl <= 0) return null;
  const def = skillsMap[passiveId];
  if (!def) return null;
  return def.levels[Math.max(0, Math.min(2, lvl - 1))];
}

export function getEquippedPassiveSpecs(
  unit: Unit,
  skillsMap: Record<string, SkillDef> = SKILLS
): Array<{ id: string; def: SkillDef; spec: SkillLevelSpec }> {
  const ids = Array.isArray(unit.equippedPassives)
    ? unit.equippedPassives
    : unit.passiveId
    ? [unit.passiveId]
    : [];
  const out: Array<{ id: string; def: SkillDef; spec: SkillLevelSpec }> = [];
  const seen = new Set<string>();
  for (const pid of ids) {
    if (!pid || seen.has(pid)) continue;
    seen.add(pid);
    const lvl = unit.skillLevels[pid] ?? 0;
    if (lvl <= 0) continue;
    const def = skillsMap[pid];
    if (!def) continue;
    const spec = def.levels[Math.max(0, Math.min(2, lvl - 1))];
    out.push({ id: pid, def, spec });
  }
  return out;
}

export function getEffectiveKnockback(caster: Unit, sk: ResolvedSkill): number {
  if (!sk.kb || sk.kb <= 0) return 0;
  const isMelee = sk.maxRange <= 1 || sk.kind === 'dash';
  return sk.kb + (isMelee ? (caster.kbBonus ?? 0) : 0);
}

export function calcSkillHeal(caster: Unit, rawHeal: number): number {
  if (rawHeal <= 0) return 0;
  const matkBonus = Math.floor((caster.matk ?? 0) * 0.2);
  const healMult = 1 + (caster.healBonusPct ?? 0) / 100;
  return Math.max(1, Math.round((rawHeal + matkBonus) * healMult));
}

export function vecToDir(dx: number, dy: number, fallback: Direction = 'E'): Direction {
  if (dx === 0 && dy === 0) return fallback;
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? 'E' : 'W';
  return dy >= 0 ? 'S' : 'N';
}

export function dirToVec(d: Direction): Coord {
  switch (d) {
    case 'N': return { x: 0, y: -1 };
    case 'S': return { x: 0, y: 1 };
    case 'E': return { x: 1, y: 0 };
    case 'W': return { x: -1, y: 0 };
  }
}

export function kbVec(cx: number, cy: number, tx: number, ty: number): Coord {
  const dx = tx - cx;
  const dy = ty - cy;
  if (Math.abs(dx) >= Math.abs(dy)) return { x: dx >= 0 ? 1 : -1, y: 0 };
  return { x: 0, y: dy >= 0 ? 1 : -1 };
}

export function getFacingTag(
  attacker: Coord,
  defender: Coord,
  defenderFacing: Direction
): { tag: 'frontal' | 'flank' | 'backstab'; bonusPct: number } {
  const fv = dirToVec(defenderFacing);
  const ax = attacker.x - defender.x;
  const ay = attacker.y - defender.y;
  const dot = ax * fv.x + ay * fv.y;
  if (dot < 0) {
    const cross = Math.abs(ax * fv.y - ay * fv.x);
    if (cross <= Math.abs(dot)) return { tag: 'backstab', bonusPct: 30 };
    return { tag: 'flank', bonusPct: 15 };
  }
  if (dot === 0 && (ax !== 0 || ay !== 0)) return { tag: 'flank', bonusPct: 15 };
  return { tag: 'frontal', bonusPct: 0 };
}

export interface ReachNode {
  x: number;
  y: number;
  layerId?: string;
  elev: number;
  cost: number;
  path: TileRef[];
}

export function getReachable(state: GameState, u: Unit): ReachNode[] {
  const startTile = getUnitTile(state, u);
  if (!startTile) return [];
  const startLayerId = startTile.layerId || undefined;
  const startKey = tileKey(u.x, u.y, startLayerId);
  const best = new Map<string, number>([[startKey, 0]]);
  const queue: ReachNode[] = [
    {
      x: u.x,
      y: u.y,
      layerId: startLayerId,
      elev: startTile.elev,
      cost: 0,
      path: [refOf(u.x, u.y, startLayerId)],
    },
  ];
  const out: ReachNode[] = [];
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length > 0) {
    queue.sort((a, b) => a.cost - b.cost);
    const cur = queue.shift()!;
    if (cur.cost > 0) out.push(cur);

    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      const neighborTiles = getTilesAt(state, nx, ny);
      if (neighborTiles.length === 0) continue;

      for (const nt of neighborTiles) {
        const nextLayerId = nt.layerId || undefined;
        if (isPropBlocking(state, nx, ny, nextLayerId)) continue;

        const occ = getUnitAt(state, nx, ny, nextLayerId);
        if (occ && occ.team !== u.team) continue;

        if (Math.abs(nt.elev - cur.elev) > u.jump) continue;

        const terr = getTerrain(state, nx, ny, nextLayerId);
        const stepCost = !u.flying && terr === 'water' ? 2 : 1;
        const nextCost = cur.cost + stepCost;
        if (nextCost > u.pm) continue;

        const k = tileKey(nx, ny, nextLayerId);
        const prev = best.get(k);
        if (prev !== undefined && prev <= nextCost) continue;
        best.set(k, nextCost);
        queue.push({
          x: nx,
          y: ny,
          layerId: nextLayerId,
          elev: nt.elev,
          cost: nextCost,
          path: [...cur.path, refOf(nx, ny, nextLayerId)],
        });
      }
    }
  }

  return out.filter((n) => !getUnitAt(state, n.x, n.y, n.layerId));
}

export function hasLineOfSight(state: GameState, from: TileRef, to: TileRef): boolean {
  const steps = Math.max(Math.abs(to.x - from.x), Math.abs(to.y - from.y));
  if (steps <= 1) return true;
  const fromE = getElev(state, from.x, from.y, from.layerId);
  const toE = getElev(state, to.x, to.y, to.layerId);

  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = Math.round(from.x + (to.x - from.x) * t);
    const y = Math.round(from.y + (to.y - from.y) * t);
    if (x === from.x && y === from.y) continue;
    if (x === to.x && y === to.y) continue;
    const tiles = getTilesAt(state, x, y);
    for (const tile of tiles) {
      const lid = tile.layerId || undefined;
      const prop = getProp(state, x, y, lid);
      if ((tile.blocked || (prop && TALL_LOS_PROPS.has(prop))) && tile.elev + 1 >= Math.max(fromE, toE)) {
        return false;
      }
    }
  }
  return true;
}

export function getBannerAt(
  state: GameState,
  x: number,
  y: number,
  layerId?: string
) {
  return (state.banners ?? []).find(
    (b) => b.x === x && b.y === y && (!layerId || !b.layerId || b.layerId === layerId)
  ) ?? null;
}

export function getAllyBannerDmgBonusPct(state: GameState, unit: Unit): number {
  let best = 0;
  for (const b of state.banners ?? []) {
    if (b.team !== unit.team || b.hp <= 0) continue;
    if (distM(b.x, b.y, unit.x, unit.y) <= b.radius) {
      if (b.dmgBonusPct > best) best = b.dmgBonusPct;
    }
  }
  return best;
}

export function getSkillHpCost(caster: Unit, sk: ResolvedSkill): number {
  if (caster.hp <= 1) return 0;
  let cost = 0;
  if (sk.hpCostPct && sk.hpCostPct > 0) {
    cost += Math.round((caster.maxHp * sk.hpCostPct) / 100);
  }
  if (sk.hpCostFlat && sk.hpCostFlat > 0) {
    cost += sk.hpCostFlat;
  }
  if (cost <= 0) return 0;
  return Math.min(caster.hp - 1, cost);
}

export function getBowExtendedRange(sk: ResolvedSkill): number {
  if (!sk.arcShot) return 0;
  if (sk.kind !== 'damage' || sk.selfCastOnly || sk.aoe === 'global') return 0;
  return sk.arcExtendedBonus ?? 2;
}

export function getBowMissChancePct(
  state: GameState,
  caster: Unit,
  sk: ResolvedSkill,
  target: Coord
): number {
  const ext = getBowExtendedRange(sk);
  if (ext <= 0) return 0;
  const normalMax = getEffectiveMaxRange(state, caster, sk);
  const d = distM(caster.x, caster.y, target.x, target.y);
  const extra = d - normalMax;
  if (extra <= 0) return 0;
  if (extra === 1) return 25;
  return 45;
}

export function getEffectiveMaxRange(state: GameState, caster: Unit, sk: ResolvedSkill): number {
  if (sk.maxRange <= 1 || sk.kind === 'heal' || sk.kind === 'buff' || sk.kind === 'leap') {
    return sk.maxRange;
  }
  const e = getUnitElev(state, caster);
  let bonus = 0;
  if (sk.arcShot && e >= 3) bonus += 1;
  // Passives such as Olho da Altitude / Mira dos Ventos add +range on high ground (elev >= 2), capped at +1 total
  if (sk.arcShot && e >= 2) {
    for (const { spec } of getEquippedPassiveSpecs(caster)) {
      if (spec.extraRangeHigh) bonus += spec.extraRangeHigh;
    }
  }
  return sk.maxRange + Math.min(1, bonus);
}

export function getSkillTiles(state: GameState, caster: Unit, sk: ResolvedSkill): TileRef[] {
  const casterTile = getUnitTile(state, caster);
  const casterLayerId = casterTile?.layerId || undefined;
  const casterElev = casterTile?.elev ?? -1;

  if (sk.selfCastOnly || (sk.minRange === 0 && sk.maxRange === 0)) {
    return [refOf(caster.x, caster.y, casterLayerId)];
  }
  const maxR = getEffectiveMaxRange(state, caster, sk) + getBowExtendedRange(sk);
  const out: TileRef[] = [];
  const allTiles = getAllStageTiles(state.stage, state.elevMap);

  for (const tile of allTiles) {
    const { x, y } = tile;
    const lid = tile.layerId || undefined;
    const d = distM(caster.x, caster.y, x, y);
    if (d < sk.minRange || d > maxR) continue;

    if (sk.requiresLine) {
      if (x !== caster.x && y !== caster.y) continue;
      const step = kbVec(caster.x, caster.y, x, y);
      let blocked = false;
      for (let i = 1; i < d; i++) {
        const mx = caster.x + step.x * i;
        const my = caster.y + step.y * i;
        const midTile = pickStepTile(state, mx, my, casterElev, casterLayerId);
        const midLid = midTile?.layerId || undefined;
        // Piercing line attacks pass straight through units (only blocked by terrain/props)
        const blockUnit = sk.aoe !== 'line' && getUnitAt(state, mx, my, midLid);
        if (!midTile || isPropBlocking(state, mx, my, midLid) || blockUnit) {
          blocked = true;
          break;
        }
      }
      if (blocked) continue;
    }

    if (sk.kind === 'leap' || sk.kind === 'summon') {
      if (getUnitAt(state, x, y, lid) || isPropBlocking(state, x, y, lid)) continue;
      if (getBannerAt(state, x, y, lid)) continue;
      if (sk.kind === 'summon' && getProp(state, x, y, lid)) continue;
      if (sk.kind === 'leap' && Math.abs(tile.elev - casterElev) > 2) continue;
    }

    if (
      sk.requiresLoS &&
      !hasLineOfSight(
        state,
        refOf(caster.x, caster.y, casterLayerId),
        refOf(x, y, lid)
      )
    ) {
      continue;
    }

    out.push(refOf(x, y, lid));
  }
  return out;
}

export function getSkillExtendedTiles(state: GameState, caster: Unit, sk: ResolvedSkill): TileRef[] {
  const ext = getBowExtendedRange(sk);
  if (ext <= 0) return [];
  const normalMax = getEffectiveMaxRange(state, caster, sk);
  return getSkillTiles(state, caster, sk).filter((t) => distM(caster.x, caster.y, t.x, t.y) > normalMax);
}

export function getAffectedTiles(state: GameState, sk: ResolvedSkill, target: TileRef, origin?: TileRef): TileRef[] {
  const targetTile = getTileAt(state, target.x, target.y, target.layerId);
  const tRef = refOf(target.x, target.y, (targetTile?.layerId ?? target.layerId) || undefined);
  if (sk.aoe === 'line' && origin) {
    const dir = kbVec(origin.x, origin.y, target.x, target.y);
    if (dir.x === 0 && dir.y === 0) return [tRef];
    const originTile = getTileAt(state, origin.x, origin.y, origin.layerId);
    let curElev = originTile?.elev ?? targetTile?.elev ?? 0;
    let curLid = (originTile?.layerId ?? origin.layerId) || undefined;
    const len = Math.max(1, sk.lineLength ?? sk.maxRange);
    const out: TileRef[] = [];
    for (let i = 1; i <= len; i++) {
      const nx = origin.x + dir.x * i;
      const ny = origin.y + dir.y * i;
      const nt = pickStepTile(state, nx, ny, curElev, curLid);
      if (!nt) break;
      const lid = nt.layerId || undefined;
      out.push(refOf(nx, ny, lid));
      // Stop piercing after hitting a solid tall obstacle (still includes tile if destructible crate/barrel)
      if (isPropBlocking(state, nx, ny, lid)) break;
      curElev = nt.elev;
      curLid = lid;
    }
    return out.length > 0 ? out : [tRef];
  }
  if (sk.aoe === 'global') {
    return getAllStageTiles(state.stage, state.elevMap).map((t) =>
      refOf(t.x, t.y, t.layerId || undefined)
    );
  }
  if (sk.aoe === 'cross2' || sk.aoe === 'diamond3') {
    const radius = sk.aoe === 'diamond3' ? 3 : 2;
    const out: TileRef[] = [];
    const seen = new Set<string>();
    const all = getAllStageTiles(state.stage, state.elevMap);
    for (const t of all) {
      if (distM(target.x, target.y, t.x, t.y) <= radius) {
        const lid = t.layerId || undefined;
        const k = tileKey(t.x, t.y, lid);
        if (!seen.has(k)) {
          seen.add(k);
          out.push(refOf(t.x, t.y, lid));
        }
      }
    }
    return out;
  }
  if (sk.aoe === 'square3') {
    const out: TileRef[] = [];
    const seen = new Set<string>();
    const all = getAllStageTiles(state.stage, state.elevMap);
    for (const t of all) {
      if (Math.abs(target.x - t.x) <= 1 && Math.abs(target.y - t.y) <= 1) {
        const lid = t.layerId || undefined;
        const k = tileKey(t.x, t.y, lid);
        if (!seen.has(k)) {
          seen.add(k);
          out.push(refOf(t.x, t.y, lid));
        }
      }
    }
    return out;
  }
  if (sk.aoe === 'cross') {
    const refElev = targetTile?.elev ?? 0;
    const out: TileRef[] = targetTile ? [tRef] : [];
    const offsets = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    for (const [dx, dy] of offsets) {
      const nt = pickStepTile(state, target.x + dx, target.y + dy, refElev, tRef.layerId);
      if (nt) out.push(refOf(nt.x, nt.y, nt.layerId || undefined));
    }
    return out;
  }
  return [tRef];
}

/**
 * Checks whether a tile inside a telegraphed cast is shielded by an obstacle
 * (pillar, crate, barrel, blocked wall, or higher step) when `blockedByObstacles` is true.
 */
export function isCastTileBlocked(
  state: GameState,
  cast: { losOrigin: TileRef; blockedByObstacles?: boolean; ignoreObstacles?: boolean },
  tile: TileRef
): boolean {
  if (!cast.blockedByObstacles || cast.ignoreObstacles) return false;
  if (cast.losOrigin.x === tile.x && cast.losOrigin.y === tile.y) return false;
  const fromE = getElev(state, cast.losOrigin.x, cast.losOrigin.y, cast.losOrigin.layerId);
  const steps = Math.max(Math.abs(tile.x - cast.losOrigin.x), Math.abs(tile.y - cast.losOrigin.y));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = Math.round(cast.losOrigin.x + (tile.x - cast.losOrigin.x) * t);
    const y = Math.round(cast.losOrigin.y + (tile.y - cast.losOrigin.y) * t);
    if (x === cast.losOrigin.x && y === cast.losOrigin.y) continue;
    if (x === tile.x && y === tile.y) continue;
    const tilesAt = getTilesAt(state, x, y);
    for (const mid of tilesAt) {
      const lid = mid.layerId || undefined;
      const prop = getProp(state, x, y, lid);
      const occ = getUnitAt(state, x, y, lid);
      if (mid.blocked || (prop && BLOCKING_PROPS.has(prop)) || mid.elev > fromE || occ?.providesCover) {
        return true;
      }
    }
  }
  return false;
}

export function getCrossNeighbors(state: GameState, c: Coord): Coord[] {
  return [
    { x: c.x + 1, y: c.y },
    { x: c.x - 1, y: c.y },
    { x: c.x, y: c.y + 1 },
    { x: c.x, y: c.y - 1 },
  ].filter((n) => n.x >= 0 && n.y >= 0 && n.x < state.gridSize && n.y < state.gridSize);
}

function resolveSkillStatType(sk: ResolvedSkill): 'atk' | 'matk' | 'rangedAtk' | 'hybrid' | 'adaptive' {
  if (sk.statType) return sk.statType;
  if (sk.arcShot && sk.element === 'wind') return 'rangedAtk';
  if (sk.element === 'physical') return 'atk';
  return 'matk';
}

function getOffenseStatForSkill(caster: Unit, sk: ResolvedSkill): number {
  const st = resolveSkillStatType(sk);
  if (st === 'atk') return caster.atk ?? 0;
  if (st === 'rangedAtk') return caster.rangedAtk ?? 0;
  if (st === 'adaptive') {
    return Math.max(caster.atk ?? 0, caster.matk ?? 0, caster.rangedAtk ?? 0);
  }
  if (st === 'hybrid') {
    const atk = caster.atk ?? 0;
    const matk = caster.matk ?? 0;
    return Math.round(Math.max(atk, matk) * 0.7 + Math.min(atk, matk) * 0.3);
  }
  return caster.matk ?? 0;
}

function getDefenseStatForSkill(target: Unit, sk: ResolvedSkill): number {
  const st = resolveSkillStatType(sk);
  if (st === 'matk') return target.mdef ?? 0;
  if (st === 'hybrid' || (st === 'adaptive' && sk.element !== 'physical')) {
    return Math.round(((target.def ?? 0) + (target.mdef ?? 0)) / 2);
  }
  return target.def ?? 0;
}

export function getElementalModPct(atkElem: ElementType, defElem?: ElementType): number {
  if (!defElem || atkElem === 'physical' || defElem === 'physical') return 0;
  // Luz ↔ Trevas (vantagem mútua)
  if ((atkElem === 'light' && defElem === 'dark') || (atkElem === 'dark' && defElem === 'light')) {
    return 25;
  }
  // Triângulo Água > Fogo > Natureza > Água
  if (
    (atkElem === 'water' && defElem === 'fire') ||
    (atkElem === 'fire' && defElem === 'nature') ||
    (atkElem === 'nature' && defElem === 'water')
  ) {
    return 25;
  }
  if (
    (atkElem === 'fire' && defElem === 'water') ||
    (atkElem === 'nature' && defElem === 'fire') ||
    (atkElem === 'water' && defElem === 'nature')
  ) {
    return -15;
  }
  return 0;
}

export function calcSkillDamage(
  state: GameState,
  caster: Unit,
  target: Unit,
  sk: ResolvedSkill,
  fromCoord: TileRef = { x: caster.x, y: caster.y, layerId: getUnitTile(state, caster)?.layerId || undefined }
): {
  dmg: number;
  elevModPct: number;
  facingTag: 'frontal' | 'flank' | 'backstab';
  facingModPct: number;
  lightBonus: boolean;
} {
  const base = sk.dmg ?? 0;
  const offenseStat = getOffenseStatForSkill(caster, sk);
  const defenseStat = getDefenseStatForSkill(target, sk);
  const statDelta = Math.round(offenseStat * 0.4) - Math.round(defenseStat * 0.35);
  const effectiveBase = Math.max(8, base + statDelta);

  const ce = getElev(state, fromCoord.x, fromCoord.y, fromCoord.layerId);
  const te = getUnitElev(state, target);
  const diff = ce - te;
  let elevModPct = diff > 0 ? Math.min(30, diff * 15) : diff < 0 ? -10 : 0;

  const casterPassives = getEquippedPassiveSpecs(caster);
  if (diff > 0) {
    for (const { spec } of casterPassives) {
      if (spec.extraElevPct) elevModPct += spec.extraElevPct;
    }
    if (caster.highGroundBonusPct) elevModPct += caster.highGroundBonusPct;
  }

  const facing = getFacingTag(fromCoord, { x: target.x, y: target.y }, target.facing);
  let facingModPct = facing.bonusPct;
  if (facing.tag === 'backstab') {
    for (const { spec } of casterPassives) {
      if (spec.extraBackstabPct) facingModPct += spec.extraBackstabPct;
    }
    if (caster.backstabBonusPct) facingModPct += caster.backstabBonusPct;
  }

  let beastBonusPct = 0;
  if (caster.druidForm === 'wolf' || caster.druidForm === 'bear') {
    for (const { spec } of casterPassives) {
      if (spec.beastBonusDmgPct) beastBonusPct += spec.beastBonusDmgPct;
    }
  }

  // Non-Light anti-flying bonuses (Light > Flying is [CORTADO] per GDD)
  const isLightAttack = sk.element === 'light';
  let flyingBonusPct = !isLightAttack && sk.bonusVsFlying && target.flying ? Math.round(sk.bonusVsFlying * 100) : 0;
  if (target.flying && !isLightAttack) {
    if (caster.vsFlyingBonusPct) flyingBonusPct += caster.vsFlyingBonusPct;
    let bestAuraVsFlying = 0;
    for (const ally of state.units) {
      if (!ally.alive || ally.falling || ally.team !== caster.team) continue;
      if (distM(ally.x, ally.y, caster.x, caster.y) > 2) continue;
      for (const { spec } of getEquippedPassiveSpecs(ally)) {
        if (spec.auraVsFlyingPct && spec.auraVsFlyingPct > bestAuraVsFlying) {
          bestAuraVsFlying = spec.auraVsFlyingPct;
        }
      }
    }
    flyingBonusPct += bestAuraVsFlying;
  }

  const elemMatchupPct = getElementalModPct(sk.element, target.element);
  const elemBonusPct = (sk.element !== 'physical' ? (caster.elemDmgPct ?? 0) : 0) + elemMatchupPct;

  // Vulnerable increases incoming damage (+25%), and dramatically amplifies backstabs (+25% extra!)
  let vulnPct = target.statuses.vulnerable > 0 ? 25 : 0;
  if (target.statuses.vulnerable > 0 && facing.tag === 'backstab') {
    vulnPct += 25;
  }

  // Berserk passive: damage scales up with missing HP
  let lowHpBonusPct = 0;
  const missingRatio = Math.max(0, 1 - caster.hp / Math.max(1, caster.maxHp));
  if (missingRatio > 0) {
    for (const { spec } of casterPassives) {
      if (spec.lowHpMaxBonusPct) lowHpBonusPct += Math.round(spec.lowHpMaxBonusPct * missingRatio);
    }
  }

  // Lancer war banner buff aura
  const bannerBonusPct = getAllyBannerDmgBonusPct(state, caster);

  // Bastion revenge charge (accumulated from direct hits taken on Bastion itself, never on the Drake)
  const revengeBonusPct = Math.max(0, caster.revengeChargePct ?? 0);

  const mult = 1 + (elevModPct + facingModPct + flyingBonusPct + vulnPct + beastBonusPct + elemBonusPct + lowHpBonusPct + bannerBonusPct + revengeBonusPct) / 100;

  let totalDmgRed = 0;
  for (const { spec } of getEquippedPassiveSpecs(target)) {
    if (spec.dmgReductionPct) totalDmgRed += spec.dmgReductionPct;
  }
  const cappedDmgRed = Math.min(60, totalDmgRed);
  const redMult = cappedDmgRed > 0 ? 1 - cappedDmgRed / 100 : 1;

  const dmg = Math.max(6, Math.round(effectiveBase * mult * redMult));
  return {
    dmg,
    elevModPct,
    facingTag: facing.tag,
    facingModPct,
    lightBonus: elemMatchupPct > 0 || flyingBonusPct > 0,
  };
}

/**
 * Steps tile-by-tile up to `amount` (supports KB 1, KB 2, pull, and kbResist accurately!).
 */
export function predictKnockback(
  state: GameState,
  origin: TileRef,
  target: Unit,
  amount: number,
  caster?: Unit,
  isPull = false
): KnockbackPreview {
  const rawDir = kbVec(origin.x, origin.y, target.x, target.y);
  const dir = isPull ? { x: -rawDir.x, y: -rawDir.y } : rawDir;
  const startTile = getUnitTile(state, target);
  const startLayerId = startTile?.layerId || undefined;
  let curX = target.x;
  let curY = target.y;
  let curLayerId = startLayerId;
  let curElev = startTile?.elev ?? getElev(state, target.x, target.y);
  const startElev = curElev;
  const effectiveAmount = Math.max(0, amount - (target.kbResist ?? 0));
  let totalCollPct = caster?.collisionBonusPct ?? 0;
  if (caster) {
    for (const { spec } of getEquippedPassiveSpecs(caster)) {
      if (spec.collisionBonusPct) totalCollPct += spec.collisionBonusPct;
    }
  }
  const collBonusMult = totalCollPct > 0 ? 1 + totalCollPct / 100 : 1;
  const collRedPct = Math.min(80, Math.max(0, target.collisionDmgRedPct ?? 0));
  const collDmg = Math.max(4, Math.round(14 * collBonusMult * (1 - collRedPct / 100)));

  for (let step = 1; step <= effectiveAmount; step++) {
    const nx = curX + dir.x;
    const ny = curY + dir.y;
    if (isPull && nx === origin.x && ny === origin.y) {
      break;
    }
    const nextTile = pickStepTile(state, nx, ny, curElev, curLayerId);

    if (!nextTile) {
      if (target.immuneToRingout) {
        return {
          targetId: target.id,
          from: { x: target.x, y: target.y, layerId: startLayerId },
          to: { x: curX, y: curY, layerId: curLayerId },
          destElev: curElev,
          outcome: 'none',
          collisionDmg: 0,
          fallDmg: 0,
        };
      }
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y, layerId: startLayerId },
        to: { x: nx, y: ny },
        destElev: -1,
        outcome: 'ringout',
        collisionDmg: 0,
        fallDmg: 0,
      };
    }

    const nextLayerId = nextTile.layerId || undefined;
    const destElev = nextTile.elev;
    const blocker = getUnitAt(state, nx, ny, nextLayerId);
    const prop = getProp(state, nx, ny, nextLayerId);

    if (prop === 'barrel-explosive') {
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y, layerId: startLayerId },
        to: { x: nx, y: ny, layerId: nextLayerId },
        destElev,
        outcome: 'barrel-boom',
        propType: prop,
        collisionDmg: collDmg,
        fallDmg: 0,
      };
    }
    if (blocker && blocker.id !== target.id) {
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y, layerId: startLayerId },
        to: { x: nx, y: ny, layerId: nextLayerId },
        destElev,
        outcome: 'collision-unit',
        blockerId: blocker.id,
        collisionDmg: collDmg,
        fallDmg: 0,
      };
    }
    if ((prop && BLOCKING_PROPS.has(prop)) || nextTile.blocked) {
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y, layerId: startLayerId },
        to: { x: nx, y: ny, layerId: nextLayerId },
        destElev,
        outcome: 'collision-prop',
        propType: prop ?? undefined,
        collisionDmg: collDmg,
        fallDmg: 0,
      };
    }
    curX = nx;
    curY = ny;
    curLayerId = nextLayerId;
    curElev = destElev;
  }

  const endElev = curElev;
  const drop = startElev - endElev;
  if (drop >= 2) {
    return {
      targetId: target.id,
      from: { x: target.x, y: target.y, layerId: startLayerId },
      to: { x: curX, y: curY, layerId: curLayerId },
      destElev: endElev,
      outcome: 'fall-drop',
      collisionDmg: 0,
      fallDmg: drop * 10,
    };
  }
  return {
    targetId: target.id,
    from: { x: target.x, y: target.y, layerId: startLayerId },
    to: { x: curX, y: curY, layerId: curLayerId },
    destElev: endElev,
    outcome: 'slide',
    collisionDmg: 0,
    fallDmg: 0,
  };
}

function computeChainBarrelPreview(
  state: GameState,
  initialBarrels: TileRef[]
): {
  chainBarrelTiles: TileRef[];
  chainBlastTiles: TileRef[];
  chainHitTargets: Array<{ unitId: string; dmg: number; at: TileRef }>;
} {
  const visitedBarrels = new Set<string>();
  const chainBarrelTiles: TileRef[] = [];
  const blastSeen = new Set<string>();
  const chainBlastTiles: TileRef[] = [];
  const dmgByUnit = new Map<string, { unitId: string; dmg: number; at: TileRef }>();
  const queue: TileRef[] = [...initialBarrels];

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const tile = getTileAt(state, cur.x, cur.y, cur.layerId);
    const ref: TileRef = {
      x: cur.x,
      y: cur.y,
      layerId: (tile?.layerId ?? cur.layerId) || undefined,
    };
    const bKey = tileKey(ref.x, ref.y, ref.layerId);
    if (visitedBarrels.has(bKey)) continue;
    if (getProp(state, ref.x, ref.y, ref.layerId) !== 'barrel-explosive') continue;
    visitedBarrels.add(bKey);
    chainBarrelTiles.push(ref);

    const blast: TileRef[] = [ref];
    for (const n of getCrossNeighbors(state, ref)) {
      const nt = pickStepTile(state, n.x, n.y, tile?.elev ?? 0, ref.layerId);
      if (nt) blast.push({ x: nt.x, y: nt.y, layerId: nt.layerId || undefined });
    }

    for (const bt of blast) {
      const btKey = tileKey(bt.x, bt.y, bt.layerId);
      if (!blastSeen.has(btKey)) {
        blastSeen.add(btKey);
        chainBlastTiles.push(bt);
      }
      const bProp = getProp(state, bt.x, bt.y, bt.layerId);
      if (bProp === 'barrel-explosive' && !visitedBarrels.has(btKey)) {
        queue.push(bt);
      }
      const hitUnit = getUnitAt(state, bt.x, bt.y, bt.layerId);
      if (hitUnit) {
        const prev = dmgByUnit.get(hitUnit.id);
        if (prev) {
          prev.dmg += 28;
        } else {
          dmgByUnit.set(hitUnit.id, {
            unitId: hitUnit.id,
            dmg: 28,
            at: { x: hitUnit.x, y: hitUnit.y, layerId: hitUnit.layerId },
          });
        }
      }
    }
  }

  return {
    chainBarrelTiles,
    chainBlastTiles,
    chainHitTargets: Array.from(dmgByUnit.values()),
  };
}

export function previewSkill(
  state: GameState,
  caster: Unit,
  sk: ResolvedSkill,
  targetCoord: TileRef
): SkillPreview {
  const validTiles = getSkillTiles(state, caster, sk);
  const inRange = validTiles.some(
    (t) => t.x === targetCoord.x && t.y === targetCoord.y && (!targetCoord.layerId || t.layerId === targetCoord.layerId)
  );
  const casterTileRef = refOf(caster.x, caster.y, getUnitTile(state, caster)?.layerId || undefined);
  const affectedTiles = getAffectedTiles(state, sk, targetCoord, casterTileRef);
  const missChancePct = getBowMissChancePct(state, caster, sk, targetCoord);
  const hpCost = getSkillHpCost(caster, sk);
  const swapTarget = Boolean(sk.swapWithTarget);

  if (!inRange) {
    return {
      valid: false,
      reason: 'Fora de alcance',
      affectedTiles: [],
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false,
    };
  }

  const cdLeft = caster.skillCooldowns?.[sk.id] ?? 0;
  if (cdLeft > 0) {
    return {
      valid: false,
      reason: `Recarga (${cdLeft}t)`,
      affectedTiles,
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false,
    };
  }
  if (caster.pa < sk.pa && !sk.isUltimate) {
    return {
      valid: false,
      reason: 'PA insuficiente',
      affectedTiles,
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false,
    };
  }
  if (sk.isUltimate && state.fury < 100) {
    return {
      valid: false,
      reason: 'Fúria insuficiente',
      affectedTiles,
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false,
    };
  }

  const casterTile = getUnitTile(state, caster);
  const casterLayerId = casterTile?.layerId || undefined;
  const fromCoord: TileRef =
    sk.kind === 'dash'
      ? (() => {
          const lx = targetCoord.x - kbVec(caster.x, caster.y, targetCoord.x, targetCoord.y).x;
          const ly = targetCoord.y - kbVec(caster.x, caster.y, targetCoord.x, targetCoord.y).y;
          const lt = pickStepTile(state, lx, ly, casterTile?.elev ?? 0, casterLayerId);
          return { x: lx, y: ly, layerId: lt?.layerId || undefined };
        })()
      : { x: caster.x, y: caster.y, layerId: casterLayerId };

  const primaryUnit = getUnitAt(state, targetCoord.x, targetCoord.y, targetCoord.layerId);
  const directBarrels = affectedTiles.filter((t) => getProp(state, t.x, t.y, t.layerId) === 'barrel-explosive');
  const bannerHits: NonNullable<SkillPreview['bannerHits']> = [];
  if (sk.kind === 'damage' || sk.kind === 'dash') {
    const estBannerDmg = Math.max(6, Math.round((sk.dmg ?? 0) * (1 + getAllyBannerDmgBonusPct(state, caster) / 100)));
    for (const t of affectedTiles) {
      const b = getBannerAt(state, t.x, t.y, t.layerId);
      if (b && b.team !== caster.team && b.hp > 0) {
        bannerHits.push({
          bannerId: b.id,
          name: b.name,
          hp: b.hp,
          maxHp: b.maxHp,
          dmg: estBannerDmg,
          lethal: estBannerDmg >= b.hp,
          at: refOf(b.x, b.y, b.layerId),
        });
      }
    }
  }

  const knockbacks: KnockbackPreview[] = [];
  const effectiveKb = getEffectiveKnockback(caster, sk);
  if (effectiveKb > 0 || (sk.pull && sk.pull > 0)) {
    for (const c of affectedTiles) {
      const u = getUnitAt(state, c.x, c.y, c.layerId);
      if (!u || u.id === caster.id || u.team === caster.team) continue;
      if (effectiveKb > 0) {
        knockbacks.push(predictKnockback(state, fromCoord, u, effectiveKb, caster, false));
      } else if (sk.pull && sk.pull > 0) {
        knockbacks.push(predictKnockback(state, fromCoord, u, sk.pull, caster, true));
      }
    }
  }

  const kbBarrels = knockbacks
    .filter((k) => k.outcome === 'barrel-boom')
    .map((k) => k.to);
  const allStartBarrels = [...directBarrels, ...kbBarrels];
  const chainPreview = allStartBarrels.length > 0 ? computeChainBarrelPreview(state, allStartBarrels) : null;
  const triggersBarrel = directBarrels.length > 0 || kbBarrels.length > 0;
  const chainExtras = chainPreview
    ? {
        chainBarrelTiles: chainPreview.chainBarrelTiles,
        chainBlastTiles: chainPreview.chainBlastTiles,
        chainHitTargets: chainPreview.chainHitTargets,
      }
    : {};
  const commonExtras = {
    ...(hpCost > 0 ? { hpCost } : {}),
    ...(missChancePct > 0 ? { missChancePct } : {}),
    ...(swapTarget ? { swapTarget } : {}),
    ...(bannerHits.length > 0 ? { bannerHits } : {}),
  };

  if (sk.kind === 'damage' || sk.kind === 'dash') {
    if (sk.isUltimate && sk.selfCastOnly) {
      return {
        valid: true,
        affectedTiles,
        dmg: sk.dmg,
        shield: sk.shield,
        elevModPct: 0,
        facingTag: 'frontal',
        facingModPct: 0,
        lightBonus: Boolean(sk.bonusVsFlying),
        knockbacks,
        triggersBarrel,
        ...chainExtras,
        ...commonExtras,
      };
    }
    if (primaryUnit && primaryUnit.team !== caster.team) {
      const calc = calcSkillDamage(state, caster, primaryUnit, sk, fromCoord);
      return {
        valid: true,
        affectedTiles,
        dmg: calc.dmg,
        elevModPct: calc.elevModPct,
        facingTag: calc.facingTag,
        facingModPct: calc.facingModPct,
        lightBonus: calc.lightBonus,
        knockbacks,
        triggersBarrel,
        ...chainExtras,
        ...commonExtras,
      };
    }
    return {
      valid:
        triggersBarrel ||
        bannerHits.length > 0 ||
        affectedTiles.some((c) => {
          const u = getUnitAt(state, c.x, c.y, c.layerId);
          return u !== null && u.team !== caster.team;
        }) ||
        affectedTiles.some((c) => {
          const p = getProp(state, c.x, c.y, c.layerId);
          return p === 'crate' || p === 'barrel';
        }),
      affectedTiles,
      dmg: sk.dmg,
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks,
      triggersBarrel,
      ...chainExtras,
      ...commonExtras,
    };
  }

  if (sk.kind === 'heal' || sk.kind === 'buff') {
    return {
      valid: sk.selfCastOnly || (primaryUnit !== null && primaryUnit.team === caster.team),
      affectedTiles,
      heal: sk.heal ? calcSkillHeal(caster, sk.heal) : undefined,
      shield: sk.shield,
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false,
      ...commonExtras,
    };
  }

  if (sk.kind === 'transform') {
    if (caster.transformedThisTurn) {
      return {
        valid: false,
        reason: 'Já se transformou neste turno',
        affectedTiles: [],
        elevModPct: 0,
        facingTag: 'frontal',
        facingModPct: 0,
        lightBonus: false,
        knockbacks: [],
        triggersBarrel: false,
      };
    }
    return {
      valid: true,
      affectedTiles: [affectedTiles[0] ?? targetCoord],
      heal: sk.heal,
      shield: sk.shield,
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false,
    };
  }

  if (sk.kind === 'summon') {
    const occ = getUnitAt(state, targetCoord.x, targetCoord.y, targetCoord.layerId);
    const prop = getProp(state, targetCoord.x, targetCoord.y, targetCoord.layerId);
    const banner = getBannerAt(state, targetCoord.x, targetCoord.y, targetCoord.layerId);
    return {
      valid: !occ && !prop && !banner,
      reason: occ || prop || banner ? 'Tile ocupado' : undefined,
      affectedTiles: [targetCoord],
      elevModPct: 0,
      facingTag: 'frontal',
      facingModPct: 0,
      lightBonus: false,
      knockbacks: [],
      triggersBarrel: false,
    };
  }

  return {
    valid: true,
    affectedTiles: [affectedTiles[0] ?? targetCoord],
    elevModPct: 0,
    facingTag: 'frontal',
    facingModPct: 0,
    lightBonus: false,
    knockbacks: [],
    triggersBarrel: false,
  };
}

/**
 * Computes all board tiles threatened by alive enemies (move range + longest damage skill range).
 * Pure helper used by the tactical Danger Zone overlay (HUD button / shortcut T).
 */
export function getEnemyThreatTiles(
  state: GameState,
  skillDefs: Record<string, SkillDef> = SKILLS
): TileRef[] {
  const threatMap = new Map<string, TileRef>();
  const allTiles: TileRef[] = hasIndependentLayers(state.stage)
    ? getAllStageTiles(state.stage).map((t) => refOf(t.x, t.y, t.layerId || undefined))
    : (() => {
        const list: TileRef[] = [];
        for (let y = 0; y < state.gridSize; y++) {
          for (let x = 0; x < state.gridSize; x++) {
            if (getElev(state, x, y) >= 0) {
              list.push(refOf(x, y));
            }
          }
        }
        return list;
      })();

  const enemies = state.units.filter((u) => u.team === 'enemy' && u.alive && !u.falling);
  for (const enemy of enemies) {
    const dmgSkills: ResolvedSkill[] = [];
    for (const sid of enemy.skills) {
      const def = skillDefs[sid];
      if (!def || def.isPassive || def.isUltimate) continue;
      const sk = resolveSkill(def, enemy.skillLevels?.[sid] ?? 1);
      if (sk.kind !== 'damage' && sk.kind !== 'dash') continue;
      if ((enemy.skillCooldowns?.[sk.id] ?? 0) > 1) continue;
      dmgSkills.push(sk);
    }
    if (dmgSkills.length === 0) continue;

    // Include enemy's current position plus reachable positions using maxPm
    const proxy: Unit = { ...enemy, pm: Math.max(0, enemy.maxPm || enemy.pm || 0) };
    const reachNodes = getReachable(state, proxy);
    const origins: TileRef[] = [
      refOf(enemy.x, enemy.y, enemy.layerId),
      ...reachNodes.map((n) => refOf(n.x, n.y, n.layerId)),
    ];

    const radialMax = dmgSkills
      .filter((s) => !s.requiresLine)
      .reduce((acc, s) => Math.max(acc, getEffectiveMaxRange(state, enemy, s)), 0);
    const lineMax = dmgSkills
      .filter((s) => s.requiresLine)
      .reduce((acc, s) => Math.max(acc, getEffectiveMaxRange(state, enemy, s)), 0);
    const minRadial = dmgSkills
      .filter((s) => !s.requiresLine)
      .reduce((acc, s) => Math.min(acc, s.minRange), radialMax > 0 ? Infinity : 0);

    for (const tile of allTiles) {
      const lid = tile.layerId || undefined;
      const tk = tileKey(tile.x, tile.y, lid);
      if (threatMap.has(tk)) continue;
      let hit = false;
      for (const org of origins) {
        const dx = Math.abs(tile.x - org.x);
        const dy = Math.abs(tile.y - org.y);
        const d = dx + dy;
        if (d === 0) continue;
        if (radialMax > 0 && d >= minRadial && d <= radialMax) {
          hit = true;
          break;
        }
        if (lineMax > 0 && (dx === 0 || dy === 0) && d <= lineMax) {
          hit = true;
          break;
        }
      }
      if (hit) {
        threatMap.set(tk, refOf(tile.x, tile.y, lid));
      }
    }
  }
  return Array.from(threatMap.values());
}
