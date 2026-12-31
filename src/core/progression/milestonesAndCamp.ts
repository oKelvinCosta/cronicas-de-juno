import type { CampaignGraph, HeroProgress, SaveData, StageDef } from '../types.ts';
import { STAGES } from '../../data/stages.ts';
import { FIRST_STAGE_ID, PAID_CAMP_COST, canHeroEvolve, isSandboxMode, persistSave } from './saveStore.ts';

export function xpForNextLevel(level: number): number {
  return 300 + Math.max(0, level - 1) * 90;
}

// ── STAGE PROGRESSION & RANKS ───────────────────────────────────────────────
export function isStageUnlocked(
  save: SaveData,
  stageId: string,
  campaignGraph?: CampaignGraph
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
  campaignGraph?: CampaignGraph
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

/** With ~1 level every 3 stages, every level >= 2 is a full build milestone (+6 AP / +2 SP). */
export function isMilestoneLevel(level: number): boolean {
  const lv = Math.floor(level);
  return lv >= 2;
}

export function countMilestonesUpTo(level: number): number {
  return Math.max(0, Math.floor(level) - 1);
}

export function getNextMilestoneLevel(level: number): number {
  const lv = Math.max(1, Math.floor(level));
  return lv + 1;
}

export function isCampOpen(_save: SaveData): boolean {
  // Squad & Shop editing are freely available between battles; progression is paced by the ~30% XP/stage curve.
  return true;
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
  return vals.length > 0 ? Math.min(...vals) : 2;
}

/**
 * Editing attributes, skills and equipment is freely allowed outside battle
 * (keeps Camp API intact for Sandbox/Tower compatibility).
 */
export function canEditHeroBuild(
  save: SaveData,
  heroId: string
): { attrs: boolean; skills: boolean; gear: boolean; nextMilestone: number; reason: string } {
  const hp = save.heroes[heroId];
  if (!hp) {
    return { attrs: false, skills: false, gear: false, nextMilestone: 2, reason: '' };
  }
  const nextMilestone = getNextMilestoneLevel(hp.level);
  const open = isCampOpen(save);
  return {
    attrs: open,
    skills: open,
    gear: open,
    nextMilestone,
    reason: '',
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

