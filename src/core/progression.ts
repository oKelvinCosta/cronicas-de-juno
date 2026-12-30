import type {
  DeploymentEntry,
  EquipRarity,
  EquipSlot,
  HeroAIRole,
  HeroClassId,
  HeroEquipmentSlots,
  HeroProgress,
  OwnedEquipment,
  RoAttrKey,
  RoStats,
  SaveData,
  StageDef,
} from './types.ts';
import { INITIAL_HERO_SKILLS, SKILLS } from '../data/skills.ts';
import {
  DEMO_EVOLUTION_LEVEL,
  HERO_BASE_CLASS,
  HERO_CLASSES,
  RECOMMENDED_EVOLUTION_LEVEL,
} from '../data/classes.ts';
import {
  EQUIPMENT,
  canClassDualWield,
  canClassUseEquipment,
  resolveOwnedEquipmentRef,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import { STAGES } from '../data/stages.ts';
import { RO_ATTR_KEYS, getBaseRoStatsForHero } from './stats.ts';

export { DEMO_EVOLUTION_LEVEL, RECOMMENDED_EVOLUTION_LEVEL, canClassDualWield };

export const SAVE_KEY = 'cronicas-de-juno-save-v1';
export const SANDBOX_SAVE_KEY = 'cronicas-de-juno-save-sandbox-v1';
let activeSaveKey: string = SAVE_KEY;

export function isSandboxMode(): boolean {
  return activeSaveKey === SANDBOX_SAVE_KEY;
}

export function setSandboxMode(enabled: boolean): void {
  activeSaveKey = enabled ? SANDBOX_SAVE_KEY : SAVE_KEY;
}

export const MAX_SKILL_LEVEL = 3;
export const MAX_EQUIPPED_SKILLS = 5;
export const MAX_EQUIPPED_PASSIVES = 1;
export const MAX_EQUIPPED_BOSS_CARDS = 1;
export const STARTING_STAT_POINTS = 0;
export const STAT_POINTS_PER_LEVEL = 3;
export const STARTING_GOLD = 150;
export const PAID_CAMP_COST = 60;
export const FIRST_STAGE_ID = 'esgoto-1-grade';

export const DEFAULT_HERO_AI_ROLES: Record<string, HeroAIRole> = {
  h1: 'guardian',
  h2: 'tactical',
  h3: 'support',
  h4: 'aggressive',
  h5: 'tactical',
  h6: 'guardian',
};

const VALID_AI_ROLES = new Set<HeroAIRole>(['aggressive', 'tactical', 'guardian', 'support']);

const STARTER_EQUIP_BY_HERO: Record<string, HeroEquipmentSlots> = {
  h1: {
    mainHand: 'espada_curta__common__h1',
    offHand: 'broquel_recruta__common__h1',
    armor: 'brigantina_ferro__common__h1',
  },
  h2: {
    mainHand: 'arco_caca__common__h2',
    offHand: null,
    armor: 'gibao_explorador__common__h2',
  },
  h3: {
    mainHand: 'cetro_juno__common__h3',
    offHand: null,
    armor: 'tunica_novica__common__h3',
  },
  h4: {
    mainHand: 'adaga_sombra__common__h4',
    offHand: 'adaga_falcao__common__h4_off',
    armor: 'gibao_explorador__common__h4',
  },
  h5: {
    mainHand: 'cajado_brasas__common__h5',
    offHand: null,
    armor: 'tunica_novica__common__h5',
  },
  h6: {
    mainHand: 'espada_curta__common__h6',
    offHand: 'broquel_recruta__common__h6',
    armor: 'brigantina_ferro__common__h6',
  },
};

function createStarterOwnedEquipment(): OwnedEquipment[] {
  return [
    { instanceId: 'espada_curta__common__h1', defId: 'espada_curta', rarity: 'common' },
    { instanceId: 'broquel_recruta__common__h1', defId: 'broquel_recruta', rarity: 'common' },
    { instanceId: 'brigantina_ferro__common__h1', defId: 'brigantina_ferro', rarity: 'common' },
    { instanceId: 'arco_caca__common__h2', defId: 'arco_caca', rarity: 'common' },
    { instanceId: 'gibao_explorador__common__h2', defId: 'gibao_explorador', rarity: 'common' },
    { instanceId: 'cetro_juno__common__h3', defId: 'cetro_juno', rarity: 'common' },
    { instanceId: 'tunica_novica__common__h3', defId: 'tunica_novica', rarity: 'common' },
    { instanceId: 'adaga_sombra__common__h4', defId: 'adaga_sombra', rarity: 'common' },
    { instanceId: 'adaga_falcao__common__h4_off', defId: 'adaga_falcao', rarity: 'common' },
    { instanceId: 'gibao_explorador__common__h4', defId: 'gibao_explorador', rarity: 'common' },
    { instanceId: 'cajado_brasas__common__h5', defId: 'cajado_brasas', rarity: 'common' },
    { instanceId: 'tunica_novica__common__h5', defId: 'tunica_novica', rarity: 'common' },
    { instanceId: 'espada_curta__common__h6', defId: 'espada_curta', rarity: 'common' },
    { instanceId: 'broquel_recruta__common__h6', defId: 'broquel_recruta', rarity: 'common' },
    { instanceId: 'brigantina_ferro__common__h6', defId: 'brigantina_ferro', rarity: 'common' },
    // 3 extra items in the chest to test equipping & dual wield right away!
    { instanceId: 'sabre_vento__uncommon__chest1', defId: 'sabre_vento', rarity: 'uncommon' },
    { instanceId: 'escudo_calcario__common__chest2', defId: 'escudo_calcario', rarity: 'common' },
    { instanceId: 'manto_penhasco__uncommon__chest3', defId: 'manto_penhasco', rarity: 'uncommon' },
  ];
}

export function xpForNextLevel(level: number): number {
  return 100 + Math.max(0, level - 1) * 40;
}

function getDefaultEquippedSkills(heroId: string): string[] {
  const init = INITIAL_HERO_SKILLS[heroId] ?? {};
  const out: string[] = [];
  let passives = 0;
  for (const [sid, lvl] of Object.entries(init)) {
    if (lvl < 1 || !SKILLS[sid]) continue;
    if (SKILLS[sid].isPassive) {
      if (passives >= MAX_EQUIPPED_PASSIVES) continue;
      passives++;
    }
    out.push(sid);
    if (out.length >= MAX_EQUIPPED_SKILLS) break;
  }
  return out;
}

export function createDefaultSave(): SaveData {
  const heroes: Record<string, HeroProgress> = {};
  for (const heroId of Object.keys(INITIAL_HERO_SKILLS)) {
    const eq = STARTER_EQUIP_BY_HERO[heroId] ?? { mainHand: null, offHand: null, armor: null };
    heroes[heroId] = {
      level: 1,
      xp: 0,
      statPoints: STARTING_STAT_POINTS,
      roStats: getBaseRoStatsForHero(heroId),
      skillPoints: 0,
      skills: { ...INITIAL_HERO_SKILLS[heroId] },
      equippedSkills: getDefaultEquippedSkills(heroId),
      equipped: { ...eq },
      equippedCards: [null, null, null],
      aiRole: DEFAULT_HERO_AI_ROLES[heroId] ?? 'tactical',
      classId: HERO_BASE_CLASS[heroId],
    };
  }
  return {
    version: 1,
    gold: STARTING_GOLD,
    unlockedStages: [FIRST_STAGE_ID],
    completedStages: [],
    bestRanks: {},
    ownedEquipment: createStarterOwnedEquipment(),
    ownedCards: {
      card_stone_sentinel: 1,
      card_harpy_wind: 1,
    },
    heroes,
    campOpen: false,
  };
}

export function cloneSave(save: SaveData): SaveData {
  const heroes: Record<string, HeroProgress> = {};
  for (const [id, hp] of Object.entries(save.heroes)) {
    heroes[id] = {
      level: hp.level,
      xp: hp.xp,
      statPoints: hp.statPoints ?? 0,
      roStats: { ...(hp.roStats ?? getBaseRoStatsForHero(id)) },
      skillPoints: hp.skillPoints,
      skills: { ...hp.skills },
      equippedSkills: [...(hp.equippedSkills ?? getDefaultEquippedSkills(id))],
      equipped: {
        mainHand: hp.equipped?.mainHand ?? null,
        offHand: hp.equipped?.offHand ?? null,
        armor: hp.equipped?.armor ?? null,
      },
      equippedCards: [
        hp.equippedCards?.[0] ?? null,
        hp.equippedCards?.[1] ?? null,
        hp.equippedCards?.[2] ?? null,
      ],
      aiRole: hp.aiRole ?? DEFAULT_HERO_AI_ROLES[id] ?? 'tactical',
      classId: hp.classId ?? HERO_BASE_CLASS[id],
    };
  }
  return {
    version: save.version,
    gold: save.gold ?? STARTING_GOLD,
    unlockedStages: [...(save.unlockedStages ?? [FIRST_STAGE_ID])],
    completedStages: [...save.completedStages],
    bestRanks: { ...(save.bestRanks ?? {}) },
    ownedEquipment: (save.ownedEquipment ?? []).map((e) => ({ ...e })),
    ownedCards: { ...(save.ownedCards ?? {}) },
    heroes,
    ...(Array.isArray(save.lastDeployment)
      ? { lastDeployment: save.lastDeployment.map((d) => ({ ...d })) }
      : {}),
    ...(Array.isArray(save.seenIntros) ? { seenIntros: [...save.seenIntros] } : {}),
    ...(Array.isArray(save.seenOutros) ? { seenOutros: [...save.seenOutros] } : {}),
    ...(typeof save.seenPrologue === 'boolean' ? { seenPrologue: save.seenPrologue } : {}),
    ...(save.demoEnding ? { demoEnding: save.demoEnding } : {}),
    ...(Array.isArray(save.unlockedEndings) ? { unlockedEndings: [...save.unlockedEndings] } : {}),
    ...(save.moralChoices ? { moralChoices: { ...save.moralChoices } } : {}),
    ...(typeof save.bestTowerFloor === 'number' && save.bestTowerFloor > 0
      ? { bestTowerFloor: Math.floor(save.bestTowerFloor) }
      : {}),
    ...(typeof save.campOpen === 'boolean' ? { campOpen: save.campOpen } : {}),
  };
}

function sanitizeHeroEquippedForClass(save: SaveData, heroId: string): void {
  const hp = save.heroes[heroId];
  if (!hp) return;
  const classId = hp.classId ?? HERO_BASE_CLASS[heroId];
  if (!hp.equipped) hp.equipped = { mainHand: null, offHand: null, armor: null };

  const slots: EquipSlot[] = ['mainHand', 'offHand', 'armor'];
  for (const slot of slots) {
    const id = hp.equipped[slot];
    if (!id) continue;
    const ref = resolveOwnedEquipmentRef(id, save.ownedEquipment);
    if (!ref || !canClassUseEquipment(classId, ref.def, slot).ok) {
      hp.equipped[slot] = null;
    }
  }

  // Enforce 2H weapon exclusivity if both slots somehow got populated
  const mainRef = resolveOwnedEquipmentRef(hp.equipped.mainHand, save.ownedEquipment);
  if (mainRef?.def.kind === 'weapon2h') {
    hp.equipped.offHand = null;
  }
}

export function loadSave(): SaveData {
  try {
    if (typeof localStorage === 'undefined') return createDefaultSave();
    const raw = localStorage.getItem(activeSaveKey);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    if (!parsed || parsed.version !== 1 || !parsed.heroes) return createDefaultSave();
    const base = createDefaultSave();

    if (typeof parsed.gold === 'number' && Number.isFinite(parsed.gold)) {
      base.gold = Math.max(0, Math.floor(parsed.gold));
    }

    if (Array.isArray(parsed.ownedEquipment)) {
      const validOwned = parsed.ownedEquipment.filter(
        (e): e is OwnedEquipment =>
          Boolean(
            e &&
              typeof e.instanceId === 'string' &&
              typeof e.defId === 'string' &&
              EQUIPMENT[e.defId] &&
              (e.rarity === 'common' || e.rarity === 'uncommon' || e.rarity === 'rare' || e.rarity === 'epic')
          )
      );
      if (validOwned.length > 0) base.ownedEquipment = validOwned.map((e) => ({ ...e }));
      // Ensure starter gear exists for any newly added heroes (e.g. h4, h5) during save migration
      for (const defOwned of createStarterOwnedEquipment()) {
        if (
          (defOwned.instanceId.endsWith('__h4') ||
            defOwned.instanceId.endsWith('__h4_off') ||
            defOwned.instanceId.endsWith('__h5') ||
            defOwned.instanceId.endsWith('__h6')) &&
          !base.ownedEquipment.some((e) => e.instanceId === defOwned.instanceId)
        ) {
          base.ownedEquipment.push(defOwned);
        }
      }
    }

    if (parsed.ownedCards && typeof parsed.ownedCards === 'object') {
      base.ownedCards = {};
      for (const [cid, qty] of Object.entries(parsed.ownedCards)) {
        if (CARDS[cid] && typeof qty === 'number' && qty > 0) {
          base.ownedCards[cid] = Math.floor(qty);
        }
      }
    }

    for (const heroId of Object.keys(base.heroes)) {
      const saved = parsed.heroes[heroId];
      if (!saved) continue;
      const baseRo = getBaseRoStatsForHero(heroId);
      const savedRo: RoStats = { ...baseRo };
      if (saved.roStats && typeof saved.roStats === 'object') {
        for (const k of RO_ATTR_KEYS) {
          const v = saved.roStats[k];
          if (typeof v === 'number' && Number.isFinite(v)) {
            savedRo[k] = Math.max(baseRo[k], Math.floor(v));
          }
        }
      }

      const nextSkills = { ...base.heroes[heroId].skills };
      if (saved.skills && typeof saved.skills === 'object') {
        for (const [skId, lvl] of Object.entries(saved.skills)) {
          if (typeof lvl === 'number') {
            if (skId === 'bomba_fumaca') {
              if (lvl > 0) nextSkills['troca_sombria'] = Math.max(nextSkills['troca_sombria'] ?? 0, Math.min(MAX_SKILL_LEVEL, Math.floor(lvl)));
              continue;
            }
            nextSkills[skId] = Math.max(0, Math.min(MAX_SKILL_LEVEL, Math.floor(lvl)));
          }
        }
      }

      const fallbackEquippedSkills: string[] = [];
      let fbPassives = 0;
      for (const [sid, lvl] of Object.entries(nextSkills)) {
        if (lvl < 1 || !SKILLS[sid] || SKILLS[sid].isUltimate) continue;
        if (SKILLS[sid].isPassive) {
          if (fbPassives >= MAX_EQUIPPED_PASSIVES) continue;
          fbPassives++;
        }
        fallbackEquippedSkills.push(sid);
        if (fallbackEquippedSkills.length >= MAX_EQUIPPED_SKILLS) break;
      }

      const rawSavedEquipped = Array.isArray(saved.equippedSkills)
        ? Array.from(
            new Set(
              saved.equippedSkills
                .map((sid) => (sid === 'bomba_fumaca' ? 'troca_sombria' : sid))
                .filter(
                  (sid) =>
                    typeof sid === 'string' &&
                    Boolean(SKILLS[sid]) &&
                    !SKILLS[sid].isUltimate &&
                    (nextSkills[sid] ?? 0) >= 1
                )
            )
          )
        : fallbackEquippedSkills;

      const savedEquippedSkills: string[] = [];
      let savedPassives = 0;
      for (const sid of rawSavedEquipped) {
        if (SKILLS[sid]?.isPassive) {
          if (savedPassives >= MAX_EQUIPPED_PASSIVES) continue;
          savedPassives++;
        }
        savedEquippedSkills.push(sid);
        if (savedEquippedSkills.length >= MAX_EQUIPPED_SKILLS) break;
      }

      const equipped: HeroEquipmentSlots = saved.equipped
        ? {
            mainHand: typeof saved.equipped.mainHand === 'string' ? saved.equipped.mainHand : null,
            offHand: typeof saved.equipped.offHand === 'string' ? saved.equipped.offHand : null,
            armor: typeof saved.equipped.armor === 'string' ? saved.equipped.armor : null,
          }
        : { ...base.heroes[heroId].equipped };

      const equippedCards: [string | null, string | null, string | null] = Array.isArray(saved.equippedCards)
        ? [
            typeof saved.equippedCards[0] === 'string' && CARDS[saved.equippedCards[0]]
              ? saved.equippedCards[0]
              : null,
            typeof saved.equippedCards[1] === 'string' && CARDS[saved.equippedCards[1]]
              ? saved.equippedCards[1]
              : null,
            typeof saved.equippedCards[2] === 'string' && CARDS[saved.equippedCards[2]]
              ? saved.equippedCards[2]
              : null,
          ]
        : [null, null, null];

      base.heroes[heroId] = {
        level: Math.max(1, Math.floor(saved.level || 1)),
        xp: Math.max(0, Math.floor(saved.xp || 0)),
        statPoints:
          typeof saved.statPoints === 'number' && Number.isFinite(saved.statPoints)
            ? Math.max(0, Math.floor(saved.statPoints))
            : STARTING_STAT_POINTS + Math.max(0, Math.floor(saved.level || 1) - 1) * STAT_POINTS_PER_LEVEL,
        roStats: savedRo,
        skillPoints: Math.max(0, Math.floor(saved.skillPoints || 0)),
        skills: nextSkills,
        equippedSkills: savedEquippedSkills,
        equipped,
        equippedCards,
        aiRole:
          saved.aiRole && VALID_AI_ROLES.has(saved.aiRole)
            ? saved.aiRole
            : (DEFAULT_HERO_AI_ROLES[heroId] ?? 'tactical'),
        classId:
          saved.classId && HERO_CLASSES[saved.classId]?.heroId === heroId
            ? saved.classId
            : HERO_BASE_CLASS[heroId],
      };

      sanitizeHeroEquippedForClass(base, heroId);
    }

    base.completedStages = Array.isArray(parsed.completedStages) ? [...parsed.completedStages] : [];
    base.bestRanks = parsed.bestRanks && typeof parsed.bestRanks === 'object' ? { ...parsed.bestRanks } : {};

    const unlocked = new Set<string>([FIRST_STAGE_ID]);
    if (Array.isArray(parsed.unlockedStages)) {
      for (const sid of parsed.unlockedStages) {
        if (typeof sid === 'string' && sid.trim()) unlocked.add(sid);
      }
    }
    for (const doneId of base.completedStages) {
      unlocked.add(doneId);
      const idx = STAGES.findIndex((s) => s.id === doneId);
      if (idx >= 0 && idx + 1 < STAGES.length) {
        unlocked.add(STAGES[idx + 1].id);
      }
    }
    base.unlockedStages = Array.from(unlocked);

    if (Array.isArray(parsed.lastDeployment)) {
      const validDep = parsed.lastDeployment.filter(
        (d): d is DeploymentEntry =>
          Boolean(
            d &&
              typeof d.heroId === 'string' &&
              base.heroes[d.heroId] &&
              typeof d.x === 'number' &&
              Number.isFinite(d.x) &&
              typeof d.y === 'number' &&
              Number.isFinite(d.y)
          )
      );
      if (validDep.length > 0) {
        base.lastDeployment = validDep.map((d) => ({
          heroId: d.heroId,
          x: Math.floor(d.x),
          y: Math.floor(d.y),
          ...(typeof d.layerId === 'string' && d.layerId ? { layerId: d.layerId } : {}),
        }));
      }
    }

    if (Array.isArray(parsed.seenIntros)) {
      base.seenIntros = parsed.seenIntros.filter((s): s is string => typeof s === 'string' && s.trim().length > 0);
    }
    if (Array.isArray(parsed.seenOutros)) {
      base.seenOutros = parsed.seenOutros.filter((s): s is string => typeof s === 'string' && s.trim().length > 0);
    }
    if (typeof parsed.seenPrologue === 'boolean') {
      base.seenPrologue = parsed.seenPrologue;
    }
    if (parsed.demoEnding === 'pillars' || parsed.demoEnding === 'chains') {
      base.demoEnding = parsed.demoEnding;
    }
    const endings = new Set<'pillars' | 'chains'>();
    if (Array.isArray(parsed.unlockedEndings)) {
      for (const e of parsed.unlockedEndings) {
        if (e === 'pillars' || e === 'chains') endings.add(e);
      }
    }
    if (base.demoEnding) endings.add(base.demoEnding);
    if (endings.size > 0) base.unlockedEndings = Array.from(endings);
    if (parsed.moralChoices && typeof parsed.moralChoices === 'object') {
      const mc: NonNullable<SaveData['moralChoices']> = {};
      if (parsed.moralChoices.esgoto4 === 'absorb' || parsed.moralChoices.esgoto4 === 'share') {
        mc.esgoto4 = parsed.moralChoices.esgoto4;
      }
      if (parsed.moralChoices.esgoto6 === 'leak' || parsed.moralChoices.esgoto6 === 'hold') {
        mc.esgoto6 = parsed.moralChoices.esgoto6;
      }
      if (mc.esgoto4 || mc.esgoto6) base.moralChoices = mc;
    }
    if (typeof parsed.bestTowerFloor === 'number' && Number.isFinite(parsed.bestTowerFloor) && parsed.bestTowerFloor > 0) {
      base.bestTowerFloor = Math.floor(parsed.bestTowerFloor);
    }
    if (typeof parsed.campOpen === 'boolean') {
      base.campOpen = parsed.campOpen;
    } else {
      base.campOpen = Object.keys(base.heroes).some((hid) => {
        const hp = base.heroes[hid];
        return (hp.statPoints ?? 0) > 0 || (hp.skillPoints ?? 0) > 0 || canHeroEvolve(base, hid);
      });
    }

    return base;
  } catch {
    return createDefaultSave();
  }
}

export function persistSave(save: SaveData): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(activeSaveKey, JSON.stringify(save));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function hasSavedProgress(): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    return Boolean(localStorage.getItem(activeSaveKey));
  } catch {
    return false;
  }
}

export function setLastDeployment(save: SaveData, deployment: DeploymentEntry[]): void {
  save.lastDeployment = deployment.map((d) => ({
    heroId: d.heroId,
    x: d.x,
    y: d.y,
    ...(d.layerId ? { layerId: d.layerId } : {}),
  }));
  persistSave(save);
}

export function resetSave(): SaveData {
  const fresh = createDefaultSave();
  persistSave(fresh);
  return fresh;
}

export function setHeroAIRole(save: SaveData, heroId: string, role: HeroAIRole): boolean {
  const hp = save.heroes[heroId];
  if (!hp || !VALID_AI_ROLES.has(role)) return false;
  hp.aiRole = role;
  persistSave(save);
  return true;
}

// ── RO ATTRIBUTES ALLOCATION ────────────────────────────────────────────────
export function allocateRoStat(
  save: SaveData,
  heroId: string,
  attr: RoAttrKey,
  delta = 1
): boolean {
  const hp = save.heroes[heroId];
  if (!hp || !RO_ATTR_KEYS.includes(attr)) return false;
  if (!Number.isFinite(delta) || Math.floor(delta) !== delta || delta === 0) return false;
  const baseRo = getBaseRoStatsForHero(heroId);
  if (!hp.roStats) hp.roStats = { ...baseRo };

  if (delta > 0) {
    if (hp.statPoints < delta) return false;
    hp.roStats[attr] += delta;
    hp.statPoints -= delta;
  } else {
    const nextVal = hp.roStats[attr] + delta;
    if (nextVal < baseRo[attr]) return false;
    hp.roStats[attr] = nextVal;
    hp.statPoints += -delta;
  }
  persistSave(save);
  return true;
}

export function applyRoStatsAllocation(
  save: SaveData,
  heroId: string,
  draftRoStats: RoStats
): { ok: boolean; reason?: string } {
  const hp = save.heroes[heroId];
  if (!hp) return { ok: false, reason: 'Herói não encontrado.' };
  const baseRo = getBaseRoStatsForHero(heroId);
  const curRo = hp.roStats ?? baseRo;

  let pointsCost = 0;
  for (const k of RO_ATTR_KEYS) {
    const val = draftRoStats[k];
    if (!Number.isFinite(val) || Math.floor(val) !== val) {
      return { ok: false, reason: 'Valor de atributo inválido.' };
    }
    if (val < baseRo[k]) {
      return { ok: false, reason: `Atributo ${k.toUpperCase()} não pode ficar abaixo do valor base (${baseRo[k]}).` };
    }
    pointsCost += val - curRo[k];
  }

  if (pointsCost > hp.statPoints) {
    return { ok: false, reason: 'Pontos de atributo insuficientes.' };
  }

  hp.roStats = { ...draftRoStats };
  hp.statPoints -= pointsCost;
  persistSave(save);
  return { ok: true };
}

export function resetHeroRoStats(save: SaveData, heroId: string): boolean {
  const hp = save.heroes[heroId];
  if (!hp) return false;
  const baseRo = getBaseRoStatsForHero(heroId);
  const curRo = hp.roStats ?? baseRo;
  let refunded = 0;
  for (const k of RO_ATTR_KEYS) {
    refunded += Math.max(0, (curRo[k] ?? baseRo[k]) - baseRo[k]);
  }
  hp.roStats = { ...baseRo };
  hp.statPoints = (hp.statPoints ?? 0) + refunded;
  persistSave(save);
  return true;
}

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

// ── SKILL TREE & 5 EQUIPPED SKILL SLOTS (MAX 1 PASSIVE) ─────────────────────
export function getHeroSkillPool(save: SaveData, heroId: string): string[] {
  const hp = save.heroes[heroId];
  if (!hp) return [];
  const baseClassId = HERO_BASE_CLASS[heroId] ?? 'swordsman';
  const curClassId = hp.classId ?? baseClassId;
  const out: string[] = [];
  const add = (sid?: string) => {
    if (sid && SKILLS[sid] && !SKILLS[sid].isUltimate && !out.includes(sid)) out.push(sid);
  };

  // Walk parentClassId chain to support Tier 1 -> Tier 2 -> Tier 3 seamlessly
  const chain: HeroClassId[] = [];
  let cursor: HeroClassId | undefined = curClassId;
  const visited = new Set<HeroClassId>();
  while (cursor && HERO_CLASSES[cursor] && !visited.has(cursor)) {
    visited.add(cursor);
    chain.unshift(cursor);
    cursor = HERO_CLASSES[cursor].parentClassId;
  }
  if (!chain.includes(baseClassId)) chain.unshift(baseClassId);

  for (const cid of chain) {
    const cls = HERO_CLASSES[cid];
    if (!cls) continue;
    cls.skills.forEach(add);
    add(cls.passiveId);
  }
  for (const [sid, lvl] of Object.entries(hp.skills ?? {})) {
    if (lvl >= 1) add(sid);
  }
  return out;
}

export function equipHeroSkill(
  save: SaveData,
  heroId: string,
  skillId: string
): { ok: boolean; reason?: string } {
  const hp = save.heroes[heroId];
  if (!hp) return { ok: false, reason: 'Herói não encontrado.' };
  const def = SKILLS[skillId];
  if (!def || def.isUltimate) {
    return { ok: false, reason: 'Habilidade inválida para loadout.' };
  }
  if ((hp.skills[skillId] ?? 0) < 1) {
    return { ok: false, reason: 'Habilidade ainda não aprendida.' };
  }
  if (!hp.equippedSkills) hp.equippedSkills = [];
  if (hp.equippedSkills.includes(skillId)) return { ok: true };
  if (def.isPassive) {
    const curPassives = hp.equippedSkills.filter((sid) => SKILLS[sid]?.isPassive).length;
    if (curPassives >= MAX_EQUIPPED_PASSIVES) {
      return { ok: false, reason: `Limite máximo de ${MAX_EQUIPPED_PASSIVES} habilidade passiva equipada.` };
    }
  }
  if (hp.equippedSkills.length >= MAX_EQUIPPED_SKILLS) {
    return { ok: false, reason: `Limite máximo de ${MAX_EQUIPPED_SKILLS} habilidades equipadas atingido.` };
  }
  hp.equippedSkills.push(skillId);
  persistSave(save);
  return { ok: true };
}

export function unequipHeroSkill(save: SaveData, heroId: string, skillId: string): boolean {
  const hp = save.heroes[heroId];
  if (!hp || !hp.equippedSkills) return false;
  const idx = hp.equippedSkills.indexOf(skillId);
  if (idx === -1) return false;
  hp.equippedSkills.splice(idx, 1);
  persistSave(save);
  return true;
}

export function setEquippedSkills(
  save: SaveData,
  heroId: string,
  skillIds: string[]
): { ok: boolean; reason?: string } {
  const hp = save.heroes[heroId];
  if (!hp) return { ok: false, reason: 'Herói não encontrado.' };
  const unique = Array.from(new Set(skillIds));
  if (unique.length > MAX_EQUIPPED_SKILLS) {
    return { ok: false, reason: `Máximo de ${MAX_EQUIPPED_SKILLS} habilidades permitidas.` };
  }
  let passiveCount = 0;
  for (const sid of unique) {
    const def = SKILLS[sid];
    if (!def || def.isUltimate) {
      return { ok: false, reason: `Habilidade inválida: ${sid}` };
    }
    if ((hp.skills[sid] ?? 0) < 1) {
      return { ok: false, reason: `Habilidade não desbloqueada: ${def.name}` };
    }
    if (def.isPassive) {
      passiveCount++;
      if (passiveCount > MAX_EQUIPPED_PASSIVES) {
        return { ok: false, reason: `Máximo de ${MAX_EQUIPPED_PASSIVES} habilidade passiva equipada.` };
      }
    }
  }
  hp.equippedSkills = unique;
  persistSave(save);
  return { ok: true };
}

export function upgradeHeroSkill(save: SaveData, heroId: string, skillId: string): boolean {
  const hp = save.heroes[heroId];
  if (!hp || hp.skillPoints <= 0) return false;
  const cur = hp.skills[skillId] ?? 0;
  if (cur >= MAX_SKILL_LEVEL) return false;
  hp.skills[skillId] = cur + 1;
  hp.skillPoints--;
  if (!hp.equippedSkills) hp.equippedSkills = [];
  const def = SKILLS[skillId];
  const curPassives = hp.equippedSkills.filter((sid) => SKILLS[sid]?.isPassive).length;
  const canAutoEquipPassive = !def?.isPassive || curPassives < MAX_EQUIPPED_PASSIVES;
  if (
    cur === 0 &&
    def &&
    !def.isUltimate &&
    canAutoEquipPassive &&
    !hp.equippedSkills.includes(skillId) &&
    hp.equippedSkills.length < MAX_EQUIPPED_SKILLS
  ) {
    hp.equippedSkills.push(skillId);
  }
  persistSave(save);
  return true;
}

export function canHeroEvolve(save: SaveData, heroId: string): boolean {
  const hp = save.heroes[heroId];
  if (!hp) return false;
  const curClass = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[heroId]];
  if (!curClass || curClass.tier >= 2) return false;
  return hp.level >= DEMO_EVOLUTION_LEVEL;
}

export function evolveHeroClass(save: SaveData, heroId: string, nextClassId: HeroClassId): boolean {
  const hp = save.heroes[heroId];
  const nextDef = HERO_CLASSES[nextClassId];
  if (!hp || !nextDef || nextDef.heroId !== heroId || nextDef.tier !== 2) return false;
  if (hp.level < DEMO_EVOLUTION_LEVEL) return false;

  const prevClass = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[heroId]];
  void prevClass;

  hp.classId = nextClassId;

  // All Tier 2 skills (including passive) start at 0 points — player invests SP freely.
  if (!hp.equippedSkills) hp.equippedSkills = [];

  // Ensure equipped items respect new class / dual-wield constraints
  sanitizeHeroEquippedForClass(save, heroId);

  persistSave(save);
  return true;
}

// ── STAGE PROGRESSION & RANKS ───────────────────────────────────────────────
export function isStageUnlocked(
  save: SaveData,
  stageId: string,
  campaignGraph?: import('./types.ts').CampaignGraph
): boolean {
  if (campaignGraph && campaignGraph.nodes.length > 0) {
    const node = campaignGraph.nodes.find((n) => n.stageId === stageId);
    if (node) {
      if (node.isStart) return true;
      if (save.completedStages.includes(stageId)) return true;
      if (Array.isArray(save.unlockedStages) && save.unlockedStages.includes(stageId)) return true;
      const hasCompletedParent = campaignGraph.nodes.some(
        (parent) =>
          parent.nextIds.includes(stageId) &&
          save.completedStages.includes(parent.stageId)
      );
      if (hasCompletedParent) return true;
      return false;
    }
  }
  if (stageId === FIRST_STAGE_ID) return true;
  if (Array.isArray(save.unlockedStages) && save.unlockedStages.includes(stageId)) return true;
  if (save.completedStages.includes(stageId)) return true;
  return false;
}

export function unlockNextCampaignStage(
  save: SaveData,
  completedStageId: string,
  campaignStages: StageDef[] = STAGES,
  campaignGraph?: import('./types.ts').CampaignGraph
): string | null {
  if (!Array.isArray(save.unlockedStages)) save.unlockedStages = [FIRST_STAGE_ID];
  if (!save.unlockedStages.includes(FIRST_STAGE_ID)) save.unlockedStages.push(FIRST_STAGE_ID);
  if (!save.completedStages.includes(completedStageId)) {
    save.completedStages.push(completedStageId);
  }
  if (!save.unlockedStages.includes(completedStageId)) {
    save.unlockedStages.push(completedStageId);
  }
  if (campaignGraph && campaignGraph.nodes.length > 0) {
    const node = campaignGraph.nodes.find((n) => n.stageId === completedStageId);
    if (node) {
      let firstNext: string | null = null;
      for (const nextId of node.nextIds) {
        if (!firstNext) firstNext = nextId;
        if (!save.unlockedStages.includes(nextId)) {
          save.unlockedStages.push(nextId);
        }
      }
      return firstNext;
    }
  }
  const idx = campaignStages.findIndex((s) => s.id === completedStageId);
  if (idx >= 0 && idx + 1 < campaignStages.length) {
    const nextId = campaignStages[idx + 1].id;
    if (!save.unlockedStages.includes(nextId)) {
      save.unlockedStages.push(nextId);
    }
    return nextId;
  }
  return null;
}

const RANK_ORDER: Record<'S' | 'A' | 'B', number> = { B: 1, A: 2, S: 3 };
export function recordStageRank(save: SaveData, stageId: string, rank: 'S' | 'A' | 'B'): void {
  if (!save.bestRanks) save.bestRanks = {};
  const prev = save.bestRanks[stageId];
  if (!prev || RANK_ORDER[rank] > RANK_ORDER[prev]) {
    save.bestRanks[stageId] = rank;
    persistSave(save);
  }
}

export const MILESTONE_STAT_POINTS = 6;
export const MILESTONE_SKILL_POINTS = 2;

/** Milestones trigger at odd levels >= 3 (3, 5, 7, 9, 11...), matching Outposts & Evolution! */
export function isMilestoneLevel(level: number): boolean {
  const lv = Math.floor(level);
  return lv >= 3 && lv % 2 === 1;
}

export function countMilestonesUpTo(level: number): number {
  return Math.max(0, Math.floor((Math.floor(level) - 1) / 2));
}

export function getNextMilestoneLevel(level: number): number {
  const lv = Math.max(1, Math.floor(level));
  return lv % 2 === 1 ? lv + 2 : lv + 1;
}

export function isCampOpen(save: SaveData): boolean {
  return isSandboxMode() || Boolean(save.campOpen);
}

export function openCamp(save: SaveData): void {
  save.campOpen = true;
  persistSave(save);
}

export function closeCamp(save: SaveData): void {
  if (save.campOpen) {
    save.campOpen = false;
    persistSave(save);
  }
}

export function openPaidCamp(
  save: SaveData,
  cost = PAID_CAMP_COST
): { ok: boolean; cost: number; reason?: string } {
  if (isCampOpen(save)) return { ok: true, cost: 0 };
  const finalCost = Math.max(0, Math.floor(cost));
  if ((save.gold ?? 0) < finalCost) {
    return { ok: false, cost: finalCost, reason: 'Ouro insuficiente para montar acampamento.' };
  }
  save.gold = (save.gold ?? 0) - finalCost;
  save.campOpen = true;
  persistSave(save);
  return { ok: true, cost: finalCost };
}

export function hasPendingCampActions(save: SaveData): boolean {
  return Object.keys(save.heroes).some((hid) => {
    const hp = save.heroes[hid];
    return (hp?.statPoints ?? 0) > 0 || (hp?.skillPoints ?? 0) > 0 || canHeroEvolve(save, hid);
  });
}

export function getNextTeamMilestoneLevel(save: SaveData): number {
  const vals = Object.values(save.heroes).map((hp) => getNextMilestoneLevel(hp.level));
  return vals.length > 0 ? Math.min(...vals) : 3;
}

/**
 * Editing attributes, skills and equipment is strictly allowed while a Camp Window is open
 * (or in Sandbox mode). Inside Camp everything is unlocked so respecs and gear swaps work freely.
 */
export function canEditHeroBuild(
  save: SaveData,
  heroId: string
): { attrs: boolean; skills: boolean; gear: boolean; nextMilestone: number; reason: string } {
  const hp = save.heroes[heroId];
  if (!hp) {
    return { attrs: false, skills: false, gear: false, nextMilestone: 3, reason: '' };
  }
  const nextMilestone = getNextMilestoneLevel(hp.level);
  const open = isCampOpen(save);
  return {
    attrs: open,
    skills: open,
    gear: open,
    nextMilestone,
    reason: open
      ? ''
      : `🔒 Equipe liberada apenas nos Acampamentos (Marco Nvl ${nextMilestone}, Entreposto ou ao Reagrupar)!`,
  };
}

export function anyHeroCanEditBuild(save: SaveData): boolean {
  return isCampOpen(save);
}

export function awardHeroXp(
  hp: HeroProgress,
  amount: number
): { levelsGained: number; newLevel: number; milestonesHit: number } {
  let levelsGained = 0;
  let milestonesHit = 0;
  hp.xp += Math.max(0, Math.round(amount));
  while (hp.xp >= xpForNextLevel(hp.level)) {
    hp.xp -= xpForNextLevel(hp.level);
    hp.level++;
    levelsGained++;
    if (isMilestoneLevel(hp.level)) {
      hp.skillPoints += MILESTONE_SKILL_POINTS;
      hp.statPoints = (hp.statPoints ?? 0) + MILESTONE_STAT_POINTS;
      milestonesHit++;
    }
  }
  return { levelsGained, newLevel: hp.level, milestonesHit };
}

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

// ── RESPEC DE PONTOS DE HABILIDADE (SP) ─────────────────────────────────────
export function getHeroBaseFreeSkills(_save: SaveData, heroId: string): Record<string, number> {
  return { ...(INITIAL_HERO_SKILLS[heroId] ?? {}) };
}

export function resetHeroSkills(save: SaveData, heroId: string): boolean {
  const hp = save.heroes[heroId];
  if (!hp) return false;
  const base = getHeroBaseFreeSkills(save, heroId);
  let refund = 0;
  for (const [sid, rawLvl] of Object.entries(hp.skills ?? {})) {
    const lvl = Math.max(0, Math.floor(rawLvl));
    const freeLvl = base[sid] ?? 0;
    if (lvl > freeLvl) refund += lvl - freeLvl;
  }
  if (refund <= 0) return false;

  hp.skills = { ...base };
  hp.skillPoints = (hp.skillPoints ?? 0) + refund;

  const validEquipped: string[] = [];
  let passiveCount = 0;
  for (const sid of hp.equippedSkills ?? []) {
    if ((base[sid] ?? 0) < 1) continue;
    const def = SKILLS[sid];
    if (!def || def.isUltimate) continue;
    if (def.isPassive) {
      if (passiveCount >= MAX_EQUIPPED_PASSIVES) continue;
      passiveCount++;
    }
    if (!validEquipped.includes(sid) && validEquipped.length < MAX_EQUIPPED_SKILLS) {
      validEquipped.push(sid);
    }
  }
  for (const sid of Object.keys(base)) {
    if (validEquipped.length >= MAX_EQUIPPED_SKILLS) break;
    if (validEquipped.includes(sid)) continue;
    const def = SKILLS[sid];
    if (!def || def.isUltimate) continue;
    if (def.isPassive) {
      if (passiveCount >= MAX_EQUIPPED_PASSIVES) continue;
      passiveCount++;
    }
    validEquipped.push(sid);
  }
  hp.equippedSkills = validEquipped;
  persistSave(save);
  return true;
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


