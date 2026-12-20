import type {
  CombatEvent,
  Coord,
  GameState,
  ResolvedSkill,
  SaveData,
  StageDef,
  Team,
  Unit,
} from './types.ts';
import {
  DESTRUCTIBLE_PROPS,
  calcSkillDamage,
  distM,
  getActiveUnit,
  getAffectedTiles,
  getCrossNeighbors,
  getElev,
  getPassiveSpec,
  getProp,
  getReachable,
  getSkillTiles,
  getUnitAt,
  getUnitById,
  kbVec,
  keyOf,
  predictKnockback,
  vecToDir,
} from './rules.ts';
import { awardHeroXp, DEFAULT_HERO_AI_ROLES, persistSave } from './progression.ts';
import { syncElevMapFromLayers } from './customStages.ts';

export function createInitialState(stage: StageDef, save?: SaveData): GameState {
  if (stage.layers && stage.layers.length > 0) {
    syncElevMapFromLayers(stage);
  }
  const units: Unit[] = stage.spawns.map((s) => {
    const heroProg = s.team === 'hero' ? save?.heroes[s.id] : undefined;
    const level = heroProg?.level ?? s.lvl;
    const hpBonus = heroProg ? Math.max(0, level - 1) * 10 : 0;
    const skillLevels: Record<string, number> = {};

    if (s.team === 'hero' && heroProg) {
      for (const [sid, sl] of Object.entries(heroProg.skills)) {
        skillLevels[sid] = sl;
      }
    } else {
      for (const sid of s.skills) skillLevels[sid] = 1;
      if (s.passiveId) skillLevels[s.passiveId] = 1;
    }

    // Active skills available during combat are only those unlocked (Lv >= 1)
    const activeSkills = s.skills.filter((sid) => (skillLevels[sid] ?? 0) >= 1);

    return {
      id: s.id,
      name: s.name,
      lvl: level,
      xp: heroProg?.xp ?? 0,
      team: s.team,
      role: s.role,
      emblem: s.emblem,
      emblemBg: s.emblemBg,
      sprite: s.sprite,
      x: s.x,
      y: s.y,
      facing: s.facing,
      hp: s.maxHp + hpBonus,
      maxHp: s.maxHp + hpBonus,
      pa: s.maxPa,
      maxPa: s.maxPa,
      pm: s.maxPm,
      maxPm: s.maxPm,
      spd: s.spd,
      jump: s.jump,
      flying: s.flying,
      isBoss: s.isBoss,
      aiRole: s.team === 'hero' ? (heroProg?.aiRole ?? DEFAULT_HERO_AI_ROLES[s.id] ?? 'tactical') : undefined,
      skills: activeSkills,
      passiveId: s.passiveId,
      skillLevels,
      alive: true,
      falling: false,
      statuses: { burn: 0, vulnerable: 0, shield: 0, bonusPm: 0 },
    };
  });

  const turnOrder = units
    .slice()
    .sort((a, b) => b.spd - a.spd || (a.team === 'hero' ? -1 : 1))
    .map((u) => u.id);

  return {
    stage,
    gridSize: stage.gridSize,
    elevMap: stage.elevMap.map((row) => row.slice()),
    props: { ...stage.props },
    units,
    turnOrder,
    activeIdx: 0,
    turnNumber: 1,
    fallKills: 0,
    collisionDamageTotal: 0,
    barrelExplosions: 0,
    xpEarnedThisBattle: {},
    levelsGainedThisBattle: {},
    undoStack: [],
    ended: false,
    winner: null,
  };
}

function grantXp(
  state: GameState,
  unit: Unit | null,
  amount: number,
  events: CombatEvent[],
  save?: SaveData
): void {
  if (!unit || unit.team !== 'hero' || amount <= 0) return;
  state.xpEarnedThisBattle[unit.id] = (state.xpEarnedThisBattle[unit.id] ?? 0) + amount;

  if (save?.heroes[unit.id]) {
    const hp = save.heroes[unit.id];
    const res = awardHeroXp(hp, amount);
    unit.lvl = res.newLevel;
    unit.xp = hp.xp;
    if (res.levelsGained > 0) {
      unit.maxHp += res.levelsGained * 10;
      unit.hp = Math.min(unit.maxHp, unit.hp + res.levelsGained * 10);
      state.levelsGainedThisBattle[unit.id] = (state.levelsGainedThisBattle[unit.id] ?? 0) + res.levelsGained;
    }
    persistSave(save);
    events.push({
      type: 'xp',
      unitId: unit.id,
      amount,
      newLevel: unit.lvl,
      leveledUp: res.levelsGained > 0,
      at: { x: unit.x, y: unit.y },
    });
  } else {
    events.push({
      type: 'xp',
      unitId: unit.id,
      amount,
      newLevel: unit.lvl,
      leveledUp: false,
      at: { x: unit.x, y: unit.y },
    });
  }
}

function applyDamage(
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

  if (target.statuses.shield > 0) {
    absorbed = Math.min(target.statuses.shield, dmg);
    target.statuses.shield -= absorbed;
    dmg -= absorbed;
  }

  target.hp = Math.max(0, target.hp - dmg);
  events.push({
    type: 'damage',
    unitId: target.id,
    amount: dmg,
    absorbed,
    at: { x: target.x, y: target.y },
    color,
    tag,
  });

  if (target.hp <= 0) {
    target.alive = false;
    events.push({ type: 'death', unitId: target.id, at: { x: target.x, y: target.y }, ringout: false });
    if (attacker && attacker.team === 'hero' && target.team === 'enemy') {
      grantXp(state, attacker, target.isBoss ? 68 : 42, events, save);
    }
    return true;
  }
  return false;
}

export function checkBattleEnd(state: GameState, events: CombatEvent[], save?: SaveData): Team | null {
  if (state.ended) return state.winner;
  const heroesAlive = state.units.some((u) => u.team === 'hero' && u.alive && !u.falling);
  const enemiesAlive = state.units.some((u) => u.team === 'enemy' && u.alive && !u.falling);

  if (!enemiesAlive) {
    state.ended = true;
    state.winner = 'hero';
    // Stage victory bonus XP (+90) for all heroes + unlock stage completion
    if (save && !save.completedStages.includes(state.stage.id)) {
      save.completedStages.push(state.stage.id);
    }
    for (const h of state.units.filter((u) => u.team === 'hero')) {
      grantXp(state, h, 90, events, save);
    }
    if (save) persistSave(save);
    events.push({ type: 'end', winner: 'hero' });
    return 'hero';
  }
  if (!heroesAlive) {
    state.ended = true;
    state.winner = 'enemy';
    events.push({ type: 'end', winner: 'enemy' });
    return 'enemy';
  }
  return null;
}

export function startActiveTurn(state: GameState, save?: SaveData): CombatEvent[] {
  const events: CombatEvent[] = [];
  if (checkBattleEnd(state, events, save)) return events;

  for (let i = 0; i < state.turnOrder.length; i++) {
    const candidate = getActiveUnit(state);
    if (candidate && candidate.alive && !candidate.falling) break;
    state.activeIdx = (state.activeIdx + 1) % state.turnOrder.length;
    if (state.activeIdx === 0) state.turnNumber++;
  }

  const u = getActiveUnit(state);
  if (!u || !u.alive) return events;

  u.pa = u.maxPa;
  u.pm = u.maxPm + u.statuses.bonusPm;
  u.statuses.bonusPm = 0;
  u.statuses.shield = 0;
  state.undoStack = [];

  events.push({ type: 'turn-start', unitId: u.id, turnNumber: state.turnNumber });

  // Knight passive: Baluarte de Juno turn-start shield
  const knightPass = getPassiveSpec(u, 'baluarte_juno');
  if (knightPass?.turnStartShield) {
    u.statuses.shield += knightPass.turnStartShield;
    events.push({ type: 'shield', unitId: u.id, amount: knightPass.turnStartShield, at: { x: u.x, y: u.y } });
  }

  // Priestess passive: Aura Celestial radiates heal/shield to allies within 2 tiles
  const auraPass = getPassiveSpec(u, 'aura_celestial');
  if (auraPass?.auraHeal) {
    for (const ally of state.units) {
      if (!ally.alive || ally.falling || ally.team !== u.team) continue;
      if (distM(u.x, u.y, ally.x, ally.y) <= 2) {
        if (ally.hp < ally.maxHp) {
          const amt = Math.min(auraPass.auraHeal, ally.maxHp - ally.hp);
          ally.hp += amt;
          events.push({ type: 'heal', unitId: ally.id, amount: amt, at: { x: ally.x, y: ally.y } });
        }
        if (auraPass.auraShield) {
          ally.statuses.shield += auraPass.auraShield;
          events.push({ type: 'shield', unitId: ally.id, amount: auraPass.auraShield, at: { x: ally.x, y: ally.y } });
        }
      }
    }
  }

  // Burn status tick
  if (u.statuses.burn > 0) {
    u.statuses.burn--;
    applyDamage(state, u, 8, '#fb923c', events, 'QUEIMADURA', null, save);
    if (checkBattleEnd(state, events, save)) return events;
  }
  if (u.statuses.vulnerable > 0) {
    u.statuses.vulnerable--;
  }

  // Sun Shrine proximity bonus (+12 HP)
  const nearShrine =
    getProp(state, u.x, u.y) === 'shrine' ||
    getCrossNeighbors(state, { x: u.x, y: u.y }).some((c) => getProp(state, c.x, c.y) === 'shrine');
  if (nearShrine && u.alive && u.hp < u.maxHp) {
    const amt = Math.min(12, u.maxHp - u.hp);
    u.hp += amt;
    events.push({ type: 'heal', unitId: u.id, amount: amt, at: { x: u.x, y: u.y } });
  }

  return events;
}

export function advanceTurn(state: GameState, save?: SaveData): CombatEvent[] {
  if (state.ended) return [];
  state.undoStack = [];
  state.activeIdx = (state.activeIdx + 1) % state.turnOrder.length;
  if (state.activeIdx === 0) state.turnNumber++;
  return startActiveTurn(state, save);
}

export function moveActiveUnit(state: GameState, target: Coord): CombatEvent[] {
  const events: CombatEvent[] = [];
  const u = getActiveUnit(state);
  if (!u || !u.alive || state.ended) return events;

  const node = getReachable(state, u).find((n) => n.x === target.x && n.y === target.y);
  if (!node) return events;

  state.undoStack.push({ x: u.x, y: u.y, pm: u.pm, facing: u.facing });

  const lastStep = node.path[node.path.length - 2] ?? { x: u.x, y: u.y };
  u.facing = vecToDir(target.x - lastStep.x, target.y - lastStep.y, u.facing);
  u.x = target.x;
  u.y = target.y;
  u.pm = Math.max(0, u.pm - node.cost);

  events.push({ type: 'move', unitId: u.id, path: node.path, facing: u.facing });
  return events;
}

export function undoLastMove(state: GameState): CombatEvent[] {
  const events: CombatEvent[] = [];
  const u = getActiveUnit(state);
  if (!u || !u.alive || state.ended) return events;
  const snap = state.undoStack.pop();
  if (!snap) return events;

  u.x = snap.x;
  u.y = snap.y;
  u.pm = snap.pm;
  u.facing = snap.facing;

  events.push({ type: 'undo', unitId: u.id, to: { x: u.x, y: u.y }, facing: u.facing });
  return events;
}

function triggerBarrelExplosion(
  state: GameState,
  origin: Coord,
  events: CombatEvent[],
  sourceTeam: Team,
  visitedBarrels: Set<string>,
  caster?: Unit,
  save?: SaveData
): void {
  const k = keyOf(origin.x, origin.y);
  if (visitedBarrels.has(k)) return;
  visitedBarrels.add(k);

  if (state.props[k] !== 'barrel-explosive') return;
  delete state.props[k];
  state.barrelExplosions++;
  events.push({ type: 'barrel-explode', at: { ...origin } });
  events.push({ type: 'prop-destroy', at: { ...origin }, prop: 'barrel-explosive' });
  if (caster && sourceTeam === 'hero') grantXp(state, caster, 18, events, save);

  const blast = [{ ...origin }, ...getCrossNeighbors(state, origin)];
  const pushedTargets: Unit[] = [];

  for (const c of blast) {
    if (getElev(state, c.x, c.y) < 0) continue;
    const ck = keyOf(c.x, c.y);
    const prop = state.props[ck];
    if (prop === 'barrel-explosive' && !visitedBarrels.has(ck)) {
      triggerBarrelExplosion(state, c, events, sourceTeam, visitedBarrels, caster, save);
      continue;
    }
    if (prop && DESTRUCTIBLE_PROPS.has(prop)) {
      delete state.props[ck];
      events.push({ type: 'prop-destroy', at: { ...c }, prop });
    }
    const u = getUnitAt(state, c.x, c.y);
    if (u) {
      applyDamage(state, u, 28, '#fb923c', events, 'EXPLOSÃO', caster, save);
      if (u.alive) {
        u.statuses.burn = Math.max(u.statuses.burn, 2);
        events.push({ type: 'status', unitId: u.id, status: 'burn', label: 'QUEIMANDO', at: { x: u.x, y: u.y } });
        pushedTargets.push(u);
      }
    }
  }

  for (const u of pushedTargets) {
    if (!u.alive || u.falling) continue;
    if (u.x === origin.x && u.y === origin.y) continue;
    applyKnockback(state, origin, u, 1, events, sourceTeam, visitedBarrels, caster, save);
  }
}

export function applyKnockback(
  state: GameState,
  origin: Coord,
  target: Unit,
  amount: number,
  events: CombatEvent[],
  sourceTeam: Team,
  visitedBarrels = new Set<string>(),
  caster?: Unit,
  save?: SaveData
): boolean {
  if (!target.alive || target.falling) return false;
  const pv = predictKnockback(state, origin, target, amount, caster);

  if (pv.outcome === 'ringout') {
    target.x = pv.to.x;
    target.y = pv.to.y;
    target.hp = 0;
    target.falling = true;
    target.alive = false;
    state.fallKills++;
    events.push({ type: 'ringout', unitId: target.id, at: { ...pv.to } });
    events.push({ type: 'death', unitId: target.id, at: { ...pv.to }, ringout: true });
    if (caster && sourceTeam === 'hero' && target.team === 'enemy') {
      grantXp(state, caster, target.isBoss ? 90 : 65, events, save);
    }
    return true;
  }

  if (pv.outcome === 'barrel-boom') {
    // Move target adjacent to barrel first if KB > 1 covered ground
    const dir = kbVec(origin.x, origin.y, target.x, target.y);
    const stopX = pv.to.x - dir.x;
    const stopY = pv.to.y - dir.y;
    if ((stopX !== target.x || stopY !== target.y) && getElev(state, stopX, stopY) >= 0) {
      target.x = stopX;
      target.y = stopY;
    }
    triggerBarrelExplosion(state, pv.to, events, sourceTeam, visitedBarrels, caster, save);
    if (target.alive) {
      applyDamage(state, target, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
      state.collisionDamageTotal += pv.collisionDmg;
    }
    return false;
  }

  if (pv.outcome === 'collision-unit') {
    const dir = kbVec(origin.x, origin.y, target.x, target.y);
    const stopX = pv.to.x - dir.x;
    const stopY = pv.to.y - dir.y;
    if ((stopX !== target.x || stopY !== target.y) && getElev(state, stopX, stopY) >= 0 && !getUnitAt(state, stopX, stopY)) {
      const from = { x: target.x, y: target.y };
      target.x = stopX;
      target.y = stopY;
      events.push({ type: 'push', unitId: target.id, from, to: { x: stopX, y: stopY }, kind: 'slide' });
    }
    const blocker = pv.blockerId ? getUnitById(state, pv.blockerId) : null;
    events.push({ type: 'collision', unitId: target.id, blockerId: pv.blockerId, amount: pv.collisionDmg, at: { ...pv.to } });
    applyDamage(state, target, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
    state.collisionDamageTotal += pv.collisionDmg;
    if (blocker && blocker.alive) {
      applyDamage(state, blocker, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
      state.collisionDamageTotal += pv.collisionDmg;
    }
    if (caster && sourceTeam === 'hero') grantXp(state, caster, 12, events, save);
    return false;
  }

  if (pv.outcome === 'collision-prop') {
    const dir = kbVec(origin.x, origin.y, target.x, target.y);
    const stopX = pv.to.x - dir.x;
    const stopY = pv.to.y - dir.y;
    if ((stopX !== target.x || stopY !== target.y) && getElev(state, stopX, stopY) >= 0 && !getUnitAt(state, stopX, stopY)) {
      const from = { x: target.x, y: target.y };
      target.x = stopX;
      target.y = stopY;
      events.push({ type: 'push', unitId: target.id, from, to: { x: stopX, y: stopY }, kind: 'slide' });
    }
    events.push({ type: 'collision', unitId: target.id, amount: pv.collisionDmg, at: { ...pv.to } });
    applyDamage(state, target, pv.collisionDmg, '#fde047', events, 'COLISÃO', caster, save);
    state.collisionDamageTotal += pv.collisionDmg;
    if (pv.propType === 'crate' || pv.propType === 'barrel') {
      const pk = keyOf(pv.to.x, pv.to.y);
      delete state.props[pk];
      events.push({ type: 'prop-destroy', at: { ...pv.to }, prop: pv.propType });
    }
    if (caster && sourceTeam === 'hero') grantXp(state, caster, 12, events, save);
    return false;
  }

  const from = { x: target.x, y: target.y };
  target.x = pv.to.x;
  target.y = pv.to.y;

  if (pv.outcome === 'fall-drop') {
    events.push({ type: 'push', unitId: target.id, from, to: { ...pv.to }, kind: 'drop' });
    applyDamage(state, target, pv.fallDmg, '#fb923c', events, 'QUEDA', caster, save);
    if (caster && sourceTeam === 'hero') grantXp(state, caster, 12, events, save);
    return false;
  }

  events.push({ type: 'push', unitId: target.id, from, to: { ...pv.to }, kind: 'slide' });
  return false;
}

export function executeSkill(
  state: GameState,
  caster: Unit,
  sk: ResolvedSkill,
  targetCoord: Coord,
  save?: SaveData
): CombatEvent[] {
  const events: CombatEvent[] = [];
  if (state.ended || !caster.alive || caster.falling) return events;

  const validTiles = getSkillTiles(state, caster, sk);
  if (!validTiles.some((t) => t.x === targetCoord.x && t.y === targetCoord.y)) return events;
  if (caster.pa < sk.pa) return events;

  caster.pa -= sk.pa;
  state.undoStack = [];
  caster.facing = vecToDir(targetCoord.x - caster.x, targetCoord.y - caster.y, caster.facing);

  events.push({
    type: 'attack',
    casterId: caster.id,
    skillId: sk.id,
    targetCoord: { ...targetCoord },
    color: sk.color,
  });

  // LEAP (with optional Lv 3 shield & PM bonus)
  if (sk.kind === 'leap') {
    const path = [{ x: caster.x, y: caster.y }, { ...targetCoord }];
    caster.x = targetCoord.x;
    caster.y = targetCoord.y;
    events.push({ type: 'move', unitId: caster.id, path, facing: caster.facing });
    if (sk.shield) {
      caster.statuses.shield += sk.shield;
      events.push({ type: 'shield', unitId: caster.id, amount: sk.shield, at: { x: caster.x, y: caster.y } });
    }
    if (sk.grantPm) {
      caster.pm += sk.grantPm;
      events.push({ type: 'status', unitId: caster.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: caster.x, y: caster.y } });
    }
    grantXp(state, caster, 12, events, save);
    return events;
  }

  // DASH
  let attackOrigin: Coord = { x: caster.x, y: caster.y };
  if (sk.kind === 'dash') {
    const dir = kbVec(caster.x, caster.y, targetCoord.x, targetCoord.y);
    const landX = targetCoord.x - dir.x;
    const landY = targetCoord.y - dir.y;
    if (landX !== caster.x || landY !== caster.y) {
      const path = [{ x: caster.x, y: caster.y }, { x: landX, y: landY }];
      caster.x = landX;
      caster.y = landY;
      events.push({ type: 'move', unitId: caster.id, path, facing: caster.facing });
    }
    attackOrigin = { x: caster.x, y: caster.y };
  }

  const affected = getAffectedTiles(state, sk, targetCoord);

  // HEAL / BUFF
  if (sk.kind === 'heal' || sk.kind === 'buff') {
    let acted = false;
    for (const c of affected) {
      const ally = getUnitAt(state, c.x, c.y);
      if (!ally || ally.team !== caster.team) continue;
      acted = true;
      if (sk.heal) {
        const amt = Math.min(sk.heal, ally.maxHp - ally.hp);
        ally.hp = Math.min(ally.maxHp, ally.hp + sk.heal);
        events.push({ type: 'heal', unitId: ally.id, amount: amt || sk.heal, at: { x: ally.x, y: ally.y } });
      }
      if (sk.cleanseBurn && ally.statuses.burn > 0) {
        ally.statuses.burn = 0;
        events.push({ type: 'status', unitId: ally.id, status: 'cleanse', label: 'PURIFICADO', at: { x: ally.x, y: ally.y } });
      }
      if (sk.shield) {
        ally.statuses.shield += sk.shield;
        events.push({ type: 'shield', unitId: ally.id, amount: sk.shield, at: { x: ally.x, y: ally.y } });
      }
      if (sk.grantPm) {
        ally.pm += sk.grantPm;
        events.push({ type: 'status', unitId: ally.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: ally.x, y: ally.y } });
      }
    }
    if (acted) grantXp(state, caster, 18, events, save);
    return events;
  }

  // DAMAGE / PUSH / BARRELS
  const visitedBarrels = new Set<string>();
  const knockTargets: Unit[] = [];
  let hitAny = false;

  for (const c of affected) {
    const target = getUnitAt(state, c.x, c.y);
    if (target && target.id !== caster.id && target.team !== caster.team) {
      hitAny = true;
      const calc = calcSkillDamage(state, caster, target, sk, attackOrigin);
      const tags: string[] = [];
      if (calc.elevModPct > 0) tags.push('ALTURA↑');
      if (calc.facingTag === 'backstab') tags.push('COSTAS!');
      else if (calc.facingTag === 'flank') tags.push('FLANCO');
      if (calc.lightBonus) tags.push('LUZ★');

      applyDamage(state, target, calc.dmg, sk.color, events, tags.join(' '), caster, save);

      if (target.alive && sk.appliesVulnerable) {
        target.statuses.vulnerable = Math.max(target.statuses.vulnerable, sk.appliesVulnerable);
        events.push({
          type: 'status',
          unitId: target.id,
          status: 'vulnerable',
          label: 'VULNERÁVEL',
          at: { x: target.x, y: target.y },
        });
      }
      if (target.alive && sk.appliesBurn) {
        target.statuses.burn = Math.max(target.statuses.burn, sk.appliesBurn);
        events.push({
          type: 'status',
          unitId: target.id,
          status: 'burn',
          label: 'QUEIMANDO',
          at: { x: target.x, y: target.y },
        });
      }
      if (target.alive && sk.kb) {
        knockTargets.push(target);
      }
    }
  }

  if (hitAny) grantXp(state, caster, 18, events, save);

  for (const c of affected) {
    const ck = keyOf(c.x, c.y);
    const prop = state.props[ck];
    if (!prop) continue;
    if (prop === 'barrel-explosive') {
      triggerBarrelExplosion(state, c, events, caster.team, visitedBarrels, caster, save);
    } else if (prop === 'crate' || prop === 'barrel') {
      delete state.props[ck];
      events.push({ type: 'prop-destroy', at: { ...c }, prop });
    }
  }

  for (const kt of knockTargets) {
    if (!kt.alive || kt.falling) continue;
    applyKnockback(state, attackOrigin, kt, sk.kb!, events, caster.team, visitedBarrels, caster, save);
  }

  checkBattleEnd(state, events, save);
  return events;
}

export function finishFallingUnit(state: GameState, unitId: string): void {
  const u = getUnitById(state, unitId);
  if (u) u.falling = false;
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
