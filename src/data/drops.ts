import type { EquipRarity, SpriteId } from '../core/types.ts';
import type { BattleRank } from '../core/ranks.ts';

export interface EnemyDropEntry {
  goldMin: number;
  goldMax: number;
  equipChance: number;
  equipPool: Array<{ defId: string; rarityWeights: Array<{ rarity: EquipRarity; weight: number }> }>;
  cardId: string;
  cardChance: number;
}

export const ENEMY_DROP_TABLES: Partial<Record<SpriteId, EnemyDropEntry>> = {
  'harpy-wind': {
    goldMin: 14,
    goldMax: 22,
    equipChance: 0.3,
    equipPool: [
      {
        defId: 'sabre_vento',
        rarityWeights: [
          { rarity: 'common', weight: 65 },
          { rarity: 'uncommon', weight: 35 },
        ],
      },
      {
        defId: 'gibao_explorador',
        rarityWeights: [
          { rarity: 'common', weight: 65 },
          { rarity: 'uncommon', weight: 35 },
        ],
      },
      {
        defId: 'manto_penhasco',
        rarityWeights: [
          { rarity: 'common', weight: 70 },
          { rarity: 'uncommon', weight: 30 },
        ],
      },
    ],
    cardId: 'card_harpy_wind',
    cardChance: 0.25,
  },
  'harpy-claw': {
    goldMin: 16,
    goldMax: 26,
    equipChance: 0.32,
    equipPool: [
      {
        defId: 'adaga_falcao',
        rarityWeights: [
          { rarity: 'common', weight: 60 },
          { rarity: 'uncommon', weight: 35 },
          { rarity: 'rare', weight: 5 },
        ],
      },
      {
        defId: 'punho_bronze',
        rarityWeights: [
          { rarity: 'common', weight: 65 },
          { rarity: 'uncommon', weight: 35 },
        ],
      },
      {
        defId: 'escudo_calcario',
        rarityWeights: [
          { rarity: 'common', weight: 65 },
          { rarity: 'uncommon', weight: 35 },
        ],
      },
    ],
    cardId: 'card_harpy_claw',
    cardChance: 0.25,
  },
  'harpy-storm': {
    goldMin: 24,
    goldMax: 38,
    equipChance: 0.45,
    equipPool: [
      {
        defId: 'arco_vento',
        rarityWeights: [
          { rarity: 'uncommon', weight: 65 },
          { rarity: 'rare', weight: 35 },
        ],
      },
      {
        defId: 'veste_oraculo',
        rarityWeights: [
          { rarity: 'uncommon', weight: 65 },
          { rarity: 'rare', weight: 35 },
        ],
      },
      {
        defId: 'clava_sol',
        rarityWeights: [
          { rarity: 'uncommon', weight: 65 },
          { rarity: 'rare', weight: 35 },
        ],
      },
    ],
    cardId: 'card_harpy_storm',
    cardChance: 0.3,
  },
  'harpy-queen': {
    goldMin: 50,
    goldMax: 75,
    equipChance: 0.85,
    equipPool: [
      {
        defId: 'lanca_aurora',
        rarityWeights: [
          { rarity: 'uncommon', weight: 40 },
          { rarity: 'rare', weight: 45 },
          { rarity: 'epic', weight: 15 },
        ],
      },
      {
        defId: 'cajado_ancestral',
        rarityWeights: [
          { rarity: 'uncommon', weight: 40 },
          { rarity: 'rare', weight: 45 },
          { rarity: 'epic', weight: 15 },
        ],
      },
      {
        defId: 'egide_solar',
        rarityWeights: [
          { rarity: 'uncommon', weight: 40 },
          { rarity: 'rare', weight: 45 },
          { rarity: 'epic', weight: 15 },
        ],
      },
      {
        defId: 'montante_calcario',
        rarityWeights: [
          { rarity: 'uncommon', weight: 45 },
          { rarity: 'rare', weight: 40 },
          { rarity: 'epic', weight: 15 },
        ],
      },
    ],
    cardId: 'card_harpy_queen',
    cardChance: 0.45,
  },
  'stone-golem': {
    goldMin: 28,
    goldMax: 44,
    equipChance: 0.55,
    equipPool: [
      {
        defId: 'montante_calcario',
        rarityWeights: [
          { rarity: 'uncommon', weight: 60 },
          { rarity: 'rare', weight: 40 },
        ],
      },
      {
        defId: 'escudo_calcario',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 45 },
        ],
      },
      {
        defId: 'brigantina_ferro',
        rarityWeights: [
          { rarity: 'uncommon', weight: 65 },
          { rarity: 'rare', weight: 35 },
        ],
      },
    ],
    cardId: 'card_stone_sentinel',
    cardChance: 0.35,
  },
  'cloud-mage': {
    goldMin: 26,
    goldMax: 40,
    equipChance: 0.5,
    equipPool: [
      {
        defId: 'orbe_alquimico',
        rarityWeights: [
          { rarity: 'uncommon', weight: 60 },
          { rarity: 'rare', weight: 40 },
        ],
      },
      {
        defId: 'cajado_brasas',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 45 },
        ],
      },
      {
        defId: 'veste_oraculo',
        rarityWeights: [
          { rarity: 'uncommon', weight: 60 },
          { rarity: 'rare', weight: 40 },
        ],
      },
    ],
    cardId: 'card_harpy_storm',
    cardChance: 0.3,
  },
  'shield-warden': {
    goldMin: 24,
    goldMax: 38,
    equipChance: 0.48,
    equipPool: [
      {
        defId: 'adaga_sombra',
        rarityWeights: [
          { rarity: 'uncommon', weight: 60 },
          { rarity: 'rare', weight: 40 },
        ],
      },
      {
        defId: 'katar_carmesim',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 45 },
        ],
      },
      {
        defId: 'cota_alvorada',
        rarityWeights: [
          { rarity: 'uncommon', weight: 65 },
          { rarity: 'rare', weight: 35 },
        ],
      },
    ],
    cardId: 'card_stone_sentinel',
    cardChance: 0.3,
  },
  'sewer-rat': {
    goldMin: 8,
    goldMax: 14,
    equipChance: 0.25,
    equipPool: [
      {
        defId: 'adaga_falcao',
        rarityWeights: [
          { rarity: 'common', weight: 80 },
          { rarity: 'uncommon', weight: 20 },
        ],
      },
      {
        defId: 'gibao_explorador',
        rarityWeights: [
          { rarity: 'common', weight: 80 },
          { rarity: 'uncommon', weight: 20 },
        ],
      },
    ],
    cardId: 'card_sewer_rat',
    cardChance: 0.22,
  },
  'sludge-slime': {
    goldMin: 11,
    goldMax: 18,
    equipChance: 0.28,
    equipPool: [
      {
        defId: 'manto_penhasco',
        rarityWeights: [
          { rarity: 'common', weight: 75 },
          { rarity: 'uncommon', weight: 25 },
        ],
      },
      {
        defId: 'escudo_calcario',
        rarityWeights: [
          { rarity: 'common', weight: 75 },
          { rarity: 'uncommon', weight: 25 },
        ],
      },
    ],
    cardId: 'card_sludge_slime',
    cardChance: 0.24,
  },
  'sewer-goblin': {
    goldMin: 14,
    goldMax: 22,
    equipChance: 0.34,
    equipPool: [
      {
        defId: 'sabre_vento',
        rarityWeights: [
          { rarity: 'common', weight: 65 },
          { rarity: 'uncommon', weight: 35 },
        ],
      },
      {
        defId: 'punho_bronze',
        rarityWeights: [
          { rarity: 'common', weight: 65 },
          { rarity: 'uncommon', weight: 35 },
        ],
      },
      {
        defId: 'arco_vento',
        rarityWeights: [
          { rarity: 'common', weight: 70 },
          { rarity: 'uncommon', weight: 30 },
        ],
      },
    ],
    cardId: 'card_sewer_goblin',
    cardChance: 0.26,
  },
  'rat-king': {
    goldMin: 42,
    goldMax: 65,
    equipChance: 0.85,
    equipPool: [
      {
        defId: 'clava_sol',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 40 },
          { rarity: 'epic', weight: 5 },
        ],
      },
      {
        defId: 'brigantina_ferro',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 40 },
          { rarity: 'epic', weight: 5 },
        ],
      },
      {
        defId: 'orbe_alquimico',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 40 },
          { rarity: 'epic', weight: 5 },
        ],
      },
    ],
    cardId: 'card_rat_king',
    cardChance: 0.5,
  },
};

export interface StageClearBonusConfig {
  baseGold: number;
  rankGold: Record<BattleRank, number>;
  sentinelCardChance: Record<BattleRank, number>;
}

export const STAGE_CLEAR_BONUS_BY_ID: Record<string, StageClearBonusConfig> = {
  // Esgoto da Capital de Baixo (Fases 1-6, Nvl 1 -> 5)
  'esgoto-1-grade': {
    baseGold: 35,
    rankGold: { S: 25, A: 15, B: 5 },
    sentinelCardChance: { S: 0.45, A: 0.2, B: 0 },
  },
  'esgoto-2-canal': {
    baseGold: 45,
    rankGold: { S: 30, A: 18, B: 8 },
    sentinelCardChance: { S: 0.5, A: 0.25, B: 0 },
  },
  'esgoto-3-comportas': {
    baseGold: 55,
    rankGold: { S: 38, A: 22, B: 10 },
    sentinelCardChance: { S: 0.55, A: 0.28, B: 0 },
  },
  'esgoto-4-passarela': {
    baseGold: 65,
    rankGold: { S: 45, A: 25, B: 12 },
    sentinelCardChance: { S: 0.6, A: 0.3, B: 0 },
  },
  'esgoto-5-cisterna': {
    baseGold: 78,
    rankGold: { S: 52, A: 30, B: 14 },
    sentinelCardChance: { S: 0.65, A: 0.35, B: 0 },
  },
  'esgoto-6-fosso-hidra': {
    baseGold: 110,
    rankGold: { S: 70, A: 40, B: 18 },
    sentinelCardChance: { S: 0.8, A: 0.45, B: 0 },
  },
  // Platôs de Juno (Fases 7-11, Nvl 5 -> 9)
  'cliff-of-harpies': {
    baseGold: 115,
    rankGold: { S: 70, A: 40, B: 18 },
    sentinelCardChance: { S: 0.75, A: 0.4, B: 0 },
  },
  'broken-wind-bridge': {
    baseGold: 135,
    rankGold: { S: 80, A: 45, B: 20 },
    sentinelCardChance: { S: 0.8, A: 0.45, B: 0 },
  },
  'shattered-sky-altar': {
    baseGold: 160,
    rankGold: { S: 95, A: 55, B: 24 },
    sentinelCardChance: { S: 0.85, A: 0.5, B: 0 },
  },
  'stage4-cidadela': {
    baseGold: 190,
    rankGold: { S: 115, A: 65, B: 28 },
    sentinelCardChance: { S: 0.9, A: 0.55, B: 0 },
  },
  'stage5-santuario': {
    baseGold: 240,
    rankGold: { S: 140, A: 80, B: 35 },
    sentinelCardChance: { S: 1.0, A: 0.65, B: 0 },
  },
};

export const DEFAULT_STAGE_CLEAR_BONUS: StageClearBonusConfig = {
  baseGold: 70,
  rankGold: { S: 45, A: 25, B: 10 },
  sentinelCardChance: { S: 0.65, A: 0.35, B: 0 },
};
