import type { EquipSlot, SaveData } from '../types.ts';
import { EQUIPMENT, canClassUseEquipment, resolveOwnedEquipmentRef } from '../../data/equipment.ts';
import { CARDS } from '../../data/cards.ts';
import { HERO_BASE_CLASS } from '../../data/classes.ts';
import { MAX_EQUIPPED_BOSS_CARDS, persistSave } from './saveStore.ts';

// ── EQUIPMENT MANAGEMENT ────────────────────────────────────────────────────
export function findEquipmentOwner(
  save: SaveData,
  instanceId: string
): { heroId: string; slot: EquipSlot } | null {
  for (const [hid, hp] of Object.entries(save.heroes)) {
    if (!hp.equipped) continue;
    for (const slot of ['mainHand', 'offHand', 'armor'] as EquipSlot[]) {
      if (hp.equipped[slot] === instanceId) {
        return { heroId: hid, slot };
      }
    }
  }
  return null;
}

export function equipItem(
  save: SaveData,
  heroId: string,
  instanceId: string,
  targetSlot?: EquipSlot
): { ok: boolean; reason?: string } {
  const hp = save.heroes[heroId];
  if (!hp) return { ok: false, reason: 'Herói não encontrado.' };

  const owned = save.ownedEquipment?.find((e) => e.instanceId === instanceId);
  if (!owned) return { ok: false, reason: 'Equipamento não encontrado no inventário.' };

  const def = EQUIPMENT[owned.defId];
  if (!def) return { ok: false, reason: 'Definição de equipamento inválida.' };

  const classId = hp.classId ?? HERO_BASE_CLASS[heroId];
  const resolvedSlot: EquipSlot =
    def.kind === 'armor'
      ? 'armor'
      : def.kind === 'shield'
      ? 'offHand'
      : def.kind === 'weapon2h'
      ? 'mainHand'
      : (targetSlot ?? 'mainHand');

  const compat = canClassUseEquipment(classId, def, targetSlot ?? resolvedSlot);
  if (!compat.ok) {
    return compat;
  }

  if (!hp.equipped) hp.equipped = { mainHand: null, offHand: null, armor: null };

  // Ensure a single equipment instance cannot remain in two places simultaneously
  const prevOwner = findEquipmentOwner(save, instanceId);
  if (prevOwner) {
    save.heroes[prevOwner.heroId].equipped[prevOwner.slot] = null;
  }

  // Enforce 2H weapon hand rules
  if (def.kind === 'weapon2h') {
    hp.equipped.mainHand = instanceId;
    hp.equipped.offHand = null;
  } else if (resolvedSlot === 'offHand') {
    const mainRef = resolveOwnedEquipmentRef(hp.equipped.mainHand, save.ownedEquipment);
    if (mainRef?.def.kind === 'weapon2h') {
      hp.equipped.mainHand = null;
    }
    hp.equipped.offHand = instanceId;
  } else {
    hp.equipped[resolvedSlot] = instanceId;
  }

  persistSave(save);
  return { ok: true };
}

export function unequipSlot(save: SaveData, heroId: string, slot: EquipSlot): boolean {
  const hp = save.heroes[heroId];
  if (!hp) return false;
  if (!hp.equipped) hp.equipped = { mainHand: null, offHand: null, armor: null };
  hp.equipped[slot] = null;
  persistSave(save);
  return true;
}

// ── CARD MANAGEMENT (3 SLOTS PER HERO, REPEATABLE STACKING) ─────────────────
export function getCardEquippedCount(
  save: SaveData,
  cardId: string,
  exclude?: { heroId: string; slotIndex: number }
): number {
  let count = 0;
  for (const [hid, hp] of Object.entries(save.heroes)) {
    const cards = hp.equippedCards ?? [];
    for (let i = 0; i < 3; i++) {
      if (exclude && exclude.heroId === hid && exclude.slotIndex === i) continue;
      if (cards[i] === cardId) count++;
    }
  }
  return count;
}

export function equipCard(
  save: SaveData,
  heroId: string,
  slotIndex: 0 | 1 | 2,
  cardId: string,
  options?: { allowTransfer?: boolean }
): { ok: boolean; reason?: string } {
  const hp = save.heroes[heroId];
  if (!hp) return { ok: false, reason: 'Herói não encontrado.' };
  if (slotIndex !== 0 && slotIndex !== 1 && slotIndex !== 2) {
    return { ok: false, reason: 'Slot de carta inválido.' };
  }
  if (!CARDS[cardId]) return { ok: false, reason: 'Carta desconhecida.' };

  if (!hp.equippedCards) hp.equippedCards = [null, null, null];

  const owned = save.ownedCards?.[cardId] ?? 0;
  if (owned <= 0) {
    return { ok: false, reason: 'Carta não disponível no inventário.' };
  }

  const isEpicCard = CARDS[cardId].rarity === 'epic';
  if (isEpicCard) {
    const otherEpicCount = hp.equippedCards.filter(
      (cid, idx) => idx !== slotIndex && cid && CARDS[cid]?.rarity === 'epic'
    ).length;
    if (otherEpicCount >= MAX_EQUIPPED_BOSS_CARDS) {
      return { ok: false, reason: 'Limite de 1 Carta de Boss (Épica) por herói atingido.' };
    }
  }

  const usedOther = getCardEquippedCount(save, cardId, { heroId, slotIndex });
  if (owned >= usedOther + 1) {
    hp.equippedCards[slotIndex] = cardId;
    persistSave(save);
    return { ok: true };
  }

  if (options?.allowTransfer) {
    for (const [otherId, otherHp] of Object.entries(save.heroes)) {
      if (otherId === heroId || !otherHp.equippedCards) continue;
      const idx = otherHp.equippedCards.indexOf(cardId);
      if (idx !== -1) {
        otherHp.equippedCards[idx] = null;
        hp.equippedCards[slotIndex] = cardId;
        persistSave(save);
        return { ok: true };
      }
    }
  }

  return { ok: false, reason: 'Todas as cópias desta carta já estão equipadas.' };
}

export function unequipCard(save: SaveData, heroId: string, slotIndex: 0 | 1 | 2): boolean {
  const hp = save.heroes[heroId];
  if (!hp) return false;
  if (slotIndex !== 0 && slotIndex !== 1 && slotIndex !== 2) return false;
  if (!hp.equippedCards) hp.equippedCards = [null, null, null];
  hp.equippedCards[slotIndex] = null;
  persistSave(save);
  return true;
}

