import type { HeroClassId, RoAttrKey, RoStats, SaveData } from '../types.ts';
import { INITIAL_HERO_SKILLS, SKILLS } from '../../data/skills.ts';
import { DEMO_EVOLUTION_LEVEL, HERO_BASE_CLASS, HERO_CLASSES } from '../../data/classes.ts';
import { RO_ATTR_KEYS, getBaseRoStatsForHero } from '../stats.ts';
import {
  MAX_EQUIPPED_PASSIVES,
  MAX_EQUIPPED_SKILLS,
  MAX_SKILL_LEVEL,
  persistSave,
  sanitizeHeroEquippedForClass,
} from './saveStore.ts';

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

