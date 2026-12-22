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
};

export interface StageClearBonusConfig {
  baseGold: number;
  rankGold: Record<BattleRank, number>;
  sentinelCardChance: Record<BattleRank, number>;
}

export const STAGE_CLEAR_BONUS_BY_ID: Record<string, StageClearBonusConfig> = {
  'cliff-of-harpies': {
    baseGold: 60,
    rankGold: { S: 45, A: 25, B: 10 },
    sentinelCardChance: { S: 0.65, A: 0.35, B: 0 },
  },
  'broken-wind-bridge': {
    baseGold: 95,
    rankGold: { S: 60, A: 35, B: 15 },
    sentinelCardChance: { S: 0.75, A: 0.4, B: 0 },
  },
  'shattered-sky-altar': {
    baseGold: 140,
    rankGold: { S: 85, A: 45, B: 20 },
    sentinelCardChance: { S: 0.85, A: 0.5, B: 0 },
  },
  'stage4-cidadela': {
    baseGold: 165,
    rankGold: { S: 100, A: 55, B: 25 },
    sentinelCardChance: { S: 0.9, A: 0.55, B: 0 },
  },
  'stage5-santuario': {
    baseGold: 220,
    rankGold: { S: 130, A: 70, B: 30 },
    sentinelCardChance: { S: 1.0, A: 0.65, B: 0 },
  },
};

export const DEFAULT_STAGE_CLEAR_BONUS: StageClearBonusConfig = {
  baseGold: 70,
  rankGold: { S: 45, A: 25, B: 10 },
  sentinelCardChance: { S: 0.65, A: 0.35, B: 0 },
};
