import type {
  BattleXpSummary,
  CombatEvent,
  GameState,
  HeroAIRole,
  HeroClassId,
  ResolvedSkill,
  SaveData,
  SkillDef,
  SkillPreview,
  StageDef,
  TileRef,
  Unit,
} from './types.ts';
import { getHeroClassDef, type HeroClassDef } from '../data/classes.ts';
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
  getProp,
  getReachable,
  getSkillTiles,
  getTerrain,
  getUnitAt,
  getUnitSkill,
  previewSkill,
} from './rules.ts';
import { chooseBestAction } from './ai.ts';
import {
  canHeroEvolve,
  createDefaultSave,
  evolveHeroClass,
  setHeroAIRole,
  upgradeHeroSkill,
} from './progression.ts';

export class TacticalEngine {
  public state: GameState;
  public save: SaveData;
  private skills: Record<string, SkillDef>;

  constructor(stage: StageDef, skills: Record<string, SkillDef>, save?: SaveData) {
    this.skills = skills;
    this.save = save ?? createDefaultSave();
    this.state = createInitialState(stage, this.save);
  }

  loadStage(stage: StageDef): CombatEvent[] {
    this.state = createInitialState(stage, this.save);
    return startActiveTurn(this.state, this.save);
  }

  replaceSave(save: SaveData): void {
    this.save = save;
  }

  upgradeSkill(heroId: string, skillId: string): boolean {
    return upgradeHeroSkill(this.save, heroId, skillId);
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
        const hpBonus = Math.max(0, prog.level - 1) * 10;
        const spawn = this.state.stage.spawns.find((s) => s.id === heroId);
        unit.classId = classDef.id;
        unit.name = classDef.name;
        unit.role = classDef.role;
        unit.emblem = classDef.emblem;
        unit.emblemBg = classDef.emblemBg;
        unit.sprite = classDef.sprite;
        unit.passiveId = classDef.passiveId;
        unit.ultimateId = classDef.ultimateId;
        unit.druidForm = classDef.id === 'druid' ? 'human' : undefined;
        unit.baseSkills = classDef.id === 'druid' ? [...classDef.skills] : undefined;
        unit.skillLevels = { ...prog.skills, [classDef.ultimateId]: 1 };
        unit.skills = classDef.skills.filter((sid) => (unit.skillLevels[sid] ?? 0) >= 1);
        if (spawn) {
          unit.maxHp = spawn.maxHp + hpBonus + classDef.bonusHp;
          unit.hp = Math.min(unit.maxHp, unit.hp + Math.max(0, unit.maxHp - prevMax));
          unit.maxPm = spawn.maxPm + classDef.bonusPm;
          unit.pm = Math.max(unit.pm, unit.maxPm);
          unit.spd = spawn.spd + classDef.bonusSpd;
          unit.jump = spawn.jump + classDef.bonusJump;
        }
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

  preview(skillId: string, target: TileRef): SkillPreview | null {
    const u = this.getActive();
    if (!u) return null;
    const sk = getUnitSkill(u, skillId, this.skills);
    if (!sk) return null;
    return previewSkill(this.state, u, sk, target);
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
    return this.state.units
      .filter((u) => u.team === 'hero')
      .map((u) => {
        const levelsGained = this.state.levelsGainedThisBattle[u.id] ?? 0;
        return {
          unitId: u.id,
          name: u.name,
          sprite: u.sprite,
          xpGained: this.state.xpEarnedThisBattle[u.id] ?? 0,
          levelsGained,
          newLevel: this.save.heroes[u.id]?.level ?? u.lvl,
          skillPointsEarned: levelsGained,
        };
      });
  }
}
