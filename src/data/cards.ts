import type { CardDef } from '../core/types.ts';

export const CARD_IDS = [
  'card_harpy_wind',
  'card_harpy_claw',
  'card_harpy_storm',
  'card_stone_sentinel',
  'card_harpy_queen',
  'card_sewer_rat',
  'card_sludge_slime',
  'card_sewer_goblin',
  'card_rat_king',
] as const;

export type CardId = (typeof CARD_IDS)[number];

export const CARDS: Record<string, CardDef> = {
  card_harpy_wind: {
    id: 'card_harpy_wind',
    name: 'Carta Harpia Vento',
    subtitle: 'Asas da Brisa',
    icon: '🪶',
    rarity: 'uncommon',
    accent: '#a78bfa',
    desc: 'Infunde leve agilidade aérea: +1 Vel e +3% Esquiva.',
    effects: {
      spd: 1,
      evasionPct: 3,
    },
  },
  card_harpy_claw: {
    id: 'card_harpy_claw',
    name: 'Carta Harpia Garra',
    subtitle: 'Corte Rasante',
    icon: '🩸',
    rarity: 'uncommon',
    accent: '#fb923c',
    desc: 'Afia golpes oportunistas: +3 ATK e +2% Crítico.',
    effects: {
      atk: 3,
      critPct: 2,
    },
  },
  card_harpy_storm: {
    id: 'card_harpy_storm',
    name: 'Carta Harpia Tempestade',
    subtitle: 'Centelha Celeste',
    icon: '⚡',
    rarity: 'rare',
    accent: '#38bdf8',
    desc: 'Amplifica artes sagradas e elementais: +3 MATK e +4% Dano Elemental.',
    effects: {
      matk: 3,
      elemDmgPct: 4,
    },
  },
  card_stone_sentinel: {
    id: 'card_stone_sentinel',
    name: 'Carta Sentinela de Calcário',
    subtitle: 'Bastião Antigo',
    icon: '🪨',
    rarity: 'common',
    accent: '#94a3b8',
    desc: 'Estabiliza a postura em penhascos: +4 HP e +2 DEF.',
    effects: {
      maxHp: 4,
      def: 2,
    },
  },
  card_harpy_queen: {
    id: 'card_harpy_queen',
    name: 'Carta Harpia Rainha',
    subtitle: 'Coroa do Abismo',
    icon: '👑',
    rarity: 'epic',
    accent: '#f43f5e',
    desc: 'Relíquia real (máx. 1 por herói): +3 ATK, +3 MATK e +5% dano vs Voador.',
    effects: {
      atk: 3,
      matk: 3,
      vsFlyingBonusPct: 5,
    },
  },
  card_sewer_rat: {
    id: 'card_sewer_rat',
    name: 'Carta Rato de Esgoto',
    subtitle: 'Fuga Pelos Dutos',
    icon: '🃏',
    rarity: 'common',
    accent: '#a8a29e',
    desc: 'Reflexos afiados dos túneis: +1 Vel e +2% Crítico.',
    effects: {
      spd: 1,
      critPct: 2,
    },
  },
  card_sludge_slime: {
    id: 'card_sludge_slime',
    name: 'Carta Lodo Tóxico',
    subtitle: 'Carapaça Viscosa',
    icon: '🃏',
    rarity: 'common',
    accent: '#4ade80',
    desc: 'Resistência corrosiva: +8 HP e +2 DEFM.',
    effects: {
      maxHp: 8,
      mdef: 2,
    },
  },
  card_sewer_goblin: {
    id: 'card_sewer_goblin',
    name: 'Carta Goblin Catador',
    subtitle: 'Truque de Sucata',
    icon: '🃏',
    rarity: 'uncommon',
    accent: '#fb923c',
    desc: 'Especialista em empurrões: +2 ATK e +8% dano de Colisão.',
    effects: {
      atk: 2,
      collisionBonusPct: 8,
    },
  },
  card_rat_king: {
    id: 'card_rat_king',
    name: 'Carta Rei dos Esgotos',
    subtitle: 'Coroa Enferrujada',
    icon: '🃏',
    rarity: 'rare',
    accent: '#10b981',
    desc: 'Relíquia do subsolo (máx. 1 por herói): +12 HP, +3 ATK e +6% Colisão.',
    effects: {
      maxHp: 12,
      atk: 3,
      collisionBonusPct: 6,
    },
  },
};

export function getCardDef(cardId: string): CardDef | undefined {
  return CARDS[cardId];
}
