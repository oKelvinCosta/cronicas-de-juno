import type {
  CombatEvent,
  FieldBanner,
  GameState,
  ResolvedSkill,
  SaveData,
  TelegraphedCast,
  TileRef,
  Unit,
} from '../types.ts';
import {
  DESTRUCTIBLE_PROPS,
  calcSkillDamage,
  calcSkillHeal,
  distM,
  getAffectedTiles,
  getAllyBannerDmgBonusPct,
  getBannerAt,
  getBowMissChancePct,
  getEffectiveKnockback,
  getEquippedPassiveSpecs,
  getProp,
  getSkillHpCost,
  getSkillTiles,
  getUnitAt,
  getUnitById,
  getUnitTile,
  kbVec,
  pickStepTile,
  vecToDir,
} from '../rules.ts';
import { getLayerProp, tileKey } from '../customStages.ts';
import { SKILLS } from '../../data/skills.ts';
import {
  BOSS_KILL_BONUS_XP,
  ENEMY_KB_CHANCE,
  KILL_BONUS_XP,
  addFury,
  applyDamage,
  applyKnockback,
  cancelUnitCasts,
  handleEnemyDefeat,
  triggerBarrelExplosion,
} from './effects.ts';
import { checkBattleEnd } from './stateAndTurns.ts';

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
      if (!toHuman) {
        caster.skills = ['rajada_asas', 'mergulho_garras', 'sopro_celeste', 'forma_draco'];
        caster.skillLevels.rajada_asas = Math.max(caster.skillLevels.rajada_asas ?? 0, formLevel);
        caster.skillLevels.mergulho_garras = Math.max(caster.skillLevels.mergulho_garras ?? 0, formLevel);
        caster.skillLevels.sopro_celeste = Math.max(caster.skillLevels.sopro_celeste ?? 0, formLevel);
      } else {
        caster.skills = caster.baseSkills.length > 0
          ? [...caster.baseSkills]
          : ['forma_draco', 'sopro_celeste', 'rasante_garras'];
      }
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
      if (caster.team === 'hero') addFury(state, 1, events, 'metamorfose', caster);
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
    if (caster.team === 'hero') addFury(state, 1, events, 'metamorfose', caster);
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
      skills: slv >= 2 ? ['mordida_magma', 'vinculo_escama'] : ['mordida_magma'],
      equippedPassives: [],
      skillLevels: slv >= 2 ? { mordida_magma: slv, vinculo_escama: slv } : { mordida_magma: slv },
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
    if (caster.team === 'hero') addFury(state, 2, events, 'invocacao', caster);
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
    if (caster.team === 'hero') addFury(state, 1, events, 'bandeira', caster);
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
    if (caster.team === 'hero') addFury(state, 1, events, 'alquimia', caster);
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
      if (sk.guardSharePct && ally.id !== caster.id) {
        ally.guardByUnitId = caster.id;
        ally.guardSharePct = sk.guardSharePct;
        ally.guardTurns = sk.guardTurns ?? 2;
        events.push({
          type: 'status',
          unitId: ally.id,
          status: 'pm',
          label: `VÍNCULO ${sk.guardSharePct}%`,
          at: { x: ally.x, y: ally.y, layerId: ally.layerId },
        });
      }
    }
    if (acted) {
      if (!isUlt && caster.team === 'hero') addFury(state, 1, events, 'suporte', caster);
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
  let enemiesHitCount = 0;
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
      enemiesHitCount++;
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
    if (!caster.baseSkills) caster.baseSkills = [...caster.skills];
    caster.druidForm = 'draco';
    caster.sprite = 'draco-wing';
    caster.flying = true;
    caster.immuneToRingout = true;
    const formLv = Math.max(1, caster.skillLevels.forma_draco ?? sk.level ?? 1);
    caster.skills = ['rajada_asas', 'mergulho_garras', 'sopro_celeste', 'forma_draco'];
    caster.skillLevels.rajada_asas = Math.max(caster.skillLevels.rajada_asas ?? 0, formLv);
    caster.skillLevels.mergulho_garras = Math.max(caster.skillLevels.mergulho_garras ?? 0, formLv);
    caster.skillLevels.sopro_celeste = Math.max(caster.skillLevels.sopro_celeste ?? 0, formLv);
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
    if ((caster.revengeChargePct ?? 0) > 0) {
      caster.revengeChargePct = 0;
    }
    if (sk.healPerHitMaxHpPct && enemiesHitCount > 0 && caster.alive) {
      const pct = Math.min(sk.healPerHitCapPct ?? 99, sk.healPerHitMaxHpPct * enemiesHitCount);
      const rawHeal = Math.max(1, Math.round((caster.maxHp * pct) / 100));
      const amt = Math.min(rawHeal, caster.maxHp - caster.hp);
      caster.hp = Math.min(caster.maxHp, caster.hp + rawHeal);
      if (amt > 0) {
        events.push({
          type: 'heal',
          unitId: caster.id,
          amount: amt,
          at: { x: caster.x, y: caster.y, layerId: caster.layerId },
        });
      }
    }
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
    if (!isUlt && caster.team === 'hero') addFury(state, 2 + Math.min(3, Math.round(bonusFury * 0.25)), events, 'golpe', caster);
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

