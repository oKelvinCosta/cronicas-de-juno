import type { HeroAIRole, HeroClassId, HeroProgress, SaveData } from './types.ts';
import { INITIAL_HERO_SKILLS } from '../data/skills.ts';
import { DEMO_EVOLUTION_LEVEL, HERO_BASE_CLASS, HERO_CLASSES, RECOMMENDED_EVOLUTION_LEVEL } from '../data/classes.ts';

export { DEMO_EVOLUTION_LEVEL, RECOMMENDED_EVOLUTION_LEVEL };

export const SAVE_KEY = 'cronicas-de-juno-save-v1';
export const MAX_SKILL_LEVEL = 3;

export const DEFAULT_HERO_AI_ROLES: Record<string, HeroAIRole> = {
  h1: 'guardian',
  h2: 'tactical',
  h3: 'support',
};

const VALID_AI_ROLES = new Set<HeroAIRole>(['aggressive', 'tactical', 'guardian', 'support']);

export function xpForNextLevel(level: number): number {
  return 100 + Math.max(0, level - 1) * 40;
}

export function createDefaultSave(): SaveData {
  const heroes: Record<string, HeroProgress> = {};
  for (const heroId of Object.keys(INITIAL_HERO_SKILLS)) {
    heroes[heroId] = {
      level: 1,
      xp: 0,
      skillPoints: 2, // 2 core skills at Lv 1 + 2 free points to customize right away!
      skills: { ...INITIAL_HERO_SKILLS[heroId] },
      aiRole: DEFAULT_HERO_AI_ROLES[heroId] ?? 'tactical',
      classId: HERO_BASE_CLASS[heroId],
    };
  }
  return {
    version: 1,
    completedStages: [],
    bestRanks: {},
    heroes,
  };
}

export function cloneSave(save: SaveData): SaveData {
  const heroes: Record<string, HeroProgress> = {};
  for (const [id, hp] of Object.entries(save.heroes)) {
    heroes[id] = {
      level: hp.level,
      xp: hp.xp,
      skillPoints: hp.skillPoints,
      skills: { ...hp.skills },
      aiRole: hp.aiRole ?? DEFAULT_HERO_AI_ROLES[id] ?? 'tactical',
      classId: hp.classId ?? HERO_BASE_CLASS[id],
    };
  }
  return {
    version: save.version,
    completedStages: [...save.completedStages],
    bestRanks: { ...(save.bestRanks ?? {}) },
    heroes,
  };
}

export function loadSave(): SaveData {
  try {
    if (typeof localStorage === 'undefined') return createDefaultSave();
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    if (!parsed || parsed.version !== 1 || !parsed.heroes) return createDefaultSave();
    const base = createDefaultSave();
    for (const heroId of Object.keys(base.heroes)) {
      const saved = parsed.heroes[heroId];
      if (!saved) continue;
      base.heroes[heroId] = {
        level: Math.max(1, Math.floor(saved.level || 1)),
        xp: Math.max(0, Math.floor(saved.xp || 0)),
        skillPoints: Math.max(0, Math.floor(saved.skillPoints || 0)),
        skills: { ...base.heroes[heroId].skills },
        aiRole: saved.aiRole && VALID_AI_ROLES.has(saved.aiRole)
          ? saved.aiRole
          : (DEFAULT_HERO_AI_ROLES[heroId] ?? 'tactical'),
        classId: saved.classId && HERO_CLASSES[saved.classId]?.heroId === heroId
          ? saved.classId
          : HERO_BASE_CLASS[heroId],
      };
      // Preserve skill levels for evolved class skills as well!
      if (saved.skills && typeof saved.skills === 'object') {
        for (const [skId, lvl] of Object.entries(saved.skills)) {
          if (typeof lvl === 'number') {
            base.heroes[heroId].skills[skId] = Math.max(0, Math.min(MAX_SKILL_LEVEL, Math.floor(lvl)));
          }
        }
      }
    }
    base.completedStages = Array.isArray(parsed.completedStages) ? [...parsed.completedStages] : [];
    base.bestRanks = parsed.bestRanks && typeof parsed.bestRanks === 'object' ? { ...parsed.bestRanks } : {};
    return base;
  } catch {
    return createDefaultSave();
  }
}

export function persistSave(save: SaveData): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage errors in restricted environments
  }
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

export function upgradeHeroSkill(save: SaveData, heroId: string, skillId: string): boolean {
  const hp = save.heroes[heroId];
  if (!hp || hp.skillPoints <= 0) return false;
  const cur = hp.skills[skillId] ?? 0;
  if (cur >= MAX_SKILL_LEVEL) return false;
  hp.skills[skillId] = cur + 1;
  hp.skillPoints--;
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
  hp.classId = nextClassId;
  // Unlock starter core skills of the evolved class at Lv 1 (granting 2 free points on first promotion!)
  const wasTier1 = (HERO_CLASSES[HERO_BASE_CLASS[heroId]]?.id === nextDef.parentClassId) &&
    !nextDef.skills.some((sid) => (hp.skills[sid] ?? 0) >= 1 && !INITIAL_HERO_SKILLS[heroId]?.[sid]);
  nextDef.skills.forEach((sid, idx) => {
    if ((hp.skills[sid] ?? 0) === 0 && idx < 2) hp.skills[sid] = 1;
  });
  if ((hp.skills[nextDef.passiveId] ?? 0) === 0) hp.skills[nextDef.passiveId] = 1;
  if (wasTier1 && nextClassId !== 'knight' && nextClassId !== 'hunter' && nextClassId !== 'priestess') {
    hp.skillPoints += 1;
  }
  persistSave(save);
  return true;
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

export function awardHeroXp(
  hp: HeroProgress,
  amount: number
): { levelsGained: number; newLevel: number } {
  let levelsGained = 0;
  hp.xp += Math.max(0, Math.round(amount));
  while (hp.xp >= xpForNextLevel(hp.level)) {
    hp.xp -= xpForNextLevel(hp.level);
    hp.level++;
    hp.skillPoints++;
    levelsGained++;
  }
  return { levelsGained, newLevel: hp.level };
}
