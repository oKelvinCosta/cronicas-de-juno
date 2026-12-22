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
};

export function getCardDef(cardId: string): CardDef | undefined {
  return CARDS[cardId];
}
