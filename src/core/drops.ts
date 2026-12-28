import type {
  BattleLoot,
  EquipRarity,
  OwnedEquipment,
  SaveData,
  SpriteId,
} from './types.ts';
import type { BattleRank } from './ranks.ts';
import {
  DEFAULT_STAGE_CLEAR_BONUS,
  ENEMY_DROP_TABLES,
  STAGE_CLEAR_BONUS_BY_ID,
} from '../data/drops.ts';

let equipSeq = 1;

export function createEmptyLoot(): BattleLoot {
  return {
    gold: 0,
    equipment: [],
    cards: [],
  };
}

export function cloneLoot(loot: BattleLoot): BattleLoot {
  return {
    gold: loot.gold,
    equipment: loot.equipment.map((e) => ({ ...e })),
    cards: [...loot.cards],
  };
}

export function createEquipmentInstance(
  defId: string,
  rarity: EquipRarity,
  existing?: OwnedEquipment[]
): OwnedEquipment {
  const taken = new Set((existing ?? []).map((e) => e.instanceId));
  let instanceId = `${defId}__${rarity}__${equipSeq++}`;
  while (taken.has(instanceId)) {
    instanceId = `${defId}__${rarity}__${equipSeq++}`;
  }
  return { instanceId, defId, rarity };
}

function pickWeightedRarity(
  weights: Array<{ rarity: EquipRarity; weight: number }>,
  rng: () => number
): EquipRarity {
  const total = weights.reduce((acc, w) => acc + Math.max(0, w.weight), 0);
  if (total <= 0) return 'common';
  let roll = rng() * total;
  for (const w of weights) {
    roll -= Math.max(0, w.weight);
    if (roll <= 0) return w.rarity;
  }
  return weights[weights.length - 1].rarity;
}

export function rollEnemyDrop(
  sprite: SpriteId,
  save?: SaveData,
  rng: () => number = Math.random,
  pendingEquipment: OwnedEquipment[] = []
): BattleLoot {
  const table = ENEMY_DROP_TABLES[sprite];
  if (!table) return createEmptyLoot();

  const span = Math.max(0, table.goldMax - table.goldMin);
  const gold = table.goldMin + Math.floor(rng() * (span + 1));

  const equipment: OwnedEquipment[] = [];
  if (table.equipPool.length > 0 && rng() < table.equipChance) {
    const idx = Math.min(table.equipPool.length - 1, Math.floor(rng() * table.equipPool.length));
    const entry = table.equipPool[idx];
    const rarity = pickWeightedRarity(entry.rarityWeights, rng);
    const existing = [...(save?.ownedEquipment ?? []), ...pendingEquipment];
    equipment.push(createEquipmentInstance(entry.defId, rarity, existing));
  }

  const cards: string[] = [];
  if (table.cardId && rng() < table.cardChance) {
    cards.push(table.cardId);
  }

  return { gold, equipment, cards };
}

export function rollStageClearBonus(
  stageId: string,
  rank: BattleRank,
  rng: () => number = Math.random
): BattleLoot {
  const cfg = STAGE_CLEAR_BONUS_BY_ID[stageId] ?? DEFAULT_STAGE_CLEAR_BONUS;
  const gold = cfg.baseGold + (cfg.rankGold[rank] ?? 0);
  const cards: string[] = [];
  const cardChance = cfg.sentinelCardChance[rank] ?? 0;
  if (cardChance > 0 && rng() < cardChance) {
    cards.push('card_stone_sentinel');
  }
  const bonusChance = cfg.bonusCardChance?.[rank] ?? 0;
  if (cfg.bonusCardId && bonusChance > 0 && rng() < bonusChance) {
    cards.push(cfg.bonusCardId);
  }
  return { gold, equipment: [], cards };
}

export function mergeLoot(target: BattleLoot, add: BattleLoot): BattleLoot {
  target.gold += Math.max(0, add.gold || 0);
  for (const eq of add.equipment) {
    target.equipment.push({ ...eq });
  }
  for (const cid of add.cards) {
    target.cards.push(cid);
  }
  return target;
}

export function applyBattleLootToSave(save: SaveData, loot: BattleLoot): void {
  save.gold = (save.gold ?? 0) + Math.max(0, Math.round(loot.gold || 0));
  if (!Array.isArray(save.ownedEquipment)) save.ownedEquipment = [];
  if (!save.ownedCards || typeof save.ownedCards !== 'object') save.ownedCards = {};

  for (const eq of loot.equipment) {
    if (!save.ownedEquipment.some((existing) => existing.instanceId === eq.instanceId)) {
      save.ownedEquipment.push({ ...eq });
    } else {
      save.ownedEquipment.push(createEquipmentInstance(eq.defId, eq.rarity, save.ownedEquipment));
    }
  }

  for (const cardId of loot.cards) {
    save.ownedCards[cardId] = (save.ownedCards[cardId] ?? 0) + 1;
  }
}
