import type {
  DeploymentEntry,
  EquipSlot,
  HeroAIRole,
  HeroEquipmentSlots,
  HeroProgress,
  OwnedEquipment,
  RoStats,
  SaveData,
} from '../types.ts';
import { INITIAL_HERO_SKILLS, SKILLS } from '../../data/skills.ts';
import { DEMO_EVOLUTION_LEVEL, HERO_BASE_CLASS, HERO_CLASSES } from '../../data/classes.ts';
import { EQUIPMENT, canClassUseEquipment, resolveOwnedEquipmentRef } from '../../data/equipment.ts';
import { CARDS } from '../../data/cards.ts';
import { STAGES } from '../../data/stages.ts';
import { RO_ATTR_KEYS, getBaseRoStatsForHero } from '../stats.ts';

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
export function getDefaultEquippedSkills(heroId: string): string[] {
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

export function sanitizeHeroEquippedForClass(save: SaveData, heroId: string): void {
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
export function canHeroEvolve(save: SaveData, heroId: string): boolean {
  const hp = save.heroes[heroId];
  if (!hp) return false;
  const curClass = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[heroId]];
  if (!curClass || curClass.tier >= 2) return false;
  return hp.level >= DEMO_EVOLUTION_LEVEL;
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

