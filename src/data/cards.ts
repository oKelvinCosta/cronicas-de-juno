import type { CardDef } from '../core/types.ts';

export const CARD_IDS = [
  'card_harpy_wind',
  'card_harpy_claw',
  'card_harpy_storm',
  'card_stone_sentinel',
  'card_harpy_queen',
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
    desc: 'Infunde agilidade aérea: +1 Vel, +4% Esquiva e +5% dano de terreno alto.',
    effects: {
      spd: 1,
      evasionPct: 4,
      highGroundBonusPct: 5,
    },
  },
  card_harpy_claw: {
    id: 'card_harpy_claw',
    name: 'Carta Harpia Garra',
    subtitle: 'Corte Rasante',
    icon: '🩸',
    rarity: 'uncommon',
    accent: '#fb923c',
    desc: 'Afia golpes oportunistas: +3 ATK, +3% Crítico e +8% dano pelas costas.',
    effects: {
      atk: 3,
      critPct: 3,
      backstabBonusPct: 8,
    },
  },
  card_harpy_storm: {
    id: 'card_harpy_storm',
    name: 'Carta Harpia Tempestade',
    subtitle: 'Centelha Celeste',
    icon: '⚡',
    rarity: 'rare',
    accent: '#38bdf8',
    desc: 'Amplifica artes sagradas e elementais: +4 MATK, +8% Dano Elemental e +8% Fúria.',
    effects: {
      matk: 4,
      elemDmgPct: 8,
      furyGainPct: 8,
    },
  },
  card_stone_sentinel: {
    id: 'card_stone_sentinel',
    name: 'Carta Sentinela de Calcário',
    subtitle: 'Bastião Antigo',
    icon: '🪨',
    rarity: 'common',
    accent: '#94a3b8',
    desc: 'Estabiliza a postura em penhascos: +12 HP, +2 DEF e -10% dano de colisão.',
    effects: {
      maxHp: 12,
      def: 2,
      collisionDmgRedPct: 10,
    },
  },
  card_harpy_queen: {
    id: 'card_harpy_queen',
    name: 'Carta Harpia Rainha',
    subtitle: 'Coroa do Abismo',
    icon: '👑',
    rarity: 'epic',
    accent: '#f43f5e',
    desc: 'Relíquia real: +15 HP, +4 ATK/MATK/Dist, +10% Luz vs Voador e +10% Colisão.',
    effects: {
      maxHp: 15,
      atk: 4,
      matk: 4,
      rangedAtk: 4,
      vsFlyingBonusPct: 10,
      collisionBonusPct: 10,
    },
  },
};

export function getCardDef(cardId: string): CardDef | undefined {
  return CARDS[cardId];
}
