import type {
  BridgeDef,
  Coord,
  Direction,
  GameState,
  KnockbackPreview,
  PropType,
  ResolvedSkill,
  SkillDef,
  SkillPreview,
  TerrainType,
  Unit,
} from './types.ts';
import { SKILLS, resolveSkill } from '../data/skills.ts';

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

export function keyOf(x: number, y: number): string {
  return `${x},${y}`;
}

export function distM(x1: number, y1: number, x2: number, y2: number): number {
  return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}

export function getElev(state: GameState, x: number, y: number): number {
  if (x < 0 || y < 0 || x >= state.gridSize || y >= state.gridSize) return -1;
  return state.elevMap[y][x];
}

export function getBridgeAt(state: GameState, x: number, y: number): BridgeDef | null {
  return state.stage.bridges.find((b) => b.x === x && b.y === y) ?? null;
}

export function getTerrain(state: GameState, x: number, y: number): TerrainType {
  const e = getElev(state, x, y);
  if (e < 0) return 'abyss';
  if (getBridgeAt(state, x, y)) return 'bridge';
  if (state.stage.waterTiles.some((w) => w.x === x && w.y === y)) return 'water';
  if (state.stage.stoneTiles?.some((s) => s.x === x && s.y === y)) return 'stone';
  if (state.stage.grassTiles?.some((g) => g.x === x && g.y === y)) return 'grass';
  if (state.stage.sandTiles?.some((s) => s.x === x && s.y === y)) return 'sand';
  if (e >= 3) return 'stone';
  if ((x + y) % 3 === 0 || e === 0) return 'grass';
  return 'sand';
}

export function getProp(state: GameState, x: number, y: number): PropType | null {
  return state.props[keyOf(x, y)] ?? null;
}

export function isTileBlocked(state: GameState, x: number, y: number): boolean {
  return Boolean(state.stage.blockedTiles?.some((b) => b.x === x && b.y === y));
}

export function isPropBlocking(state: GameState, x: number, y: number): boolean {
  if (isTileBlocked(state, x, y)) return true;
  const p = getProp(state, x, y);
  return p !== null && BLOCKING_PROPS.has(p);
}

export function getUnitAt(state: GameState, x: number, y: number): Unit | null {
  return state.units.find((u) => u.alive && !u.falling && u.x === x && u.y === y) ?? null;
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
  const lvl = unit.skillLevels[skillId] ?? (unit.team === 'enemy' ? 1 : 0);
  if (lvl <= 0) return null;
  return resolveSkill(def, lvl);
}

export function getPassiveSpec(
  unit: Unit,
  passiveId: string,
  skillsMap: Record<string, SkillDef> = SKILLS
) {
  const lvl = unit.skillLevels[passiveId] ?? 0;
  if (lvl <= 0) return null;
  const def = skillsMap[passiveId];
  if (!def) return null;
  return def.levels[Math.max(0, Math.min(2, lvl - 1))];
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
  cost: number;
  path: Coord[];
}

export function getReachable(state: GameState, u: Unit): ReachNode[] {
  const startKey = keyOf(u.x, u.y);
  const best = new Map<string, number>([[startKey, 0]]);
  const queue: ReachNode[] = [{ x: u.x, y: u.y, cost: 0, path: [{ x: u.x, y: u.y }] }];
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
      const elev = getElev(state, nx, ny);
      if (elev < 0 || isPropBlocking(state, nx, ny)) continue;

      const occ = getUnitAt(state, nx, ny);
      if (occ && occ.team !== u.team) continue;

      const curElev = getElev(state, cur.x, cur.y);
      if (Math.abs(elev - curElev) > u.jump) continue;

      const terr = getTerrain(state, nx, ny);
      const stepCost = !u.flying && terr === 'water' ? 2 : 1;
      const nextCost = cur.cost + stepCost;
      if (nextCost > u.pm) continue;

      const k = keyOf(nx, ny);
      const prev = best.get(k);
      if (prev !== undefined && prev <= nextCost) continue;
      best.set(k, nextCost);
      queue.push({ x: nx, y: ny, cost: nextCost, path: [...cur.path, { x: nx, y: ny }] });
    }
  }

  return out.filter((n) => !getUnitAt(state, n.x, n.y));
}

export function hasLineOfSight(state: GameState, from: Coord, to: Coord): boolean {
  const steps = Math.max(Math.abs(to.x - from.x), Math.abs(to.y - from.y));
  if (steps <= 1) return true;
  const fromE = getElev(state, from.x, from.y);
  const toE = getElev(state, to.x, to.y);

  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const x = Math.round(from.x + (to.x - from.x) * t);
    const y = Math.round(from.y + (to.y - from.y) * t);
    if (x === from.x && y === from.y) continue;
    if (x === to.x && y === to.y) continue;
    const prop = getProp(state, x, y);
    const e = getElev(state, x, y);
    if ((isTileBlocked(state, x, y) || (prop && TALL_LOS_PROPS.has(prop))) && e + 1 >= Math.max(fromE, toE)) {
      return false;
    }
  }
  return true;
}

export function getEffectiveMaxRange(state: GameState, caster: Unit, sk: ResolvedSkill): number {
  if (sk.maxRange <= 1 || sk.kind === 'heal' || sk.kind === 'buff' || sk.kind === 'leap') {
    return sk.maxRange;
  }
  const e = getElev(state, caster.x, caster.y);
  let range = sk.maxRange;
  if (sk.arcShot && e >= 3) range += 1;
  // Arqueiro passive: Olho da Altitude Lv 3 adds +1 range on high ground (elev >= 2)
  const archPass = getPassiveSpec(caster, 'olho_altitude');
  if (archPass?.extraRangeHigh && sk.arcShot && e >= 2) {
    range += archPass.extraRangeHigh;
  }
  return range;
}

export function getSkillTiles(state: GameState, caster: Unit, sk: ResolvedSkill): Coord[] {
  if (sk.selfCastOnly || (sk.minRange === 0 && sk.maxRange === 0)) {
    return [{ x: caster.x, y: caster.y }];
  }
  const maxR = getEffectiveMaxRange(state, caster, sk);
  const out: Coord[] = [];

  for (let y = 0; y < state.gridSize; y++) {
    for (let x = 0; x < state.gridSize; x++) {
      if (getElev(state, x, y) < 0) continue;
      const d = distM(caster.x, caster.y, x, y);
      if (d < sk.minRange || d > maxR) continue;

      if (sk.requiresLine) {
        if (x !== caster.x && y !== caster.y) continue;
        const step = kbVec(caster.x, caster.y, x, y);
        let blocked = false;
        for (let i = 1; i < d; i++) {
          const mx = caster.x + step.x * i;
          const my = caster.y + step.y * i;
          if (getElev(state, mx, my) < 0 || isPropBlocking(state, mx, my) || getUnitAt(state, mx, my)) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;
      }

      if (sk.kind === 'leap') {
        if (getUnitAt(state, x, y) || isPropBlocking(state, x, y)) continue;
        if (Math.abs(getElev(state, x, y) - getElev(state, caster.x, caster.y)) > 2) continue;
      }

      if (sk.requiresLoS && !hasLineOfSight(state, { x: caster.x, y: caster.y }, { x, y })) {
        continue;
      }

      out.push({ x, y });
    }
  }
  return out;
}

export function getAffectedTiles(state: GameState, sk: ResolvedSkill, target: Coord): Coord[] {
  if (sk.aoe === 'cross') {
    const offsets = [
      [0, 0],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    return offsets
      .map(([dx, dy]) => ({ x: target.x + dx, y: target.y + dy }))
      .filter((c) => getElev(state, c.x, c.y) >= 0);
  }
  return [target];
}

export function getCrossNeighbors(state: GameState, c: Coord): Coord[] {
  return [
    { x: c.x + 1, y: c.y },
    { x: c.x - 1, y: c.y },
    { x: c.x, y: c.y + 1 },
    { x: c.x, y: c.y - 1 },
  ].filter((n) => n.x >= 0 && n.y >= 0 && n.x < state.gridSize && n.y < state.gridSize);
}

export function calcSkillDamage(
  state: GameState,
  caster: Unit,
  target: Unit,
  sk: ResolvedSkill,
  fromCoord: Coord = { x: caster.x, y: caster.y }
): {
  dmg: number;
  elevModPct: number;
  facingTag: 'frontal' | 'flank' | 'backstab';
  facingModPct: number;
  lightBonus: boolean;
} {
  const base = sk.dmg ?? 0;
  const ce = getElev(state, fromCoord.x, fromCoord.y);
  const te = getElev(state, target.x, target.y);
  const diff = ce - te;
  let elevModPct = diff > 0 ? Math.min(30, diff * 15) : diff < 0 ? -10 : 0;

  // Archer passive: Olho da Altitude
  const archPass = getPassiveSpec(caster, 'olho_altitude');
  if (diff > 0 && archPass?.extraElevPct) {
    elevModPct += archPass.extraElevPct;
  }

  const facing = getFacingTag(fromCoord, { x: target.x, y: target.y }, target.facing);
  let facingModPct = facing.bonusPct;
  if (facing.tag === 'backstab' && archPass?.extraBackstabPct) {
    facingModPct += archPass.extraBackstabPct;
  }

  // Light bonus vs flying + Priestess Aura Celestial Lv 3 bonus!
  let flyingBonusPct = sk.bonusVsFlying && target.flying ? Math.round(sk.bonusVsFlying * 100) : 0;
  if (target.flying) {
    const auraAlly = state.units.find(
      (a) => a.alive && !a.falling && a.team === caster.team && a.skillLevels.aura_celestial >= 3 && distM(a.x, a.y, caster.x, caster.y) <= 2
    );
    if (auraAlly) {
      const auraSpec = getPassiveSpec(auraAlly, 'aura_celestial');
      if (auraSpec?.auraVsFlyingPct) flyingBonusPct += auraSpec.auraVsFlyingPct;
    }
  }

  const vulnPct = target.statuses.vulnerable > 0 ? 25 : 0;
  const mult = 1 + (elevModPct + facingModPct + flyingBonusPct + vulnPct) / 100;

  // Knight passive: Baluarte de Juno incoming damage reduction
  const targetPass = getPassiveSpec(target, 'baluarte_juno');
  const redMult = targetPass?.dmgReductionPct ? 1 - targetPass.dmgReductionPct / 100 : 1;

  const dmg = Math.max(6, Math.round(base * mult * redMult));
  return {
    dmg,
    elevModPct,
    facingTag: facing.tag,
    facingModPct,
    lightBonus: flyingBonusPct > 0,
  };
}

/**
 * Steps tile-by-tile up to `amount` (supports KB 1 and KB 2 accurately!).
 */
export function predictKnockback(
  state: GameState,
  origin: Coord,
  target: Unit,
  amount: number,
  caster?: Unit
): KnockbackPreview {
  const dir = kbVec(origin.x, origin.y, target.x, target.y);
  let curX = target.x;
  let curY = target.y;
  const startElev = getElev(state, target.x, target.y);
  const knightPass = caster ? getPassiveSpec(caster, 'baluarte_juno') : null;
  const collBonusMult = knightPass?.collisionBonusPct ? 1 + knightPass.collisionBonusPct / 100 : 1;
  const collDmg = Math.round(14 * collBonusMult);

  for (let step = 1; step <= amount; step++) {
    const nx = curX + dir.x;
    const ny = curY + dir.y;
    const destElev = getElev(state, nx, ny);
    const blocker = getUnitAt(state, nx, ny);
    const prop = getProp(state, nx, ny);

    if (destElev < 0) {
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y },
        to: { x: nx, y: ny },
        destElev: -1,
        outcome: 'ringout',
        collisionDmg: 0,
        fallDmg: 0,
      };
    }
    if (prop === 'barrel-explosive') {
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y },
        to: { x: nx, y: ny },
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
        from: { x: target.x, y: target.y },
        to: { x: nx, y: ny },
        destElev,
        outcome: 'collision-unit',
        blockerId: blocker.id,
        collisionDmg: collDmg,
        fallDmg: 0,
      };
    }
    if (prop && BLOCKING_PROPS.has(prop)) {
      return {
        targetId: target.id,
        from: { x: target.x, y: target.y },
        to: { x: nx, y: ny },
        destElev,
        outcome: 'collision-prop',
        propType: prop,
        collisionDmg: collDmg,
        fallDmg: 0,
      };
    }
    curX = nx;
    curY = ny;
  }

  const endElev = getElev(state, curX, curY);
  const drop = startElev - endElev;
  if (drop >= 2) {
    return {
      targetId: target.id,
      from: { x: target.x, y: target.y },
      to: { x: curX, y: curY },
      destElev: endElev,
      outcome: 'fall-drop',
      collisionDmg: 0,
      fallDmg: drop * 10,
    };
  }
  return {
    targetId: target.id,
    from: { x: target.x, y: target.y },
    to: { x: curX, y: curY },
    destElev: endElev,
    outcome: 'slide',
    collisionDmg: 0,
    fallDmg: 0,
  };
}

export function previewSkill(
  state: GameState,
  caster: Unit,
  sk: ResolvedSkill,
  targetCoord: Coord
): SkillPreview {
  const validTiles = getSkillTiles(state, caster, sk);
  const inRange = validTiles.some((t) => t.x === targetCoord.x && t.y === targetCoord.y);
  const affectedTiles = getAffectedTiles(state, sk, targetCoord);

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

  if (caster.pa < sk.pa) {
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

  const fromCoord: Coord =
    sk.kind === 'dash'
      ? {
          x: targetCoord.x - kbVec(caster.x, caster.y, targetCoord.x, targetCoord.y).x,
          y: targetCoord.y - kbVec(caster.x, caster.y, targetCoord.x, targetCoord.y).y,
        }
      : { x: caster.x, y: caster.y };

  const primaryUnit = getUnitAt(state, targetCoord.x, targetCoord.y);
  const triggersBarrel = affectedTiles.some((t) => getProp(state, t.x, t.y) === 'barrel-explosive');

  const knockbacks: KnockbackPreview[] = [];
  if (sk.kb) {
    for (const c of affectedTiles) {
      const u = getUnitAt(state, c.x, c.y);
      if (!u || u.id === caster.id || u.team === caster.team) continue;
      knockbacks.push(predictKnockback(state, fromCoord, u, sk.kb, caster));
    }
  }

  if (sk.kind === 'damage' || sk.kind === 'dash') {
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
      };
    }
    return {
      valid:
        triggersBarrel ||
        affectedTiles.some((c) => {
          const u = getUnitAt(state, c.x, c.y);
          return u !== null && u.team !== caster.team;
        }) ||
        affectedTiles.some((c) => {
          const p = getProp(state, c.x, c.y);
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
    };
  }

  if (sk.kind === 'heal' || sk.kind === 'buff') {
    return {
      valid: sk.selfCastOnly || (primaryUnit !== null && primaryUnit.team === caster.team),
      affectedTiles,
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

  return {
    valid: true,
    affectedTiles: [targetCoord],
    elevModPct: 0,
    facingTag: 'frontal',
    facingModPct: 0,
    lightBonus: false,
    knockbacks: [],
    triggersBarrel: false,
  };
}
