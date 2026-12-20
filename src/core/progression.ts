import type { HeroAIRole, HeroProgress, SaveData } from './types.ts';
import { INITIAL_HERO_SKILLS } from '../data/skills.ts';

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
    };
  }
  return {
    version: 1,
    completedStages: [],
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
    };
  }
  return {
    version: save.version,
    completedStages: [...save.completedStages],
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
      };
      for (const skId of Object.keys(base.heroes[heroId].skills)) {
        const lvl = saved.skills?.[skId];
        if (typeof lvl === 'number') {
          base.heroes[heroId].skills[skId] = Math.max(0, Math.min(MAX_SKILL_LEVEL, Math.floor(lvl)));
        }
      }
    }
    base.completedStages = Array.isArray(parsed.completedStages) ? [...parsed.completedStages] : [];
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
  const cur = hp.skills[skillId];
  if (cur === undefined || cur >= MAX_SKILL_LEVEL) return false;
  hp.skills[skillId] = cur + 1;
  hp.skillPoints--;
  persistSave(save);
  return true;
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
