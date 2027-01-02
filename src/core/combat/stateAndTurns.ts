import type {
  CampaignGraph,
  CombatEvent,
  DeploymentEntry,
  FieldBanner,
  GameState,
  SaveData,
  StageDef,
  StageUnitSpawn,
  Team,
  TelegraphedCast,
  TileRef,
  Unit,
} from '../types.ts';
import {
  calcSkillDamage,
  calcSkillHeal,
  distM,
  getActiveUnit,
  getCrossNeighbors,
  getElev,
  getEquippedPassiveSpecs,
  getProp,
  getReachable,
  getUnitAt,
  getUnitById,
  getUnitTile,
  isCastTileBlocked,
  pickStepTile,
  vecToDir,
} from '../rules.ts';
import {
  DEFAULT_HERO_AI_ROLES,
  MAX_EQUIPPED_PASSIVES,
  MAX_EQUIPPED_SKILLS,
  awardHeroXp,
  canHeroEvolve,
  persistSave,
  recordStageRank,
  unlockNextCampaignStage,
} from '../progression.ts';
import { computeBattleRank } from '../ranks.ts';
import { HERO_BASE_CLASS, HERO_CLASSES, getHeroClassDef } from '../../data/classes.ts';
import { SKILLS } from '../../data/skills.ts';
import { SHOP_OUTPOSTS } from '../../data/shops.ts';
import { resolveStageTile, syncElevMapFromLayers, tileKey } from '../customStages.ts';
import { DEFAULT_HERO_SPAWN_BASE, computeHeroDerivedStats } from '../stats.ts';
import {
  applyBattleLootToSave,
  cloneLoot,
  createEmptyLoot,
  mergeLoot,
  rollStageClearBonus,
} from '../drops.ts';
import { computeTowerClearReward, recordTowerFloor } from '../tower.ts';
import {
  applyDamage,
  applyKnockback,
  computeStageClearXp,
} from './effects.ts';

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

export function createInitialState(
  stage: StageDef,
  save?: SaveData,
  deployment?: DeploymentEntry[],
  campaignGraph?: CampaignGraph,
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
      const enemySkillLvl = s.isBoss
        ? (level >= 8 ? 3 : level >= 4 ? 2 : 1)
        : (level >= 9 ? 3 : level >= 5 ? 2 : 1);
      for (const sid of s.skills) skillLevels[sid] = enemySkillLvl;
      if (s.passiveId) skillLevels[s.passiveId] = enemySkillLvl;
      const baseSkillsPool = classDef ? classDef.skills : s.skills;
      activeSkills = baseSkillsPool.filter((sid) => (skillLevels[sid] ?? 0) >= 1);
      passiveId = classDef ? classDef.passiveId : s.passiveId;
      equippedPassives = passiveId ? [passiveId] : [];
      ultimateId = classDef ? classDef.ultimateId : s.ultimateId;
      if (ultimateId && !skillLevels[ultimateId]) skillLevels[ultimateId] = enemySkillLvl;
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

    const defaultEnemyAtk = s.team === 'enemy' ? Math.round(s.isBoss ? 12 + level * 2.8 : 8 + level * 2.4) : 0;
    const defaultEnemyMatk = s.team === 'enemy' ? Math.round(s.isBoss ? 12 + level * 2.8 : 7 + level * 2.4) : 0;
    const defaultEnemyDef = s.team === 'enemy' ? Math.round(s.isBoss ? 7 + level * 1.35 : 4 + level * 1.2) : 0;
    const defaultEnemyMdef = s.team === 'enemy' ? Math.round(s.isBoss ? 6 + level * 1.35 : 4 + level * 1.2) : 0;

    const bossInitShield = s.team === 'enemy' && s.isBoss
      ? (s.startShield ?? Math.round(maxHp * 0.18))
      : 0;
    const bossRegen = s.team === 'enemy' && s.isBoss
      ? (s.regenPerTurn ?? (level >= 7 ? Math.round(maxHp * 0.025) : 0))
      : 0;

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
      regenPerTurn: (derived?.regenPerTurn ?? 0) + bossRegen,
      kbBonus: derived?.kbBonus ?? 0,
      kbResist: (s.kbResist ?? 0) + (derived?.kbResist ?? 0),
      backstabBonusPct: derived?.backstabBonusPct ?? 0,
      highGroundBonusPct: derived?.highGroundBonusPct ?? 0,
      collisionDmgRedPct: derived?.collisionDmgRedPct ?? 0,
      turn1BonusPm: derived?.turn1BonusPm ?? 0,
      alive: true,
      falling: false,
      statuses: { burn: 0, vulnerable: 0, shield: bossInitShield, bonusPm: 0 },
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
    fury: 0 + (save?.moralChoices?.esgoto6 === 'leak' ? 10 : 0), // Starts at 0% for slower Ultimate pacing; Act I leak adds +10 spark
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
  if (!(state.turnNumber === 1 && u.team === 'enemy' && u.isBoss)) {
    u.statuses.shield = 0;
  }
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

      const castOffense =
        cast.statType === 'matk'
          ? (u.matk ?? 0)
          : cast.statType === 'rangedAtk'
          ? (u.rangedAtk ?? u.atk ?? 0)
          : (u.atk ?? 0);
      const totalCastRaw = cast.dmg + Math.round(castOffense * 0.35);
      const sharedRaw =
        cast.splitDamage && targets.length > 0
          ? Math.max(1, Math.round(totalCastRaw / targets.length))
          : totalCastRaw;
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
  if (u.guardByUnitId && (u.guardTurns ?? 0) > 0) {
    const guardian = getUnitById(state, u.guardByUnitId);
    if (!guardian || !guardian.alive || guardian.falling) {
      u.guardByUnitId = undefined;
      u.guardSharePct = undefined;
      u.guardTurns = undefined;
    } else {
      u.guardTurns = (u.guardTurns ?? 1) - 1;
      if (u.guardTurns <= 0) {
        u.guardByUnitId = undefined;
        u.guardSharePct = undefined;
        u.guardTurns = undefined;
      }
    }
  }

  // Sun Shrine proximity bonus (+8 HP)
  const uTile = getUnitTile(state, u);
  const nearShrine =
    getProp(state, u.x, u.y, u.layerId) === 'shrine' ||
    getCrossNeighbors(state, { x: u.x, y: u.y }).some((c) => {
      const nt = pickStepTile(state, c.x, c.y, uTile?.elev ?? 0, u.layerId);
      return nt ? getProp(state, nt.x, nt.y, nt.layerId || undefined) === 'shrine' : false;
    });
  if (nearShrine && u.alive && u.hp < u.maxHp) {
    const amt = Math.min(8, u.maxHp - u.hp);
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

