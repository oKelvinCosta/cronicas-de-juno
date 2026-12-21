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
  uncommon: 1.25,
  rare: 1.55,
  epic: 1.9,
};

export const EQUIP_RARITY_SPEC_BONUS: Record<EquipRarity, number> = {
  common: 0,
  uncommon: 3,
  rare: 6,
  epic: 10,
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
    allowedClasses: ['swordsman', 'knight', 'templar'],
    desc: 'Lâmina equilibrada padrão da guarda de Juno.',
    price: 70,
    baseStats: { atk: 8, def: 1 },
  },
  sabre_vento: {
    id: 'sabre_vento',
    name: 'Sabre dos Ventos',
    icon: '🗡',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'hunter', 'monk', 'thief', 'corsair'],
    desc: 'Sabre ágil que impulsiona o início do combate (+1 PM no turno 1 e Esquiva).',
    price: 115,
    baseStats: { atk: 8, spd: 1 },
    specialStats: { evasionPct: 4, turn1BonusPm: 1 },
  },
  adaga_falcao: {
    id: 'adaga_falcao',
    name: 'Adaga do Falcão',
    icon: '🔪',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'hunter', 'monk', 'thief', 'assassin', 'corsair'],
    desc: 'Lâmina leve para mão secundária, letal em flancos e costas.',
    price: 120,
    baseStats: { atk: 6, rangedAtk: 4 },
    specialStats: { critPct: 6, backstabBonusPct: 12 },
  },
  adaga_sombra: {
    id: 'adaga_sombra',
    name: 'Adaga das Sombras',
    icon: '🗡',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['thief', 'assassin', 'corsair'],
    desc: 'Lâmina escura de batedor (+Crítico e +15% Costas).',
    price: 90,
    baseStats: { atk: 7, rangedAtk: 5 },
    specialStats: { critPct: 5, backstabBonusPct: 15 },
  },
  katar_carmesim: {
    id: 'katar_carmesim',
    name: 'Katar Carmesim',
    icon: '🥷',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['thief', 'assassin'],
    desc: 'Katar de assassinato (+10% Crítico e +18% Costas).',
    price: 165,
    baseStats: { atk: 12, spd: 1 },
    specialStats: { critPct: 10, backstabBonusPct: 18 },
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
    baseStats: { matk: 10 },
    specialStats: { elemDmgPct: 10 },
  },
  clava_sol: {
    id: 'clava_sol',
    name: 'Maça Solar',
    icon: '🔨',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'acolyte', 'priestess', 'monk'],
    desc: 'Maça consagrada (+15% Luz vs Voador e +1 KB corpo-a-corpo).',
    price: 140,
    baseStats: { atk: 8, matk: 8 },
    specialStats: { vsFlyingBonusPct: 15, kbBonus: 1 },
  },
  cetro_juno: {
    id: 'cetro_juno',
    name: 'Cetro da Alvorada',
    icon: '🪄',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: 'Cetro devoto que amplia curas e luz contra inimigos alados (+15% Luz vs Voador).',
    price: 85,
    baseStats: { matk: 10 },
    specialStats: { healBonusPct: 8, vsFlyingBonusPct: 15 },
  },
  punho_bronze: {
    id: 'punho_bronze',
    name: 'Manopla do Vendaval',
    icon: '🥊',
    kind: 'weapon1h',
    slot: 'mainHand',
    allowedClasses: ['monk', 'swordsman', 'knight'],
    desc: 'Manopla marcial reforçada (+15% Colisão e +1 KB corpo-a-corpo).',
    price: 135,
    baseStats: { atk: 10 },
    specialStats: { collisionBonusPct: 15, kbBonus: 1 },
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
    baseStats: { rangedAtk: 10 },
    specialStats: { critPct: 2 },
  },
  arco_vento: {
    id: 'arco_vento',
    name: 'Arco Recurvo dos Penhascos',
    icon: '🏹',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['archer_novice', 'hunter'],
    desc: 'Arco longo de precisão aérea (+15% vs Voador e +1 Salto).',
    price: 155,
    baseStats: { rangedAtk: 14 },
    specialStats: { critPct: 6, vsFlyingBonusPct: 15, jump: 1 },
  },
  lanca_aurora: {
    id: 'lanca_aurora',
    name: 'Lança da Aurora',
    icon: '🔱',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar'],
    desc: 'Lança pesada sagrada (+15% Luz vs Voador e +15% Colisão).',
    price: 165,
    baseStats: { atk: 14, matk: 8 },
    specialStats: { vsFlyingBonusPct: 15, collisionBonusPct: 15 },
  },
  montante_calcario: {
    id: 'montante_calcario',
    name: 'Montante de Calcário',
    icon: '⚔',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['swordsman', 'knight', 'templar'],
    desc: 'Espada pesada de duas mãos (+1 KB corpo-a-corpo e +15% Colisão).',
    price: 160,
    baseStats: { atk: 16, maxHp: 12 },
    specialStats: { kbBonus: 1, collisionBonusPct: 15 },
  },
  cajado_ancestral: {
    id: 'cajado_ancestral',
    name: 'Cajado Ancestral de Juno',
    icon: '✨',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: 'Cajado sagrado de duas mãos (Regeneração +8 HP/t e +12% Dano Elemental/Cura).',
    price: 170,
    baseStats: { matk: 16, regenPerTurn: 8 },
    specialStats: { elemDmgPct: 12, healBonusPct: 12 },
  },
  cajado_brasas: {
    id: 'cajado_brasas',
    name: 'Cajado das Brasas',
    icon: '🔥',
    kind: 'weapon2h',
    slot: 'mainHand',
    allowedClasses: ['mage', 'wizard', 'alchemist'],
    desc: 'Cajado de duas mãos infundido com rubi (+MATK, +14% Dano Elemental e +Fúria).',
    price: 110,
    baseStats: { matk: 13 },
    specialStats: { elemDmgPct: 14, furyGainPct: 8 },
  },

  // ── ESCUDOS (shield -> offHand) ────────────────────────────────────────
  broquel_recruta: {
    id: 'broquel_recruta',
    name: 'Broquel de Recruta',
    icon: '🛡',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'acolyte', 'priestess', 'mage', 'alchemist', 'corsair'],
    desc: 'Escudo leve que concede +12 Escudo inicial no combate.',
    price: 65,
    baseStats: { def: 4, startShield: 12 },
  },
  escudo_calcario: {
    id: 'escudo_calcario',
    name: 'Escudo de Calcário',
    icon: '🛡',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['swordsman', 'knight', 'templar', 'acolyte', 'priestess', 'mage', 'alchemist', 'corsair'],
    desc: 'Escudo esculpido (+12 Escudo inicial e -15% dano de colisão).',
    price: 110,
    baseStats: { def: 6, mdef: 4, startShield: 12 },
    specialStats: { collisionDmgRedPct: 15 },
  },
  egide_solar: {
    id: 'egide_solar',
    name: 'Égide Solar',
    icon: '⛨',
    kind: 'shield',
    slot: 'offHand',
    allowedClasses: ['knight', 'templar'],
    desc: 'Escudo-torre dourado (+20 Escudo inicial e +15% Colisão).',
    price: 160,
    baseStats: { def: 8, mdef: 6, maxHp: 16, startShield: 20 },
    specialStats: { collisionBonusPct: 15 },
  },

  // ── ARMADURAS (armor) ──────────────────────────────────────────────────
  brigantina_ferro: {
    id: 'brigantina_ferro',
    name: 'Brigantina de Ferro',
    icon: '🦺',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['swordsman', 'knight', 'templar'],
    desc: 'Armadura reforçada padrão da infantaria de Juno.',
    price: 75,
    baseStats: { maxHp: 12, def: 4 },
  },
  cota_alvorada: {
    id: 'cota_alvorada',
    name: 'Couraça da Alvorada',
    icon: '🦺',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['swordsman', 'knight', 'templar'],
    desc: 'Placas solares consagradas (+12 Escudo inicial).',
    price: 145,
    baseStats: { maxHp: 20, def: 6, mdef: 4, startShield: 12 },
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
    baseStats: { maxHp: 8, def: 2, spd: 1 },
    specialStats: { evasionPct: 4 },
  },
  manto_penhasco: {
    id: 'manto_penhasco',
    name: 'Manto dos Ventos',
    icon: '🧣',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['archer_novice', 'hunter', 'monk', 'thief', 'assassin', 'corsair'],
    desc: 'Capa leve de batedor (+1 PM no turno 1, +1 Salto e +10% Terreno Alto).',
    price: 145,
    baseStats: { maxHp: 10, def: 2 },
    specialStats: { turn1BonusPm: 1, jump: 1, highGroundBonusPct: 10 },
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
    baseStats: { maxHp: 8, mdef: 4 },
    specialStats: { healBonusPct: 6 },
  },
  veste_oraculo: {
    id: 'veste_oraculo',
    name: 'Veste do Oráculo Solar',
    icon: '👘',
    kind: 'armor',
    slot: 'armor',
    allowedClasses: ['acolyte', 'priestess', 'druid', 'mage', 'wizard', 'alchemist'],
    desc: 'Manto cerimonial (Regeneração +8 HP/t e +10% ganho de Fúria).',
    price: 150,
    baseStats: { maxHp: 14, mdef: 6, matk: 4, regenPerTurn: 8 },
    specialStats: { furyGainPct: 10 },
  },
};

export const DISCRETE_BONUS_KEYS = new Set<keyof HeroStatBonuses>([
  'jump',
  'maxPm',
  'kbBonus',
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
