import type {
  EquipRarity,
  EquipSlot,
  EquipmentDef,
  HeroClassId,
  HeroStatBonuses,
  OwnedEquipment,
  SaveData,
} from '../core/types.ts';

export const EQUIP_RARITY_MULT: Record<EquipRarity, number> = {
  common: 1.0,
  uncommon: 1.15,
  rare: 1.3,
  epic: 1.5,
};

export const EQUIP_RARITY_SPEC_BONUS: Record<EquipRarity, number> = {
  common: 0,
  uncommon: 1,
  rare: 1,
  epic: 2,
};

export const EQUIP_RARITY_LABEL: Record<EquipRarity, string> = {
  common: 'Comum',
  uncommon: 'Incomum',
  rare: 'Raro',
  epic: 'Épico',
};

export const EQUIP_RARITY_COLOR: Record<EquipRarity, string> = {
  common: '#cbd5e1',
  uncommon: '#4ade80',
  rare: '#60a5fa',
  epic: '#c084fc',
};

export const DUAL_WIELD_CLASSES = new Set<HeroClassId>([
  'swordsman',
  'knight',
  'hunter',
  'monk',
  'thief',
  'assassin',
  'corsair',
]);

export function canClassDualWield(classId: HeroClassId): boolean {
  return DUAL_WIELD_CLASSES.has(classId);
}

export const EQUIPMENT: Record<string, EquipmentDef> = {
  // ── ARMAS 1 MÃO (weapon1h) ─────────────────────────────────────────────
  espada_curta: {
    id: 'espada_curta',
    name: 'Espada Curta de Ferro',
    icon: '⚔',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: '+4 ATK e +1 DEF.',
    price: 70,
    baseStats: { atk: 4, def: 1 },
  },
  sabre_vento: {
    id: 'sabre_vento',
    name: 'Sabre dos Ventos',
    icon: '🗡',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'hunter', 'monk', 'thief', 'corsair', 'guardian', 'draco'],
    desc: '+4 ATK e +1 Vel.',
    price: 115,
    baseStats: { atk: 4, spd: 1 },
  },
  adaga_falcao: {
    id: 'adaga_falcao',
    name: 'Adaga do Falcão',
    icon: '🔪',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'hunter', 'monk', 'thief', 'assassin', 'corsair', 'guardian', 'draco'],
    desc: '+3 ATK e +4% Crítico.',
    price: 120,
    baseStats: { atk: 3 },
    specialStats: { critPct: 4 },
  },
  adaga_sombra: {
    id: 'adaga_sombra',
    name: 'Adaga das Sombras',
    icon: '🗡',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['thief', 'assassin', 'corsair'],
    desc: '+4 ATK e +3% Crítico.',
    price: 90,
    baseStats: { atk: 4 },
    specialStats: { critPct: 3 },
  },
  katar_carmesim: {
    id: 'katar_carmesim',
    name: 'Katar Carmesim',
    icon: '🥷',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['thief', 'assassin'],
    desc: '+5 ATK, +1 Vel e +5% Crítico.',
    price: 165,
    baseStats: { atk: 5, spd: 1 },
    specialStats: { critPct: 5 },
  },
  orbe_alquimico: {
    id: 'orbe_alquimico',
    name: 'Orbe Arcano',
    icon: '🔮',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['mage', 'wizard', 'alchemist', 'acolyte', 'priestess'],
    desc: '+4 MATK e +4% Elemental.',
    price: 85,
    baseStats: { matk: 4 },
    specialStats: { elemDmgPct: 4 },
  },
  clava_sol: {
    id: 'clava_sol',
    name: 'Maça Solar',
    icon: '🔨',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco', 'acolyte', 'priestess', 'monk'],
    desc: '+4 ATK e +4 MATK.',
    price: 140,
    baseStats: { atk: 4, matk: 4 },
  },
  cetro_juno: {
    id: 'cetro_juno',
    name: 'Cetro da Alvorada',
    icon: '🪄',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: '+4 MATK e +4% Cura.',
    price: 85,
    baseStats: { matk: 4 },
    specialStats: { healBonusPct: 4 },
  },
  punho_bronze: {
    id: 'punho_bronze',
    name: 'Manopla do Vendaval',
    icon: '🥊',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['monk', 'swordsman', 'knight'],
    desc: '+4 ATK e +8% Colisão.',
    price: 135,
    baseStats: { atk: 4 },
    specialStats: { collisionBonusPct: 8 },
  },

  // ── ARMAS 2 MÃOS (weapon2h) ────────────────────────────────────────────
  arco_caca: {
    id: 'arco_caca',
    name: 'Arco de Caça',
    icon: '🏹',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['archer_novice', 'hunter', 'druid'],
    desc: '+4 DIST e +3% Crítico.',
    price: 80,
    baseStats: { rangedAtk: 4 },
    specialStats: { critPct: 3 },
  },
  arco_vento: {
    id: 'arco_vento',
    name: 'Arco Recurvo dos Penhascos',
    icon: '🏹',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['archer_novice', 'hunter'],
    desc: '+6 DIST e +8% vs Voador.',
    price: 155,
    baseStats: { rangedAtk: 6 },
    specialStats: { vsFlyingBonusPct: 8 },
  },
  lanca_aurora: {
    id: 'lanca_aurora',
    name: 'Lança da Aurora',
    icon: '🔱',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: '+6 ATK e +8% vs Voador.',
    price: 165,
    baseStats: { atk: 6 },
    specialStats: { vsFlyingBonusPct: 8 },
  },
  montante_calcario: {
    id: 'montante_calcario',
    name: 'Montante de Calcário',
    icon: '⚔',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: '+6 ATK e +8% Colisão.',
    price: 160,
    baseStats: { atk: 6 },
    specialStats: { collisionBonusPct: 8 },
  },
  cajado_ancestral: {
    id: 'cajado_ancestral',
    name: 'Cajado Ancestral de Juno',
    icon: '✨',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: '+6 MATK e +6% Elemental.',
    price: 170,
    baseStats: { matk: 6 },
    specialStats: { elemDmgPct: 6 },
  },
  cajado_brasas: {
    id: 'cajado_brasas',
    name: 'Cajado das Brasas',
    icon: '🔥',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['mage', 'wizard', 'alchemist'],
    desc: '+5 MATK e +5% Elemental.',
    price: 110,
    baseStats: { matk: 5 },
    specialStats: { elemDmgPct: 5 },
  },

  // ── ESCUDOS (shield -> offHand) ────────────────────────────────────────
  broquel_recruta: {
    id: 'broquel_recruta',
    name: 'Broquel de Recruta',
    icon: '🛡',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco', 'acolyte', 'priestess', 'mage', 'alchemist', 'corsair'],
    desc: '+3 DEF.',
    price: 65,
    baseStats: { def: 3 },
  },
  escudo_calcario: {
    id: 'escudo_calcario',
    name: 'Escudo de Calcário',
    icon: '🛡',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco', 'acolyte', 'priestess', 'mage', 'alchemist', 'corsair'],
    desc: '+4 DEF e +2 DEFM.',
    price: 110,
    baseStats: { def: 4, mdef: 2 },
  },
  egide_solar: {
    id: 'egide_solar',
    name: 'Égide Solar',
    icon: '⛨',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: '+5 DEF, +3 DEFM e +10 HP.',
    price: 160,
    baseStats: { def: 5, mdef: 3, maxHp: 10 },
  },

  // ── ARMADURAS (armor) ──────────────────────────────────────────────────
  brigantina_ferro: {
    id: 'brigantina_ferro',
    name: 'Brigantina de Ferro',
    icon: '🦺',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: '+8 HP e +3 DEF.',
    price: 75,
    baseStats: { maxHp: 8, def: 3 },
  },
  cota_alvorada: {
    id: 'cota_alvorada',
    name: 'Couraça da Alvorada',
    icon: '🦺',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: '+12 HP, +4 DEF e +3 DEFM.',
    price: 145,
    baseStats: { maxHp: 12, def: 4, mdef: 3 },
  },
  gibao_explorador: {
    id: 'gibao_explorador',
    name: 'Gibão do Explorador',
    icon: '🧥',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['archer_novice', 'hunter', 'druid', 'monk', 'thief', 'assassin', 'corsair'],
    desc: '+6 HP e +1 Vel.',
    price: 75,
    baseStats: { maxHp: 6, spd: 1 },
  },
  manto_penhasco: {
    id: 'manto_penhasco',
    name: 'Manto dos Ventos',
    icon: '🧣',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['archer_novice', 'hunter', 'monk', 'thief', 'assassin', 'corsair'],
    desc: '+8 HP e +8% Terreno Alto.',
    price: 145,
    baseStats: { maxHp: 8 },
    specialStats: { highGroundBonusPct: 8 },
  },
  tunica_novica: {
    id: 'tunica_novica',
    name: 'Túnica Devota',
    icon: '👘',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'monk', 'mage', 'wizard', 'alchemist'],
    desc: '+6 HP e +3 DEFM.',
    price: 75,
    baseStats: { maxHp: 6, mdef: 3 },
  },
  veste_oraculo: {
    id: 'veste_oraculo',
    name: 'Veste do Oráculo Solar',
    icon: '👘',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: '+10 HP, +4 DEFM e +3 MATK.',
    price: 150,
    baseStats: { maxHp: 10, mdef: 4, matk: 3 },
  },
};

export const DISCRETE_BONUS_KEYS = new Set<keyof HeroStatBonuses>([
  'jump',
  'maxPa',
  'maxPm',
  'kbBonus',
  'kbResist',
  'turn1BonusPm',
  'spd',
]);

export function getEquipmentDef(defId: string): EquipmentDef | undefined {
  return EQUIPMENT[defId];
}

export function resolveEquipmentStats(defId: string, rarity: EquipRarity = 'common'): HeroStatBonuses {
  const def = EQUIPMENT[defId];
  if (!def) return {};
  const mult = EQUIP_RARITY_MULT[rarity] ?? 1;
  const specAdd = EQUIP_RARITY_SPEC_BONUS[rarity] ?? 0;
  const out: HeroStatBonuses = {};

  for (const [k, raw] of Object.entries(def.baseStats) as Array<[keyof HeroStatBonuses, number | undefined]>) {
    if (typeof raw !== 'number' || raw === 0) continue;
    out[k] = DISCRETE_BONUS_KEYS.has(k) ? raw : Math.round(raw * mult);
  }

  if (def.specialStats) {
    for (const [k, raw] of Object.entries(def.specialStats) as Array<[keyof HeroStatBonuses, number | undefined]>) {
      if (typeof raw !== 'number' || raw === 0) continue;
      if (DISCRETE_BONUS_KEYS.has(k)) {
        out[k] = (out[k] ?? 0) + raw;
      } else {
        out[k] = (out[k] ?? 0) + raw + specAdd;
      }
    }
  }

  return out;
}

export function resolveOwnedEquipmentRef(
  slotValue: string | null | undefined,
  ownedSource?: OwnedEquipment[] | Record<string, OwnedEquipment> | SaveData
): { def: EquipmentDef; rarity: EquipRarity; owned?: OwnedEquipment } | null {
  if (!slotValue) return null;

  let owned: OwnedEquipment | undefined;
  if (ownedSource) {
    if (Array.isArray(ownedSource)) {
      owned = ownedSource.find((e) => e.instanceId === slotValue);
    } else if ('ownedEquipment' in ownedSource && Array.isArray((ownedSource as SaveData).ownedEquipment)) {
      owned = (ownedSource as SaveData).ownedEquipment.find((e) => e.instanceId === slotValue);
    } else {
      owned = (ownedSource as Record<string, OwnedEquipment>)[slotValue];
    }
  }

  if (owned) {
    const def = EQUIPMENT[owned.defId];
    return def ? { def, rarity: owned.rarity, owned } : null;
  }

  // Fallback for direct defId or encoded "<defId>__<rarity>__..." when ownedSource is omitted
  if (EQUIPMENT[slotValue]) {
    return { def: EQUIPMENT[slotValue], rarity: 'common' };
  }
  const parts = slotValue.split('__');
  if (parts.length >= 2 && EQUIPMENT[parts[0]]) {
    const r = parts[1] as EquipRarity;
    const rarity: EquipRarity =
      r === 'uncommon' || r === 'rare' || r === 'epic' || r === 'common' ? r : 'common';
    return { def: EQUIPMENT[parts[0]], rarity };
  }

  return null;
}

export function canClassUseEquipment(
  classId: HeroClassId,
  def: EquipmentDef,
  targetSlot?: EquipSlot
): { ok: boolean; reason?: string } {
  if (!def.allowedClasses.includes(classId)) {
    return { ok: false, reason: 'Classe incompatível com este equipamento.' };
  }
  if (def.kind === 'armor') {
    if (targetSlot && targetSlot !== 'armor') {
      return { ok: false, reason: 'Armadura só pode ser equipada no slot de Armadura.' };
    }
    return { ok: true };
  }
  if (def.kind === 'shield') {
    if (targetSlot && targetSlot !== 'offHand') {
      return { ok: false, reason: 'Escudo só pode ser equipado na Mão Secundária.' };
    }
    return { ok: true };
  }
  if (def.kind === 'weapon2h') {
    if (targetSlot && targetSlot !== 'mainHand') {
      return { ok: false, reason: 'Arma de duas mãos só pode ser equipada na Mão Principal.' };
    }
    return { ok: true };
  }
  // weapon1h
  const slot = targetSlot ?? 'mainHand';
  if (slot === 'armor') {
    return { ok: false, reason: 'Arma não pode ser equipada no slot de Armadura.' };
  }
  if (slot === 'offHand' && !canClassDualWield(classId)) {
    return { ok: false, reason: 'Esta classe não pode empunhar duas armas (Dual Wield).' };
  }
  return { ok: true };
}
