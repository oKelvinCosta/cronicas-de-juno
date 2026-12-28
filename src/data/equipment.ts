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
    desc: 'Lâmina equilibrada padrão da guarda de Juno.',
    price: 70,
    baseStats: { atk: 3, def: 1 },
  },
  sabre_vento: {
    id: 'sabre_vento',
    name: 'Sabre dos Ventos',
    icon: '🗡',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'hunter', 'monk', 'thief', 'corsair', 'guardian', 'draco'],
    desc: 'Sabre leve e balanceado para combate ágil.',
    price: 115,
    baseStats: { atk: 3, spd: 1 },
    specialStats: { evasionPct: 2 },
  },
  adaga_falcao: {
    id: 'adaga_falcao',
    name: 'Adaga do Falcão',
    icon: '🔪',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'hunter', 'monk', 'thief', 'assassin', 'corsair', 'guardian', 'draco'],
    desc: 'Lâmina leve para mão secundária e ataques precisos.',
    price: 120,
    baseStats: { atk: 2, rangedAtk: 2 },
    specialStats: { critPct: 3 },
  },
  adaga_sombra: {
    id: 'adaga_sombra',
    name: 'Adaga das Sombras',
    icon: '🗡',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['thief', 'assassin', 'corsair'],
    desc: 'Lâmina escura de batedor (+3 ATK, +2 DIST e +2% Crítico).',
    price: 90,
    baseStats: { atk: 3, rangedAtk: 2 },
    specialStats: { critPct: 2 },
  },
  katar_carmesim: {
    id: 'katar_carmesim',
    name: 'Katar Carmesim',
    icon: '🥷',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['thief', 'assassin'],
    desc: 'Katar fina de assassinato (+4 ATK, +1 Vel e +3% Crítico).',
    price: 165,
    baseStats: { atk: 4, spd: 1 },
    specialStats: { critPct: 3, backstabBonusPct: 5 },
  },
  orbe_alquimico: {
    id: 'orbe_alquimico',
    name: 'Orbe Arcano',
    icon: '🔮',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['mage', 'wizard', 'alchemist', 'acolyte', 'priestess'],
    desc: 'Foco de cristal portátil para empunhar com grimório ou escudo.',
    price: 85,
    baseStats: { matk: 3 },
    specialStats: { elemDmgPct: 3 },
  },
  clava_sol: {
    id: 'clava_sol',
    name: 'Maça Solar',
    icon: '🔨',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco', 'acolyte', 'priestess', 'monk'],
    desc: 'Maça consagrada (+3 ATK e +3 MATK).',
    price: 140,
    baseStats: { atk: 3, matk: 3 },
  },
  cetro_juno: {
    id: 'cetro_juno',
    name: 'Cetro da Alvorada',
    icon: '🪄',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: 'Cetro devoto simples (+3 MATK e +3% Cura).',
    price: 85,
    baseStats: { matk: 3 },
    specialStats: { healBonusPct: 3 },
  },
  punho_bronze: {
    id: 'punho_bronze',
    name: 'Manopla do Vendaval',
    icon: '🥊',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['monk', 'swordsman', 'knight'],
    desc: 'Manopla marcial reforçada (+3 ATK e +5% Colisão).',
    price: 135,
    baseStats: { atk: 3 },
    specialStats: { collisionBonusPct: 5 },
  },

  // ── ARMAS 2 MÃOS (weapon2h) ────────────────────────────────────────────
  arco_caca: {
    id: 'arco_caca',
    name: 'Arco de Caça',
    icon: '🏹',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['archer_novice', 'hunter', 'druid'],
    desc: 'Arco leve de madeira nobre para disparos precisos.',
    price: 80,
    baseStats: { rangedAtk: 3 },
    specialStats: { critPct: 2 },
  },
  arco_vento: {
    id: 'arco_vento',
    name: 'Arco Recurvo dos Penhascos',
    icon: '🏹',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['archer_novice', 'hunter'],
    desc: 'Arco longo de precisão aérea (+4 DIST e +5% vs Voador).',
    price: 155,
    baseStats: { rangedAtk: 4 },
    specialStats: { critPct: 3, vsFlyingBonusPct: 5 },
  },
  lanca_aurora: {
    id: 'lanca_aurora',
    name: 'Lança da Aurora',
    icon: '🔱',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: 'Lança pesada sagrada (+4 ATK, +2 MATK e +5% vs Voador).',
    price: 165,
    baseStats: { atk: 4, matk: 2 },
    specialStats: { vsFlyingBonusPct: 5 },
  },
  montante_calcario: {
    id: 'montante_calcario',
    name: 'Montante de Calcário',
    icon: '⚔',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: 'Espada pesada de duas mãos (+4 ATK, +4 HP e +5% Colisão).',
    price: 160,
    baseStats: { atk: 4, maxHp: 4 },
    specialStats: { collisionBonusPct: 5 },
  },
  cajado_ancestral: {
    id: 'cajado_ancestral',
    name: 'Cajado Ancestral de Juno',
    icon: '✨',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: 'Cajado sagrado de duas mãos (+4 MATK, +4% Elemental/Cura).',
    price: 170,
    baseStats: { matk: 4 },
    specialStats: { elemDmgPct: 4, healBonusPct: 4 },
  },
  cajado_brasas: {
    id: 'cajado_brasas',
    name: 'Cajado das Brasas',
    icon: '🔥',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['mage', 'wizard', 'alchemist'],
    desc: 'Cajado de duas mãos infundido com rubi (+4 MATK e +4% Elemental).',
    price: 110,
    baseStats: { matk: 4 },
    specialStats: { elemDmgPct: 4 },
  },

  // ── ESCUDOS (shield -> offHand) ────────────────────────────────────────
  broquel_recruta: {
    id: 'broquel_recruta',
    name: 'Broquel de Recruta',
    icon: '🛡',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco', 'acolyte', 'priestess', 'mage', 'alchemist', 'corsair'],
    desc: 'Escudo leve de recruta (+2 DEF).',
    price: 65,
    baseStats: { def: 2 },
  },
  escudo_calcario: {
    id: 'escudo_calcario',
    name: 'Escudo de Calcário',
    icon: '🛡',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco', 'acolyte', 'priestess', 'mage', 'alchemist', 'corsair'],
    desc: 'Escudo esculpido de calcário (+3 DEF e +2 DEFM).',
    price: 110,
    baseStats: { def: 3, mdef: 2 },
    specialStats: { collisionDmgRedPct: 5 },
  },
  egide_solar: {
    id: 'egide_solar',
    name: 'Égide Solar',
    icon: '⛨',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: 'Escudo-torre dourado (+3 DEF, +2 DEFM e +4 HP).',
    price: 160,
    baseStats: { def: 3, mdef: 2, maxHp: 4 },
    specialStats: { collisionBonusPct: 5 },
  },

  // ── ARMADURAS (armor) ──────────────────────────────────────────────────
  brigantina_ferro: {
    id: 'brigantina_ferro',
    name: 'Brigantina de Ferro',
    icon: '🦺',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: 'Armadura reforçada padrão da infantaria de Juno.',
    price: 75,
    baseStats: { maxHp: 4, def: 2 },
  },
  cota_alvorada: {
    id: 'cota_alvorada',
    name: 'Couraça da Alvorada',
    icon: '🦺',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['swordsman', 'knight', 'templar', 'guardian', 'bastion', 'draco'],
    desc: 'Placas solares consagradas (+4 HP, +3 DEF e +2 DEFM).',
    price: 145,
    baseStats: { maxHp: 4, def: 3, mdef: 2 },
  },
  gibao_explorador: {
    id: 'gibao_explorador',
    name: 'Gibão do Explorador',
    icon: '🧥',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['archer_novice', 'hunter', 'druid', 'monk', 'thief', 'assassin', 'corsair'],
    desc: 'Couro flexível que favorece mobilidade e esquiva.',
    price: 75,
    baseStats: { maxHp: 3, def: 1, spd: 1 },
    specialStats: { evasionPct: 2 },
  },
  manto_penhasco: {
    id: 'manto_penhasco',
    name: 'Manto dos Ventos',
    icon: '🧣',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['archer_novice', 'hunter', 'monk', 'thief', 'assassin', 'corsair'],
    desc: 'Capa leve de batedor (+4 HP, +2 DEF e +5% Terreno Alto).',
    price: 145,
    baseStats: { maxHp: 4, def: 2 },
    specialStats: { highGroundBonusPct: 5 },
  },
  tunica_novica: {
    id: 'tunica_novica',
    name: 'Túnica Devota',
    icon: '👘',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'monk', 'mage', 'wizard', 'alchemist'],
    desc: 'Veste simples dos templos celestes.',
    price: 75,
    baseStats: { maxHp: 3, mdef: 2 },
    specialStats: { healBonusPct: 3 },
  },
  veste_oraculo: {
    id: 'veste_oraculo',
    name: 'Veste do Oráculo Solar',
    icon: '👘',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: 'Manto cerimonial (+4 HP, +3 DEFM, +2 MATK e +5% Fúria).',
    price: 150,
    baseStats: { maxHp: 4, mdef: 3, matk: 2 },
    specialStats: { furyGainPct: 5 },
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
