import type { GameState, HeroAIRole, ResolvedSkill, SkillDef, TileRef, Unit } from './types.ts';
import {
  distM,
  getReachable,
  getSkillTiles,
  getUnitAt,
  getUnitElev,
  getUnitSkill,
  previewSkill,
} from './rules.ts';

export interface AIDecision {
  moveTo?: TileRef;
  skill?: ResolvedSkill;
  targetCoord?: TileRef;
}

interface RoleWeights {
  elevWeight: number;
  distPull: number;          // > 0 closes distance; negative or ranged band prefers distance
  preferRangeBand?: [number, number];
  allyProximity: number;     // bonus per close ally
  dmgMult: number;
  killBonus: number;
  backstabBonus: number;
  highGroundDmgBonus: number;
  ringoutBonus: number;
  barrelBonus: number;
  healThreshold: number;
  healMult: number;
  healCritBonus: number;
  buffHpThreshold: number;
  buffScore: number;
  peelKbBonus: number;
}

const ROLE_WEIGHTS: Record<HeroAIRole, RoleWeights> = {
  aggressive: {
    elevWeight: 2.0,
    distPull: 3.8,
    allyProximity: 0,
    dmgMult: 1.55,
    killBonus: 78,
    backstabBonus: 20,
    highGroundDmgBonus: 12,
    ringoutBonus: 190,
    barrelBonus: 42,
    healThreshold: 0.35,
    healMult: 0.95,
    healCritBonus: 20,
    buffHpThreshold: 0.4,
    buffScore: 16,
    peelKbBonus: 0,
  },
  tactical: {
    elevWeight: 6.5,
    distPull: 2.2,
    preferRangeBand: [2, 4],
    allyProximity: 1.0,
    dmgMult: 1.2,
    killBonus: 60,
    backstabBonus: 26,
    highGroundDmgBonus: 22,
    ringoutBonus: 185,
    barrelBonus: 44,
    healThreshold: 0.72,
    healMult: 1.5,
    healCritBonus: 35,
    buffHpThreshold: 0.65,
    buffScore: 26,
    peelKbBonus: 8,
  },
  guardian: {
    elevWeight: 2.5,
    distPull: 2.8,
    allyProximity: 4.5,
    dmgMult: 1.05,
    killBonus: 50,
    backstabBonus: 12,
    highGroundDmgBonus: 10,
    ringoutBonus: 165,
    barrelBonus: 26,
    healThreshold: 0.7,
    healMult: 1.4,
    healCritBonus: 30,
    buffHpThreshold: 0.98,
    buffScore: 58,
    peelKbBonus: 22,
  },
  support: {
    elevWeight: 4.2,
    distPull: 0.4,
    preferRangeBand: [3, 5],
    allyProximity: 3.6,
    dmgMult: 0.85,
    killBonus: 40,
    backstabBonus: 10,
    highGroundDmgBonus: 10,
    ringoutBonus: 145,
    barrelBonus: 22,
    healThreshold: 0.92,
    healMult: 2.35,
    healCritBonus: 72,
    buffHpThreshold: 0.95,
    buffScore: 48,
    peelKbBonus: 14,
  },
};

export function chooseBestAction(
  state: GameState,
  u: Unit,
  skillsMap: Record<string, SkillDef>
): AIDecision {
  const foes = state.units.filter((f) => f.team !== u.team && f.alive && !f.falling);
  if (foes.length === 0) return {};
  const allies = state.units.filter((a) => a.team === u.team && a.id !== u.id && a.alive && !a.falling);
  const role: HeroAIRole = u.team === 'hero' ? (u.aiRole ?? 'tactical') : 'aggressive';
  const w = ROLE_WEIGHTS[role];

  const moveCandidates: Array<TileRef | null> = [
    null,
    ...getReachable(state, u).map((n) => ({ x: n.x, y: n.y, layerId: n.layerId })),
  ];

  const skillList: ResolvedSkill[] = u.skills
    .map((id) => getUnitSkill(u, id, skillsMap))
    .filter((s): s is ResolvedSkill => s !== null)
    .filter((s) => !s.isPassive && s.pa <= u.pa && s.kind !== 'leap');

  const isRangedUnit = skillList.some((s) => s.kind === 'damage' && s.maxRange >= 3);
  const woundedAllyNearby = allies.some((a) => a.hp < a.maxHp * 0.65);

  let bestScore = -99999;
  let best: AIDecision = {};

  for (const pos of moveCandidates) {
    const oldX = u.x;
    const oldY = u.y;
    const oldLayerId = u.layerId;
    if (pos) {
      u.x = pos.x;
      u.y = pos.y;
      u.layerId = pos.layerId;
    }

    const myElev = getUnitElev(state, u);
    const nearestFoeDist = Math.min(...foes.map((f) => distM(u.x, u.y, f.x, f.y)));
    let distScore = -nearestFoeDist * w.distPull;
    if (w.preferRangeBand && (isRangedUnit || role === 'support')) {
      const [minD, maxD] = w.preferRangeBand;
      if (nearestFoeDist < minD) distScore = -(minD - nearestFoeDist) * 5.2;
      else if (nearestFoeDist > maxD) distScore = -(nearestFoeDist - maxD) * 2.4;
      else distScore = 6;
    }

    let allyScore = 0;
    if (allies.length > 0 && w.allyProximity > 0) {
      const nearestAllyDist = Math.min(...allies.map((a) => distM(u.x, u.y, a.x, a.y)));
      allyScore = nearestAllyDist <= 2 ? w.allyProximity * 2.2 : nearestAllyDist <= 3 ? w.allyProximity : 0;
      if (role === 'guardian' && woundedAllyNearby) {
        const wounded = allies.filter((a) => a.hp < a.maxHp * 0.65);
        const wDist = Math.min(...wounded.map((a) => distM(u.x, u.y, a.x, a.y)));
        allyScore += Math.max(0, 4 - wDist) * 3.5;
      }
    }

    const basePosScore = myElev * w.elevWeight + distScore + allyScore;

    if (basePosScore > bestScore) {
      bestScore = basePosScore;
      best = pos ? { moveTo: pos } : {};
    }

    for (const sk of skillList) {
      const tiles = getSkillTiles(state, u, sk);
      for (const tc of tiles) {
        const pv = previewSkill(state, u, sk, tc);
        if (!pv.valid) continue;

        let score = basePosScore;

        if (sk.kind === 'heal') {
          const ally = getUnitAt(state, tc.x, tc.y, tc.layerId);
          if (ally && ally.team === u.team && ally.hp < ally.maxHp * w.healThreshold) {
            const missing = ally.maxHp - ally.hp;
            score += Math.min(missing, sk.heal ?? 0) * w.healMult + (ally.hp < ally.maxHp * 0.5 ? w.healCritBonus : 0);
          } else {
            continue;
          }
        } else if (sk.kind === 'buff') {
          const hasAllyTarget = pv.affectedTiles.some((t) => {
            const a = getUnitAt(state, t.x, t.y, t.layerId);
            return a && a.team === u.team && a.id !== u.id;
          });
          const wantShield =
            u.hp < u.maxHp * w.buffHpThreshold ||
            (role === 'guardian' && u.statuses.shield < 12) ||
            (role === 'support' && hasAllyTarget);
          if (wantShield && sk.shield) score += w.buffScore + (hasAllyTarget ? 18 : 0);
          else continue;
        } else {
          let hitAnyFoe = false;
          for (const tile of pv.affectedTiles) {
            const occ = getUnitAt(state, tile.x, tile.y, tile.layerId);
            if (!occ) continue;
            if (occ.team !== u.team) {
              hitAnyFoe = true;
              const estDmg = pv.dmg ?? sk.dmg ?? 0;
              score += estDmg * w.dmgMult;
              if (estDmg >= occ.hp) score += w.killBonus;
              if (pv.facingTag === 'backstab') score += w.backstabBonus;
              if (pv.elevModPct > 0) score += w.highGroundDmgBonus;
              if (pv.lightBonus) score += 14;
            } else {
              score -= 55;
            }
          }
          if (pv.triggersBarrel) score += w.barrelBonus;
          for (const kb of pv.knockbacks) {
            if (kb.outcome === 'ringout') score += w.ringoutBonus;
            else if (kb.outcome === 'barrel-boom') score += 78;
            else if (kb.outcome === 'collision-unit' || kb.outcome === 'collision-prop') score += 26 + w.peelKbBonus;
            else if (kb.outcome === 'fall-drop') score += 28 + w.peelKbBonus;
            else if (kb.outcome === 'slide' && woundedAllyNearby) score += w.peelKbBonus;
          }
          if (!hitAnyFoe && !pv.triggersBarrel) continue;
        }

        if (score > bestScore) {
          bestScore = score;
          best = {
            moveTo: pos ?? undefined,
            skill: sk,
            targetCoord: tc,
          };
        }
      }
    }

    u.x = oldX;
    u.y = oldY;
    u.layerId = oldLayerId;
  }

  return best;
}
