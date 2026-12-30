import type {
  CombatEvent,
  DeploymentEntry,
  FieldBanner,
  GameState,
  ResolvedSkill,
  SaveData,
  StageDef,
  StageUnitSpawn,
  Team,
  TelegraphedCast,
  TileRef,
  Unit,
} from './types.ts';
import {
  DESTRUCTIBLE_PROPS,
  calcSkillDamage,
  calcSkillHeal,
  distM,
  getActiveUnit,
  getAffectedTiles,
  getAllyBannerDmgBonusPct,
  getBannerAt,
  getBowMissChancePct,
  getCrossNeighbors,
  getEffectiveKnockback,
  getElev,
  getEquippedPassiveSpecs,
  getProp,
  getReachable,
  getSkillHpCost,
  getSkillTiles,
  getTileAt,
  getUnitAt,
  getUnitById,
  getUnitTile,
  isCastTileBlocked,
  kbVec,
  pickStepTile,
  predictKnockback,
  vecToDir,
} from './rules.ts';
import {
  DEFAULT_HERO_AI_ROLES,
  MAX_EQUIPPED_PASSIVES,
  MAX_EQUIPPED_SKILLS,
  awardHeroXp,
  canHeroEvolve,
  persistSave,
  recordStageRank,
  unlockNextCampaignStage,
} from './progression.ts';
import { computeBattleRank } from './ranks.ts';
import { HERO_BASE_CLASS, HERO_CLASSES, getHeroClassDef } from '../data/classes.ts';
import { SKILLS } from '../data/skills.ts';
import { SHOP_OUTPOSTS } from '../data/shops.ts';
import { getLayerProp, resolveStageTile, syncElevMapFromLayers, tileKey } from './customStages.ts';
import { DEFAULT_HERO_SPAWN_BASE, computeHeroDerivedStats } from './stats.ts';
import {
  applyBattleLootToSave,
  cloneLoot,
  createEmptyLoot,
  mergeLoot,
  rollEnemyDrop,
  rollStageClearBonus,
} from './drops.ts';
import { computeTowerClearReward, recordTowerFloor } from './tower.ts';

function buildHeroSpawnFallback(heroId: string, x: number, y: number, layerId?: string): StageUnitSpawn {
  const baseStats = DEFAULT_HERO_SPAWN_BASE[heroId] ?? { maxHp: 110, maxPa: 2, maxPm: 4, spd: 13, jump: 1 };
  const cls = HERO_CLASSES[HERO_BASE_CLASS[heroId] ?? 'swordsman'];
  return {
    id: heroId,
    name: cls.name,
    lvl: 1,
    team: 'hero',
    role: cls.role,
    emblem: cls.emblem,
    emblemBg: cls.emblemBg,
    sprite: cls.sprite,
    x,
    y,
    layerId,
    facing: 'E',
    maxHp: baseStats.maxHp,
    maxPa: baseStats.maxPa,
    maxPm: baseStats.maxPm,
    spd: baseStats.spd,
    jump: baseStats.jump,
    flying: false,
    skills: [...cls.skills],
    passiveId: cls.passiveId,
    ultimateId: cls.ultimateId,
  };
}

export const ENEMY_KB_CHANCE = 0.55;
export const KILL_BONUS_XP = 15;
export const BOSS_KILL_BONUS_XP = 25;

export function computeStageClearXp(state: GameState): number {
  const enemies = state.units.filter((u) => u.team === 'enemy');
  const avgEnemyLv = enemies.length > 0
    ? enemies.reduce((sum, e) => sum + e.lvl, 0) / enemies.length
    : 1;
  const hasBoss = enemies.some((e) => e.isBoss);
  return Math.round(100 + enemies.length * 10 + avgEnemyLv * 8 + (hasBoss ? 25 : 0));
}

export function createInitialState(
  stage: StageDef,
  save?: SaveData,
  deployment?: DeploymentEntry[],
  campaignGraph?: import('./types.ts').CampaignGraph,
  towerOpts?: { floor?: number; initialHeroHp?: Record<string, number> }
): GameState {
  if (stage.layers && stage.layers.length > 0) {
    syncElevMapFromLayers(stage);
  }

  let spawnsToUse: StageUnitSpawn[] = stage.spawns;
  if (Array.isArray(deployment) && deployment.length > 0) {
    const enemySpawns = stage.spawns.filter((s) => s.team === 'enemy');
    const heroSpawns = deployment.map((dep) => {
      const existing = stage.spawns.find((s) => s.id === dep.heroId && s.team === 'hero');
      if (existing) {
        return {
          ...existing,
          x: dep.x,
          y: dep.y,
          layerId: dep.layerId,
        };
      }
      return buildHeroSpawnFallback(dep.heroId, dep.x, dep.y, dep.layerId);
    });
    spawnsToUse = [...heroSpawns, ...enemySpawns];
  }

  const units: Unit[] = spawnsToUse.map((s) => {
    const heroProg = s.team === 'hero' ? save?.heroes[s.id] : undefined;
    const classDef = s.team === 'hero' && HERO_BASE_CLASS[s.id]
      ? getHeroClassDef(s.id, heroProg?.classId)
      : null;
    const level = heroProg?.level ?? s.lvl;
    const skillLevels: Record<string, number> = {};

    let activeSkills: string[];
    let equippedPassives: string[];
    let passiveId: string | undefined;
    let ultimateId: string | undefined;

    if (s.team === 'hero' && heroProg) {
      for (const [sid, sl] of Object.entries(heroProg.skills)) {
        skillLevels[sid] = sl;
      }

      const rawEquipped = Array.isArray(heroProg.equippedSkills) ? heroProg.equippedSkills : [];
      const validEquipped = rawEquipped
        .filter((sid) => Boolean(SKILLS[sid]) && !SKILLS[sid].isUltimate && (skillLevels[sid] ?? 0) >= 1)
        .slice(0, MAX_EQUIPPED_SKILLS);

      if (validEquipped.length > 0) {
        activeSkills = validEquipped.filter((sid) => !SKILLS[sid].isPassive);
        equippedPassives = validEquipped.filter((sid) => SKILLS[sid].isPassive).slice(0, MAX_EQUIPPED_PASSIVES);
      } else {
        // Safe fallback if equippedSkills is empty
        const pool = classDef ? classDef.skills : s.skills;
        const unlocked = pool.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
        if (unlocked.length === 0 && pool.length > 0) {
          pool.slice(0, 2).forEach((sid) => {
            skillLevels[sid] = 1;
          });
          activeSkills = pool.slice(0, 2);
        } else {
          activeSkills = unlocked;
        }
        equippedPassives =
          classDef?.passiveId && (skillLevels[classDef.passiveId] ?? 0) >= 1
            ? [classDef.passiveId]
            : [];
      }

      passiveId = equippedPassives[0];
      // Ultimate comes strictly from classDef.ultimateId (undefined for Tier 1!)
      ultimateId = classDef?.ultimateId;
      if (ultimateId && !skillLevels[ultimateId]) skillLevels[ultimateId] = 1;
    } else {
      for (const sid of s.skills) skillLevels[sid] = 1;
      if (s.passiveId) skillLevels[s.passiveId] = 1;
      const baseSkillsPool = classDef ? classDef.skills : s.skills;
      activeSkills = baseSkillsPool.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
      passiveId = classDef ? classDef.passiveId : s.passiveId;
      equippedPassives = passiveId ? [passiveId] : [];
      ultimateId = classDef ? classDef.ultimateId : s.ultimateId;
      if (ultimateId && !skillLevels[ultimateId]) skillLevels[ultimateId] = 1;
    }

    const spawnTile = resolveStageTile(stage, s.x, s.y, s.layerId);
    const resolvedLayerId = spawnTile?.layerId || undefined;

    const derived = s.team === 'hero' && heroProg
      ? computeHeroDerivedStats(s.id, heroProg, s, save?.ownedEquipment)
      : null;

    const maxHp = derived ? derived.maxHp : s.maxHp + (classDef?.bonusHp ?? 0);
    const maxPa = s.team === 'hero'
      ? Math.min(4, (classDef && classDef.tier >= 2 ? 3 : 2) + (derived?.bonusPa ?? 0))
      : s.maxPa;
    const maxPm = derived ? derived.maxPm : s.maxPm + (classDef?.bonusPm ?? 0);
    const spd = derived ? derived.spd : s.spd + (classDef?.bonusSpd ?? 0);
    const jump = derived ? derived.jump : s.jump + (classDef?.bonusJump ?? 0);

    const defaultEnemyAtk = s.team === 'enemy' ? Math.round(s.isBoss ? 10 + level * 2.5 : 7 + level * 2.2) : 0;
    const defaultEnemyMatk = s.team === 'enemy' ? Math.round(s.isBoss ? 10 + level * 2.5 : 6 + level * 2.2) : 0;
    const defaultEnemyDef = s.team === 'enemy' ? Math.round(s.isBoss ? 6 + level * 1.2 : 3 + level * 1.15) : 0;
    const defaultEnemyMdef = s.team === 'enemy' ? Math.round(s.isBoss ? 5 + level * 1.2 : 3 + level * 1.15) : 0;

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
      hp:
        s.team === 'hero' && towerOpts?.initialHeroHp && typeof towerOpts.initialHeroHp[s.id] === 'number'
          ? Math.max(1, Math.min(maxHp, Math.round(towerOpts.initialHeroHp[s.id])))
          : maxHp,
      maxHp,
      pa: maxPa,
      maxPa,
      pm: maxPm,
      maxPm,
      spd,
      jump,
      flying: s.flying,
      element: s.element,
      isBoss: s.isBoss,
      aiRole: s.team === 'hero' ? (heroProg?.aiRole ?? DEFAULT_HERO_AI_ROLES[s.id] ?? 'tactical') : undefined,
      skills: activeSkills,
      equippedPassives,
      passiveId,
      ultimateId,
      classId: classDef?.id,
      druidForm: classDef?.id === 'druid' || classDef?.id === 'draco' ? 'human' : undefined,
      baseSkills: classDef?.id === 'druid' ? [...activeSkills] : undefined,
      skillLevels,
      atk: derived?.atk ?? s.atk ?? defaultEnemyAtk,
      matk: derived?.matk ?? s.matk ?? defaultEnemyMatk,
      rangedAtk: derived?.rangedAtk ?? s.rangedAtk ?? defaultEnemyAtk,
      def: derived?.def ?? s.def ?? defaultEnemyDef,
      mdef: derived?.mdef ?? s.mdef ?? defaultEnemyMdef,
      critPct: derived?.critPct ?? 0,
      evasionPct: derived?.evasionPct ?? 0,
      collisionBonusPct: derived?.collisionBonusPct ?? 0,
      vsFlyingBonusPct: derived?.vsFlyingBonusPct ?? 0,
      elemDmgPct: (derived?.elemDmgPct ?? 0) + (s.team === 'hero' && save?.moralChoices?.esgoto4 === 'absorb' ? 6 : 0),
      healBonusPct: derived?.healBonusPct ?? 0,
      furyGainPct: derived?.furyGainPct ?? 0,
      startShield:
        (derived?.startShield ?? 0) +
        (s.team === 'hero' && save?.moralChoices?.esgoto4 === 'share' ? 12 : 0) +
        (s.team === 'hero' && save?.moralChoices?.esgoto6 === 'hold' ? 18 : 0),
      regenPerTurn: derived?.regenPerTurn ?? 0,
      kbBonus: derived?.kbBonus ?? 0,
      kbResist: (s.kbResist ?? 0) + (derived?.kbResist ?? 0),
      backstabBonusPct: derived?.backstabBonusPct ?? 0,
      highGroundBonusPct: derived?.highGroundBonusPct ?? 0,
      collisionDmgRedPct: derived?.collisionDmgRedPct ?? 0,
      turn1BonusPm: derived?.turn1BonusPm ?? 0,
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
    banners: [],
    pendingCasts: [],
    units,
    turnOrder,
    activeIdx: 0,
    turnNumber: 1,
    fallKills: 0,
    collisionDamageTotal: 0,
    barrelExplosions: 0,
    fury: 15 + (save?.moralChoices?.esgoto6 === 'leak' ? 20 : 0), // Nerfed per GDD 01-combate.md; Act I leak adds +20 spark
    ultimatesUsed: 0,
    backstabsCount: 0,
    castsCanceledCount: 0,
    heroDamageMap: {},
    heroKillsMap: {},
    previousBestRank: save?.bestRanks?.[stage.id] ?? null,
    xpEarnedThisBattle: {},
    levelsGainedThisBattle: {},
    undoStack: [],
    pendingLoot: createEmptyLoot(),
    lastBattleLoot: undefined,
    lootApplied: false,
    campaignGraph,
    ...(towerOpts?.floor ? { towerFloor: towerOpts.floor } : {}),
    ended: false,
    winner: null,
  };
}

function addFury(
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

function grantXp(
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

function cancelUnitCasts(state: GameState, unitId: string, events: CombatEvent[]): void {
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

function handleEnemyDefeat(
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

  if (dmg > 0 && target.team === 'hero') {
    addFury(state, 4, events, 'dano', target);
  }

  if (target.hp <= 0) {
    target.alive = false;
    events.push({ type: 'death', unitId: target.id, at: { x: target.x, y: target.y, layerId: target.layerId }, ringout: false });
    handleEnemyDefeat(state, target, attacker, events, save, target.isBoss ? BOSS_KILL_BONUS_XP : KILL_BONUS_XP);
    return true;
  }
  return false;
}

export function checkBattleEnd(state: GameState, events: CombatEvent[], save?: SaveData): Team | null {
  if (state.ended) return state.winner;
  const heroesAlive = state.units.some((u) => u.team === 'hero' && !u.isSummon && u.alive && !u.falling);
  const enemiesAlive = state.units.some((u) => u.team === 'enemy' && u.alive && !u.falling);

  if (!enemiesAlive) {
    state.ended = true;
    state.winner = 'hero';
    const rankRes = computeBattleRank(state);
    if (state.towerFloor && save) {
      const towerClear = computeTowerClearReward(state.towerFloor, save);
      mergeLoot(state.pendingLoot, towerClear);
      state.lastBattleLoot = cloneLoot(state.pendingLoot);
      recordTowerFloor(save, state.towerFloor);
      applyBattleLootToSave(save, state.pendingLoot);
      state.lootApplied = true;
    } else {
      const clearBonus = rollStageClearBonus(state.stage.id, rankRes.rank);
      mergeLoot(state.pendingLoot, clearBonus);
      state.lastBattleLoot = cloneLoot(state.pendingLoot);

      if (save) {
        unlockNextCampaignStage(save, state.stage.id, undefined, state.campaignGraph);
        recordStageRank(save, state.stage.id, rankRes.rank);
        applyBattleLootToSave(save, state.pendingLoot);
        state.lootApplied = true;
      }
    }
    const stageXp = computeStageClearXp(state);
    const deployedIds = new Set<string>();
    const deployedHeroes = state.units.filter((u) => u.team === 'hero' && !u.isSummon);
    for (const h of deployedHeroes) {
      deployedIds.add(h.id);
      state.xpEarnedThisBattle[h.id] = (state.xpEarnedThisBattle[h.id] ?? 0) + stageXp;
    }
    // Equal stage clear XP for reserve heroes too — deployed killers pull slightly ahead via kill bonuses!
    if (save) {
      for (const hid of Object.keys(save.heroes)) {
        if (deployedIds.has(hid)) continue;
        state.xpEarnedThisBattle[hid] = (state.xpEarnedThisBattle[hid] ?? 0) + stageXp;
      }
      let hitAnyMilestone = false;
      for (const [hid, totalXp] of Object.entries(state.xpEarnedThisBattle)) {
        if (totalXp <= 0) continue;
        const hp = save.heroes[hid];
        if (!hp) continue;
        const res = awardHeroXp(hp, totalXp);
        if (res.milestonesHit > 0) hitAnyMilestone = true;
        if (res.levelsGained > 0) {
          state.levelsGainedThisBattle[hid] = res.levelsGained;
        }
        const u = deployedHeroes.find((x) => x.id === hid);
        if (u) {
          u.lvl = res.newLevel;
          u.xp = hp.xp;
          if (res.levelsGained > 0) {
            u.maxHp += res.levelsGained * 10;
            u.hp = Math.min(u.maxHp, u.hp + res.levelsGained * 10);
          }
          events.push({
            type: 'xp',
            unitId: u.id,
            amount: stageXp,
            newLevel: u.lvl,
            leveledUp: res.levelsGained > 0,
            at: { x: u.x, y: u.y, layerId: u.layerId },
          });
        }
      }
      const unlocksOutpost =
        !state.towerFloor && SHOP_OUTPOSTS.some((o) => o.unlockAfterStageId === state.stage.id);
      const isTowerRest = Boolean(state.towerFloor && state.towerFloor % 3 === 0);
      const anyCanEvo = Object.keys(save.heroes).some((hid) => canHeroEvolve(save, hid));
      if (hitAnyMilestone || unlocksOutpost || isTowerRest || anyCanEvo) {
        save.campOpen = true;
      }
      persistSave(save);
    } else {
      for (const h of deployedHeroes) {
        events.push({
          type: 'xp',
          unitId: h.id,
          amount: stageXp,
          newLevel: h.lvl,
          leveledUp: false,
          at: { x: h.x, y: h.y, layerId: h.layerId },
        });
      }
    }
    events.push({ type: 'end', winner: 'hero' });
    return 'hero';
  }
  if (!heroesAlive) {
    state.ended = true;
    state.winner = 'enemy';
    state.lastBattleLoot = createEmptyLoot();
    state.lootApplied = false;
    state.xpEarnedThisBattle = {};
    state.levelsGainedThisBattle = {};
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
  u.transformedThisTurn = false;
  if (u.skillCooldowns) {
    for (const [sid, turns] of Object.entries(u.skillCooldowns)) {
      const next = turns - 1;
      if (next <= 0) delete u.skillCooldowns[sid];
      else u.skillCooldowns[sid] = next;
    }
  }
  state.undoStack = [];

  events.push({ type: 'turn-start', unitId: u.id, turnNumber: state.turnNumber });

  // Cancel orphaned telegraphed casts & detonate any cast owned by active unit whose countdown reached 0
  if (state.pendingCasts && state.pendingCasts.length > 0) {
    const keep: TelegraphedCast[] = [];
    const due: TelegraphedCast[] = [];
    for (const c of state.pendingCasts) {
      const owner = getUnitById(state, c.casterId);
      if (!owner || !owner.alive || owner.falling) {
        events.push({ type: 'cast-cancel', castId: c.id, casterId: c.casterId, skillName: c.skillName, at: c.target });
        continue;
      }
      if (c.casterId === u.id) {
        c.turnsLeft -= 1;
        if (c.turnsLeft <= 0) due.push(c);
        else keep.push(c);
      } else {
        keep.push(c);
      }
    }
    state.pendingCasts = keep;

    for (const cast of due) {
      if (state.ended) break;
      const exposed = cast.tiles.filter((t) => !isCastTileBlocked(state, cast, t));
      const targets: Unit[] = [];
      const seenTargets = new Set<string>();
      for (const t of exposed) {
        const occ = getUnitAt(state, t.x, t.y, t.layerId);
        if (occ && occ.alive && !occ.falling && occ.team !== cast.team && !seenTargets.has(occ.id)) {
          seenTargets.add(occ.id);
          targets.push(occ);
        }
      }
      events.push({
        type: 'cast-detonate',
        castId: cast.id,
        casterId: cast.casterId,
        skillId: cast.skillId,
        skillName: cast.skillName,
        tiles: exposed,
        splitDamage: cast.splitDamage,
        targetCount: targets.length,
        color: cast.color,
        at: cast.target,
      });

      const sharedRaw =
        cast.splitDamage && targets.length > 0
          ? Math.max(1, Math.round(cast.dmg / targets.length))
          : cast.dmg;
      const tag = cast.splitDamage && targets.length > 1
        ? `÷${targets.length}`
        : cast.castLabel;

      for (const tgt of targets) {
        if (!tgt.alive || tgt.falling) continue;
        // Compute mitigated damage respecting unit DEF/MDEF
        const defVal = cast.statType === 'matk' ? (tgt.mdef ?? 0) : (tgt.def ?? 0);
        const mitigated = Math.max(
          Math.max(4, Math.round(sharedRaw * 0.25)),
          Math.round(sharedRaw - defVal * 0.55)
        );
        const dead = applyDamage(state, tgt, mitigated, cast.color, events, tag, u, save);
        if (!dead && cast.appliesBurn && cast.appliesBurn > 0) {
          tgt.statuses.burn = Math.max(tgt.statuses.burn, cast.appliesBurn);
          events.push({ type: 'status', unitId: tgt.id, status: 'burn', label: `Queima ${cast.appliesBurn}t`, at: { x: tgt.x, y: tgt.y, layerId: tgt.layerId } });
        }
        if (!dead && cast.appliesVulnerable && cast.appliesVulnerable > 0) {
          tgt.statuses.vulnerable = Math.max(tgt.statuses.vulnerable, cast.appliesVulnerable);
          events.push({ type: 'status', unitId: tgt.id, status: 'vulnerable', label: `Vulnerável ${cast.appliesVulnerable}t`, at: { x: tgt.x, y: tgt.y, layerId: tgt.layerId } });
        }
        if (!dead && cast.kb && cast.kb > 0) {
          const kbOrigin: TileRef = cast.target.x === tgt.x && cast.target.y === tgt.y ? cast.origin : cast.target;
          applyKnockback(state, kbOrigin, tgt, cast.kb, events, cast.team, new Set<string>(), u, save);
        }
      }

      if (checkBattleEnd(state, events, save)) return events;
    }
  }

  // Turn 1 equipment / card bonuses (startShield, turn1BonusPm)
  if (state.turnNumber === 1) {
    if ((u.startShield ?? 0) > 0) {
      u.statuses.shield += u.startShield!;
      events.push({
        type: 'shield',
        unitId: u.id,
        amount: u.startShield!,
        at: { x: u.x, y: u.y, layerId: u.layerId },
      });
    }
    if ((u.turn1BonusPm ?? 0) > 0) {
      u.pm += u.turn1BonusPm!;
      events.push({
        type: 'status',
        unitId: u.id,
        status: 'pm',
        label: `+${u.turn1BonusPm} PM`,
        at: { x: u.x, y: u.y, layerId: u.layerId },
      });
    }
  }

  // Equipment / card HP regeneration per turn
  if ((u.regenPerTurn ?? 0) > 0 && u.hp < u.maxHp) {
    const amt = Math.min(u.regenPerTurn!, u.maxHp - u.hp);
    u.hp += amt;
    events.push({
      type: 'heal',
      unitId: u.id,
      amount: amt,
      at: { x: u.x, y: u.y, layerId: u.layerId },
    });
  }

  // Apply ALL equipped passives (Baluarte de Juno, Égide Divina, Voto do Cavaleiro, Punho Zen, Instinto Selvagem, Aura Celestial, Graça de Juno...)
  for (const { def, spec } of getEquippedPassiveSpecs(u)) {
    let triggered = false;
    let label = '';

    if (spec.turnStartShield) {
      u.statuses.shield += spec.turnStartShield;
      events.push({
        type: 'shield',
        unitId: u.id,
        amount: spec.turnStartShield,
        at: { x: u.x, y: u.y, layerId: u.layerId },
      });
      triggered = true;
      label = `+${spec.turnStartShield} Esc`;
    }

    if (def.selfCastOnly) {
      if (spec.auraHeal && u.hp < u.maxHp) {
        const amt = Math.min(spec.auraHeal, u.maxHp - u.hp);
        u.hp += amt;
        events.push({
          type: 'heal',
          unitId: u.id,
          amount: amt,
          at: { x: u.x, y: u.y, layerId: u.layerId },
        });
        triggered = true;
        label = label || 'Regeneração';
      }
      if (triggered) {
        events.push({
          type: 'passive-trigger',
          unitId: u.id,
          name: def.name,
          label: label || 'Regeneração',
          at: { x: u.x, y: u.y, layerId: u.layerId },
        });
      }
      continue;
    }

    if (spec.auraHeal || spec.auraShield) {
      let radiated = false;
      for (const ally of state.units) {
        if (!ally.alive || ally.falling || ally.team !== u.team) continue;
        if (distM(u.x, u.y, ally.x, ally.y) <= 2) {
          if (spec.auraHeal && ally.hp < ally.maxHp) {
            const amt = Math.min(spec.auraHeal, ally.maxHp - ally.hp);
            ally.hp += amt;
            events.push({
              type: 'heal',
              unitId: ally.id,
              amount: amt,
              at: { x: ally.x, y: ally.y, layerId: ally.layerId },
            });
            radiated = true;
          }
          if (spec.auraShield) {
            ally.statuses.shield += spec.auraShield;
            events.push({
              type: 'shield',
              unitId: ally.id,
              amount: spec.auraShield,
              at: { x: ally.x, y: ally.y, layerId: ally.layerId },
            });
            radiated = true;
          }
        }
      }
      if (radiated) {
        triggered = true;
        label = label || 'Bênção';
      }
    }

    if (triggered) {
      events.push({
        type: 'passive-trigger',
        unitId: u.id,
        name: def.name,
        label,
        at: { x: u.x, y: u.y, layerId: u.layerId },
      });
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

  // Lancer war banner duration & area buff shield
  if (state.banners && state.banners.length > 0) {
    for (let i = state.banners.length - 1; i >= 0; i--) {
      const b = state.banners[i];
      if (b.ownerId === u.id) {
        b.turnsLeft -= 1;
        if (b.turnsLeft <= 0) {
          events.push({
            type: 'banner',
            action: 'destroy',
            bannerId: b.id,
            name: b.name,
            team: b.team,
            at: { x: b.x, y: b.y, layerId: b.layerId },
            label: 'EXPIRADA',
          });
          state.banners.splice(i, 1);
        }
      }
    }
    let bestBannerShield = 0;
    let buffBanner: FieldBanner | null = null;
    for (const b of state.banners) {
      if (b.team !== u.team || b.hp <= 0) continue;
      if (distM(b.x, b.y, u.x, u.y) <= b.radius && b.shieldPerTurn > bestBannerShield) {
        bestBannerShield = b.shieldPerTurn;
        buffBanner = b;
      }
    }
    if (bestBannerShield > 0 && buffBanner) {
      u.statuses.shield += bestBannerShield;
      events.push({
        type: 'banner',
        action: 'buff',
        bannerId: buffBanner.id,
        name: buffBanner.name,
        team: buffBanner.team,
        at: { x: u.x, y: u.y, layerId: u.layerId },
        amount: bestBannerShield,
        label: `+${bestBannerShield} ESC`,
      });
    }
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
  if (sourceTeam === 'hero') addFury(state, 10, events, 'barril', caster);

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
      addFury(state, 18, events, 'ringout', caster);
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
      addFury(state, 7, events, 'colisao', caster);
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
      addFury(state, 7, events, 'colisao', caster);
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
      addFury(state, 7, events, 'queda', caster);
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

export function executeSkill(
  state: GameState,
  caster: Unit,
  sk: ResolvedSkill,
  targetCoord: TileRef,
  save?: SaveData,
  options?: { rng?: () => number }
): CombatEvent[] {
  const rng = options?.rng ?? Math.random;
  const events: CombatEvent[] = [];
  if (state.ended || !caster.alive || caster.falling) return events;

  const validTiles = getSkillTiles(state, caster, sk);
  const matched = validTiles.find(
    (t) => t.x === targetCoord.x && t.y === targetCoord.y && (!targetCoord.layerId || t.layerId === targetCoord.layerId)
  );
  if (!matched) return events;
  const isUlt = Boolean(sk.isUltimate);
  if ((caster.skillCooldowns?.[sk.id] ?? 0) > 0) return events;
  if (sk.kind === 'transform' && caster.transformedThisTurn) return events;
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
  if (sk.cooldown && sk.cooldown > 0) {
    caster.skillCooldowns = { ...(caster.skillCooldowns ?? {}), [sk.id]: sk.cooldown };
  }
  const resolvedTarget: TileRef = { x: matched.x, y: matched.y, layerId: matched.layerId };
  const casterTile = getUnitTile(state, caster);

  state.undoStack = [];
  if (!sk.selfCastOnly) {
    caster.facing = vecToDir(resolvedTarget.x - caster.x, resolvedTarget.y - caster.y, caster.facing);
  }

  // HP sacrifice cost (Berserk skills leave caster with at least 1 HP)
  const hpCost = getSkillHpCost(caster, sk);
  if (hpCost > 0) {
    caster.hp = Math.max(1, caster.hp - hpCost);
    events.push({
      type: 'self-damage',
      unitId: caster.id,
      amount: hpCost,
      at: { x: caster.x, y: caster.y, layerId: caster.layerId },
      label: `-${hpCost} HP`,
    });
  }

  events.push({
    type: 'attack',
    casterId: caster.id,
    skillId: sk.id,
    targetCoord: { ...resolvedTarget },
    color: sk.color,
  });

  // TELEGRAPHED CAST (e.g. Ragnarok Earthquake / LOS cover / Stack split) — resolves on caster's next turn!
  if (sk.castTurns && sk.castTurns >= 1) {
    const originRef: TileRef = { x: caster.x, y: caster.y, layerId: caster.layerId };
    const tiles = getAffectedTiles(state, sk, resolvedTarget, originRef);
    const losOrigin: TileRef = sk.selfCastOnly ? originRef : resolvedTarget;
    const castId = `cast_${state.turnNumber}_${caster.id}_${sk.id}_${state.pendingCasts.length + 1}`;
    const cast: TelegraphedCast = {
      id: castId,
      casterId: caster.id,
      team: caster.team,
      skillId: sk.id,
      skillName: sk.name,
      castLabel: sk.castLabel,
      icon: sk.icon,
      element: sk.element,
      statType: sk.statType,
      color: sk.color,
      origin: originRef,
      target: { ...resolvedTarget },
      losOrigin: { ...losOrigin },
      tiles,
      dmg: sk.dmg ?? 0,
      kb: sk.kb,
      appliesBurn: sk.appliesBurn,
      appliesVulnerable: sk.appliesVulnerable,
      blockedByObstacles: sk.blockedByObstacles,
      ignoreObstacles: sk.ignoreObstacles,
      splitDamage: sk.splitDamage,
      turnsLeft: sk.castTurns,
    };
    state.pendingCasts = state.pendingCasts ?? [];
    state.pendingCasts.push(cast);
    events.push({
      type: 'cast-start',
      castId,
      casterId: caster.id,
      skillId: sk.id,
      skillName: sk.name,
      castLabel: sk.castLabel,
      tiles,
      splitDamage: sk.splitDamage,
      blockedByObstacles: sk.blockedByObstacles,
      color: sk.color,
      at: { ...resolvedTarget },
    });
    return events;
  }

  // TRANSFORM (Druid shapeshift: Human <-> Wolf <-> Bear — capped at 1 per turn!)
  if (sk.kind === 'transform' && sk.transformsTo) {
    if (caster.transformedThisTurn) {
      caster.pa += isUlt ? 0 : sk.pa; // refund PA if rejected
      return events;
    }
    caster.transformedThisTurn = true;
    const nextForm = sk.transformsTo;
    if (!caster.baseSkills) caster.baseSkills = [...caster.skills];
    const formLevel = Math.max(1, sk.level || 1);
    if (nextForm === 'draco') {
      const toHuman = caster.druidForm === 'draco';
      const targetForm = toHuman ? 'human' : 'draco';
      caster.druidForm = targetForm;
      caster.sprite = toHuman ? 'draco' : 'draco-wing';
      caster.flying = !toHuman;
      caster.immuneToRingout = !toHuman;
      events.push({
        type: 'transform',
        unitId: caster.id,
        form: targetForm,
        sprite: caster.sprite,
        at: { x: caster.x, y: caster.y, layerId: caster.layerId },
      });
      if (sk.shield && !toHuman) {
        caster.statuses.shield += sk.shield;
        events.push({ type: 'shield', unitId: caster.id, amount: sk.shield, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      if (sk.grantPm && !toHuman) {
        caster.pm += sk.grantPm;
        events.push({ type: 'status', unitId: caster.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
      }
      if (caster.team === 'hero') addFury(state, 3, events, 'metamorfose', caster);
      return events;
    }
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
      const effHeal = calcSkillHeal(caster, sk.heal);
      const amt = Math.min(effHeal, caster.maxHp - caster.hp);
      caster.hp = Math.min(caster.maxHp, caster.hp + effHeal);
      events.push({ type: 'heal', unitId: caster.id, amount: amt || effHeal, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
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
    if (caster.team === 'hero') addFury(state, 3, events, 'metamorfose', caster);
    return events;
  }

  // SUMMON EARTH DRAKE (Bastião allied cover unit!)
  if (sk.kind === 'summon' && sk.summonUnit === 'earth-drake') {
    const summonId = `summon_drake_${caster.id}`;
    const existingIdx = state.units.findIndex((u) => u.id === summonId);
    if (existingIdx >= 0) {
      state.units.splice(existingIdx, 1);
      state.turnOrder = state.turnOrder.filter((id) => id !== summonId);
    }
    const slv = Math.max(1, sk.level || 1);
    const drakeHp = Math.round(72 + caster.lvl * 12 + (slv - 1) * 24);
    const drakeDef = Math.round(6 + caster.lvl * 1.1 + (slv - 1) * 3);
    const drakeAtk = Math.round(11 + caster.lvl * 1.4 + (slv - 1) * 4);
    const drake: Unit = {
      id: summonId,
      name: 'Draco Terrestre',
      lvl: caster.lvl,
      xp: 0,
      team: caster.team,
      role: 'Invocação • Cobertura 🛡',
      emblem: '🪨',
      emblemBg: '#0f766e',
      sprite: 'earth-drake',
      x: resolvedTarget.x,
      y: resolvedTarget.y,
      layerId: resolvedTarget.layerId,
      facing: caster.facing,
      hp: drakeHp,
      maxHp: drakeHp,
      pa: 2,
      maxPa: 2,
      pm: 3,
      maxPm: 3,
      spd: Math.max(1, caster.spd - 1),
      jump: 1,
      flying: false,
      isSummon: true,
      ownerId: caster.id,
      providesCover: true,
      kbResist: 1,
      aiRole: 'guardian',
      skills: ['mordida_magma'],
      equippedPassives: [],
      skillLevels: { mordida_magma: slv },
      atk: drakeAtk,
      matk: drakeAtk,
      rangedAtk: drakeAtk,
      def: drakeDef,
      mdef: Math.round(drakeDef * 0.85),
      alive: true,
      falling: false,
      statuses: { burn: 0, vulnerable: 0, shield: 12 + (slv - 1) * 6, bonusPm: 0 },
    };
    state.units.push(drake);
    const ownerOrderIdx = state.turnOrder.indexOf(caster.id);
    if (ownerOrderIdx >= 0) {
      state.turnOrder.splice(ownerOrderIdx + 1, 0, summonId);
    } else {
      state.turnOrder.push(summonId);
    }
    events.push({
      type: 'status',
      unitId: caster.id,
      status: 'pm',
      label: 'DRACO TERRESTRE!',
      at: { ...resolvedTarget },
    });
    if (caster.team === 'hero') addFury(state, 5, events, 'invocacao', caster);
    return events;
  }

  // SUMMON DESTRUCTIBLE BANNER (Lancer)
  if (sk.kind === 'summon' && sk.bannerSpec) {
    if (!state.banners) state.banners = [];
    const prevIdx = state.banners.findIndex((b) => b.ownerId === caster.id);
    if (prevIdx >= 0) state.banners.splice(prevIdx, 1);
    const spec = sk.bannerSpec;
    const banner: FieldBanner = {
      id: `banner_${caster.id}_${state.turnNumber}_${resolvedTarget.x}_${resolvedTarget.y}`,
      name: spec.name,
      team: caster.team,
      ownerId: caster.id,
      x: resolvedTarget.x,
      y: resolvedTarget.y,
      layerId: resolvedTarget.layerId,
      hp: spec.hp,
      maxHp: spec.hp,
      radius: spec.radius,
      dmgBonusPct: spec.dmgBonusPct,
      shieldPerTurn: spec.shieldPerTurn,
      turnsLeft: spec.turnsLeft,
    };
    state.banners.push(banner);
    events.push({
      type: 'banner',
      action: 'place',
      bannerId: banner.id,
      name: banner.name,
      team: banner.team,
      at: { ...resolvedTarget },
      hp: banner.hp,
      maxHp: banner.maxHp,
      label: banner.name.toUpperCase(),
    });
    if (caster.team === 'hero') addFury(state, 3, events, 'bandeira', caster);
    return events;
  }

  if (sk.kind === 'summon' && sk.summonProp) {
    const key = tileKey(resolvedTarget.x, resolvedTarget.y, resolvedTarget.layerId);
    state.props[key] = sk.summonProp;
    events.push({
      type: 'status',
      unitId: caster.id,
      status: 'pm',
      label: sk.summonProp === 'barrel-explosive' ? 'BARRIL!' : 'ROCHA!',
      at: { ...resolvedTarget },
    });
    if (caster.team === 'hero') addFury(state, 3, events, 'alquimia', caster);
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

  const affected = getAffectedTiles(state, sk, resolvedTarget, attackOrigin);

  // HEAL / BUFF
  if (sk.kind === 'heal' || sk.kind === 'buff') {
    let acted = false;
    const effHeal = sk.heal ? calcSkillHeal(caster, sk.heal) : 0;
    for (const c of affected) {
      const ally = getUnitAt(state, c.x, c.y, c.layerId);
      if (!ally || ally.team !== caster.team) continue;
      acted = true;
      if (effHeal > 0) {
        const amt = Math.min(effHeal, ally.maxHp - ally.hp);
        ally.hp = Math.min(ally.maxHp, ally.hp + effHeal);
        events.push({ type: 'heal', unitId: ally.id, amount: amt || effHeal, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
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
      if (!isUlt && caster.team === 'hero') addFury(state, 3, events, 'suporte', caster);
    }
    // Global support Ultimate (Hálito do Sol) also repels adjacent enemies!
    const effectiveKb = getEffectiveKnockback(caster, sk);
    if (effectiveKb > 0 && sk.aoe === 'global') {
      const originRef: TileRef = { x: caster.x, y: caster.y, layerId: caster.layerId };
      const adjEnemies = state.units.filter(
        (u) => u.alive && !u.falling && u.team !== caster.team && distM(caster.x, caster.y, u.x, u.y) <= 2
      );
      for (const foe of adjEnemies) {
        if (!foe.alive || foe.falling) continue;
        applyKnockback(state, originRef, foe, effectiveKb, events, caster.team, new Set<string>(), caster, save);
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
  // Non-ultimate damage skills with `shield` (e.g., Escudo do Juízo) shield the caster directly.
  let ultGrantedPm = false;
  if (sk.shield && !isUlt) {
    caster.statuses.shield += sk.shield;
    events.push({ type: 'shield', unitId: caster.id, amount: sk.shield, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
  }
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
          ultGrantedPm = true;
          events.push({ type: 'status', unitId: ally.id, status: 'pm', label: `+${sk.grantPm} PM`, at: { x: ally.x, y: ally.y, layerId: ally.layerId } });
        }
      }
    }
  }

  const triggeredPassives = new Map<string, { name: string; label: string }>();
  const casterPassives = getEquippedPassiveSpecs(caster);
  let backstabsInAction = 0;
  const effectiveKb = getEffectiveKnockback(caster, sk);

  let swapTargetUnit: Unit | null = null;
  const bowMissPct = getBowMissChancePct(state, caster, sk, resolvedTarget);

  for (const c of affected) {
    const target = getUnitAt(state, c.x, c.y, c.layerId);
    if (target && target.id !== caster.id && target.team !== caster.team) {
      // Bow extended range (+1/+2 cells): roll miss chance
      if (bowMissPct > 0 && rng() * 100 < bowMissPct) {
        events.push({
          type: 'damage',
          unitId: target.id,
          amount: 0,
          absorbed: 0,
          at: { x: target.x, y: target.y, layerId: target.layerId },
          color: '#f59e0b',
          tag: 'ERROU!',
        });
        continue;
      }

      // Evasion only applies to non-ultimate, single-target or physical attacks (never dodges Ultimates or magic AoEs!)
      const isMagicAoe = Boolean(sk.aoe && sk.aoe !== 'single' && sk.element !== 'physical');
      const canEvade = !isUlt && !isMagicAoe && (target.evasionPct ?? 0) > 0;
      if (canEvade && rng() * 100 < target.evasionPct!) {
        events.push({
          type: 'damage',
          unitId: target.id,
          amount: 0,
          absorbed: 0,
          at: { x: target.x, y: target.y, layerId: target.layerId },
          color: '#38bdf8',
          tag: 'ESQUIVA!',
        });
        continue;
      }

      hitAny = true;
      if (sk.swapWithTarget && !swapTargetUnit && c.x === resolvedTarget.x && c.y === resolvedTarget.y) {
        swapTargetUnit = target;
      }
      const calc = calcSkillDamage(state, caster, target, sk, attackOrigin);
      const hitCount = Math.max(1, sk.hits ?? 1);

      if (calc.elevModPct > 0) {
        bonusFury += 5;
        for (const { id, def, spec } of casterPassives) {
          if (spec.extraElevPct) triggeredPassives.set(id, { name: def.name, label: 'Vantagem!' });
        }
      }
      if (calc.facingTag === 'backstab') {
        bonusFury += 10;
        state.backstabsCount++;
        backstabsInAction++;
        for (const { id, def, spec } of casterPassives) {
          if (spec.extraBackstabPct) triggeredPassives.set(id, { name: def.name, label: 'Golpe Letal!' });
        }
      } else if (calc.facingTag === 'flank') {
        bonusFury += 4;
      }
      if (caster.druidForm === 'wolf' || caster.druidForm === 'bear') {
        for (const { id, def, spec } of casterPassives) {
          if (spec.beastBonusDmgPct) triggeredPassives.set(id, { name: def.name, label: 'Fúria Bestial!' });
        }
      }

      for (let h = 0; h < hitCount; h++) {
        if (!target.alive || target.falling) break;
        const tags: string[] = [];
        let finalDmg = calc.dmg;
        if ((caster.critPct ?? 0) > 0 && rng() * 100 < caster.critPct!) {
          finalDmg = Math.round(finalDmg * 1.5);
          tags.push('CRÍTICO!');
        }
        if (calc.elevModPct > 0) tags.push('ALTURA↑');
        if (calc.facingTag === 'backstab') tags.push(target.statuses.vulnerable > 0 ? 'COSTAS!+' : 'COSTAS!');
        else if (calc.facingTag === 'flank') tags.push('FLANCO');
        if (calc.lightBonus) tags.push('LUZ★');
        if (hitCount > 1) tags.push(`${h + 1}/${hitCount}`);
        applyDamage(state, target, finalDmg, sk.color, events, tags.join(' '), caster, save);
      }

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
      if (target.alive && sk.cancelsCasts) {
        cancelUnitCasts(state, target.id, events);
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
      if (target.alive && (effectiveKb > 0 || (sk.pull && sk.pull > 0))) {
        knockTargets.push(target);
      }
    }
  }

  if (isUlt && sk.transformsTo === 'draco' && caster.druidForm !== 'draco') {
    caster.druidForm = 'draco';
    caster.sprite = 'draco-wing';
    caster.flying = true;
    caster.immuneToRingout = true;
    events.push({
      type: 'transform',
      unitId: caster.id,
      form: 'draco',
      sprite: 'draco-wing',
      at: { x: caster.x, y: caster.y, layerId: caster.layerId },
    });
  }

  // Assassin Troca Sombria: swap positions with target enemy
  if (sk.swapWithTarget && swapTargetUnit) {
    const cFrom: TileRef = { x: caster.x, y: caster.y, layerId: caster.layerId };
    const tFrom: TileRef = { x: swapTargetUnit.x, y: swapTargetUnit.y, layerId: swapTargetUnit.layerId };
    caster.x = tFrom.x;
    caster.y = tFrom.y;
    caster.layerId = tFrom.layerId;
    if (swapTargetUnit.alive) {
      swapTargetUnit.x = cFrom.x;
      swapTargetUnit.y = cFrom.y;
      swapTargetUnit.layerId = cFrom.layerId;
      // Keep enemy facing away? Face caster's previous direction toward the swapped target
      caster.facing = vecToDir(cFrom.x - tFrom.x, cFrom.y - tFrom.y, caster.facing);
    }
    events.push({
      type: 'swap',
      unitId: caster.id,
      targetId: swapTargetUnit.id,
      from: cFrom,
      to: tFrom,
    });
  }

  if (hitAny) {
    if (sk.grantPm && !ultGrantedPm) {
      caster.pm += sk.grantPm;
      events.push({
        type: 'status',
        unitId: caster.id,
        status: 'pm',
        label: `+${sk.grantPm} PM`,
        at: { x: caster.x, y: caster.y, layerId: caster.layerId },
      });
    }
    if (!isUlt && caster.team === 'hero') addFury(state, 5 + Math.min(10, Math.round(bonusFury * 0.5)), events, 'golpe', caster);
  }

  for (const c of affected) {
    const propMatch = getLayerProp(state.props, state.stage, c.x, c.y, c.layerId);
    if (propMatch) {
      if (propMatch.prop === 'barrel-explosive') {
        triggerBarrelExplosion(state, c, events, caster.team, visitedBarrels, caster, save);
      } else if (propMatch.prop === 'crate' || propMatch.prop === 'barrel') {
        delete state.props[propMatch.key];
        events.push({ type: 'prop-destroy', at: { ...c }, prop: propMatch.prop });
      }
    }
    // Damage enemy war banners inside the affected tiles
    const banner = getBannerAt(state, c.x, c.y, c.layerId);
    if (banner && banner.team !== caster.team && banner.hp > 0) {
      const bDmg = Math.max(6, Math.round((sk.dmg ?? 10) * (1 + getAllyBannerDmgBonusPct(state, caster) / 100)));
      banner.hp = Math.max(0, banner.hp - bDmg);
      hitAny = true;
      if (banner.hp <= 0) {
        state.banners = state.banners.filter((b) => b.id !== banner.id);
        events.push({
          type: 'banner',
          action: 'destroy',
          bannerId: banner.id,
          name: banner.name,
          team: banner.team,
          at: { x: banner.x, y: banner.y, layerId: banner.layerId },
          amount: bDmg,
          label: 'BANDEIRA DESTRUÍDA!',
        });
      } else {
        events.push({
          type: 'banner',
          action: 'hit',
          bannerId: banner.id,
          name: banner.name,
          team: banner.team,
          at: { x: banner.x, y: banner.y, layerId: banner.layerId },
          hp: banner.hp,
          maxHp: banner.maxHp,
          amount: bDmg,
          label: `-${bDmg}`,
        });
      }
    }
  }

  for (const { name, label } of triggeredPassives.values()) {
    events.push({ type: 'passive-trigger', unitId: caster.id, name, label, at: { x: caster.x, y: caster.y, layerId: caster.layerId } });
  }

  for (const kt of knockTargets) {
    if (!kt.alive || kt.falling) continue;
    if (effectiveKb > 0) {
      if (caster.team === 'enemy' && rng() >= ENEMY_KB_CHANCE) {
        events.push({
          type: 'status',
          unitId: kt.id,
          status: 'cleanse',
          label: 'RESISTIU EMPURRÃO!',
          at: { x: kt.x, y: kt.y, layerId: kt.layerId },
        });
        continue;
      }
      applyKnockback(state, attackOrigin, kt, effectiveKb, events, caster.team, visitedBarrels, caster, save, false);
    } else if (sk.pull && sk.pull > 0) {
      applyKnockback(state, attackOrigin, kt, sk.pull, events, caster.team, visitedBarrels, caster, save, true);
    }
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
