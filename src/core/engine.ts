import type {
  BattleLoot,
  BattleXpSummary,
  CampaignGraph,
  CombatEvent,
  DeploymentEntry,
  DerivedHeroStats,
  EquipSlot,
  GameState,
  HeroAIRole,
  HeroClassId,
  ResolvedSkill,
  RoStats,
  RoStatsDeltaPreview,
  SaveData,
  SkillDef,
  SkillPreview,
  StageDef,
  TileRef,
  Unit,
} from './types.ts';
import { getHeroClassDef, type HeroClassDef } from '../data/classes.ts';
import { SKILLS } from '../data/skills.ts';
import {
  advanceTurn,
  createInitialState,
  executeSkill,
  finishFallingUnit,
  getBossUnit,
  getUpcomingTurnOrder,
  moveActiveUnit,
  startActiveTurn,
  undoLastMove,
} from './combat.ts';
import {
  getActiveUnit,
  getElev,
  getEnemyThreatTiles,
  getProp,
  getReachable,
  getSkillExtendedTiles,
  getSkillTiles,
  getTerrain,
  getUnitAt,
  getUnitSkill,
  previewSkill,
} from './rules.ts';
import { chooseBestAction } from './ai.ts';
import {
  MAX_EQUIPPED_SKILLS,
  MILESTONE_SKILL_POINTS,
  applyRoStatsAllocation,
  canHeroEvolve,
  countMilestonesUpTo,
  createDefaultSave,
  equipCard,
  equipHeroSkill,
  equipItem,
  evolveHeroClass,
  getHeroSkillPool,
  isStageUnlocked,
  resetHeroRoStats,
  resetHeroSkills,
  setEquippedSkills,
  setHeroAIRole,
  unequipCard,
  unequipHeroSkill,
  unequipSlot,
  upgradeHeroSkill,
} from './progression.ts';
import { computeHeroDerivedStats, previewRoStatsDelta } from './stats.ts';
import { cloneLoot, createEmptyLoot } from './drops.ts';

export class TacticalEngine {
  public state: GameState;
  public save: SaveData;
  public campaignGraph?: CampaignGraph;
  private skills: Record<string, SkillDef>;

  constructor(
    stage: StageDef,
    skills: Record<string, SkillDef>,
    save?: SaveData,
    deployment?: DeploymentEntry[],
    campaignGraph?: CampaignGraph
  ) {
    this.skills = skills;
    this.save = save ?? createDefaultSave();
    this.campaignGraph = campaignGraph;
    this.state = createInitialState(stage, this.save, deployment, campaignGraph);
  }

  setCampaignGraph(graph?: CampaignGraph): void {
    this.campaignGraph = graph;
    this.state.campaignGraph = graph;
  }

  loadStage(
    stage: StageDef,
    deployment?: DeploymentEntry[],
    towerOpts?: { floor?: number; initialHeroHp?: Record<string, number> }
  ): CombatEvent[] {
    this.state = createInitialState(stage, this.save, deployment, this.campaignGraph, towerOpts);
    return startActiveTurn(this.state, this.save);
  }

  getLastBattleLoot(): BattleLoot {
    if (this.state.ended && this.state.winner === 'hero' && this.state.lastBattleLoot) {
      return cloneLoot(this.state.lastBattleLoot);
    }
    return createEmptyLoot();
  }

  replaceSave(save: SaveData): void {
    this.save = save;
  }

  getHeroDerivedStats(heroId: string): DerivedHeroStats | null {
    const prog = this.save.heroes[heroId];
    if (!prog) return null;
    const spawn = this.state.stage.spawns.find((s) => s.id === heroId);
    return computeHeroDerivedStats(heroId, prog, spawn, this.save.ownedEquipment);
  }

  previewHeroRoStats(heroId: string, draftRoStats: RoStats): RoStatsDeltaPreview | null {
    const prog = this.save.heroes[heroId];
    if (!prog) return null;
    const spawn = this.state.stage.spawns.find((s) => s.id === heroId);
    return previewRoStatsDelta(heroId, prog, draftRoStats, spawn, this.save.ownedEquipment);
  }

  applyHeroRoStats(heroId: string, draftRoStats: RoStats): { ok: boolean; reason?: string } {
    return applyRoStatsAllocation(this.save, heroId, draftRoStats);
  }

  resetHeroRoStats(heroId: string): boolean {
    return resetHeroRoStats(this.save, heroId);
  }

  equipHeroItem(heroId: string, instanceId: string, slot?: EquipSlot): { ok: boolean; reason?: string } {
    return equipItem(this.save, heroId, instanceId, slot);
  }

  unequipHeroSlot(heroId: string, slot: EquipSlot): boolean {
    return unequipSlot(this.save, heroId, slot);
  }

  equipHeroCard(
    heroId: string,
    slotIdx: 0 | 1 | 2,
    cardId: string,
    allowTransfer = false
  ): { ok: boolean; reason?: string } {
    return equipCard(this.save, heroId, slotIdx, cardId, { allowTransfer });
  }

  unequipHeroCard(heroId: string, slotIdx: 0 | 1 | 2): boolean {
    return unequipCard(this.save, heroId, slotIdx);
  }

  equipHeroSkill(heroId: string, skillId: string): { ok: boolean; reason?: string } {
    return equipHeroSkill(this.save, heroId, skillId);
  }

  unequipHeroSkill(heroId: string, skillId: string): boolean {
    return unequipHeroSkill(this.save, heroId, skillId);
  }

  setHeroEquippedSkills(heroId: string, skillIds: string[]): { ok: boolean; reason?: string } {
    return setEquippedSkills(this.save, heroId, skillIds);
  }

  getHeroSkillPool(heroId: string): string[] {
    return getHeroSkillPool(this.save, heroId);
  }

  isStageUnlocked(stageId: string): boolean {
    return isStageUnlocked(this.save, stageId, this.campaignGraph);
  }

  upgradeSkill(heroId: string, skillId: string): boolean {
    return upgradeHeroSkill(this.save, heroId, skillId);
  }

  resetHeroSkills(heroId: string): boolean {
    return resetHeroSkills(this.save, heroId);
  }

  setActiveFacing(dir: import('./types.ts').Direction): boolean {
    const u = this.getActive();
    if (!u || !u.alive || u.team !== 'hero' || this.state.ended) return false;
    u.facing = dir;
    return true;
  }

  canEvolve(heroId: string): boolean {
    return canHeroEvolve(this.save, heroId);
  }

  getHeroClass(heroId: string): HeroClassDef {
    return getHeroClassDef(heroId, this.save.heroes[heroId]?.classId);
  }

  evolveClass(heroId: string, nextClassId: HeroClassId): boolean {
    const ok = evolveHeroClass(this.save, heroId, nextClassId);
    if (ok) {
      // Sync live hero unit in state if currently in battle
      const unit = this.state.units.find((u) => u.id === heroId);
      const classDef = getHeroClassDef(heroId, nextClassId);
      const prog = this.save.heroes[heroId];
      if (unit && prog) {
        const prevMax = unit.maxHp;
        const spawn = this.state.stage.spawns.find((s) => s.id === heroId);
        const derived = computeHeroDerivedStats(heroId, prog, spawn, this.save.ownedEquipment);
        const equipped = (prog.equippedSkills ?? [])
          .filter((sid) => Boolean(SKILLS[sid]) && !SKILLS[sid].isUltimate && (prog.skills[sid] ?? 0) >= 1)
          .slice(0, MAX_EQUIPPED_SKILLS);
        const activeSkills = equipped.filter((sid) => !SKILLS[sid].isPassive);
        const equippedPassives = equipped.filter((sid) => SKILLS[sid].isPassive);

        unit.classId = classDef.id;
        unit.name = classDef.name;
        unit.role = classDef.role;
        unit.emblem = classDef.emblem;
        unit.emblemBg = classDef.emblemBg;
        unit.sprite = classDef.sprite;
        unit.equippedPassives = equippedPassives;
        unit.passiveId = equippedPassives[0];
        unit.ultimateId = classDef.ultimateId;
        unit.druidForm = classDef.id === 'druid' || classDef.id === 'draco' ? 'human' : undefined;
        unit.flying = false;
        unit.immuneToRingout = false;
        unit.baseSkills = classDef.id === 'druid' ? [...activeSkills] : undefined;
        unit.skillLevels = {
          ...prog.skills,
          ...(classDef.ultimateId ? { [classDef.ultimateId]: 1 } : {}),
        };
        unit.skills = activeSkills;
        unit.maxHp = derived.maxHp;
        unit.hp = Math.min(unit.maxHp, unit.hp + Math.max(0, unit.maxHp - prevMax));
        unit.maxPm = derived.maxPm;
        unit.pm = Math.max(unit.pm, unit.maxPm);
        unit.spd = derived.spd;
        unit.jump = derived.jump;
        unit.atk = derived.atk;
        unit.matk = derived.matk;
        unit.rangedAtk = derived.rangedAtk;
        unit.def = derived.def;
        unit.mdef = derived.mdef;
        unit.critPct = derived.critPct;
        unit.evasionPct = derived.evasionPct;
        unit.collisionBonusPct = derived.collisionBonusPct;
        unit.vsFlyingBonusPct = derived.vsFlyingBonusPct;
        unit.elemDmgPct = derived.elemDmgPct;
        unit.healBonusPct = derived.healBonusPct;
        unit.furyGainPct = derived.furyGainPct;
        unit.startShield = derived.startShield;
        unit.regenPerTurn = derived.regenPerTurn;
        unit.kbBonus = derived.kbBonus;
        unit.backstabBonusPct = derived.backstabBonusPct;
        unit.highGroundBonusPct = derived.highGroundBonusPct;
        unit.collisionDmgRedPct = derived.collisionDmgRedPct;
        unit.turn1BonusPm = derived.turn1BonusPm;
      }
    }
    return ok;
  }

  setFury(amount: number): void {
    this.state.fury = Math.max(0, Math.min(100, Math.round(amount)));
  }

  setAIRole(heroId: string, role: HeroAIRole): boolean {
    const ok = setHeroAIRole(this.save, heroId, role);
    if (ok) {
      const unit = this.state.units.find((u) => u.id === heroId);
      if (unit) unit.aiRole = role;
    }
    return ok;
  }

  getActive(): Unit | null {
    return getActiveUnit(this.state);
  }

  getUnitAt(x: number, y: number, layerId?: string): Unit | null {
    return getUnitAt(this.state, x, y, layerId);
  }

  getElev(x: number, y: number, layerId?: string): number {
    return getElev(this.state, x, y, layerId);
  }

  getTerrain(x: number, y: number, layerId?: string) {
    return getTerrain(this.state, x, y, layerId);
  }

  getProp(x: number, y: number, layerId?: string) {
    return getProp(this.state, x, y, layerId);
  }

  getSkillDef(id: string): SkillDef | null {
    return this.skills[id] ?? null;
  }

  getActiveSkill(id: string): ResolvedSkill | null {
    const u = this.getActive();
    if (!u) return null;
    return getUnitSkill(u, id, this.skills);
  }

  getActiveUltimate(): ResolvedSkill | null {
    const u = this.getActive();
    if (!u || !u.ultimateId) return null;
    return getUnitSkill(u, u.ultimateId, this.skills);
  }

  getFury(): number {
    return this.state.fury;
  }

  canCastUltimate(): boolean {
    const u = this.getActive();
    return Boolean(u && u.team === 'hero' && u.ultimateId && this.state.fury >= 100 && !this.state.ended);
  }

  getReachableForActive() {
    const u = this.getActive();
    if (!u || !u.alive || this.state.ended) return [];
    return getReachable(this.state, u);
  }

  getSkillTilesForActive(skillId: string): TileRef[] {
    const u = this.getActive();
    if (!u || this.state.ended) return [];
    const sk = getUnitSkill(u, skillId, this.skills);
    if (!sk) return [];
    return getSkillTiles(this.state, u, sk);
  }

  getSkillExtendedTilesForActive(skillId: string): TileRef[] {
    const u = this.getActive();
    if (!u || this.state.ended) return [];
    const sk = getUnitSkill(u, skillId, this.skills);
    if (!sk) return [];
    return getSkillExtendedTiles(this.state, u, sk);
  }

  preview(skillId: string, target: TileRef): SkillPreview | null {
    const u = this.getActive();
    if (!u) return null;
    const sk = getUnitSkill(u, skillId, this.skills);
    if (!sk) return null;
    return previewSkill(this.state, u, sk, target);
  }

  getEnemyThreatTiles(): TileRef[] {
    if (this.state.ended) return [];
    return getEnemyThreatTiles(this.state, this.skills);
  }

  canUndoMove(): boolean {
    return this.state.undoStack.length > 0 && !this.state.ended;
  }

  moveActive(target: TileRef): CombatEvent[] {
    return moveActiveUnit(this.state, target);
  }

  undoMove(): CombatEvent[] {
    return undoLastMove(this.state);
  }

  castSkill(skillId: string, target: TileRef): CombatEvent[] {
    const u = this.getActive();
    if (!u) return [];
    const sk = getUnitSkill(u, skillId, this.skills);
    if (!sk) return [];
    return executeSkill(this.state, u, sk, target, this.save);
  }

  endTurn(): CombatEvent[] {
    return advanceTurn(this.state, this.save);
  }

  decideAI() {
    const u = this.getActive();
    if (!u || !u.alive || this.state.ended) return {};
    return chooseBestAction(this.state, u, this.skills);
  }

  completeFall(unitId: string): void {
    finishFallingUnit(this.state, unitId);
  }

  getBoss(): Unit | null {
    return getBossUnit(this.state);
  }

  getTurnRibbon(count = 6): Unit[] {
    return getUpcomingTurnOrder(this.state, count);
  }

  getBattleXpSummaries(): BattleXpSummary[] {
    const isDefeat = this.state.winner === 'enemy';
    return this.state.units
      .filter((u) => u.team === 'hero')
      .map((u) => {
        const newLevel = this.save.heroes[u.id]?.level ?? u.lvl;
        if (isDefeat) {
          return {
            unitId: u.id,
            name: u.name,
            sprite: u.sprite,
            xpGained: 0,
            levelsGained: 0,
            newLevel,
            skillPointsEarned: 0,
          };
        }
        const levelsGained = this.state.levelsGainedThisBattle[u.id] ?? 0;
        const oldLevel = Math.max(1, newLevel - levelsGained);
        const milestones = Math.max(0, countMilestonesUpTo(newLevel) - countMilestonesUpTo(oldLevel));
        return {
          unitId: u.id,
          name: u.name,
          sprite: u.sprite,
          xpGained: this.state.xpEarnedThisBattle[u.id] ?? 0,
          levelsGained,
          newLevel,
          skillPointsEarned: milestones * MILESTONE_SKILL_POINTS,
        };
      });
  }

  getBattleMvp(): { heroId: string; name: string; sprite: Unit['sprite']; damage: number; kills: number } | null {
    const heroes = this.state.units.filter((u) => u.team === 'hero' && !u.isSummon);
    let best: { heroId: string; name: string; sprite: Unit['sprite']; damage: number; kills: number; score: number } | null = null;
    for (const h of heroes) {
      const damage = this.state.heroDamageMap?.[h.id] ?? 0;
      const kills = this.state.heroKillsMap?.[h.id] ?? 0;
      const score = kills * 60 + damage;
      if (score <= 0) continue;
      if (!best || score > best.score) {
        best = { heroId: h.id, name: h.name, sprite: h.sprite, damage, kills, score };
      }
    }
    if (!best) return null;
    return {
      heroId: best.heroId,
      name: best.name,
      sprite: best.sprite,
      damage: best.damage,
      kills: best.kills,
    };
  }
}
