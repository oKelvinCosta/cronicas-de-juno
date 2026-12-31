import type {
  DerivedHeroStats,
  HeroProgress,
  HeroStatBonuses,
  OwnedEquipment,
  RoAttrKey,
  RoStats,
  RoStatsDeltaPreview,
  SaveData,
} from './types.ts';
import { getHeroClassDef } from '../data/classes.ts';
import { resolveEquipmentStats, resolveOwnedEquipmentRef } from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';

export const RO_ATTR_KEYS: RoAttrKey[] = ['str', 'agi', 'vit', 'int', 'dex', 'luk'];

export const RO_ATTR_META: Record<RoAttrKey, { key: RoAttrKey; label: string; short: string; desc: string }> = {
  str: { key: 'str', label: 'Força', short: 'FOR', desc: '+2 ATK Melee, +1 HP, +1% Colisão por ponto' },
  agi: { key: 'agi', label: 'Agilidade', short: 'AGI', desc: '+1.5% Esquiva por ponto, +1 Vel a cada 3 pts' },
  vit: { key: 'vit', label: 'Vitalidade', short: 'VIT', desc: '+3 HP, +1 DEF por ponto, +1 DEFM a cada 2 pts' },
  int: { key: 'int', label: 'Inteligência', short: 'INT', desc: '+2 MATK, +1 DEFM, +1% Elem e +1% Cura por ponto' },
  dex: { key: 'dex', label: 'Destreza', short: 'DES', desc: '+2 ATK Distância, +0.5 ATK/Crítico, +Vel a cada 4 pts' },
  luk: { key: 'luk', label: 'Sorte', short: 'SOR', desc: '+1% Crítico, +0.5% Fúria/Esquiva, +1 ATK/MATK/Dist a cada 3 pts' },
};

export const BASE_HERO_RO_STATS: Record<string, RoStats> = {
  h1: { str: 9, agi: 4, vit: 8, int: 2, dex: 3, luk: 2 },
  h2: { str: 3, agi: 8, vit: 3, int: 3, dex: 11, luk: 3 },
  h3: { str: 2, agi: 4, vit: 6, int: 9, dex: 4, luk: 3 },
  h4: { str: 6, agi: 9, vit: 3, int: 2, dex: 6, luk: 6 },
  h5: { str: 2, agi: 4, vit: 4, int: 10, dex: 4, luk: 4 },
  h6: { str: 7, agi: 5, vit: 9, int: 5, dex: 3, luk: 3 },
};

export const DEFAULT_HERO_SPAWN_BASE: Record<
  string,
  { maxHp: number; maxPa: number; maxPm: number; spd: number; jump: number }
> = {
  h1: { maxHp: 135, maxPa: 2, maxPm: 3, spd: 13, jump: 1 },
  h2: { maxHp: 102, maxPa: 2, maxPm: 4, spd: 16, jump: 2 },
  h3: { maxHp: 95, maxPa: 2, maxPm: 3, spd: 14, jump: 1 },
  h4: { maxHp: 92, maxPa: 2, maxPm: 4, spd: 17, jump: 2 },
  h5: { maxHp: 88, maxPa: 2, maxPm: 3, spd: 13, jump: 1 },
  h6: { maxHp: 132, maxPa: 2, maxPm: 3, spd: 13, jump: 2 },
};

export function getBaseRoStatsForHero(heroId: string): RoStats {
  const b = BASE_HERO_RO_STATS[heroId];
  return b ? { ...b } : { str: 5, agi: 5, vit: 5, int: 5, dex: 5, luk: 5 };
}

export function computeRoAttrContributions(roStats: RoStats): HeroStatBonuses {
  const str = Math.max(0, Math.floor(roStats.str || 0));
  const agi = Math.max(0, Math.floor(roStats.agi || 0));
  const vit = Math.max(0, Math.floor(roStats.vit || 0));
  const int = Math.max(0, Math.floor(roStats.int || 0));
  const dex = Math.max(0, Math.floor(roStats.dex || 0));
  const luk = Math.max(0, Math.floor(roStats.luk || 0));

  return {
    maxHp: vit * 3 + str,
    atk: str * 2 + Math.floor(dex / 2) + Math.floor(luk / 3),
    matk: int * 2 + Math.floor(luk / 3),
    rangedAtk: dex * 2 + Math.floor(luk / 3),
    def: vit,
    mdef: int + Math.floor(vit / 2),
    spd: Math.floor(agi / 3) + Math.floor(dex / 4),
    critPct: luk + Math.floor(dex / 2),
    evasionPct: Math.floor(agi * 1.5) + Math.floor(luk / 2),
    collisionBonusPct: str,
    elemDmgPct: int,
    healBonusPct: int,
    furyGainPct: Math.floor(luk / 2),
  };
}

function addBonuses(
  acc: DerivedHeroStats,
  bonus: HeroStatBonuses,
  scale = 1
): void {
  const s = (v?: number) => (scale === 1 ? (v ?? 0) : Math.round((v ?? 0) * scale));
  acc.maxHp += s(bonus.maxHp);
  acc.atk += s(bonus.atk);
  acc.matk += s(bonus.matk);
  acc.rangedAtk += s(bonus.rangedAtk);
  acc.def += s(bonus.def);
  acc.mdef += s(bonus.mdef);
  acc.spd += s(bonus.spd);
  acc.jump += s(bonus.jump);
  acc.bonusPa += s(bonus.maxPa);
  acc.maxPm += s(bonus.maxPm);
  acc.critPct += s(bonus.critPct);
  acc.evasionPct += s(bonus.evasionPct);
  acc.collisionBonusPct += s(bonus.collisionBonusPct);
  acc.vsFlyingBonusPct += s(bonus.vsFlyingBonusPct);
  acc.elemDmgPct += s(bonus.elemDmgPct);
  acc.healBonusPct += s(bonus.healBonusPct);
  acc.furyGainPct += s(bonus.furyGainPct);
  acc.startShield += s(bonus.startShield);
  acc.regenPerTurn += s(bonus.regenPerTurn);
  acc.kbBonus += s(bonus.kbBonus);
  acc.kbResist += s(bonus.kbResist);
  acc.backstabBonusPct += s(bonus.backstabBonusPct);
  acc.highGroundBonusPct += s(bonus.highGroundBonusPct);
  acc.collisionDmgRedPct += s(bonus.collisionDmgRedPct);
  acc.turn1BonusPm += s(bonus.turn1BonusPm);
}

export function computeHeroDerivedStats(
  heroId: string,
  prog: HeroProgress,
  spawnBase?: { maxHp?: number; maxPm?: number; spd?: number; jump?: number },
  ownedEquipment?: OwnedEquipment[] | Record<string, OwnedEquipment> | SaveData
): DerivedHeroStats {
  const fallbackBase = DEFAULT_HERO_SPAWN_BASE[heroId] ?? { maxHp: 110, maxPa: 3, maxPm: 4, spd: 13, jump: 1 };
  const classDef = getHeroClassDef(heroId, prog.classId);
  const levelHpBonus = Math.max(0, (prog.level ?? 1) - 1) * 10;

  const out: DerivedHeroStats = {
    maxHp: (spawnBase?.maxHp ?? fallbackBase.maxHp) + levelHpBonus + (classDef?.bonusHp ?? 0),
    atk: 0,
    matk: 0,
    rangedAtk: 0,
    def: 0,
    mdef: 0,
    spd: (spawnBase?.spd ?? fallbackBase.spd) + (classDef?.bonusSpd ?? 0),
    jump: (spawnBase?.jump ?? fallbackBase.jump) + (classDef?.bonusJump ?? 0),
    bonusPa: 0,
    maxPm: (spawnBase?.maxPm ?? fallbackBase.maxPm) + (classDef?.bonusPm ?? 0),
    critPct: 0,
    evasionPct: 0,
    collisionBonusPct: 0,
    vsFlyingBonusPct: 0,
    elemDmgPct: 0,
    healBonusPct: 0,
    furyGainPct: 0,
    startShield: 0,
    regenPerTurn: 0,
    kbBonus: 0,
    kbResist: 0,
    backstabBonusPct: 0,
    highGroundBonusPct: 0,
    collisionDmgRedPct: 0,
    turn1BonusPm: 0,
  };

  // 1. Ragnarok-style distributed attributes
  const ro = prog.roStats ?? getBaseRoStatsForHero(heroId);
  addBonuses(out, computeRoAttrContributions(ro));

  // 2. Equipment (mainHand, offHand, armor) with 50% off-hand offense rule on Dual Wield
  const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, ownedEquipment);
  const offRef = resolveOwnedEquipmentRef(prog.equipped?.offHand, ownedEquipment);
  const armorRef = resolveOwnedEquipmentRef(prog.equipped?.armor, ownedEquipment);
  const isDualWield = mainRef?.def.kind === 'weapon1h' && offRef?.def.kind === 'weapon1h';

  if (mainRef) {
    addBonuses(out, resolveEquipmentStats(mainRef.def.id, mainRef.rarity), 1);
  }
  if (offRef) {
    addBonuses(
      out,
      resolveEquipmentStats(offRef.def.id, offRef.rarity),
      isDualWield ? 0.5 : 1
    );
  }
  if (armorRef) {
    addBonuses(out, resolveEquipmentStats(armorRef.def.id, armorRef.rarity), 1);
  }

  // 3. Up to 3 equipped cards (duplicates allowed and stacked)
  const cards = (prog.equippedCards ?? []).slice(0, 3);
  for (const cardId of cards) {
    if (!cardId) continue;
    const def = CARDS[cardId];
    if (def) addBonuses(out, def.effects, 1);
  }

  // 4. Class Stat Synergy Conversions (linear scaling when evolving)
  if (classDef.id === 'druid') {
    const syn = Math.round(out.rangedAtk * 0.5);
    out.atk += syn;
    out.matk += syn;
  } else if (classDef.id === 'monk') {
    const kiSyn = Math.round(out.matk * 0.4);
    out.atk += kiSyn;
  } else if (classDef.id === 'thief' || classDef.id === 'assassin' || classDef.id === 'corsair') {
    const dexSyn = Math.round(out.rangedAtk * 0.35);
    out.atk += dexSyn;
  }

  out.maxHp = Math.max(1, out.maxHp);
  out.bonusPa = Math.max(0, Math.min(1, out.bonusPa));
  out.maxPm = Math.max(1, out.maxPm);
  out.spd = Math.max(1, out.spd);
  out.jump = Math.max(1, out.jump);
  out.critPct = Math.min(70, Math.max(0, out.critPct));
  out.evasionPct = Math.min(45, Math.max(0, out.evasionPct));
  out.collisionDmgRedPct = Math.min(80, Math.max(0, out.collisionDmgRedPct));
  out.kbResist = Math.max(0, Math.min(3, out.kbResist));

  return out;
}

export function previewRoStatsDelta(
  heroId: string,
  prog: HeroProgress,
  draftRoStats: RoStats,
  spawnBase?: { maxHp?: number; maxPm?: number; spd?: number; jump?: number },
  ownedEquipment?: OwnedEquipment[] | Record<string, OwnedEquipment> | SaveData
): RoStatsDeltaPreview {
  const baseRo = getBaseRoStatsForHero(heroId);
  const curRo = prog.roStats ?? baseRo;
  const current = computeHeroDerivedStats(heroId, prog, spawnBase, ownedEquipment);
  const next = computeHeroDerivedStats(heroId, { ...prog, roStats: draftRoStats }, spawnBase, ownedEquipment);

  const deltas = {} as Record<keyof DerivedHeroStats, number>;
  for (const k of Object.keys(current) as Array<keyof DerivedHeroStats>) {
    deltas[k] = next[k] - current[k];
  }

  let pointsCost = 0;
  let valid = true;
  for (const k of RO_ATTR_KEYS) {
    const val = draftRoStats[k];
    if (!Number.isFinite(val) || Math.floor(val) !== val || val < baseRo[k]) {
      valid = false;
    }
    pointsCost += (val || 0) - (curRo[k] || 0);
  }
  const remainingPoints = (prog.statPoints ?? 0) - pointsCost;
  if (remainingPoints < 0) valid = false;

  return {
    current,
    next,
    deltas,
    pointsCost,
    remainingPoints,
    valid,
  };
}
