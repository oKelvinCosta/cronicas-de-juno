import type { EquipRarity, RegionId, SaveData } from '../core/types.ts';

export interface ShopEquipmentListing {
  defId: string;
  rarity: EquipRarity;
}

export interface ShopCardListing {
  cardId: string;
  price: number;
}

export interface ShopOutpostDef {
  id: string;
  tier: 1 | 2 | 3;
  regionId: RegionId;
  name: string;
  shortName: string;
  npcName: string;
  npcRole: string;
  npcPortrait: string;
  greeting: string;
  mapX: number;
  mapY: number;
  /** Phase that must be completed to unlock this outpost on the map */
  unlockAfterStageId: string;
  /** Any subsequent stage also implies this outpost should be unlocked */
  fallbackCompletedStageIds?: string[];
  /** Highest rarity this outpost's blacksmith can forge an item up to */
  maxForgeRarity: EquipRarity;
  equipment: ShopEquipmentListing[];
  cards: ShopCardListing[];
}

export const RARITY_ORDER: Record<EquipRarity, number> = {
  common: 1,
  uncommon: 2,
  rare: 3,
  epic: 4,
};

export const SHOP_OUTPOSTS: ShopOutpostDef[] = [
  {
    id: 'shop-esgoto-1',
    tier: 1,
    regionId: 'esgoto',
    name: 'Empório dos Dutos',
    shortName: 'Entreposto I',
    npcName: 'Mestre Varo',
    npcRole: 'Mercador dos Canais',
    npcPortrait: './assets/portraits/npc-varo.webp',
    greeting:
      'Sobreviveram às comportas? Aqui embaixo ninguém paga barato, mas tenho aço seco, cartas dos túneis e forja até Raro.',
    mapX: 44.5,
    mapY: 29,
    unlockAfterStageId: 'esgoto-3-comportas',
    fallbackCompletedStageIds: ['esgoto-4-passarela', 'esgoto-5-cisterna', 'esgoto-6-fosso-hidra', 'cliff-of-harpies'],
    maxForgeRarity: 'rare',
    equipment: [
      { defId: 'espada_curta', rarity: 'common' },
      { defId: 'adaga_sombra', rarity: 'common' },
      { defId: 'orbe_alquimico', rarity: 'common' },
      { defId: 'cetro_juno', rarity: 'common' },
      { defId: 'arco_caca', rarity: 'common' },
      { defId: 'broquel_recruta', rarity: 'common' },
      { defId: 'brigantina_ferro', rarity: 'common' },
      { defId: 'gibao_explorador', rarity: 'common' },
      { defId: 'tunica_novica', rarity: 'common' },
      { defId: 'sabre_vento', rarity: 'uncommon' },
      { defId: 'adaga_falcao', rarity: 'uncommon' },
      { defId: 'escudo_calcario', rarity: 'uncommon' },
      { defId: 'cajado_brasas', rarity: 'uncommon' },
    ],
    cards: [
      { cardId: 'card_sewer_rat', price: 75 },
      { cardId: 'card_sludge_slime', price: 85 },
      { cardId: 'card_stone_sentinel', price: 95 },
      { cardId: 'card_sewer_goblin', price: 145 },
    ],
  },
  {
    id: 'shop-esgoto-2',
    tier: 2,
    regionId: 'esgoto',
    name: 'Bigorna Cinza',
    shortName: 'Entreposto II',
    npcName: 'Ferreira Bruna',
    npcRole: 'Mestre da Forja Subterrânea',
    npcPortrait: './assets/portraits/npc-bruna.webp',
    greeting:
      'O Rei dos Esgotos caiu? Então vocês vão precisar de ferro de verdade para subir a Juno. Tragam ouro — eu forjo até Épico!',
    mapX: 91.5,
    mapY: 31,
    unlockAfterStageId: 'esgoto-6-fosso-hidra',
    fallbackCompletedStageIds: ['cliff-of-harpies', 'broken-wind-bridge', 'shattered-sky-altar'],
    maxForgeRarity: 'epic',
    equipment: [
      { defId: 'sabre_vento', rarity: 'rare' },
      { defId: 'adaga_falcao', rarity: 'rare' },
      { defId: 'punho_bronze', rarity: 'uncommon' },
      { defId: 'clava_sol', rarity: 'uncommon' },
      { defId: 'arco_vento', rarity: 'uncommon' },
      { defId: 'montante_calcario', rarity: 'uncommon' },
      { defId: 'cajado_brasas', rarity: 'rare' },
      { defId: 'escudo_calcario', rarity: 'rare' },
      { defId: 'cota_alvorada', rarity: 'uncommon' },
      { defId: 'manto_penhasco', rarity: 'uncommon' },
      { defId: 'veste_oraculo', rarity: 'uncommon' },
    ],
    cards: [
      { cardId: 'card_harpy_wind', price: 135 },
      { cardId: 'card_harpy_claw', price: 150 },
      { cardId: 'card_wind_strider', price: 210 },
      { cardId: 'card_iron_warden', price: 275 },
      { cardId: 'card_rat_king', price: 320 },
    ],
  },
  {
    id: 'shop-juno-1',
    tier: 3,
    regionId: 'juno',
    name: 'Oráculo das Alturas',
    shortName: 'Entreposto III',
    npcName: 'Alden',
    npcRole: 'Relicário Celeste',
    npcPortrait: './assets/portraits/npc-alden.webp',
    greeting:
      'As nuvens de Juno cobram um preço alto. Minhas relíquias e cartas de chefes concedem poder digno do Disco Solar.',
    mapX: 65.5,
    mapY: 41,
    unlockAfterStageId: 'shattered-sky-altar',
    fallbackCompletedStageIds: ['stage4-cidadela', 'stage5-santuario'],
    maxForgeRarity: 'epic',
    equipment: [
      { defId: 'katar_carmesim', rarity: 'rare' },
      { defId: 'clava_sol', rarity: 'rare' },
      { defId: 'punho_bronze', rarity: 'rare' },
      { defId: 'arco_vento', rarity: 'rare' },
      { defId: 'lanca_aurora', rarity: 'rare' },
      { defId: 'montante_calcario', rarity: 'epic' },
      { defId: 'cajado_ancestral', rarity: 'rare' },
      { defId: 'egide_solar', rarity: 'rare' },
      { defId: 'cota_alvorada', rarity: 'epic' },
      { defId: 'manto_penhasco', rarity: 'rare' },
      { defId: 'veste_oraculo', rarity: 'epic' },
    ],
    cards: [
      { cardId: 'card_harpy_storm', price: 225 },
      { cardId: 'card_cloud_archmage', price: 325 },
      { cardId: 'card_golem_core', price: 420 },
      { cardId: 'card_harpy_queen', price: 460 },
      { cardId: 'card_ymir_echo', price: 620 },
    ],
  },
];

export const SHOP_OUTPOST_BY_ID: Record<string, ShopOutpostDef> = Object.fromEntries(
  SHOP_OUTPOSTS.map((o) => [o.id, o])
);

export function getShopOutpost(id?: string | null): ShopOutpostDef | undefined {
  if (!id) return undefined;
  return SHOP_OUTPOST_BY_ID[id];
}

export function isShopOutpostUnlocked(save: SaveData, outpost: ShopOutpostDef): boolean {
  const done = new Set(save.completedStages ?? []);
  if (done.has(outpost.unlockAfterStageId)) return true;
  if (outpost.fallbackCompletedStageIds?.some((sid) => done.has(sid))) return true;
  return false;
}

export function getUnlockedShopOutposts(save: SaveData): ShopOutpostDef[] {
  return SHOP_OUTPOSTS.filter((o) => isShopOutpostUnlocked(save, o));
}

/** Returns the highest unlocked outpost, or Entreposto I as fallback when opened via Hub menu early. */
export function getDefaultShopOutpost(save: SaveData): ShopOutpostDef {
  const unlocked = getUnlockedShopOutposts(save);
  if (unlocked.length > 0) return unlocked[unlocked.length - 1];
  return SHOP_OUTPOSTS[0];
}
