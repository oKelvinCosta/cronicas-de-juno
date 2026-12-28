import type { GameState, HeroAIRole, ResolvedSkill, SkillDef, TileRef, Unit } from './types.ts';
import { getLayerProp, tileKey } from './customStages.ts';
import {
  calcSkillDamage,
  distM,
  getCrossNeighbors,
  getProp,
  getReachable,
  getSkillTiles,
  getTileAt,
  getUnitAt,
  getUnitElev,
  getUnitSkill,
  getUnitTile,
  pickStepTile,
  predictKnockback,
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

function isNearShrine(state: GameState, u: Unit): boolean {
  const uTile = getUnitTile(state, u);
  if (getProp(state, u.x, u.y, u.layerId) === 'shrine') return true;
  return getCrossNeighbors(state, { x: u.x, y: u.y }).some((c) => {
    const nt = pickStepTile(state, c.x, c.y, uTile?.elev ?? 0, u.layerId);
    return nt ? getProp(state, nt.x, nt.y, nt.layerId || undefined) === 'shrine' : false;
  });
}

function countAlliesInBarrelBlasts(
  state: GameState,
  origins: TileRef[],
  team: Unit['team']
): { count: number; lethalCount: number } {
  if (origins.length === 0) return { count: 0, lethalCount: 0 };
  const visitedBarrels = new Set<string>();
  const blastKeys = new Set<string>();
  const blastTiles: TileRef[] = [];
  const queue: TileRef[] = [...origins];

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const found = getLayerProp(state.props, state.stage, cur.x, cur.y, cur.layerId);
    if (!found || found.prop !== 'barrel-explosive') continue;
    if (visitedBarrels.has(found.key)) continue;
    visitedBarrels.add(found.key);

    const originTile = getTileAt(state, cur.x, cur.y, cur.layerId);
    const originRef: TileRef = {
      x: cur.x,
      y: cur.y,
      layerId: (originTile?.layerId ?? cur.layerId) || undefined,
    };
    const candidates: TileRef[] = [originRef];
    for (const n of getCrossNeighbors(state, originRef)) {
      const nt = pickStepTile(state, n.x, n.y, originTile?.elev ?? 0, originRef.layerId);
      if (nt) candidates.push({ x: nt.x, y: nt.y, layerId: nt.layerId || undefined });
    }
    for (const tile of candidates) {
      const k = tileKey(tile.x, tile.y, tile.layerId);
      if (!blastKeys.has(k)) {
        blastKeys.add(k);
        blastTiles.push(tile);
      }
      const nextProp = getLayerProp(state.props, state.stage, tile.x, tile.y, tile.layerId);
      if (nextProp?.prop === 'barrel-explosive' && !visitedBarrels.has(nextProp.key)) {
        queue.push(tile);
      }
    }
  }

  let count = 0;
  let lethalCount = 0;
  for (const tile of blastTiles) {
    const occ = getUnitAt(state, tile.x, tile.y, tile.layerId);
    if (occ && occ.team === team) {
      count++;
      if (occ.hp - occ.statuses.shield <= 28) lethalCount++;
    }
  }
  return { count, lethalCount };
}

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
    ...getReachable(state, u)
      .filter((n) => {
        const occ = getUnitAt(state, n.x, n.y, n.layerId);
        return !occ || occ.id === u.id;
      })
      .map((n) => ({ x: n.x, y: n.y, layerId: n.layerId })),
  ];

  const skillList: ResolvedSkill[] = u.skills
    .map((id) => getUnitSkill(u, id, skillsMap))
    .filter((s): s is ResolvedSkill => s !== null)
    .filter((s) => !s.isPassive && s.pa <= u.pa && s.kind !== 'leap' && (u.skillCooldowns?.[s.id] ?? 0) <= 0);

  if (u.team === 'hero' && state.fury >= 100 && u.ultimateId) {
    const ult = getUnitSkill(u, u.ultimateId, skillsMap);
    if (ult && !ult.isPassive && !skillList.some((s) => s.id === ult.id)) {
      skillList.push(ult);
    }
  }

  const isRangedUnit = skillList.some((s) => s.kind === 'damage' && !s.isUltimate && s.maxRange >= 3);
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

    const shrineScore =
      u.hp < u.maxHp * 0.85 && isNearShrine(state, u)
        ? 8 + (1 - u.hp / u.maxHp) * 14
        : 0;

    let bannerScore = 0;
    for (const b of state.banners ?? []) {
      if (b.team === u.team && b.hp > 0 && distM(b.x, b.y, u.x, u.y) <= b.radius) {
        bannerScore = Math.max(bannerScore, 8);
      }
    }

    let dangerPenalty = 0;
    if (state.pendingCasts && state.pendingCasts.length > 0) {
      for (const c of state.pendingCasts) {
        if (c.team === u.team) continue;
        if (c.splitDamage) continue; // splitDamage encourages grouping, not fleeing alone
        const inZone = c.tiles.some((t) => t.x === u.x && t.y === u.y);
        if (inZone) {
          // Check obstacle cover via rules helper? Keep fast check using exact cast flag
          const blocked = Boolean(c.blockedByObstacles && !c.ignoreObstacles);
          dangerPenalty += blocked ? 28 : 52;
        }
      }
    }

    const basePosScore = myElev * w.elevWeight + distScore + allyScore + shrineScore + bannerScore - dangerPenalty;

    if (basePosScore > bestScore) {
      bestScore = basePosScore;
      best = pos ? { moveTo: pos } : {};
    }

    const alreadyChanneling = (state.pendingCasts ?? []).some((c) => c.casterId === u.id);

    for (const sk of skillList) {
      if (sk.castTurns && sk.castTurns >= 1 && alreadyChanneling) continue;
      const tiles = getSkillTiles(state, u, sk);
      for (const tc of tiles) {
        const pv = previewSkill(state, u, sk, tc);
        if (!pv.valid) continue;

        let score = basePosScore;

        if (sk.castTurns && sk.castTurns >= 1) {
          let foesInZone = 0;
          for (const t of pv.affectedTiles) {
            const occ = getUnitAt(state, t.x, t.y, t.layerId);
            if (occ && occ.team !== u.team) foesInZone++;
          }
          if (foesInZone === 0) continue;
          const baseCastVal = sk.splitDamage
            ? (sk.dmg ?? 0) * 0.55 + foesInZone * 20
            : (sk.dmg ?? 0) * foesInZone * 0.9;
          score += baseCastVal + (foesInZone >= 2 ? 42 : 12) + (u.isBoss ? 22 : 6);
          if (score > bestScore) {
            bestScore = score;
            best = { moveTo: pos ?? undefined, skill: sk, targetCoord: tc };
          }
          continue;
        }

        if (sk.isUltimate && sk.kind === 'heal' && sk.aoe === 'global') {
          const teamUnits = [u, ...allies];
          let woundedCount = 0;
          let criticalCount = 0;
          let burningCount = 0;
          let totalHealValue = 0;
          for (const a of teamUnits) {
            const missing = a.maxHp - a.hp;
            if (a.hp < a.maxHp * 0.85) woundedCount++;
            if (a.hp < a.maxHp * 0.55) criticalCount++;
            if (sk.cleanseBurn && a.statuses.burn > 0) burningCount++;
            totalHealValue += Math.min(missing, sk.heal ?? 0);
          }

          let ultRingouts = 0;
          let ultRepelScore = 0;
          const barrelOrigins: TileRef[] = [];
          const adjFoes = sk.kb
            ? foes.filter((f) => distM(u.x, u.y, f.x, f.y) <= 2)
            : [];
          if (sk.kb && adjFoes.length > 0) {
            const originRef: TileRef = { x: u.x, y: u.y, layerId: u.layerId };
            for (const f of adjFoes) {
              const kb = predictKnockback(state, originRef, f, sk.kb, u);
              if (kb.outcome === 'ringout') {
                ultRingouts++;
                ultRepelScore += w.ringoutBonus;
              } else if (kb.outcome === 'barrel-boom') {
                barrelOrigins.push(kb.to);
              } else if (kb.outcome === 'collision-unit' || kb.outcome === 'collision-prop') {
                ultRepelScore += 26 + w.peelKbBonus;
              } else if (kb.outcome === 'fall-drop') {
                ultRepelScore += 28 + w.peelKbBonus;
              } else if (kb.outcome === 'slide' && woundedCount > 0) {
                ultRepelScore += 10 + w.peelKbBonus;
              }
            }
          }

          const barrelAllies = countAlliesInBarrelBlasts(state, barrelOrigins, u.team);
          if (barrelAllies.count > 0) {
            ultRepelScore -= barrelAllies.count * 125 + barrelAllies.lethalCount * 55;
          } else if (barrelOrigins.length > 0) {
            ultRepelScore += 78 * barrelOrigins.length;
          }

          const highValueHeal =
            criticalCount >= 1 || woundedCount >= 2 || burningCount >= 1 || totalHealValue >= 55;
          const highValueRepel =
            ultRingouts >= 1 || (adjFoes.length >= 2 && woundedCount >= 1);
          if (!highValueHeal && !highValueRepel) continue;

          score +=
            totalHealValue * 1.45 +
            criticalCount * 65 +
            burningCount * 35 +
            allies.length * 10 +
            ultRepelScore +
            45;
        } else if (sk.kind === 'heal') {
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
        } else if (sk.kind === 'summon') {
          if (sk.summonUnit === 'earth-drake') {
            const hasAliveDrake = state.units.some((x) => x.isSummon && x.ownerId === u.id && x.alive && !x.falling);
            if (hasAliveDrake) continue;
            const nearFoe = foes.reduce((min, f) => Math.min(min, distM(tc.x, tc.y, f.x, f.y)), 99);
            score += 92 - Math.min(6, nearFoe) * 4;
          } else if (sk.summonProp === 'barrel-explosive') {
            let nearFoe = 0;
            let nearAlly = 0;
            for (const f of foes) {
              if (distM(tc.x, tc.y, f.x, f.y) <= 1) nearFoe++;
            }
            for (const a of [u, ...allies]) {
              if (distM(tc.x, tc.y, a.x, a.y) <= 1) nearAlly++;
            }
            if (nearFoe > 0 && nearAlly === 0) {
              score += 36 + nearFoe * 24;
            } else {
              continue;
            }
          } else if (sk.bannerSpec) {
            const hasOwnBanner = (state.banners ?? []).some((b) => b.ownerId === u.id && b.hp > 0);
            if (hasOwnBanner) continue;
            let covered = 0;
            for (const a of [u, ...allies]) {
              if (distM(tc.x, tc.y, a.x, a.y) <= sk.bannerSpec.radius) covered++;
            }
            if (covered >= 2) score += 28 + covered * 10;
            else continue;
          } else {
            continue;
          }
        } else {
          let hitAnyFoe = false;
          let hitAnyBanner = false;
          let enemiesHit = 0;
          let kills = 0;
          let hitBoss = false;
          let shieldedTeammates = 0;
          let hasWoundedShieldedAlly = false;
          let ringouts = 0;
          const accMult = pv.missChancePct ? Math.max(0.25, 1 - pv.missChancePct / 100) : 1;

          for (const tile of pv.affectedTiles) {
            const occ = getUnitAt(state, tile.x, tile.y, tile.layerId);
            if (!occ) continue;
            if (occ.team !== u.team) {
              hitAnyFoe = true;
              enemiesHit++;
              if (occ.isBoss) hitBoss = true;
              const hitCount = Math.max(1, sk.hits ?? 1);
              const perHitDmg = sk.isUltimate
                ? calcSkillDamage(state, u, occ, sk).dmg
                : (pv.dmg ?? sk.dmg ?? 0);
              const estDmg = perHitDmg * hitCount;
              score += estDmg * w.dmgMult * accMult;
              if (estDmg >= occ.hp + occ.statuses.shield) {
                kills++;
                score += w.killBonus * accMult;
              }
              if (sk.cancelsCasts && state.pendingCasts?.some((c) => c.casterId === occ.id)) {
                score += 65;
              }
              if (pv.facingTag === 'backstab') score += w.backstabBonus;
              if (pv.elevModPct > 0) score += w.highGroundDmgBonus;
              if (pv.lightBonus || (sk.isUltimate && sk.bonusVsFlying && occ.flying)) score += 14;
            } else if (sk.isUltimate && sk.shield) {
              const isWounded = occ.hp < occ.maxHp * 0.85;
              if (occ.id === u.id) {
                score += isWounded ? 18 : 6;
                if (isWounded) hasWoundedShieldedAlly = true;
              } else {
                shieldedTeammates++;
                score += isWounded ? 30 : 16;
                if (isWounded) hasWoundedShieldedAlly = true;
              }
            } else if (!sk.isUltimate) {
              score -= 55;
            }
          }

          if (pv.bannerHits && pv.bannerHits.length > 0) {
            for (const bh of pv.bannerHits) {
              hitAnyBanner = true;
              score += (bh.lethal ? 55 : 28) + bh.dmg * 0.8;
            }
          }

          const barrelOrigins: TileRef[] = [];
          if (pv.triggersBarrel) {
            for (const tile of pv.affectedTiles) {
              if (getProp(state, tile.x, tile.y, tile.layerId) === 'barrel-explosive') {
                barrelOrigins.push(tile);
              }
            }
          }
          for (const kb of pv.knockbacks) {
            if (kb.outcome === 'ringout') {
              ringouts++;
              score += u.team === 'enemy' ? Math.round(w.ringoutBonus * 0.55) : w.ringoutBonus;
            } else if (kb.outcome === 'barrel-boom') {
              barrelOrigins.push(kb.to);
            } else if (kb.outcome === 'collision-unit' || kb.outcome === 'collision-prop') {
              score += 26 + w.peelKbBonus;
            } else if (kb.outcome === 'fall-drop') {
              score += 28 + w.peelKbBonus;
            } else if (kb.outcome === 'slide' && woundedAllyNearby) {
              score += w.peelKbBonus;
            }
          }

          const barrelAllies = countAlliesInBarrelBlasts(state, barrelOrigins, u.team);
          if (barrelAllies.count > 0) {
            score -= barrelAllies.count * 125 + barrelAllies.lethalCount * 55;
          } else {
            if (pv.triggersBarrel) score += w.barrelBonus;
            for (const kb of pv.knockbacks) {
              if (kb.outcome === 'barrel-boom') score += 78;
            }
          }

          if (!hitAnyFoe && !hitAnyBanner && (u.team === 'enemy' || !pv.triggersBarrel)) continue;

          if (sk.isUltimate) {
            const safeBarrel = pv.triggersBarrel && barrelAllies.count === 0;
            const highValueUlt =
              enemiesHit >= 2 ||
              ringouts >= 1 ||
              safeBarrel ||
              (enemiesHit >= 1 &&
                (kills >= 1 ||
                  hitBoss ||
                  foes.length === 1 ||
                  shieldedTeammates >= 2 ||
                  (shieldedTeammates >= 1 && hasWoundedShieldedAlly)));
            if (!highValueUlt) continue;
            score += 55 + Math.max(0, enemiesHit - 1) * 20;
          }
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
