import type {
  CombatEvent,
  GameState,
  ResolvedSkill,
  SaveData,
  StageDef,
  Team,
  TileRef,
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
  getTileAt,
  getUnitAt,
  getUnitById,
  getUnitTile,
  kbVec,
  pickStepTile,
  predictKnockback,
  vecToDir,
} from './rules.ts';
import { awardHeroXp, DEFAULT_HERO_AI_ROLES, persistSave, recordStageRank } from './progression.ts';
import { computeBattleRank } from './ranks.ts';
import { HERO_BASE_CLASS, getHeroClassDef } from '../data/classes.ts';
import { getLayerProp, resolveStageTile, syncElevMapFromLayers } from './customStages.ts';

export function createInitialState(stage: StageDef, save?: SaveData): GameState {
  if (stage.layers && stage.layers.length > 0) {
    syncElevMapFromLayers(stage);
  }
  const units: Unit[] = stage.spawns.map((s) => {
    const heroProg = s.team === 'hero' ? save?.heroes[s.id] : undefined;
    const classDef = s.team === 'hero' && HERO_BASE_CLASS[s.id]
      ? getHeroClassDef(s.id, heroProg?.classId)
      : null;
    const level = heroProg?.level ?? s.lvl;
    const hpBonus = heroProg ? Math.max(0, level - 1) * 10 : 0;
    const skillLevels: Record<string, number> = {};

    if (s.team === 'hero' && heroProg) {
      for (const [sid, sl] of Object.entries(heroProg.skills)) {
        skillLevels[sid] = sl;
      }
      if (classDef) {
        // Ensure every hero always has at least the first 2 skills of their current class unlocked
        const unlockedInClass = classDef.skills.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
        if (unlockedInClass.length === 0) {
          classDef.skills.slice(0, 2).forEach((sid) => {
            skillLevels[sid] = 1;
          });
        }
        if (classDef.passiveId && skillLevels[classDef.passiveId] === undefined) {
          skillLevels[classDef.passiveId] = 0;
        }
      }
    } else {
      for (const sid of s.skills) skillLevels[sid] = 1;
      if (s.passiveId) skillLevels[s.passiveId] = 1;
    }

    const baseSkillsPool = classDef ? classDef.skills : s.skills;
    const activeSkills = baseSkillsPool.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
    const passiveId = classDef ? classDef.passiveId : s.passiveId;

    // Ultimate fallback by class / hero id so saved/custom stages always get their signature Fury art
    const defaultUltMap: Record<string, string> = {
      h1: 'egide_aurora',
      h2: 'tempestade_plumas',
      h3: 'halito_sol',
    };
    const ultimateId = classDef?.ultimateId ?? s.ultimateId ?? (s.team === 'hero' ? defaultUltMap[s.id] : undefined);
    if (ultimateId && !skillLevels[ultimateId]) skillLevels[ultimateId] = 1;

    const spawnTile = resolveStageTile(stage, s.x, s.y, s.layerId);
    const resolvedLayerId = spawnTile?.layerId || undefined;
    const maxHp = s.maxHp + hpBonus + (classDef?.bonusHp ?? 0);
    const maxPm = s.maxPm + (classDef?.bonusPm ?? 0);
    const spd = s.spd + (classDef?.bonusSpd ?? 0);
    const jump = s.jump + (classDef?.bonusJump ?? 0);

    return {
      id: s.id,
      name: classDef ? classDef.name : s.name,
      lvl: level,
      xp: heroProg?.xp ?? 0,
      team: s.team,
      role: classDef ? classDef.role : s.role,
      emblem: classDef ? classDef.emblem : s.emblem,
      emblemBg: classDef ? classDef.emblemBg : s.emblemBg,
      sprite: classDef ? classDef.sprite : s.sprite,
      x: s.x,
      y: s.y,
      layerId: resolvedLayerId,
      facing: s.facing,
      hp: maxHp,
      maxHp,
      pa: s.maxPa,
      maxPa: s.maxPa,
      pm: maxPm,
      maxPm,
      spd,
      jump,
      flying: s.flying,
      isBoss: s.isBoss,
      aiRole: s.team === 'hero' ? (heroProg?.aiRole ?? DEFAULT_HERO_AI_ROLES[s.id] ?? 'tactical') : undefined,
      skills: activeSkills,
      passiveId,
      ultimateId,
      classId: classDef?.id,
      druidForm: classDef?.id === 'druid' ? 'human' : undefined,
      baseSkills: classDef?.id === 'druid' ? [...activeSkills] : undefined,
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
    fury: 35, // Start demo at 35% so 2-3 bold tactical plays unlock the first Ultimate!
    ultimatesUsed: 0,
    backstabsCount: 0,
    xpEarnedThisBattle: {},
    levelsGainedThisBattle: {},
    undoStack: [],
    ended: false,
    winner: null,
  };
}

function addFury(state: GameState, amount: number, events: CombatEvent[], reason?: string): void {
  if (amount <= 0 || state.ended) return;
  const prev = state.fury;
  state.fury = Math.min(100, prev + Math.round(amount));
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
      at: { x: unit.x, y: unit.y, layerId: unit.layerId },
    });
  } else {
    events.push({
      type: 'xp',
      unitId: unit.id,
      amount,
      newLevel: unit.lvl,
      leveledUp: false,
      at: { x: unit.x, y: unit.y, layerId: unit.layerId },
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
    at: { x: target.x, y: target.y, layerId: target.layerId },
    color,
    tag,
  });

  if (dmg > 0 && target.team === 'hero') {
    addFury(state, 7, events, 'dano');
  }

  if (target.hp <= 0) {
    target.alive = false;
    events.push({ type: 'death', unitId: target.id, at: { x: target.x, y: target.y, layerId: target.layerId }, ringout: false });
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
    // Stage victory bonus XP (+90) for all heroes + unlock stage completion + best rank
    if (save) {
      if (!save.completedStages.includes(state.stage.id)) {
        save.completedStages.push(state.stage.id);
      }
      const rankRes = computeBattleRank(state);
      recordStageRank(save, state.stage.id, rankRes.rank);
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
    events.push({ type: 'shield', unitId: u.id, amount: knightPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
    events.push({ type: 'passive-trigger', unitId: u.id, name: 'Baluarte de Juno', label: `+${knightPass.turnStartShield} Esc`, at: { x: u.x, y: u.y, layerId: u.layerId } });
  }

  // Templar passive: Égide Divina turn-start shield
  const templarPass = getPassiveSpec(u, 'egide_divina');
  if (templarPass?.turnStartShield) {
    u.statuses.shield += templarPass.turnStartShield;
    events.push({ type: 'shield', unitId: u.id, amount: templarPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
    events.push({ type: 'passive-trigger', unitId: u.id, name: 'Égide Divina', label: `+${templarPass.turnStartShield} Esc`, at: { x: u.x, y: u.y, layerId: u.layerId } });
  }

  // Monk passive: Punho Zen turn-start ki shield
  const monkPass = getPassiveSpec(u, 'punho_zen');
  if (monkPass?.turnStartShield) {
    u.statuses.shield += monkPass.turnStartShield;
    events.push({ type: 'shield', unitId: u.id, amount: monkPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
    events.push({ type: 'passive-trigger', unitId: u.id, name: 'Punho Zen', label: `+${monkPass.turnStartShield} Esc`, at: { x: u.x, y: u.y, layerId: u.layerId } });
  }

  // Druid passive: Instinto Selvagem self-regen + optional Lv 3 shield
  const druidPass = getPassiveSpec(u, 'instinto_selvagem');
  if (druidPass?.auraHeal || druidPass?.turnStartShield) {
    let triggered = false;
    if (druidPass.auraHeal && u.hp < u.maxHp) {
      const amt = Math.min(druidPass.auraHeal, u.maxHp - u.hp);
      u.hp += amt;
      events.push({ type: 'heal', unitId: u.id, amount: amt, at: { x: u.x, y: u.y, layerId: u.layerId } });
      triggered = true;
    }
    if (druidPass.turnStartShield) {
      u.statuses.shield += druidPass.turnStartShield;
      events.push({ type: 'shield', unitId: u.id, amount: druidPass.turnStartShield, at: { x: u.x, y: u.y, layerId: u.layerId } });
      triggered = true;
    }
    if (triggered) {
      events.push({ type: 'passive-trigger', unitId: u.id, name: 'Instinto Selvagem', label: 'Regeneração', at: { x: u.x, y: u.y, layerId: u.layerId } });
    }
  }

  // Priestess passive: Aura Celestial radiates heal/shield to allies within 2 tiles
  const auraPass = getPassiveSpec(u, 'aura_celestial');
  if (auraPass?.auraHeal) {
    let radiated = false;
    for (const ally of state.units) {
      if (!ally.alive || ally.falling || ally.team !== u.team) continue;
      if (distM(u.x, u.y, ally.x, ally.y) <= 2) {
        if (ally.hp < ally.maxHp) {
          const amt = Math.min(auraPass.auraHeal, ally.maxHp - ally.hp);
          ally.hp += amt;
          events.push({ type: 'heal', unitId: ally.id, amount: amt, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
          radiated = true;
        }
        if (auraPass.auraShield) {
          ally.statuses.shield += auraPass.auraShield;
          events.push({ type: 'shield', unitId: ally.id, amount: auraPass.auraShield, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
          radiated = true;
        }
      }
    }
    if (radiated) {
      events.push({ type: 'passive-trigger', unitId: u.id, name: 'Aura Celestial', label: 'Bênção', at: { x: u.x, y: u.y, layerId: u.layerId } });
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
  const uTile = getUnitTile(state, u);
  const nearShrine =
    getProp(state, u.x, u.y, u.layerId) === 'shrine' ||
    getCrossNeighbors(state, { x: u.x, y: u.y }).some((c) => {
      const nt = pickStepTile(state, c.x, c.y, uTile?.elev ?? 0, u.layerId);
      return nt ? getProp(state, nt.x, nt.y, nt.layerId || undefined) === 'shrine' : false;
    });
  if (nearShrine && u.alive && u.hp < u.maxHp) {
    const amt = Math.min(12, u.maxHp - u.hp);
    u.hp += amt;
    events.push({ type: 'heal', unitId: u.id, amount: amt, at: { x: u.x, y: u.y, layerId: u.layerId } });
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

export function moveActiveUnit(state: GameState, target: TileRef): CombatEvent[] {
  const events: CombatEvent[] = [];
  const u = getActiveUnit(state);
  if (!u || !u.alive || state.ended) return events;

  const node = getReachable(state, u).find(
    (n) => n.x === target.x && n.y === target.y && (!target.layerId || n.layerId === target.layerId)
  );
  if (!node) return events;

  state.undoStack.push({ x: u.x, y: u.y, layerId: u.layerId, pm: u.pm, facing: u.facing });

  const lastStep = node.path[node.path.length - 2] ?? { x: u.x, y: u.y };
  u.facing = vecToDir(target.x - lastStep.x, target.y - lastStep.y, u.facing);
  u.x = node.x;
  u.y = node.y;
  u.layerId = node.layerId;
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
  u.layerId = snap.layerId;
  u.pm = snap.pm;
  u.facing = snap.facing;

  events.push({ type: 'undo', unitId: u.id, to: { x: u.x, y: u.y, layerId: u.layerId }, facing: u.facing });
  return events;
}

function triggerBarrelExplosion(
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
  if (sourceTeam === 'hero') addFury(state, 15, events, 'barril');
  if (caster && sourceTeam === 'hero') grantXp(state, caster, 18, events, save);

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
    if (sourceTeam === 'hero' && target.team === 'enemy') {
      addFury(state, 28, events, 'ringout');
    }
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
    const dir = kbVec(origin.x, origin.y, target.x, target.y);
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
      addFury(state, 12, events, 'colisao');
      grantXp(state, caster, 12, events, save);
    }
    return false;
  }

  if (pv.outcome === 'collision-prop') {
    const dir = kbVec(origin.x, origin.y, target.x, target.y);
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
      addFury(state, 12, events, 'colisao');
      grantXp(state, caster, 12, events, save);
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
      addFury(state, 12, events, 'queda');
      grantXp(state, caster, 12, events, save);
    }
    return false;
  }

  events.push({ type: 'push', unitId: target.id, from, to: { ...pv.to }, kind: 'slide' });
  return false;
}

export function executeSkill(
  state: GameState,
  caster: Unit,
  sk: ResolvedSkill,
  targetCoord: TileRef,
  save?: SaveData
): CombatEvent[] {
  const events: CombatEvent[] = [];
  if (state.ended || !caster.alive || caster.falling) return events;

  const validTiles = getSkillTiles(state, caster, sk);
  const matched = validTiles.find(
    (t) => t.x === targetCoord.x && t.y === targetCoord.y && (!targetCoord.layerId || t.layerId === targetCoord.layerId)
  );
  if (!matched) return events;
  const isUlt = Boolean(sk.isUltimate);
  if (isUlt) {
    if (state.fury < 100) return events;
    state.fury = 0;
    state.ultimatesUsed++;
    events.push({ type: 'fury', amount: -100, total: 0, ready: false, reason: 'ultimate' });
    events.push({ type: 'ultimate', casterId: caster.id, skillId: sk.id, name: sk.name, color: sk.color });
  } else {
    if (caster.pa < sk.pa) return events;
    caster.pa -= sk.pa;
  }
  const resolvedTarget: TileRef = { x: matched.x, y: matched.y, layerId: matched.layerId };
  const casterTile = getUnitTile(state, caster);

  state.undoStack = [];
  if (!sk.selfCastOnly) {
    caster.facing = vecToDir(resolvedTarget.x - caster.x, resolvedTarget.y - caster.y, caster.facing);
  }

  events.push({
    type: 'attack',
    casterId: caster.id,
    skillId: sk.id,
    targetCoord: { ...resolvedTarget },
    color: sk.color,
  });

  // TRANSFORM (Druid shapeshift: Human <-> Wolf <-> Bear)
  if (sk.kind === 'transform' && sk.transformsTo) {
    const nextForm = sk.transformsTo;
    if (!caster.baseSkills) caster.baseSkills = [...caster.skills];
    const formLevel = Math.max(1, sk.level || 1);
    caster.druidForm = nextForm;
    if (nextForm === 'wolf') {
      caster.sprite = 'druid-wolf';
      caster.skills = ['mordida_voraz', 'bote_lobo', 'forma_urso', 'forma_humana'];
      caster.skillLevels.mordida_voraz = Math.max(caster.skillLevels.mordida_voraz ?? 0, formLevel);
      caster.skillLevels.bote_lobo = Math.max(caster.skillLevels.bote_lobo ?? 0, formLevel);
      caster.skillLevels.forma_humana = Math.max(caster.skillLevels.forma_humana ?? 0, formLevel);
      if ((caster.skillLevels.forma_urso ?? 0) === 0) caster.skillLevels.forma_urso = 1;
    } else if (nextForm === 'bear') {
      caster.sprite = 'druid-bear';
      caster.skills = ['patada_sismica', 'rugido_protetor', 'forma_lobo', 'forma_humana'];
      caster.skillLevels.patada_sismica = Math.max(caster.skillLevels.patada_sismica ?? 0, formLevel);
      caster.skillLevels.rugido_protetor = Math.max(caster.skillLevels.rugido_protetor ?? 0, formLevel);
      caster.skillLevels.forma_humana = Math.max(caster.skillLevels.forma_humana ?? 0, formLevel);
      if ((caster.skillLevels.forma_lobo ?? 0) === 0) caster.skillLevels.forma_lobo = 1;
    } else {
      caster.sprite = 'druid';
      caster.skills = caster.baseSkills.length > 0
        ? [...caster.baseSkills]
        : ['forma_lobo', 'forma_urso', 'espinhos_juno', 'vigor_selvagem'];
    }
    events.push({
      type: 'transform',
      unitId: caster.id,
      form: nextForm,
      sprite: caster.sprite,
      at: { x: caster.x, y: caster.y, layerId: caster.layerId },
    });
    if (sk.heal) {
      const amt = Math.min(sk.heal, caster.maxHp - caster.hp);
      caster.hp = Math.min(caster.maxHp, caster.hp + sk.heal);
      events.push({ type: 'heal', unitId: caster.id, amount: amt || sk.heal, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    if (sk.cleanseBurn && caster.statuses.burn > 0) {
      caster.statuses.burn = 0;
      events.push({ type: 'status', unitId: caster.id, status: 'cleanse', label: 'PURIFICADO', at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    if (sk.shield) {
      caster.statuses.shield += sk.shield;
      events.push({ type: 'shield', unitId: caster.id, amount: sk.shield, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    if (sk.grantPm) {
      caster.pm += sk.grantPm;
      events.push({ type: 'status', unitId: caster.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    if (caster.team === 'hero') addFury(state, 5, events, 'metamorfose');
    grantXp(state, caster, 12, events, save);
    return events;
  }

  // LEAP (with optional Lv 3 shield & PM bonus)
  if (sk.kind === 'leap') {
    const path: TileRef[] = [{ x: caster.x, y: caster.y, layerId: caster.layerId }, { ...resolvedTarget }];
    caster.x = resolvedTarget.x;
    caster.y = resolvedTarget.y;
    caster.layerId = resolvedTarget.layerId;
    events.push({ type: 'move', unitId: caster.id, path, facing: caster.facing });
    if (sk.shield) {
      caster.statuses.shield += sk.shield;
      events.push({ type: 'shield', unitId: caster.id, amount: sk.shield, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    if (sk.grantPm) {
      caster.pm += sk.grantPm;
      events.push({ type: 'status', unitId: caster.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
    }
    grantXp(state, caster, 12, events, save);
    return events;
  }

  // DASH
  let attackOrigin: TileRef = { x: caster.x, y: caster.y, layerId: casterTile?.layerId || undefined };
  if (sk.kind === 'dash') {
    const dir = kbVec(caster.x, caster.y, resolvedTarget.x, resolvedTarget.y);
    const landX = resolvedTarget.x - dir.x;
    const landY = resolvedTarget.y - dir.y;
    if (landX !== caster.x || landY !== caster.y) {
      const landTile = pickStepTile(state, landX, landY, casterTile?.elev ?? 0, caster.layerId);
      const landLayerId = landTile?.layerId || undefined;
      const path: TileRef[] = [
        { x: caster.x, y: caster.y, layerId: caster.layerId },
        { x: landX, y: landY, layerId: landLayerId },
      ];
      caster.x = landX;
      caster.y = landY;
      caster.layerId = landLayerId;
      events.push({ type: 'move', unitId: caster.id, path, facing: caster.facing });
    }
    attackOrigin = { x: caster.x, y: caster.y, layerId: caster.layerId };
  }

  const affected = getAffectedTiles(state, sk, resolvedTarget);

  // HEAL / BUFF
  if (sk.kind === 'heal' || sk.kind === 'buff') {
    let acted = false;
    for (const c of affected) {
      const ally = getUnitAt(state, c.x, c.y, c.layerId);
      if (!ally || ally.team !== caster.team) continue;
      acted = true;
      if (sk.heal) {
        const amt = Math.min(sk.heal, ally.maxHp - ally.hp);
        ally.hp = Math.min(ally.maxHp, ally.hp + sk.heal);
        events.push({ type: 'heal', unitId: ally.id, amount: amt || sk.heal, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
      }
      if (sk.cleanseBurn && ally.statuses.burn > 0) {
        ally.statuses.burn = 0;
        events.push({ type: 'status', unitId: ally.id, status: 'cleanse', label: 'PURIFICADO', at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
      }
      if (sk.shield) {
        ally.statuses.shield += sk.shield;
        events.push({ type: 'shield', unitId: ally.id, amount: sk.shield, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
      }
      if (sk.grantPm) {
        ally.pm += sk.grantPm;
        events.push({ type: 'status', unitId: ally.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
      }
    }
    if (acted) {
      if (!isUlt && caster.team === 'hero') addFury(state, 6, events, 'suporte');
      grantXp(state, caster, isUlt ? 28 : 18, events, save);
    }
    // Global support Ultimate (Hálito do Sol) also repels adjacent enemies!
    if (sk.kb && sk.aoe === 'global') {
      const originRef: TileRef = { x: caster.x, y: caster.y, layerId: caster.layerId };
      const adjEnemies = state.units.filter(
        (u) => u.alive && !u.falling && u.team !== caster.team && distM(caster.x, caster.y, u.x, u.y) <= 2
      );
      for (const foe of adjEnemies) {
        if (!foe.alive || foe.falling) continue;
        applyKnockback(state, originRef, foe, sk.kb, events, caster.team, new Set<string>(), caster, save);
      }
      checkBattleEnd(state, events, save);
    }
    return events;
  }

  // DAMAGE / PUSH / BARRELS
  const visitedBarrels = new Set<string>();
  const knockTargets: Unit[] = [];
  let hitAny = false;
  let bonusFury = 0;

  // Dual-effect Ultimate (Égide da Aurora / Juízo da Égide / Fúria da Fauna) buffs allies inside its AoE!
  if ((sk.shield || sk.grantPm) && isUlt) {
    for (const c of affected) {
      const ally = getUnitAt(state, c.x, c.y, c.layerId);
      if (ally && ally.team === caster.team) {
        if (sk.shield) {
          ally.statuses.shield += sk.shield;
          events.push({ type: 'shield', unitId: ally.id, amount: sk.shield, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
        }
        if (sk.grantPm && ally.id === caster.id) {
          ally.pm += sk.grantPm;
          events.push({ type: 'status', unitId: ally.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
        }
      }
    }
  }

  let triggeredArchPass = false;
  let triggeredMonkPass = false;
  let triggeredDruidPass = false;
  let backstabsInAction = 0;

  for (const c of affected) {
    const target = getUnitAt(state, c.x, c.y, c.layerId);
    if (target && target.id !== caster.id && target.team !== caster.team) {
      hitAny = true;
      const calc = calcSkillDamage(state, caster, target, sk, attackOrigin);
      const tags: string[] = [];
      if (calc.elevModPct > 0) {
        tags.push('ALTURA↑');
        bonusFury += 5;
        if (getPassiveSpec(caster, 'olho_altitude')?.extraElevPct) triggeredArchPass = true;
      }
      if (calc.facingTag === 'backstab') {
        tags.push('COSTAS!');
        bonusFury += 10;
        state.backstabsCount++;
        backstabsInAction++;
        if (getPassiveSpec(caster, 'punho_zen')?.extraBackstabPct) triggeredMonkPass = true;
        if (getPassiveSpec(caster, 'olho_altitude')?.extraBackstabPct) triggeredArchPass = true;
      }
      else if (calc.facingTag === 'flank') { tags.push('FLANCO'); bonusFury += 4; }
      if (calc.lightBonus) tags.push('LUZ★');
      if ((caster.druidForm === 'wolf' || caster.druidForm === 'bear') && getPassiveSpec(caster, 'instinto_selvagem')?.beastBonusDmgPct) {
        triggeredDruidPass = true;
      }

      applyDamage(state, target, calc.dmg, sk.color, events, tags.join(' '), caster, save);

      if (target.alive && sk.appliesVulnerable) {
        target.statuses.vulnerable = Math.max(target.statuses.vulnerable, sk.appliesVulnerable);
        events.push({
          type: 'status',
          unitId: target.id,
          status: 'vulnerable',
          label: 'VULNERÁVEL',
          at: { x: target.x, y: target.y, layerId: target.layerId },
        });
      }
      if (target.alive && sk.appliesBurn) {
        target.statuses.burn = Math.max(target.statuses.burn, sk.appliesBurn);
        events.push({
          type: 'status',
          unitId: target.id,
          status: 'burn',
          label: 'QUEIMANDO',
          at: { x: target.x, y: target.y, layerId: target.layerId },
        });
      }
      if (target.alive && sk.kb) {
        knockTargets.push(target);
      }
    }
  }

  if (hitAny) {
    if (!isUlt && caster.team === 'hero') addFury(state, 9 + Math.min(18, bonusFury), events, 'golpe');
    grantXp(state, caster, isUlt ? 32 : 18, events, save);
  }

  for (const c of affected) {
    const propMatch = getLayerProp(state.props, state.stage, c.x, c.y, c.layerId);
    if (!propMatch) continue;
    if (propMatch.prop === 'barrel-explosive') {
      triggerBarrelExplosion(state, c, events, caster.team, visitedBarrels, caster, save);
    } else if (propMatch.prop === 'crate' || propMatch.prop === 'barrel') {
      delete state.props[propMatch.key];
      events.push({ type: 'prop-destroy', at: { ...c }, prop: propMatch.prop });
    }
  }

  if (triggeredArchPass) {
    events.push({ type: 'passive-trigger', unitId: caster.id, name: 'Olho da Altitude', label: 'Vantagem!', at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
  }
  if (triggeredMonkPass) {
    events.push({ type: 'passive-trigger', unitId: caster.id, name: 'Punho Zen', label: 'Golpe Letal!', at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
  }
  if (triggeredDruidPass) {
    events.push({ type: 'passive-trigger', unitId: caster.id, name: 'Instinto Selvagem', label: 'Fúria Bestial!', at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
  }

  for (const kt of knockTargets) {
    if (!kt.alive || kt.falling) continue;
    applyKnockback(state, attackOrigin, kt, sk.kb!, events, caster.team, visitedBarrels, caster, save);
  }

  // Emit reaction / combo callout banners
  const ringoutsInAction = events.filter((e) => e.type === 'ringout').length;
  const barrelsInAction = events.filter((e) => e.type === 'barrel-explode').length;
  const collisionsInAction = events.filter((e) => e.type === 'collision').length;
  const comboAt: TileRef = { x: resolvedTarget.x, y: resolvedTarget.y, layerId: resolvedTarget.layerId };
  if (ringoutsInAction >= 2) {
    events.push({ type: 'combo', label: 'RING-OUT DUPLO!', sub: `${ringoutsInAction} inimigos arremessados`, color: '#fb7185', at: comboAt });
  } else if (barrelsInAction >= 2) {
    events.push({ type: 'combo', label: 'REAÇÃO EM CADEIA!', sub: `${barrelsInAction} barris detonados`, color: '#fb923c', at: comboAt });
  } else if (collisionsInAction >= 2) {
    events.push({ type: 'combo', label: 'COMBO DE COLISÃO!', sub: `${collisionsInAction} impactos seguidos`, color: '#fde047', at: comboAt });
  } else if (backstabsInAction >= 1 && (ringoutsInAction >= 1 || collisionsInAction >= 1 || barrelsInAction >= 1)) {
    events.push({ type: 'combo', label: 'EMBOSCADA PERFEITA!', sub: 'Costas + Reação Tática', color: '#a78bfa', at: comboAt });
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
