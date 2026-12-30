import type { EquipRarity, OwnedEquipment, SaveData } from '../types.ts';
import { HERO_BASE_CLASS, HERO_CLASSES, DEMO_EVOLUTION_LEVEL } from '../../data/classes.ts';
import { EQUIPMENT } from '../../data/equipment.ts';
import { CARDS } from '../../data/cards.ts';
import { INITIAL_HERO_SKILLS } from '../../data/skills.ts';
import { STAGES } from '../../data/stages.ts';
import { getBaseRoStatsForHero } from '../stats.ts';
import { FIRST_STAGE_ID, getDefaultEquippedSkills, persistSave, sanitizeHeroEquippedForClass } from './saveStore.ts';
import {
  MILESTONE_SKILL_POINTS,
  MILESTONE_STAT_POINTS,
  countMilestonesUpTo,
  isMilestoneLevel,
} from './milestonesAndCamp.ts';

/**
 * Sandbox helper: sets a hero's level cleanly, keeping Milestone AP (+6) and SP (+2) at Lv 3, 5, 7, 9...
 * If dropping below the hero's evolution level (5), resets class/skills back to Tier 1 base.
 */
export function setHeroLevel(save: SaveData, heroId: string, targetLevel: number): boolean {
  const hp = save.heroes[heroId];
  if (!hp) return false;
  const clamped = Math.max(1, Math.min(30, Math.floor(targetLevel)));
  if (clamped === hp.level) return true;

  if (clamped > hp.level) {
    const msDiff = countMilestonesUpTo(clamped) - countMilestonesUpTo(hp.level);
    hp.level = clamped;
    hp.xp = 0;
    hp.statPoints = (hp.statPoints ?? 0) + msDiff * MILESTONE_STAT_POINTS;
    hp.skillPoints = (hp.skillPoints ?? 0) + msDiff * MILESTONE_SKILL_POINTS;
  } else {
    const msTotal = countMilestonesUpTo(clamped);
    hp.level = clamped;
    hp.xp = 0;
    hp.roStats = getBaseRoStatsForHero(heroId);
    hp.statPoints = msTotal * MILESTONE_STAT_POINTS;
    hp.skillPoints = msTotal * MILESTONE_SKILL_POINTS;
    const keepClass = clamped >= DEMO_EVOLUTION_LEVEL && hp.classId && HERO_CLASSES[hp.classId]?.tier === 2;
    if (!keepClass) {
      hp.classId = HERO_BASE_CLASS[heroId];
      hp.skills = { ...INITIAL_HERO_SKILLS[heroId] };
      hp.equippedSkills = getDefaultEquippedSkills(heroId);
      sanitizeHeroEquippedForClass(save, heroId);
    }
  }
  persistSave(save);
  return true;
}

export function unlockAllStagesInSave(save: SaveData, stageIds: string[]): void {
  const set = new Set(save.unlockedStages ?? [FIRST_STAGE_ID]);
  for (const s of STAGES) set.add(s.id);
  for (const id of stageIds) {
    if (id && id.trim()) set.add(id);
  }
  save.unlockedStages = Array.from(set);
  persistSave(save);
}

export function grantSandboxGear(save: SaveData): void {
  save.gold = Math.max(save.gold, 2500);
  const pack: Array<{ defId: string; rarity: 'uncommon' | 'rare' }> = [
    { defId: 'lanca_aurora', rarity: 'rare' },
    { defId: 'montante_calcario', rarity: 'rare' },
    { defId: 'arco_vento', rarity: 'rare' },
    { defId: 'katar_carmesim', rarity: 'rare' },
    { defId: 'cajado_ancestral', rarity: 'rare' },
    { defId: 'punho_bronze', rarity: 'rare' },
    { defId: 'egide_solar', rarity: 'rare' },
    { defId: 'cota_alvorada', rarity: 'rare' },
    { defId: 'veste_oraculo', rarity: 'rare' },
    { defId: 'manto_penhasco', rarity: 'uncommon' },
  ];
  for (const item of pack) {
    const instanceId = `${item.defId}__${item.rarity}__sandbox`;
    if (!save.ownedEquipment.some((eq) => eq.instanceId === instanceId)) {
      save.ownedEquipment.push({ instanceId, defId: item.defId, rarity: item.rarity });
    }
  }
  if (!save.ownedCards) save.ownedCards = {};
  for (const cid of ['card_harpy_wind', 'card_harpy_claw', 'card_harpy_storm', 'card_stone_sentinel', 'card_harpy_queen']) {
    save.ownedCards[cid] = Math.max(save.ownedCards[cid] ?? 0, 3);
  }
  persistSave(save);
}

// ── LOJA & FERREIRO ─────────────────────────────────────────────────────────
export const SHOP_CARD_PRICES: Record<string, number> = {
  card_sewer_rat: 75,
  card_sludge_slime: 85,
  card_stone_sentinel: 95,
  card_sewer_goblin: 145,
  card_harpy_wind: 135,
  card_harpy_claw: 150,
  card_wind_strider: 210,
  card_harpy_storm: 225,
  card_iron_warden: 275,
  card_rat_king: 320,
  card_cloud_archmage: 325,
  card_golem_core: 420,
  card_harpy_queen: 460,
  card_ymir_echo: 620,
};

export const BLACKSMITH_UPGRADE_COST: Partial<Record<EquipRarity, { next: EquipRarity; cost: number }>> = {
  common: { next: 'uncommon', cost: 95 },
  uncommon: { next: 'rare', cost: 185 },
  rare: { next: 'epic', cost: 340 },
};

const FORGE_RARITY_RANK: Record<EquipRarity, number> = {
  common: 1,
  uncommon: 2,
  rare: 3,
  epic: 4,
};

export function getEquipmentPrice(defId: string, rarity: EquipRarity = 'common'): number {
  const def = EQUIPMENT[defId];
  const basePrice = Math.max(20, def?.price ?? 100);
  const mult = rarity === 'epic' ? 3.2 : rarity === 'rare' ? 2.2 : rarity === 'uncommon' ? 1.5 : 1;
  return Math.round(basePrice * mult);
}

export function getEquipmentUpgradeInfo(
  rarity: EquipRarity,
  maxRarity: EquipRarity = 'epic'
): { next: EquipRarity; cost: number } | null {
  const info = BLACKSMITH_UPGRADE_COST[rarity];
  if (!info) return null;
  if (FORGE_RARITY_RANK[info.next] > FORGE_RARITY_RANK[maxRarity]) return null;
  return info;
}

export function getShopEquipmentIds(): string[] {
  return Object.keys(EQUIPMENT);
}

export function getShopCardIds(): string[] {
  return Object.keys(CARDS).filter((id) => typeof SHOP_CARD_PRICES[id] === 'number');
}

export function buyEquipment(
  save: SaveData,
  defId: string,
  rarity: EquipRarity = 'common'
): { ok: boolean; item?: OwnedEquipment; cost?: number; reason?: string } {
  const def = EQUIPMENT[defId];
  if (!def) return { ok: false, reason: 'Item inválido.' };
  const cost = getEquipmentPrice(defId, rarity);
  if ((save.gold ?? 0) < cost) return { ok: false, cost, reason: 'Ouro insuficiente.' };

  const uniqueSuffix = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const item: OwnedEquipment = {
    instanceId: `${defId}__${rarity}__shop_${uniqueSuffix}`,
    defId,
    rarity,
  };
  save.gold -= cost;
  save.ownedEquipment.push(item);
  persistSave(save);
  return { ok: true, item, cost };
}

export function buyCard(
  save: SaveData,
  cardId: string,
  overridePrice?: number
): { ok: boolean; cost?: number; reason?: string } {
  const def = CARDS[cardId];
  const cost = typeof overridePrice === 'number' ? overridePrice : SHOP_CARD_PRICES[cardId];
  if (!def || typeof cost !== 'number') return { ok: false, reason: 'Carta inválida.' };
  if ((save.gold ?? 0) < cost) return { ok: false, cost, reason: 'Ouro insuficiente.' };

  save.gold -= cost;
  if (!save.ownedCards) save.ownedCards = {};
  save.ownedCards[cardId] = (save.ownedCards[cardId] ?? 0) + 1;
  persistSave(save);
  return { ok: true, cost };
}

export function upgradeEquipmentRarity(
  save: SaveData,
  instanceId: string,
  maxRarity: EquipRarity = 'epic'
): { ok: boolean; nextRarity?: EquipRarity; cost?: number; reason?: string } {
  const eq = save.ownedEquipment.find((e) => e.instanceId === instanceId);
  if (!eq) return { ok: false, reason: 'Equipamento não encontrado.' };
  const info = getEquipmentUpgradeInfo(eq.rarity, maxRarity);
  if (!info) return { ok: false, reason: 'Limite de forja deste ferreiro atingido.' };
  if ((save.gold ?? 0) < info.cost) return { ok: false, cost: info.cost, reason: 'Ouro insuficiente.' };

  save.gold -= info.cost;
  // Keep instanceId stable so equipped references remain intact
  eq.rarity = info.next;
  persistSave(save);
  return { ok: true, nextRarity: info.next, cost: info.cost };
}



