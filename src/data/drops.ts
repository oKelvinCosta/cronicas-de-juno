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
    cardChance: 0.75,
  },
  'stone-golem': {
    goldMin: 28,
    goldMax: 44,
    equipChance: 0.58,
    equipPool: [
      {
        defId: 'montante_calcario',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 40 },
          { rarity: 'epic', weight: 5 },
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
          { rarity: 'uncommon', weight: 60 },
          { rarity: 'rare', weight: 40 },
        ],
      },
    ],
    cardId: 'card_golem_core',
    cardChance: 0.42,
  },
  'cloud-mage': {
    goldMin: 26,
    goldMax: 40,
    equipChance: 0.52,
    equipPool: [
      {
        defId: 'orbe_alquimico',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 45 },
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
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 45 },
        ],
      },
    ],
    cardId: 'card_cloud_archmage',
    cardChance: 0.4,
  },
  'shield-warden': {
    goldMin: 24,
    goldMax: 38,
    equipChance: 0.5,
    equipPool: [
      {
        defId: 'adaga_sombra',
        rarityWeights: [
          { rarity: 'uncommon', weight: 55 },
          { rarity: 'rare', weight: 45 },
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
          { rarity: 'uncommon', weight: 60 },
          { rarity: 'rare', weight: 40 },
        ],
      },
    ],
    cardId: 'card_iron_warden',
    cardChance: 0.38,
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
    cardChance: 0.25,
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
    cardChance: 0.28,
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
    cardChance: 0.3,
  },
  'rat-king': {
    goldMin: 48,
    goldMax: 72,
    equipChance: 0.9,
    equipPool: [
      {
        defId: 'clava_sol',
        rarityWeights: [
          { rarity: 'uncommon', weight: 45 },
          { rarity: 'rare', weight: 45 },
          { rarity: 'epic', weight: 10 },
        ],
      },
      {
        defId: 'brigantina_ferro',
        rarityWeights: [
          { rarity: 'uncommon', weight: 45 },
          { rarity: 'rare', weight: 45 },
          { rarity: 'epic', weight: 10 },
        ],
      },
      {
        defId: 'orbe_alquimico',
        rarityWeights: [
          { rarity: 'uncommon', weight: 45 },
          { rarity: 'rare', weight: 45 },
          { rarity: 'epic', weight: 10 },
        ],
      },
    ],
    cardId: 'card_rat_king',
    cardChance: 0.78,
  },
};

export interface StageClearBonusConfig {
  baseGold: number;
  rankGold: Record<BattleRank, number>;
  sentinelCardChance: Record<BattleRank, number>;
  bonusCardId?: string;
  bonusCardChance?: Record<BattleRank, number>;
}

export const STAGE_CLEAR_BONUS_BY_ID: Record<string, StageClearBonusConfig> = {
  // Esgoto da Capital de Baixo (Fases 1-6, Nvl 1 -> 5)
  'esgoto-1-grade': {
    baseGold: 40,
    rankGold: { S: 25, A: 15, B: 8 },
    sentinelCardChance: { S: 0.5, A: 0.25, B: 0 },
  },
  'esgoto-2-canal': {
    baseGold: 52,
    rankGold: { S: 32, A: 18, B: 10 },
    sentinelCardChance: { S: 0.55, A: 0.3, B: 0 },
  },
  'esgoto-3-comportas': {
    baseGold: 68,
    rankGold: { S: 42, A: 24, B: 12 },
    sentinelCardChance: { S: 0.6, A: 0.32, B: 0 },
    bonusCardId: 'card_sewer_goblin',
    bonusCardChance: { S: 0.7, A: 0.4, B: 0.2 },
  },
  'esgoto-4-passarela': {
    baseGold: 78,
    rankGold: { S: 48, A: 28, B: 14 },
    sentinelCardChance: { S: 0.62, A: 0.35, B: 0 },
    bonusCardId: 'card_wind_strider',
    bonusCardChance: { S: 0.65, A: 0.35, B: 0.15 },
  },
  'esgoto-5-cisterna': {
    baseGold: 92,
    rankGold: { S: 58, A: 32, B: 16 },
    sentinelCardChance: { S: 0.68, A: 0.38, B: 0 },
  },
  'esgoto-6-fosso-hidra': {
    baseGold: 135,
    rankGold: { S: 85, A: 48, B: 22 },
    sentinelCardChance: { S: 0.85, A: 0.5, B: 0 },
    bonusCardId: 'card_rat_king',
    bonusCardChance: { S: 1.0, A: 0.65, B: 0.35 },
  },
  // Platôs de Juno (Fases 7-11, Nvl 5 -> 9)
  'cliff-of-harpies': {
    baseGold: 130,
    rankGold: { S: 80, A: 45, B: 20 },
    sentinelCardChance: { S: 0.75, A: 0.42, B: 0 },
  },
  'broken-wind-bridge': {
    baseGold: 155,
    rankGold: { S: 95, A: 52, B: 24 },
    sentinelCardChance: { S: 0.8, A: 0.45, B: 0 },
    bonusCardId: 'card_wind_strider',
    bonusCardChance: { S: 0.8, A: 0.45, B: 0.2 },
  },
  'shattered-sky-altar': {
    baseGold: 185,
    rankGold: { S: 110, A: 62, B: 28 },
    sentinelCardChance: { S: 0.85, A: 0.5, B: 0 },
    bonusCardId: 'card_cloud_archmage',
    bonusCardChance: { S: 0.9, A: 0.55, B: 0.25 },
  },
  'stage4-cidadela': {
    baseGold: 220,
    rankGold: { S: 130, A: 75, B: 32 },
    sentinelCardChance: { S: 0.9, A: 0.55, B: 0 },
    bonusCardId: 'card_golem_core',
    bonusCardChance: { S: 0.85, A: 0.5, B: 0.25 },
  },
  'stage5-santuario': {
    baseGold: 290,
    rankGold: { S: 165, A: 95, B: 45 },
    sentinelCardChance: { S: 1.0, A: 0.65, B: 0 },
    bonusCardId: 'card_ymir_echo',
    bonusCardChance: { S: 1.0, A: 0.75, B: 0.4 },
  },
};

export const DEFAULT_STAGE_CLEAR_BONUS: StageClearBonusConfig = {
  baseGold: 70,
  rankGold: { S: 45, A: 25, B: 10 },
  sentinelCardChance: { S: 0.65, A: 0.35, B: 0 },
};
