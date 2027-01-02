import type { ResolvedSkill, SkillDef } from '../core/types.ts';
import { VANGUARD_SKILLS } from './skills/vanguardSkills.ts';
import { RANGED_SUPPORT_SKILLS } from './skills/rangedSupportSkills.ts';
import { ROGUE_MAGE_SKILLS } from './skills/rogueMageSkills.ts';
import { ENEMY_SKILLS } from './skills/enemySkills.ts';

export { VANGUARD_SKILLS, RANGED_SUPPORT_SKILLS, ROGUE_MAGE_SKILLS, ENEMY_SKILLS };

export const HERO_SKILL_TREES: Record<string, string[]> = {
  h1: ['estocada', 'impacto'],
  h2: ['flecha_alta', 'olho_altitude'],
  h3: ['luz_curativa', 'onda_solar'],
  h4: ['golpe_sombra', 'instinto_ladino'],
  h5: ['seta_ignea', 'escudo_runico'],
  h6: ['corte_brasa', 'escama_runica'],
};

export const INITIAL_HERO_SKILLS: Record<string, Record<string, number>> = {
  h1: { estocada: 1, impacto: 1 },
  h2: { flecha_alta: 1, olho_altitude: 1 },
  h3: { luz_curativa: 1, onda_solar: 1 },
  h4: { golpe_sombra: 1, instinto_ladino: 1 },
  h5: { seta_ignea: 1, escudo_runico: 1 },
  h6: { corte_brasa: 1, escama_runica: 1 },
};

export const SKILLS: Record<string, SkillDef> = {
  ...VANGUARD_SKILLS,
  ...RANGED_SUPPORT_SKILLS,
  ...ROGUE_MAGE_SKILLS,
  ...ENEMY_SKILLS,
};

export function resolveSkill(def: SkillDef, level = 1): ResolvedSkill {
  const clamped = Math.max(1, Math.min(3, Math.floor(level || 1))) as 1 | 2 | 3;
  const spec = def.levels[clamped - 1];
  return {
    id: def.id,
    name: def.name,
    icon: def.icon,
    kind: def.kind,
    element: def.element,
    statType: def.statType,
    isPassive: Boolean(def.isPassive),
    isUltimate: Boolean(def.isUltimate),
    level: clamped,
    pa: spec.pa,
    cooldown: spec.cooldown,
    minRange: spec.minRange,
    maxRange: spec.maxRange,
    dmg: spec.dmg,
    hits: spec.hits,
    heal: spec.heal,
    shield: spec.shield,
    grantPm: spec.grantPm,
    kb: spec.kb,
    pull: spec.pull,
    aoe: spec.aoe,
    lineLength: spec.lineLength,
    hpCostPct: spec.hpCostPct,
    hpCostFlat: spec.hpCostFlat,
    healPerHitMaxHpPct: spec.healPerHitMaxHpPct,
    healPerHitCapPct: spec.healPerHitCapPct,
    cleanseBurn: spec.cleanseBurn,
    appliesVulnerable: spec.appliesVulnerable,
    appliesBurn: spec.appliesBurn,
    summonProp: spec.summonProp,
    bannerSpec: spec.bannerSpec ? { ...spec.bannerSpec } : undefined,
    swapWithTarget: Boolean(def.swapWithTarget || spec.swapWithTarget),
    requiresLine: def.requiresLine,
    requiresLoS: def.requiresLoS,
    arcShot: def.arcShot,
    arcExtendedBonus: spec.arcExtendedBonus ?? def.arcExtendedBonus,
    selfCastOnly: def.selfCastOnly,
    bonusVsFlying: spec.bonusVsFlying,
    transformsTo: spec.transformsTo,
    summonUnit: spec.summonUnit,
    cancelsCasts: spec.cancelsCasts,
    castTurns: spec.castTurns,
    blockedByObstacles: spec.blockedByObstacles,
    ignoreObstacles: spec.ignoreObstacles,
    splitDamage: spec.splitDamage,
    guardSharePct: spec.guardSharePct,
    guardTurns: spec.guardTurns,
    castLabel: spec.castLabel,
    color: def.color,
    desc: def.desc,
    summary: spec.summary,
  };
}

