import type {
  CombatEvent,
  GameState,
  SaveData,
  Team,
  TelegraphedCast,
  TileRef,
  Unit,
} from '../types.ts';
import {
  DESTRUCTIBLE_PROPS,
  getCrossNeighbors,
  getEquippedPassiveSpecs,
  getTileAt,
  getUnitAt,
  getUnitById,
  kbVec,
  pickStepTile,
  predictKnockback,
} from '../rules.ts';
import { getLayerProp } from '../customStages.ts';
import { mergeLoot, rollEnemyDrop } from '../drops.ts';

export const ENEMY_KB_CHANCE = 0.30;
export const KILL_BONUS_XP = 6;
export const BOSS_KILL_BONUS_XP = 15;

export function computeStageClearXp(state: GameState): number {
  const enemies = state.units.filter((u) => u.team === 'enemy');
  const avgEnemyLv = enemies.length > 0
    ? enemies.reduce((sum, e) => sum + e.lvl, 0) / enemies.length
    : 1;
  const hasBoss = enemies.some((e) => e.isBoss);
  return Math.round(56 + enemies.length * 4 + avgEnemyLv * 11 + (hasBoss ? 20 : 0));
}

export function addFury(
  state: GameState,
  amount: number,
  events: CombatEvent[],
  reason?: string,
  sourceUnit?: Unit | null
): void {
  if (amount <= 0 || state.ended) return;
  const pct = sourceUnit?.furyGainPct ?? 0;
  const scaled = pct > 0 ? Math.round(amount * (1 + pct / 100)) : Math.round(amount);
  const prev = state.fury;
  state.fury = Math.min(100, prev + scaled);
  const delta = state.fury - prev;
  if (delta > 0) {
    events.push({
      type: 'fury',
      amount: delta,
      total: state.fury,
      ready: prev < 100 && state.fury >= 100,
      reason,
    });
  }
}

export function grantXp(
  state: GameState,
  unit: Unit | null,
  amount: number,
  events: CombatEvent[]
): void {
  if (!unit || unit.team !== 'hero' || amount <= 0) return;
  // Defer save commit until Victory so defeats grant strictly 0 XP
  state.xpEarnedThisBattle[unit.id] = (state.xpEarnedThisBattle[unit.id] ?? 0) + amount;
  events.push({
    type: 'xp',
    unitId: unit.id,
    amount,
    newLevel: unit.lvl,
    leveledUp: false,
    at: { x: unit.x, y: unit.y, layerId: unit.layerId },
  });
}

export function cancelUnitCasts(state: GameState, unitId: string, events: CombatEvent[]): void {
  if (!state.pendingCasts || state.pendingCasts.length === 0) return;
  const remaining: TelegraphedCast[] = [];
  for (const c of state.pendingCasts) {
    if (c.casterId === unitId) {
      state.castsCanceledCount = (state.castsCanceledCount ?? 0) + 1;
      events.push({ type: 'cast-cancel', castId: c.id, casterId: c.casterId, skillName: c.skillName, at: c.target });
    } else {
      remaining.push(c);
    }
  }
  state.pendingCasts = remaining;
}

export function handleEnemyDefeat(
  state: GameState,
  target: Unit,
  attacker: Unit | null | undefined,
  events: CombatEvent[],
  save: SaveData | undefined,
  xpAmount: number
): void {
  cancelUnitCasts(state, target.id, events);
  if (target.team !== 'enemy') return;
  const rolled = rollEnemyDrop(target.sprite, save, Math.random, state.pendingLoot.equipment);
  mergeLoot(state.pendingLoot, rolled);
  if (attacker && attacker.team === 'hero') {
    state.heroKillsMap[attacker.id] = (state.heroKillsMap[attacker.id] ?? 0) + 1;
    grantXp(state, attacker, xpAmount, events);
  }
}

export function applyDamage(
  state: GameState,
  target: Unit,
  rawAmount: number,
  color: string,
  events: CombatEvent[],
  tag?: string,
  attacker?: Unit | null,
  save?: SaveData
): boolean {
  if (!target.alive || target.falling) return false;
  let dmg = Math.max(0, Math.round(rawAmount));
  let absorbed = 0;

  // Earth Drake Lv 2+ Vínculo de Escama: redirect a share of direct damage from guarded ally to the Drake
  if (
    dmg > 0 &&
    tag !== 'QUEIMADURA' &&
    tag !== 'GUARDA' &&
    target.guardByUnitId &&
    (target.guardTurns ?? 0) > 0 &&
    (target.guardSharePct ?? 0) > 0
  ) {
    const guardian = getUnitById(state, target.guardByUnitId);
    if (guardian && guardian.alive && !guardian.falling && guardian.id !== target.id && guardian.team === target.team) {
      const share = Math.min(dmg, Math.max(1, Math.round((dmg * (target.guardSharePct ?? 0)) / 100)));
      dmg -= share;
      applyDamage(state, guardian, share, '#14b8a6', events, 'GUARDA', attacker, save);
    } else {
      target.guardByUnitId = undefined;
      target.guardSharePct = undefined;
      target.guardTurns = undefined;
    }
  }

  if (target.statuses.shield > 0) {
    absorbed = Math.min(target.statuses.shield, dmg);
    target.statuses.shield -= absorbed;
    dmg -= absorbed;
  }

  target.hp = Math.max(0, target.hp - dmg);
  const dealtTotal = dmg + absorbed;
  if (attacker && attacker.team === 'hero' && target.team === 'enemy' && dealtTotal > 0) {
    state.heroDamageMap[attacker.id] = (state.heroDamageMap[attacker.id] ?? 0) + dealtTotal;
  }
  events.push({
    type: 'damage',
    unitId: target.id,
    amount: dmg,
    absorbed,
    at: { x: target.x, y: target.y, layerId: target.layerId },
    color,
    tag,
  });

  if (dmg > 0 && target.team === 'hero' && tag !== 'QUEIMADURA') {
    addFury(state, 2, events, 'dano', target);
  }

  // Bastion revenge charge: strictly direct hits received on Bastion itself (never on Earth Drake summon!)
  if (
    target.alive &&
    !target.isSummon &&
    dealtTotal > 0 &&
    tag !== 'QUEIMADURA' &&
    tag !== 'GUARDA' &&
    attacker &&
    attacker.team !== target.team
  ) {
    let maxRevenge = 0;
    for (const { spec } of getEquippedPassiveSpecs(target)) {
      if (spec.revengeMaxBonusPct && spec.revengeMaxBonusPct > maxRevenge) {
        maxRevenge = spec.revengeMaxBonusPct;
      }
    }
    if (maxRevenge > 0) {
      const prev = Math.max(0, target.revengeChargePct ?? 0);
      const next = Math.min(maxRevenge, prev + 15);
      if (next > prev) {
        target.revengeChargePct = next;
        events.push({
          type: 'status',
          unitId: target.id,
          status: 'pm',
          label: `VINGANÇA +${next}%`,
          at: { x: target.x, y: target.y, layerId: target.layerId },
        });
      }
    }
  }

  if (target.hp <= 0) {
    target.alive = false;
    events.push({ type: 'death', unitId: target.id, at: { x: target.x, y: target.y, layerId: target.layerId }, ringout: false });
    handleEnemyDefeat(state, target, attacker, events, save, target.isBoss ? BOSS_KILL_BONUS_XP : KILL_BONUS_XP);
    return true;
  }
  return false;
}

export function triggerBarrelExplosion(
  state: GameState,
  origin: TileRef,
  events: CombatEvent[],
  sourceTeam: Team,
  visitedBarrels: Set<string>,
  caster?: Unit,
  save?: SaveData
): void {
  const found = getLayerProp(state.props, state.stage, origin.x, origin.y, origin.layerId);
  if (!found || found.prop !== 'barrel-explosive') return;
  if (visitedBarrels.has(found.key)) return;
  visitedBarrels.add(found.key);

  const originTile = getTileAt(state, origin.x, origin.y, origin.layerId);
  const originRef: TileRef = {
    x: origin.x,
    y: origin.y,
    layerId: (originTile?.layerId ?? origin.layerId) || undefined,
  };
  delete state.props[found.key];
  state.barrelExplosions++;
  events.push({ type: 'barrel-explode', at: { ...originRef } });
  events.push({ type: 'prop-destroy', at: { ...originRef }, prop: 'barrel-explosive' });
  if (sourceTeam === 'hero') addFury(state, 5, events, 'barril', caster);

  const blast: TileRef[] = [originRef];
  for (const n of getCrossNeighbors(state, originRef)) {
    const nt = pickStepTile(state, n.x, n.y, originTile?.elev ?? 0, originRef.layerId);
    if (nt) blast.push({ x: nt.x, y: nt.y, layerId: nt.layerId || undefined });
  }
  const pushedTargets: Unit[] = [];

  for (const c of blast) {
    const propMatch = getLayerProp(state.props, state.stage, c.x, c.y, c.layerId);
    if (propMatch?.prop === 'barrel-explosive' && !visitedBarrels.has(propMatch.key)) {
      triggerBarrelExplosion(state, c, events, sourceTeam, visitedBarrels, caster, save);
      continue;
    }
    if (propMatch && DESTRUCTIBLE_PROPS.has(propMatch.prop)) {
      delete state.props[propMatch.key];
      events.push({ type: 'prop-destroy', at: { ...c }, prop: propMatch.prop });
    }
    const u = getUnitAt(state, c.x, c.y, c.layerId);
    if (u) {
      applyDamage(state, u, 28, '#fb923c', events, 'EXPLOSÃO', caster, save);
      if (u.alive) {
        u.statuses.burn = Math.max(u.statuses.burn, 2);
        events.push({ type: 'status', unitId: u.id, status: 'burn', label: 'QUEIMANDO', at: { x: u.x, y: u.y, layerId: u.layerId } });
        pushedTargets.push(u);
      }
    }
  }

  for (const u of pushedTargets) {
    if (!u.alive || u.falling) continue;
    if (u.x === originRef.x && u.y === originRef.y && (!originRef.layerId || u.layerId === originRef.layerId)) continue;
    applyKnockback(state, originRef, u, 1, events, sourceTeam, visitedBarrels, caster, save);
  }
}

export function applyKnockback(
  state: GameState,
  origin: TileRef,
  target: Unit,
  amount: number,
  events: CombatEvent[],
  sourceTeam: Team,
  visitedBarrels = new Set<string>(),
  caster?: Unit,
  save?: SaveData,
  isPull = false
): boolean {
  if (!target.alive || target.falling) return false;
  const pv = predictKnockback(state, origin, target, amount, caster, isPull);
  const rawDir = kbVec(origin.x, origin.y, target.x, target.y);
  const moveDir = isPull ? { x: -rawDir.x, y: -rawDir.y } : rawDir;

  if (pv.outcome === 'ringout') {
    target.x = pv.to.x;
    target.y = pv.to.y;
    target.hp = 0;
    target.falling = true;
    target.alive = false;
    state.fallKills++;
    events.push({ type: 'ringout', unitId: target.id, at: { ...pv.to } });
    events.push({ type: 'death', unitId: target.id, at: { ...pv.to }, ringout: true });
    if (sourceTeam === 'hero' && target.team === 'enemy') {
      addFury(state, 8, events, 'ringout', caster);
    }
    handleEnemyDefeat(state, target, caster, events, save, target.isBoss ? BOSS_KILL_BONUS_XP : KILL_BONUS_XP);
    return true;
  }

  if (pv.outcome === 'barrel-boom') {
    // Move target adjacent to barrel first if KB > 1 covered ground
    const dir = moveDir;
    const stopX = pv.to.x - dir.x;
    const stopY = pv.to.y - dir.y;
    const stopTile = pickStepTile(state, stopX, stopY, pv.destElev >= 0 ? pv.destElev : 0, target.layerId);
    if ((stopX !== target.x || stopY !== target.y) && stopTile) {
      target.x = stopX;
      target.y = stopY;
      target.layerId = stopTile.layerId || undefined;
    }
    triggerBarrelExplosion(state, pv.to, events, sourceTeam, visitedBarrels, caster, save);
    if (target.alive) {
      applyDamage(state, target, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
      state.collisionDamageTotal += pv.collisionDmg;
    }
    return false;
  }

  if (pv.outcome === 'collision-unit') {
    const dir = moveDir;
    const stopX = pv.to.x - dir.x;
    const stopY = pv.to.y - dir.y;
    const stopTile = pickStepTile(state, stopX, stopY, pv.destElev >= 0 ? pv.destElev : 0, target.layerId);
    const stopLayerId = stopTile?.layerId || undefined;
    if ((stopX !== target.x || stopY !== target.y) && stopTile && !getUnitAt(state, stopX, stopY, stopLayerId)) {
      const from: TileRef = { x: target.x, y: target.y, layerId: target.layerId };
      target.x = stopX;
      target.y = stopY;
      target.layerId = stopLayerId;
      events.push({ type: 'push', unitId: target.id, from, to: { x: stopX, y: stopY, layerId: stopLayerId }, kind: 'slide' });
    }
    const blocker = pv.blockerId ? getUnitById(state, pv.blockerId) : null;
    events.push({ type: 'collision', unitId: target.id, blockerId: pv.blockerId, amount: pv.collisionDmg, at: { ...pv.to } });
    applyDamage(state, target, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
    state.collisionDamageTotal += pv.collisionDmg;
    if (blocker && blocker.alive) {
      applyDamage(state, blocker, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
      state.collisionDamageTotal += pv.collisionDmg;
    }
    if (caster && sourceTeam === 'hero') {
      addFury(state, 3, events, 'colisao', caster);
    }
    return false;
  }

  if (pv.outcome === 'collision-prop') {
    const dir = moveDir;
    const stopX = pv.to.x - dir.x;
    const stopY = pv.to.y - dir.y;
    const stopTile = pickStepTile(state, stopX, stopY, pv.destElev >= 0 ? pv.destElev : 0, target.layerId);
    const stopLayerId = stopTile?.layerId || undefined;
    if ((stopX !== target.x || stopY !== target.y) && stopTile && !getUnitAt(state, stopX, stopY, stopLayerId)) {
      const from: TileRef = { x: target.x, y: target.y, layerId: target.layerId };
      target.x = stopX;
      target.y = stopY;
      target.layerId = stopLayerId;
      events.push({ type: 'push', unitId: target.id, from, to: { x: stopX, y: stopY, layerId: stopLayerId }, kind: 'slide' });
    }
    events.push({ type: 'collision', unitId: target.id, amount: pv.collisionDmg, at: { ...pv.to } });
    applyDamage(state, target, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
    state.collisionDamageTotal += pv.collisionDmg;
    if (pv.propType === 'crate' || pv.propType === 'barrel') {
      const propMatch = getLayerProp(state.props, state.stage, pv.to.x, pv.to.y, pv.to.layerId);
      if (propMatch) {
        delete state.props[propMatch.key];
        events.push({ type: 'prop-destroy', at: { ...pv.to }, prop: pv.propType });
      }
    }
    if (caster && sourceTeam === 'hero') {
      addFury(state, 3, events, 'colisao', caster);
    }
    return false;
  }

  const from: TileRef = { x: target.x, y: target.y, layerId: target.layerId };
  target.x = pv.to.x;
  target.y = pv.to.y;
  target.layerId = pv.to.layerId;

  if (pv.outcome === 'fall-drop') {
    events.push({ type: 'push', unitId: target.id, from, to: { ...pv.to }, kind: 'drop' });
    applyDamage(state, target, pv.fallDmg, '#fb923c', events, 'QUEDA', caster, save);
    if (caster && sourceTeam === 'hero') {
      addFury(state, 3, events, 'queda', caster);
    }
    return false;
  }

  if (pv.outcome === 'none' && target.immuneToRingout && pv.to.x === target.x && pv.to.y === target.y) {
    events.push({
      type: 'status',
      unitId: target.id,
      status: 'pm',
      label: 'VOOU! (IMUNE)',
      at: { x: target.x, y: target.y, layerId: target.layerId },
    });
    return false;
  }

  events.push({ type: 'push', unitId: target.id, from, to: { ...pv.to }, kind: 'slide' });
  return false;
}

export function finishFallingUnit(state: GameState, unitId: string): void {
  const u = getUnitById(state, unitId);
  if (u) {
    u.falling = false;
    state.pendingCasts = (state.pendingCasts ?? []).filter((c) => c.casterId !== unitId);
  }
}

export function getBossUnit(state: GameState): Unit | null {
  return state.units.find((u) => u.alive && !u.falling && u.team === 'enemy' && u.isBoss) ?? null;
}

export function getUpcomingTurnOrder(state: GameState, count = 6): Unit[] {
  const out: Unit[] = [];
  if (state.turnOrder.length === 0) return out;
  let idx = state.activeIdx;
  let guard = 0;
  while (out.length < count && guard < state.turnOrder.length * count) {
    guard++;
    const u = getUnitById(state, state.turnOrder[idx]);
    if (u && u.alive && !u.falling) out.push(u);
    idx = (idx + 1) % state.turnOrder.length;
  }
  return out;
}

