import type { Coord, GameState, ResolvedSkill, SkillDef, Unit } from './types.ts';
import {
  distM,
  getElev,
  getReachable,
  getSkillTiles,
  getUnitAt,
  getUnitSkill,
  previewSkill,
} from './rules.ts';

export interface AIDecision {
  moveTo?: Coord;
  skill?: ResolvedSkill;
  targetCoord?: Coord;
}

export function chooseBestAction(
  state: GameState,
  u: Unit,
  skillsMap: Record<string, SkillDef>
): AIDecision {
  const foes = state.units.filter((f) => f.team !== u.team && f.alive && !f.falling);
  if (foes.length === 0) return {};

  const moveCandidates: Array<Coord | null> = [
    null,
    ...getReachable(state, u).map((n) => ({ x: n.x, y: n.y })),
  ];

  const skillList: ResolvedSkill[] = u.skills
    .map((id) => getUnitSkill(u, id, skillsMap))
    .filter((s): s is ResolvedSkill => s !== null)
    .filter((s) => !s.isPassive && s.pa <= u.pa && s.kind !== 'leap');

  let bestScore = -99999;
  let best: AIDecision = {};

  for (const pos of moveCandidates) {
    const oldX = u.x;
    const oldY = u.y;
    if (pos) {
      u.x = pos.x;
      u.y = pos.y;
    }

    const myElev = getElev(state, u.x, u.y);
    const nearestFoeDist = Math.min(...foes.map((f) => distM(u.x, u.y, f.x, f.y)));
    const basePosScore = myElev * 2.5 - nearestFoeDist * 2.2;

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
          const ally = getUnitAt(state, tc.x, tc.y);
          if (ally && ally.team === u.team && ally.hp < ally.maxHp * 0.72) {
            const missing = ally.maxHp - ally.hp;
            score += Math.min(missing, sk.heal ?? 0) * 1.45 + (ally.hp < ally.maxHp * 0.45 ? 35 : 0);
          } else {
            continue;
          }
        } else if (sk.kind === 'buff') {
          if (u.hp < u.maxHp * 0.65 && sk.shield) score += 22;
          else continue;
        } else {
          let hitAnyFoe = false;
          for (const tile of pv.affectedTiles) {
            const occ = getUnitAt(state, tile.x, tile.y);
            if (!occ) continue;
            if (occ.team !== u.team) {
              hitAnyFoe = true;
              const estDmg = pv.dmg ?? sk.dmg ?? 0;
              score += estDmg * 1.15;
              if (estDmg >= occ.hp) score += 55;
              if (pv.facingTag === 'backstab') score += 16;
              if (pv.elevModPct > 0) score += 12;
              if (pv.lightBonus) score += 14;
            } else {
              score -= 48;
            }
          }
          if (pv.triggersBarrel) score += 28;
          for (const kb of pv.knockbacks) {
            if (kb.outcome === 'ringout') score += 165;
            else if (kb.outcome === 'barrel-boom') score += 75;
            else if (kb.outcome === 'collision-unit' || kb.outcome === 'collision-prop') score += 26;
            else if (kb.outcome === 'fall-drop') score += 28;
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
  }

  return best;
}
