import type { TacticalEngine } from '../core/engine.ts';
import {
  MAX_EQUIPPED_SKILLS,
  MAX_SKILL_LEVEL,
  findEquipmentOwner,
  getCardEquippedCount,
  xpForNextLevel,
} from '../core/progression.ts';
import {
  DEFAULT_HERO_SPAWN_BASE,
  RO_ATTR_KEYS,
  RO_ATTR_META,
  computeHeroDerivedStats,
  getBaseRoStatsForHero,
} from '../core/stats.ts';
import type {
  DerivedHeroStats,
  EquipRarity,
  EquipSlot,
  EquipmentDef,
  HeroAIRole,
  HeroClassId,
  HeroProgress,
  HeroStatBonuses,
  ItemKind,
  OwnedEquipment,
  RoAttrKey,
  RoStats,
  SkillDef,
} from '../core/types.ts';
import { CARDS, CARD_IDS } from '../data/cards.ts';
import {
  DEMO_EVOLUTION_LEVEL,
  HERO_BASE_CLASS,
  HERO_CLASSES,
  RECOMMENDED_EVOLUTION_LEVEL,
  getClassChoicesForHero,
  type HeroClassDef,
} from '../data/classes.ts';
import {
  EQUIPMENT,
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  canClassDualWield,
  canClassUseEquipment,
  resolveEquipmentStats,
  resolveOwnedEquipmentRef,
} from '../data/equipment.ts';
import { SKILLS } from '../data/skills.ts';
import { PORTRAIT_URLS, SPRITE_URLS } from '../render/assets.ts';
import { SkillTilePreviewWidget } from './skillTilePreview.ts';
import { attachSkillHoverTooltip, hideSkillTooltip } from './skillTooltip.ts';

export interface CharacterSheetCallbacks {
  onBackToSquad: () => void;
  onDataChanged: () => void;
  onToast?: (msg: string) => void;
  onPlaySfx?: (kind: 'click' | 'equip' | 'levelup' | 'undo') => void;
}

type CenterTab = 'overview' | 'equipment' | 'cards' | 'skills' | 'preview';
type EquipSlotFilter = 'all' | EquipSlot;

const STYLE_ID = 'juno-charsheet-css';
const OVERLAY_ID = 'junoCharacterSheetOverlay';

const TAB_DEFS: Array<{ id: CenterTab; icon: string; label: string; short: string }> = [
  { id: 'overview', icon: '👤', label: 'Visão Geral / Retrato', short: 'Retrato' },
  { id: 'equipment', icon: '⚔', label: 'Inventário (Equipamentos)', short: 'Equipamentos' },
  { id: 'cards', icon: '🃏', label: 'Cartas (3 Slots)', short: 'Cartas' },
  { id: 'skills', icon: '✦', label: 'Skills & Evoluções', short: 'Skills & Evo' },
  { id: 'preview', icon: '👁', label: 'Preview de Tiles', short: 'Preview Tiles' },
];

const EQUIP_SLOTS: EquipSlot[] = ['mainHand', 'offHand', 'armor'];

const SLOT_LABELS: Record<EquipSlot, string> = {
  mainHand: 'Mão Principal',
  offHand: 'Mão Secundária',
  armor: 'Armadura',
};

const KIND_LABELS: Record<ItemKind, string> = {
  weapon1h: 'Arma 1M',
  weapon2h: 'Arma 2M',
  shield: 'Escudo',
  armor: 'Armadura',
};

const AI_ROLE_LABELS: Record<HeroAIRole, string> = {
  guardian: '🛡 Guardião',
  tactical: '🎯 Tático',
  aggressive: '⚔ Agressivo',
  support: '✚ Suporte',
};

const RARITY_RANK: Record<EquipRarity, number> = {
  epic: 4,
  rare: 3,
  uncommon: 2,
  common: 1,
};

interface BonusMeta {
  key: keyof HeroStatBonuses;
  label: string;
  suffix?: string;
  isSpecial?: boolean;
  prefixSign?: boolean;
  format?: (v: number) => string;
}

const BONUS_META: BonusMeta[] = [
  { key: 'maxHp', label: 'HP' },
  { key: 'atk', label: 'ATK' },
  { key: 'matk', label: 'MATK' },
  { key: 'rangedAtk', label: 'DIST' },
  { key: 'def', label: 'DEF' },
  { key: 'mdef', label: 'DEFM' },
  { key: 'spd', label: 'Vel' },
  { key: 'maxPm', label: 'PM' },
  { key: 'jump', label: 'Salto' },
  { key: 'critPct', label: 'CRIT', suffix: '%' },
  { key: 'evasionPct', label: 'ESQ', suffix: '%' },
  {
    key: 'vsFlyingBonusPct',
    label: 'Luz vs Voador',
    suffix: '%',
    isSpecial: true,
    format: (v) => `+${v}% Luz vs Voador`,
  },
  {
    key: 'turn1BonusPm',
    label: 'PM Turno 1',
    isSpecial: true,
    format: (v) => `+${v} PM Turno 1`,
  },
  {
    key: 'regenPerTurn',
    label: 'Regen',
    isSpecial: true,
    format: (v) => `Regen +${v} HP/t`,
  },
  {
    key: 'startShield',
    label: 'Escudo Inicial',
    isSpecial: true,
    format: (v) => `Escudo Inicial +${v}`,
  },
  {
    key: 'collisionBonusPct',
    label: 'Colisão',
    suffix: '%',
    isSpecial: true,
    format: (v) => `+${v}% Dano Colisão`,
  },
  {
    key: 'collisionDmgRedPct',
    label: 'Res. Colisão',
    suffix: '%',
    isSpecial: true,
    format: (v) => `-${v}% Dano Colisão`,
  },
  {
    key: 'kbBonus',
    label: 'Empurrão',
    isSpecial: true,
    format: (v) => `+${v} KB Corpo-a-Corpo`,
  },
  {
    key: 'backstabBonusPct',
    label: 'Costas',
    suffix: '%',
    isSpecial: true,
    format: (v) => `+${v}% Dano Costas`,
  },
  {
    key: 'highGroundBonusPct',
    label: 'Terreno Alto',
    suffix: '%',
    isSpecial: true,
    format: (v) => `+${v}% Terreno Alto`,
  },
  {
    key: 'healBonusPct',
    label: 'Cura',
    suffix: '%',
    isSpecial: true,
    format: (v) => `+${v}% Cura`,
  },
  {
    key: 'elemDmgPct',
    label: 'Elemental',
    suffix: '%',
    isSpecial: true,
    format: (v) => `+${v}% Dano Elemental`,
  },
  {
    key: 'furyGainPct',
    label: 'Fúria',
    suffix: '%',
    isSpecial: true,
    format: (v) => `+${v}% Ganho de Fúria`,
  },
];

const DERIVED_DISPLAY_META: Array<{ key: keyof DerivedHeroStats; label: string; suffix?: string }> = [
  { key: 'maxHp', label: 'HP' },
  { key: 'atk', label: 'ATK' },
  { key: 'matk', label: 'MATK' },
  { key: 'rangedAtk', label: 'DIST' },
  { key: 'def', label: 'DEF' },
  { key: 'mdef', label: 'DEFM' },
  { key: 'spd', label: 'VEL' },
  { key: 'critPct', label: 'CRIT%', suffix: '%' },
  { key: 'evasionPct', label: 'ESQ%', suffix: '%' },
];

const DELTA_STAT_META: Array<{ key: keyof DerivedHeroStats; label: string; suffix?: string }> = [
  { key: 'maxHp', label: 'HP' },
  { key: 'atk', label: 'ATK' },
  { key: 'matk', label: 'MATK' },
  { key: 'rangedAtk', label: 'DIST' },
  { key: 'def', label: 'DEF' },
  { key: 'mdef', label: 'DEFM' },
  { key: 'spd', label: 'VEL' },
  { key: 'maxPm', label: 'PM' },
  { key: 'jump', label: 'Salto' },
  { key: 'critPct', label: 'CRIT', suffix: '%' },
  { key: 'evasionPct', label: 'ESQ', suffix: '%' },
  { key: 'startShield', label: 'Esc.Inic' },
  { key: 'regenPerTurn', label: 'Regen' },
  { key: 'vsFlyingBonusPct', label: 'vs Voador', suffix: '%' },
  { key: 'collisionBonusPct', label: 'Colisão', suffix: '%' },
  { key: 'collisionDmgRedPct', label: 'Res.Col', suffix: '%' },
  { key: 'kbBonus', label: 'KB' },
  { key: 'backstabBonusPct', label: 'Costas', suffix: '%' },
  { key: 'highGroundBonusPct', label: 'Alt', suffix: '%' },
  { key: 'healBonusPct', label: 'Cura', suffix: '%' },
  { key: 'elemDmgPct', label: 'Elem', suffix: '%' },
  { key: 'furyGainPct', label: 'Fúria', suffix: '%' },
  { key: 'turn1BonusPm', label: 'PM T1' },
];

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function cloneRoStats(ro: RoStats): RoStats {
  return {
    str: ro.str,
    agi: ro.agi,
    vit: ro.vit,
    int: ro.int,
    dex: ro.dex,
    luk: ro.luk,
  };
}

function roStatsEqual(a: RoStats, b: RoStats): boolean {
  return RO_ATTR_KEYS.every((k) => a[k] === b[k]);
}

function getHeroRosterIds(engine: TacticalEngine): string[] {
  const keys = Object.keys(engine.save.heroes);
  const preferred = ['h1', 'h2', 'h3'];
  return [
    ...preferred.filter((k) => keys.includes(k)),
    ...keys.filter((k) => !preferred.includes(k)),
  ];
}

function getHeroNumberLabel(roster: string[], heroId: string): string {
  const idx = roster.indexOf(heroId);
  const n = idx >= 0 ? idx + 1 : 1;
  return `Nº ${String(n).padStart(2, '0')}`;
}

function formatBonusChips(bonuses: HeroStatBonuses, limit = 6): string[] {
  const chips: string[] = [];
  for (const meta of BONUS_META) {
    const val = bonuses[meta.key];
    if (typeof val !== 'number' || val === 0) continue;
    if (meta.format) {
      chips.push(meta.format(val));
    } else {
      const sign = val > 0 ? '+' : '';
      chips.push(`${sign}${val}${meta.suffix ?? ''} ${meta.label}`);
    }
    if (chips.length >= limit) break;
  }
  return chips;
}

function collectActiveEquipmentAndCardPerks(engine: TacticalEngine, heroId: string): Array<{ text: string; kind: 'special' | 'base' }> {
  const prog = engine.save.heroes[heroId];
  if (!prog) return [];

  const totals: Partial<Record<keyof HeroStatBonuses, number>> = {};
  const addFrom = (bonuses: HeroStatBonuses, offenseScale = 1) => {
    for (const [k, raw] of Object.entries(bonuses) as Array<[keyof HeroStatBonuses, number | undefined]>) {
      if (typeof raw !== 'number' || raw === 0) continue;
      const isOffense = k === 'atk' || k === 'matk' || k === 'rangedAtk';
      const scaled = isOffense ? Math.round(raw * offenseScale) : raw;
      totals[k] = (totals[k] ?? 0) + scaled;
    }
  };

  const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
  const offRef = resolveOwnedEquipmentRef(prog.equipped?.offHand, engine.save.ownedEquipment);
  const armorRef = resolveOwnedEquipmentRef(prog.equipped?.armor, engine.save.ownedEquipment);
  const isDualWield = mainRef?.def.kind === 'weapon1h' && offRef?.def.kind === 'weapon1h';

  if (mainRef) addFrom(resolveEquipmentStats(mainRef.def.id, mainRef.rarity), 1);
  if (offRef) addFrom(resolveEquipmentStats(offRef.def.id, offRef.rarity), isDualWield ? 0.5 : 1);
  if (armorRef) addFrom(resolveEquipmentStats(armorRef.def.id, armorRef.rarity), 1);

  for (const cid of (prog.equippedCards ?? []).slice(0, 3)) {
    if (!cid) continue;
    const def = CARDS[cid];
    if (def) addFrom(def.effects, 1);
  }

  const specials: Array<{ text: string; kind: 'special' | 'base' }> = [];
  const basics: Array<{ text: string; kind: 'special' | 'base' }> = [];

  for (const meta of BONUS_META) {
    const val = totals[meta.key];
    if (typeof val !== 'number' || val === 0) continue;
    if (meta.isSpecial) {
      const txt = meta.format ? meta.format(val) : `+${val}${meta.suffix ?? ''} ${meta.label}`;
      specials.push({ text: txt, kind: 'special' });
    } else {
      const sign = val > 0 ? '+' : '';
      basics.push({ text: `${sign}${val}${meta.suffix ?? ''} ${meta.label}`, kind: 'base' });
    }
  }

  return [...specials, ...basics];
}

function simulateEquipmentComparison(
  engine: TacticalEngine,
  heroId: string,
  owned: OwnedEquipment,
  targetSlot: EquipSlot
): Record<keyof DerivedHeroStats, number> | null {
  const prog = engine.save.heroes[heroId];
  const def = EQUIPMENT[owned.defId];
  if (!prog || !def) return null;

  const spawn = engine.state.stage.spawns.find((s) => s.id === heroId);
  const before = computeHeroDerivedStats(heroId, prog, spawn, engine.save.ownedEquipment);

  const nextEquipped = {
    mainHand: prog.equipped?.mainHand ?? null,
    offHand: prog.equipped?.offHand ?? null,
    armor: prog.equipped?.armor ?? null,
  };

  if (def.kind === 'weapon2h') {
    nextEquipped.mainHand = owned.instanceId;
    nextEquipped.offHand = null;
  } else if (targetSlot === 'offHand') {
    const mainRef = resolveOwnedEquipmentRef(nextEquipped.mainHand, engine.save.ownedEquipment);
    if (mainRef?.def.kind === 'weapon2h') nextEquipped.mainHand = null;
    if (nextEquipped.mainHand === owned.instanceId) nextEquipped.mainHand = null;
    nextEquipped.offHand = owned.instanceId;
  } else if (targetSlot === 'mainHand') {
    if (nextEquipped.offHand === owned.instanceId) nextEquipped.offHand = null;
    nextEquipped.mainHand = owned.instanceId;
  } else {
    nextEquipped.armor = owned.instanceId;
  }

  const after = computeHeroDerivedStats(
    heroId,
    { ...prog, equipped: nextEquipped },
    spawn,
    engine.save.ownedEquipment
  );

  const deltas = {} as Record<keyof DerivedHeroStats, number>;
  for (const k of Object.keys(before) as Array<keyof DerivedHeroStats>) {
    deltas[k] = after[k] - before[k];
  }
  return deltas;
}

function getCompleteHeroSkillIds(engine: TacticalEngine, heroId: string): Array<{ id: string; source: 'tier1' | 'tier2' | 'learned' }> {
  const prog = engine.save.heroes[heroId];
  if (!prog) return [];
  const baseId = HERO_BASE_CLASS[heroId] ?? 'swordsman';
  const baseCls = HERO_CLASSES[baseId];
  const curCls = engine.getHeroClass(heroId);
  const seen = new Set<string>();
  const result: Array<{ id: string; source: 'tier1' | 'tier2' | 'learned' }> = [];

  const pushId = (sid: string | undefined, source: 'tier1' | 'tier2' | 'learned') => {
    if (!sid || seen.has(sid)) return;
    const def = engine.getSkillDef(sid) ?? SKILLS[sid];
    if (!def || def.isUltimate) return;
    seen.add(sid);
    result.push({ id: sid, source });
  };

  if (baseCls) {
    baseCls.skills.forEach((sid) => pushId(sid, 'tier1'));
    pushId(baseCls.passiveId, 'tier1');
  }
  if (curCls && curCls.id !== baseCls?.id) {
    curCls.skills.forEach((sid) => pushId(sid, 'tier2'));
    pushId(curCls.passiveId, 'tier2');
  }
  for (const sid of engine.getHeroSkillPool(heroId)) {
    pushId(sid, 'learned');
  }
  return result;
}

const CHARSHEET_CSS = `
/* ── Crônicas de Juno: Tela 4 — Ficha & Inventário (Tactics Ogre × RO) ── */
#${OVERLAY_ID} {
  position: fixed;
  inset: 0;
  z-index: 62;
  display: flex;
  align-items: stretch;
  justify-content: center;
  background:
    radial-gradient(ellipse at 50% 10%, rgba(72, 108, 168, 0.28) 0%, rgba(11, 17, 30, 0.94) 68%),
    linear-gradient(180deg, rgba(14, 21, 36, 0.98), rgba(8, 13, 24, 0.99));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #f6f0df;
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
  overflow: hidden;
}

#${OVERLAY_ID}.hidden {
  display: none !important;
}

#${OVERLAY_ID} * {
  box-sizing: border-box;
}

#${OVERLAY_ID} :where(button, [tabindex]):focus-visible {
  outline: 2px solid #fde047;
  outline-offset: 2px;
}

.jcs-font-title {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
}

.jcs-shell {
  width: min(1480px, 100%);
  height: 100dvh;
  margin: 0 auto;
  padding: 10px 14px 9px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 8px;
  position: relative;
}

/* Custom themed scrollbars */
.jcs-scroll {
  --scrollbar-thumb: rgba(223, 195, 125, 0.56);
  --scrollbar-track: rgba(11, 17, 30, 0.65);
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
}

@supports not (scrollbar-color: auto) {
  .jcs-scroll {
    scrollbar-width: auto;
  }
  .jcs-scroll::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  .jcs-scroll::-webkit-scrollbar-track {
    background: var(--scrollbar-track);
    border-radius: 999px;
  }
  .jcs-scroll::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: 999px;
  }
}

.jcs-card {
  background: linear-gradient(155deg, rgba(25, 37, 58, 0.94), rgba(13, 20, 34, 0.97));
  border: 1px solid rgba(223, 195, 125, 0.42);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 245, 214, 0.1);
  border-radius: 12px;
}

/* ── HEADER ─────────────────────────────────────────────────────────────── */
.jcs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 12px;
  background: linear-gradient(90deg, rgba(30, 44, 70, 0.95) 0%, rgba(19, 29, 48, 0.96) 55%, rgba(28, 40, 62, 0.95) 100%);
  border: 1px solid rgba(229, 201, 132, 0.58);
  border-radius: 12px;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 244, 210, 0.14);
}

.jcs-head-hero {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.jcs-sprite-pedestal {
  width: 54px;
  height: 54px;
  border-radius: 10px;
  background: radial-gradient(circle at 50% 62%, rgba(250, 227, 162, 0.24), rgba(12, 18, 32, 0.92) 72%);
  border: 1.5px solid rgba(229, 201, 132, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  overflow: hidden;
}

.jcs-sprite-pedestal img {
  display: block;
  width: 48px;
  height: 48px;
  object-fit: contain;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.75));
}

.jcs-head-titles {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.jcs-head-title-row {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.jcs-hero-num {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #17141d;
  background: linear-gradient(135deg, #fae3a2, #cfa044);
  padding: 2px 7px;
  border-radius: 4px;
}

.jcs-hero-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #fff6dc;
  letter-spacing: 0.02em;
  line-height: 1.1;
  white-space: nowrap;
}

.jcs-tier-badge {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.jcs-tier-badge.t1 {
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(125, 211, 252, 0.55);
  color: #bae6fd;
}

.jcs-tier-badge.t2 {
  background: rgba(250, 204, 21, 0.18);
  border: 1px solid rgba(253, 224, 71, 0.72);
  color: #fef08a;
}

.jcs-head-sub-row {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
  font-size: 11px;
  color: #cbd5e1;
}

.jcs-lvl-pill {
  font-weight: 800;
  color: #fde68a;
}

.jcs-xp-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.jcs-xp-track {
  width: 116px;
  height: 7px;
  border-radius: 999px;
  background: rgba(8, 12, 22, 0.92);
  border: 1px solid rgba(223, 195, 125, 0.42);
  overflow: hidden;
}

.jcs-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #b45309, #facc15 65%, #fef08a);
  transition: width 0.25s ease;
}

.jcs-xp-txt {
  font-size: 10px;
  font-weight: 700;
  color: #e2e8f0;
  font-variant-numeric: tabular-nums;
}

.jcs-head-stats {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: center;
}

.jcs-stat-chip {
  padding: 4px 9px;
  border-radius: 8px;
  background: rgba(11, 17, 30, 0.8);
  border: 1px solid rgba(223, 195, 125, 0.34);
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 50px;
  line-height: 1.1;
}

.jcs-stat-chip span {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #dfc37d;
  text-transform: uppercase;
}

.jcs-stat-chip strong {
  font-size: 13px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
  margin-top: 2px;
}

.jcs-head-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.jcs-gold-pill {
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(14, 21, 36, 0.86);
  border: 1px solid rgba(250, 204, 21, 0.45);
  font-size: 11.5px;
  font-weight: 800;
  color: #fde68a;
  white-space: nowrap;
}

.jcs-back-btn {
  min-height: 36px;
  padding: 0 15px;
  border-radius: 9px;
  border: 1px solid rgba(250, 227, 162, 0.78);
  background: linear-gradient(145deg, rgba(44, 62, 92, 0.96), rgba(24, 35, 56, 0.98));
  color: #fff6dc;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: filter 0.14s, transform 0.12s;
}

.jcs-back-btn:hover {
  filter: brightness(1.16);
  transform: translateY(-1px);
}

/* ── MAIN 4-AREA BODY ───────────────────────────────────────────────────── */
.jcs-body {
  display: grid;
  grid-template-columns: 162px minmax(262px, 292px) minmax(0, 1fr) minmax(286px, 316px);
  gap: 10px;
  min-height: 0;
  min-width: 0;
}

/* 1. LEFT VERTICAL TAB RAIL */
.jcs-rail {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 0;
}

.jcs-rail-title {
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #dfc37d;
  padding: 3px 6px 6px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}

.jcs-tablist {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jcs-tab-btn {
  position: relative;
  width: 100%;
  min-height: 46px;
  padding: 8px 10px 8px 12px;
  border-radius: 9px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(12, 18, 32, 0.78);
  color: #d6deeb;
  font-size: 12px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.14s, border-color 0.14s, color 0.14s;
}

.jcs-tab-btn:hover {
  background: rgba(34, 49, 76, 0.88);
  border-color: rgba(223, 195, 125, 0.56);
  color: #fff8e7;
}

.jcs-tab-btn[aria-selected="true"] {
  background: linear-gradient(90deg, rgba(164, 114, 24, 0.45), rgba(34, 50, 78, 0.94));
  border-color: #fae3a2;
  color: #fffbeb;
}

/* Shape indicator (WCAG 1.4.1 non-color selection cue without layout shift) */
.jcs-tab-btn[aria-selected="true"]::before {
  content: "";
  position: absolute;
  inset-block: 6px;
  inset-inline-start: 3px;
  border-inline-start: 3px solid #fde047;
  border-radius: 2px;
}

.jcs-tab-ico {
  font-size: 15px;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.jcs-tab-lbl {
  flex: 1;
  min-width: 0;
  line-height: 1.2;
}

.jcs-tab-badge {
  font-size: 9.5px;
  font-weight: 800;
  padding: 2px 5px;
  border-radius: 999px;
  background: #f59e0b;
  color: #17141d;
  flex-shrink: 0;
}

.jcs-tab-badge.evo {
  background: #10b981;
  color: #052e16;
}

.jcs-rail-foot {
  margin-top: auto;
  padding: 8px 9px;
  border-radius: 9px;
  background: rgba(10, 16, 28, 0.72);
  border: 1px solid rgba(223, 195, 125, 0.2);
  font-size: 10.5px;
  line-height: 1.35;
  color: #a9b8ce;
}

.jcs-rail-foot strong {
  color: #fae3a2;
}

/* SHARED COLUMN CONTAINERS */
.jcs-col {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}

.jcs-col-inner {
  flex: 1;
  min-height: 0;
  padding: 6px 9px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.jcs-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-bottom: 3px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.26);
}

.jcs-sec-title {
  margin: 0;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fae3a2;
}

.jcs-sec-meta {
  font-size: 10px;
  font-weight: 700;
  color: #93c5fd;
}

/* 2. LEFT COLUMN: EQUIP + CARDS + PERKS */
.jcs-slot-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.jcs-equip-slot {
  position: relative;
  display: flex;
  align-items: stretch;
  gap: 6px;
  border-radius: 9px;
  background: rgba(11, 17, 30, 0.84);
  border: 1px solid rgba(223, 195, 125, 0.28);
  padding: 5px 6px;
  transition: border-color 0.14s, background 0.14s;
}

.jcs-equip-slot.focused {
  border-color: #fde047;
  background: rgba(34, 50, 78, 0.86);
}

.jcs-equip-slot.locked-2h {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.34);
  background: rgba(12, 18, 30, 0.56);
}

.jcs-slot-main-btn {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.jcs-slot-ico {
  width: 34px;
  height: 34px;
  border-radius: 7px;
  background: rgba(20, 30, 48, 0.96);
  border: 1px solid rgba(223, 195, 125, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.jcs-slot-body {
  flex: 1;
  min-width: 0;
}

.jcs-slot-kicker {
  font-size: 9.5px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #9eb0c9;
  display: flex;
  align-items: center;
  gap: 5px;
}

.jcs-rarity-tag {
  font-size: 8.5px;
  font-weight: 800;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid currentColor;
}

.jcs-slot-name {
  font-size: 12px;
  font-weight: 700;
  color: #f8f5ec;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 1px;
}

.jcs-slot-sub {
  font-size: 10px;
  color: #b4c2d6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-top: 1px;
}

.jcs-clear-btn {
  width: 24px;
  min-height: 24px;
  align-self: center;
  border-radius: 6px;
  border: 1px solid rgba(248, 113, 113, 0.4);
  background: rgba(127, 29, 29, 0.34);
  color: #fecaca;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.12s, border-color 0.12s;
}

.jcs-clear-btn:hover {
  background: rgba(185, 28, 28, 0.72);
  border-color: #fca5a5;
}

.jcs-slot-hint {
  font-size: 9.5px;
  color: #93c5fd;
  padding: 0 2px;
  line-height: 1.25;
}

/* Cards in Left Column */
.jcs-card-slot {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border-radius: 8px;
  background: rgba(11, 17, 30, 0.84);
  border: 1px solid rgba(223, 195, 125, 0.28);
}

.jcs-card-slot.focused {
  border-color: #fde047;
  background: rgba(34, 50, 78, 0.86);
}

.jcs-card-slot-btn {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 7px;
}

.jcs-card-ico {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(20, 30, 48, 0.96);
  border: 1px solid rgba(223, 195, 125, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  flex-shrink: 0;
}

/* Perks Summary */
.jcs-perks-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.jcs-perk-pill {
  font-size: 10px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.34);
  color: #e2e8f0;
}

.jcs-perk-pill.special {
  background: rgba(202, 138, 4, 0.16);
  border-color: rgba(250, 204, 21, 0.56);
  color: #fef08a;
}

/* 3. CENTER COLUMN (CONTEXTUAL) */
.jcs-center-head {
  padding: 9px 12px 7px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  background: rgba(14, 22, 38, 0.55);
}

.jcs-center-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #fce29d;
}

.jcs-center-scroll {
  flex: 1;
  min-height: 0;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Overview Portrait View */
.jcs-portrait-stage {
  display: grid;
  grid-template-columns: minmax(175px, 215px) minmax(0, 1fr);
  gap: 12px;
  align-items: stretch;
  padding: 10px;
  border-radius: 12px;
  background:
    radial-gradient(circle at 25% 30%, rgba(250, 227, 162, 0.14), transparent 58%),
    rgba(10, 16, 28, 0.72);
  border: 1px solid rgba(223, 195, 125, 0.35);
}

.jcs-portrait-frame {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid rgba(235, 208, 138, 0.76);
  background: #10192b;
  aspect-ratio: 3 / 4;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.55);
}

.jcs-portrait-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.jcs-portrait-emblem {
  position: absolute;
  bottom: 8px;
  left: 8px;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(11, 17, 30, 0.88);
  border: 1px solid rgba(235, 208, 138, 0.65);
  font-size: 11px;
  font-weight: 800;
  color: #fde68a;
}

.jcs-overview-info {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
}

.jcs-parchment-note {
  padding: 9px 11px;
  border-radius: 9px;
  background: linear-gradient(145deg, rgba(244, 232, 198, 0.1), rgba(223, 195, 125, 0.04));
  border-left: 3px solid #dfc37d;
  font-size: 12px;
  line-height: 1.45;
  color: #f3ebd3;
}

.jcs-overview-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.jcs-mini-box {
  padding: 7px 9px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.24);
  font-size: 11px;
}

.jcs-mini-box span {
  display: block;
  font-size: 9.5px;
  color: #9eb0c9;
  text-transform: uppercase;
  font-weight: 800;
}

.jcs-mini-box strong {
  display: block;
  margin-top: 2px;
  color: #fff8e7;
  font-size: 12px;
}

.jcs-role-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.jcs-pill-btn {
  min-height: 28px;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.36);
  background: rgba(13, 20, 34, 0.86);
  color: #d6deeb;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.12s, background 0.12s;
}

.jcs-pill-btn:hover {
  border-color: #fde68a;
  color: #fff;
}

.jcs-pill-btn.active {
  background: linear-gradient(135deg, rgba(196, 134, 24, 0.85), rgba(124, 74, 16, 0.92));
  border-color: #fef08a;
  color: #fffbeb;
}

.jcs-quick-links {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
  margin-top: auto;
}

.jcs-action-btn {
  min-height: 32px;
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid rgba(223, 195, 125, 0.62);
  background: linear-gradient(160deg, rgba(36, 52, 80, 0.94), rgba(18, 28, 46, 0.98));
  color: #fae8be;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: filter 0.12s, transform 0.1s;
}

.jcs-action-btn:hover:not(:disabled) {
  filter: brightness(1.16);
  border-color: #fef08a;
}

.jcs-action-btn.primary {
  background: linear-gradient(180deg, #fae094, #cf9122);
  border-color: #fef3c7;
  color: #17141d;
  font-weight: 800;
}

.jcs-action-btn.emerald {
  background: linear-gradient(180deg, #34d399, #059669);
  border-color: #6ee7b7;
  color: #052e16;
  font-weight: 800;
}

.jcs-action-btn.danger {
  background: rgba(127, 29, 29, 0.55);
  border-color: rgba(248, 113, 113, 0.55);
  color: #fecaca;
}

.jcs-action-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

/* Equipment & Card Selectors */
.jcs-filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  flex-wrap: wrap;
}

.jcs-filter-group {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.jcs-banner-warn {
  padding: 7px 10px;
  border-radius: 8px;
  background: rgba(180, 83, 9, 0.22);
  border: 1px solid rgba(251, 191, 36, 0.55);
  font-size: 11px;
  color: #fde68a;
}

.jcs-item-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.jcs-item-row {
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(12, 19, 34, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.28);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jcs-item-row.equipped {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(46, 62, 92, 0.56), rgba(14, 22, 38, 0.92));
}

.jcs-item-row.incompat {
  opacity: 0.62;
}

.jcs-item-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 9px;
}

.jcs-item-ident {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  flex: 1;
}

.jcs-item-ico {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: rgba(20, 31, 50, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.48);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.jcs-item-title {
  font-size: 12.5px;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.jcs-item-desc {
  font-size: 10.5px;
  color: #cbd5e1;
  margin-top: 2px;
  line-height: 1.3;
}

.jcs-chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.jcs-stat-pill {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(15, 23, 42, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.3);
  color: #e2e8f0;
}

.jcs-delta-pos {
  background: rgba(22, 101, 52, 0.42);
  border-color: rgba(74, 222, 128, 0.62);
  color: #86efac;
}

.jcs-delta-neg {
  background: rgba(127, 29, 29, 0.44);
  border-color: rgba(248, 113, 113, 0.62);
  color: #fca5a5;
}

.jcs-owner-warn {
  font-size: 10px;
  font-weight: 700;
  color: #fbbf24;
  background: rgba(146, 64, 14, 0.25);
  border: 1px solid rgba(251, 191, 36, 0.42);
  padding: 2px 7px;
  border-radius: 5px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* Skills & Evolutions */
.jcs-evo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.jcs-evo-card {
  padding: 9px;
  border-radius: 10px;
  background: rgba(12, 19, 34, 0.88);
  border: 1.5px solid rgba(148, 163, 184, 0.3);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jcs-evo-card.current {
  border-color: var(--evo-accent, #fde047);
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.2);
}

.jcs-evo-card.ready {
  border-color: rgba(52, 211, 153, 0.72);
}

.jcs-evo-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.jcs-evo-top img {
  display: block;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  object-fit: cover;
  border: 1.5px solid var(--evo-accent, #dfc37d);
  flex-shrink: 0;
}

.jcs-evo-skills-box {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.jcs-evo-skill-chip {
  font-size: 9.5px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(20, 30, 50, 0.94);
  border: 1px solid rgba(223, 195, 125, 0.36);
  color: #f8f5ec;
  cursor: default;
}

.jcs-evo-skill-chip.ult {
  background: rgba(180, 83, 9, 0.26);
  border-color: rgba(250, 204, 21, 0.65);
  color: #fef08a;
}

.jcs-skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 8px;
}

.jcs-skill-card {
  padding: 9px;
  border-radius: 10px;
  background: rgba(13, 20, 35, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.28);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.jcs-skill-card.unlocked {
  border-color: rgba(223, 195, 125, 0.54);
}

.jcs-skill-card.equipped {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(44, 60, 88, 0.68), rgba(14, 22, 36, 0.94));
}

.jcs-skill-card.passive {
  border-color: rgba(56, 189, 248, 0.45);
}

.jcs-skill-card.ultimate {
  border-color: rgba(250, 204, 21, 0.72);
  background: linear-gradient(155deg, rgba(92, 52, 16, 0.45), rgba(18, 24, 40, 0.95));
}

.jcs-sk-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.jcs-sk-ico {
  width: 32px;
  height: 32px;
  border-radius: 7px;
  background: rgba(10, 16, 28, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.58);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.jcs-pips {
  display: inline-flex;
  gap: 3px;
  align-items: center;
}

.jcs-pip {
  width: 7px;
  height: 7px;
  transform: rotate(45deg);
  border: 1px solid rgba(235, 210, 140, 0.75);
  background: rgba(10, 16, 28, 0.92);
}

.jcs-pip.on {
  background: #facc15;
  box-shadow: 0 0 6px #fde047;
}

.jcs-tag {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  text-transform: uppercase;
}

.jcs-tag.act { background: rgba(217, 119, 6, 0.7); color: #fffbeb; }
.jcs-tag.pas { background: rgba(14, 116, 144, 0.8); color: #e0f2fe; }
.jcs-tag.ult { background: rgba(202, 138, 4, 0.85); color: #17141d; }
.jcs-tag.tier { background: rgba(30, 41, 59, 0.95); border: 1px solid rgba(148, 163, 184, 0.45); color: #cbd5e1; }

.jcs-sk-actions {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 3px;
}

.jcs-sk-actions .jcs-action-btn {
  min-height: 27px;
  padding: 3px 8px;
  font-size: 10.5px;
}

/* Preview Tab */
.jcs-preview-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.jcs-preview-stage {
  flex: 1;
  min-height: 240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
}

.jcs-preview-widget-host {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 4. RIGHT COLUMN: LOADOUT + DERIVED + RO STATS */
.jcs-loadout-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.jcs-loadout-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 23px;
  padding: 2px 5px;
  border-radius: 6px;
  background: rgba(11, 17, 30, 0.84);
  border: 1px solid rgba(223, 195, 125, 0.28);
  font-size: 10.5px;
}

.jcs-loadout-row.empty {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.26);
  color: #7e8fa8;
}

.jcs-loadout-row.ult {
  margin-top: 2px;
  background: linear-gradient(90deg, rgba(164, 102, 18, 0.3), rgba(14, 22, 38, 0.92));
  border-color: rgba(250, 204, 21, 0.62);
}

.jcs-loadout-row.ult.locked {
  background: rgba(12, 18, 30, 0.62);
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.35);
  color: #94a3b8;
}

.jcs-loadout-main {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  padding: 0;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
}

.jcs-slot-idx {
  font-size: 9.5px;
  font-weight: 800;
  color: #dfc37d;
  width: 18px;
  flex-shrink: 0;
}

.jcs-derived-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 3px;
}

.jcs-derived-cell {
  padding: 3px 5px;
  border-radius: 6px;
  background: rgba(11, 17, 30, 0.84);
  border: 1px solid rgba(148, 163, 184, 0.22);
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.jcs-derived-lbl {
  font-size: 9px;
  font-weight: 800;
  color: #9eb0c9;
  letter-spacing: 0.04em;
}

.jcs-derived-val {
  font-size: 12.5px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-top: 1px;
}

.jcs-d-pos { color: #4ade80; font-size: 10px; font-weight: 800; }
.jcs-d-neg { color: #f87171; font-size: 10px; font-weight: 800; }

/* RO Stats Allocation */
.jcs-ro-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.jcs-ro-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5px;
  padding: 2px 5px;
  border-radius: 6px;
  background: rgba(11, 17, 30, 0.84);
  border: 1px solid rgba(223, 195, 125, 0.22);
}

.jcs-ro-meta {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.jcs-ro-short {
  font-size: 11px;
  font-weight: 800;
  color: #fae3a2;
  width: 32px;
  flex-shrink: 0;
}

.jcs-ro-name {
  font-size: 10.5px;
  color: #cbd5e1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.jcs-ro-ctrl {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-shrink: 0;
}

.jcs-ro-val {
  min-width: 36px;
  text-align: center;
  font-size: 12px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
}

.jcs-ro-val.changed {
  color: #4ade80;
}

.jcs-ro-val.lowered {
  color: #fca5a5;
}

.jcs-step-btn {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  border: 1px solid rgba(223, 195, 125, 0.52);
  background: rgba(24, 35, 56, 0.94);
  color: #fef3c7;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.jcs-step-btn:hover:not(:disabled) {
  border-color: #fef08a;
  background: rgba(54, 72, 104, 0.96);
}

.jcs-step-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.jcs-ro-actions {
  display: flex;
  gap: 6px;
  margin-top: 2px;
}

.jcs-ro-actions .jcs-action-btn {
  flex: 1;
  min-height: 30px;
  font-size: 11px;
}

/* 5. FOOTER CAROUSEL */
.jcs-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 6px 12px;
  border-radius: 12px;
  background: linear-gradient(180deg, rgba(22, 33, 52, 0.94), rgba(12, 18, 30, 0.98));
  border: 1px solid rgba(223, 195, 125, 0.45);
}

.jcs-nav-arrow {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  border: 1px solid rgba(223, 195, 125, 0.6);
  background: rgba(20, 30, 48, 0.92);
  color: #fde68a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jcs-nav-arrow:hover {
  border-color: #fef08a;
  filter: brightness(1.18);
}

.jcs-roster-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding: 2px 4px;
}

.jcs-roster-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 11px 4px 6px;
  border-radius: 10px;
  border: 1.5px solid rgba(148, 163, 184, 0.3);
  background: rgba(12, 18, 32, 0.85);
  color: #dce6f5;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.14s, border-color 0.14s, box-shadow 0.14s;
}

.jcs-roster-chip:hover {
  border-color: rgba(250, 227, 162, 0.72);
  transform: translateY(-1px);
}

.jcs-roster-chip.active {
  border-color: #fef08a;
  background: linear-gradient(135deg, rgba(164, 114, 24, 0.42), rgba(28, 42, 68, 0.95));
  box-shadow: 0 0 16px rgba(250, 204, 21, 0.36);
  transform: translateY(-2px);
}

.jcs-roster-chip img {
  display: block;
  width: 34px;
  height: 34px;
  object-fit: contain;
  border-radius: 6px;
  background: rgba(16, 24, 40, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.42);
}

.jcs-roster-meta {
  display: flex;
  flex-direction: column;
  text-align: left;
  line-height: 1.15;
}

.jcs-roster-name {
  font-size: 11.5px;
  font-weight: 800;
  color: #fff8e7;
  display: flex;
  align-items: center;
  gap: 5px;
}

.jcs-roster-sub {
  font-size: 10px;
  color: #9eb0c9;
  display: flex;
  align-items: center;
  gap: 5px;
}

.jcs-dot-pts {
  color: #facc15;
  font-weight: 800;
}

.jcs-dot-evo {
  color: #34d399;
  font-weight: 800;
}

/* INTERNAL TOAST */
.jcs-toast {
  position: absolute;
  bottom: 66px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 25;
  padding: 7px 15px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(28, 40, 62, 0.97), rgba(14, 21, 34, 0.99));
  border: 1px solid rgba(250, 227, 162, 0.82);
  color: #fff6dc;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.58);
  pointer-events: none;
  white-space: nowrap;
}

.jcs-toast.hidden {
  display: none;
}

@media (max-width: 1140px) {
  .jcs-shell {
    overflow-y: auto;
  }
  .jcs-body {
    grid-template-columns: 148px minmax(250px, 1fr) minmax(260px, 1fr);
    grid-template-rows: auto auto;
    overflow: visible;
  }
  .jcs-col-center {
    grid-column: 2 / -1;
    min-height: 440px;
  }
}

@media (max-width: 820px) {
  .jcs-body {
    grid-template-columns: 1fr;
  }
  .jcs-col-center {
    grid-column: auto;
  }
  .jcs-portrait-stage,
  .jcs-evo-grid {
    grid-template-columns: 1fr;
  }
}
`;

export class CharacterSheetUI {
  private cb: CharacterSheetCallbacks;
  private engine: TacticalEngine | null = null;
  private selectedHeroId = 'h1';
  private activeTab: CenterTab = 'overview';
  private equipSlotFilter: EquipSlotFilter = 'all';
  private equipCompatOnly = true;
  private selectedCardSlot: 0 | 1 | 2 = 0;
  private selectedPreviewSkillId = '';
  private draftRoStats: RoStats = getBaseRoStatsForHero('h1');
  private previewWidget: SkillTilePreviewWidget | null = null;
  private tooltipDisposers: Array<() => void> = [];
  private visible = false;
  private root: HTMLElement;
  private toastEl: HTMLElement;
  private toastTimer: number | null = null;
  private previousFocus: HTMLElement | null = null;
  private keyHandler: (e: KeyboardEvent) => void;

  constructor(cb: CharacterSheetCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.root = this.ensureRoot();
    this.toastEl = this.ensureToastEl();
    this.keyHandler = (e: KeyboardEvent) => {
      if (!this.visible) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        this.cb.onPlaySfx?.('click');
        this.cb.onBackToSquad();
      }
    };
    window.addEventListener('keydown', this.keyHandler);
  }

  show(engine: TacticalEngine, heroId: string): void {
    this.engine = engine;
    const roster = getHeroRosterIds(engine);
    this.selectedHeroId = engine.save.heroes[heroId] ? heroId : (roster[0] ?? 'h1');
    this.syncDraftFromSaved();
    this.ensureValidPreviewSkill();

    if (!this.visible) {
      this.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    this.visible = true;
    this.root.classList.remove('hidden');
    this.render(false);

    const backBtn = this.root.querySelector<HTMLButtonElement>('#jcsBackBtn');
    backBtn?.focus();
  }

  refresh(engine: TacticalEngine): void {
    this.engine = engine;
    if (!engine.save.heroes[this.selectedHeroId]) {
      const roster = getHeroRosterIds(engine);
      this.selectedHeroId = roster[0] ?? 'h1';
      this.syncDraftFromSaved();
    } else {
      const preview = engine.previewHeroRoStats(this.selectedHeroId, this.draftRoStats);
      if (!preview || !preview.valid) {
        this.syncDraftFromSaved();
      }
    }
    this.ensureValidPreviewSkill();
    if (this.visible) {
      this.render(true);
    }
  }

  hide(): void {
    this.visible = false;
    this.disposeTooltips();
    hideSkillTooltip();
    this.destroyPreviewWidget();
    this.root.classList.add('hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    this.toastEl.classList.add('hidden');
    if (this.previousFocus && document.contains(this.previousFocus)) {
      this.previousFocus.focus();
    }
    this.previousFocus = null;
  }

  isVisible(): boolean {
    return this.visible;
  }

  getSelectedHeroId(): string {
    return this.selectedHeroId;
  }

  private ensureStyles(): void {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CHARSHEET_CSS;
    document.head.appendChild(style);
  }

  private ensureRoot(): HTMLElement {
    const existing = document.getElementById(OVERLAY_ID);
    if (existing) return existing;
    const el = document.createElement('div');
    el.id = OVERLAY_ID;
    el.className = 'hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'jcsHeroNameHeading');
    document.body.appendChild(el);
    return el;
  }

  private ensureToastEl(): HTMLElement {
    const existing = this.root.querySelector<HTMLElement>('.jcs-toast');
    if (existing) return existing;
    const el = document.createElement('div');
    el.className = 'jcs-toast hidden';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    return el;
  }

  private notifyToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
      this.toastTimer = null;
    }, 2400);
  }

  private destroyPreviewWidget(): void {
    if (this.previewWidget) {
      this.previewWidget.destroy();
      this.previewWidget = null;
    }
  }

  private disposeTooltips(): void {
    for (const dispose of this.tooltipDisposers) {
      dispose();
    }
    this.tooltipDisposers = [];
  }

  private registerTooltip(
    el: HTMLElement,
    getData: Parameters<typeof attachSkillHoverTooltip>[1]
  ): void {
    this.tooltipDisposers.push(attachSkillHoverTooltip(el, getData, 1000));
  }

  private syncDraftFromSaved(): void {
    if (!this.engine) return;
    const prog = this.engine.save.heroes[this.selectedHeroId];
    const base = getBaseRoStatsForHero(this.selectedHeroId);
    this.draftRoStats = cloneRoStats(prog?.roStats ?? base);
  }

  private hasUnsavedRoDraft(): boolean {
    if (!this.engine) return false;
    const prog = this.engine.save.heroes[this.selectedHeroId];
    if (!prog) return false;
    const saved = prog.roStats ?? getBaseRoStatsForHero(this.selectedHeroId);
    return !roStatsEqual(this.draftRoStats, saved);
  }

  private ensureValidPreviewSkill(): void {
    if (!this.engine) return;
    const heroSkills = this.getPreviewableSkillIds(this.selectedHeroId);
    if (heroSkills.length === 0) {
      this.selectedPreviewSkillId = '';
      return;
    }
    if (!this.selectedPreviewSkillId || !heroSkills.includes(this.selectedPreviewSkillId)) {
      const prog = this.engine.save.heroes[this.selectedHeroId];
      const preferred = prog?.equippedSkills?.[0];
      this.selectedPreviewSkillId = preferred && heroSkills.includes(preferred) ? preferred : heroSkills[0];
    }
  }

  private getPreviewableSkillIds(heroId: string): string[] {
    if (!this.engine) return [];
    const cls = this.engine.getHeroClass(heroId);
    const list = getCompleteHeroSkillIds(this.engine, heroId).map((s) => s.id);
    if (cls.ultimateId && (this.engine.getSkillDef(cls.ultimateId) ?? SKILLS[cls.ultimateId])) {
      list.push(cls.ultimateId);
    }
    return list;
  }

  private switchHero(nextHeroId: string): void {
    if (!this.engine || nextHeroId === this.selectedHeroId) return;
    if (this.hasUnsavedRoDraft()) {
      this.notifyToast('Rascunho de atributos não salvo descartado.');
    }
    this.cb.onPlaySfx?.('click');
    this.selectedHeroId = nextHeroId;
    this.syncDraftFromSaved();
    this.selectedPreviewSkillId = '';
    this.ensureValidPreviewSkill();
    this.render(false);
  }

  private switchTab(tab: CenterTab): void {
    if (this.activeTab === tab) return;
    this.cb.onPlaySfx?.('click');
    this.activeTab = tab;
    if (tab === 'preview') this.ensureValidPreviewSkill();
    this.render(false);
  }

  private render(preserveScroll = true): void {
    if (!this.engine) return;
    const engine = this.engine;
    const heroId = this.selectedHeroId;
    const prog = engine.save.heroes[heroId];
    if (!prog) return;

    const prevLeftScroll = preserveScroll ? this.root.querySelector<HTMLElement>('.jcs-left-scroll')?.scrollTop ?? 0 : 0;
    const prevCenterScroll = preserveScroll ? this.root.querySelector<HTMLElement>('.jcs-center-scroll')?.scrollTop ?? 0 : 0;
    const prevRightScroll = preserveScroll ? this.root.querySelector<HTMLElement>('.jcs-right-scroll')?.scrollTop ?? 0 : 0;

    this.disposeTooltips();
    hideSkillTooltip();
    this.destroyPreviewWidget();

    this.root.innerHTML = '';
    const shell = document.createElement('div');
    shell.className = 'jcs-shell';

    shell.appendChild(this.buildHeader(engine, heroId, prog));

    const body = document.createElement('div');
    body.className = 'jcs-body';
    body.appendChild(this.buildTabRail(engine, heroId, prog));
    body.appendChild(this.buildLeftColumn(engine, heroId, prog));
    body.appendChild(this.buildCenterColumn(engine, heroId, prog));
    body.appendChild(this.buildRightColumn(engine, heroId, prog));
    shell.appendChild(body);

    shell.appendChild(this.buildFooterCarousel(engine, heroId));
    shell.appendChild(this.toastEl);

    this.root.appendChild(shell);

    if (preserveScroll) {
      const leftEl = this.root.querySelector<HTMLElement>('.jcs-left-scroll');
      const centerEl = this.root.querySelector<HTMLElement>('.jcs-center-scroll');
      const rightEl = this.root.querySelector<HTMLElement>('.jcs-right-scroll');
      if (leftEl) leftEl.scrollTop = prevLeftScroll;
      if (centerEl) centerEl.scrollTop = prevCenterScroll;
      if (rightEl) rightEl.scrollTop = prevRightScroll;
    }
  }

  private buildHeader(engine: TacticalEngine, heroId: string, prog: HeroProgress): HTMLElement {
    const cls = engine.getHeroClass(heroId);
    const roster = getHeroRosterIds(engine);
    const numLabel = getHeroNumberLabel(roster, heroId);
    const needXp = xpForNextLevel(prog.level);
    const xpPct = Math.min(100, Math.round((prog.xp / Math.max(1, needXp)) * 100));
    const preview = engine.previewHeroRoStats(heroId, this.draftRoStats);
    const stats = preview?.next ?? engine.getHeroDerivedStats(heroId);
    const pa = DEFAULT_HERO_SPAWN_BASE[heroId]?.maxPa ?? 3;

    const header = document.createElement('header');
    header.className = 'jcs-header';
    header.innerHTML = `
      <div class="jcs-head-hero">
        <div class="jcs-sprite-pedestal">
          <img src="${SPRITE_URLS[cls.sprite]}" alt="${escapeHtml(cls.name)}" />
        </div>
        <div class="jcs-head-titles">
          <div class="jcs-head-title-row">
            <span class="jcs-hero-num">${numLabel}</span>
            <h1 id="jcsHeroNameHeading" class="jcs-font-title jcs-hero-name">${escapeHtml(cls.emblem)} ${escapeHtml(cls.name)}</h1>
            <span class="jcs-tier-badge ${cls.tier === 2 ? 't2' : 't1'}">Tier ${cls.tier}</span>
          </div>
          <div class="jcs-head-sub-row">
            <span style="color:${cls.accent};font-weight:700">${escapeHtml(cls.role)}</span>
            <span class="jcs-lvl-pill">Nvl ${prog.level}</span>
            <div class="jcs-xp-wrap" title="Experiência para o próximo nível">
              <div class="jcs-xp-track"><div class="jcs-xp-fill" style="width:${xpPct}%"></div></div>
              <span class="jcs-xp-txt">${prog.xp}/${needXp} XP</span>
            </div>
          </div>
        </div>
      </div>

      <div class="jcs-head-stats" aria-label="Resumo de atributos principais">
        <div class="jcs-stat-chip"><span>HP</span><strong>${stats?.maxHp ?? 0}</strong></div>
        <div class="jcs-stat-chip"><span>PA</span><strong>${pa}</strong></div>
        <div class="jcs-stat-chip"><span>PM</span><strong>${stats?.maxPm ?? 4}</strong></div>
        <div class="jcs-stat-chip"><span>Salto</span><strong>${stats?.jump ?? 1}</strong></div>
        <div class="jcs-stat-chip"><span>Vel</span><strong>${stats?.spd ?? 10}</strong></div>
      </div>

      <div class="jcs-head-right">
        <div class="jcs-gold-pill" title="Tesouro do esquadrão">🪙 ${engine.save.gold} Ouro</div>
        <button id="jcsBackBtn" type="button" class="jcs-back-btn">← Voltar à Equipe</button>
      </div>
    `;

    header.querySelector<HTMLButtonElement>('#jcsBackBtn')!.onclick = () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onBackToSquad();
    };
    return header;
  }

  private buildTabRail(engine: TacticalEngine, heroId: string, prog: HeroProgress): HTMLElement {
    const aside = document.createElement('aside');
    aside.className = 'jcs-card jcs-rail';
    aside.setAttribute('aria-label', 'Navegação da ficha');

    const title = document.createElement('div');
    title.className = 'jcs-rail-title';
    title.textContent = 'Seções da Ficha';
    aside.appendChild(title);

    const tablist = document.createElement('div');
    tablist.className = 'jcs-tablist';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-orientation', 'vertical');
    tablist.setAttribute('aria-label', 'Abas do painel central');

    const canEvo = engine.canEvolve(heroId);
    const tabButtons: HTMLButtonElement[] = [];

    TAB_DEFS.forEach((t, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `jcs-tab-${t.id}`;
      btn.className = 'jcs-tab-btn';
      btn.setAttribute('role', 'tab');
      const selected = this.activeTab === t.id;
      btn.setAttribute('aria-selected', String(selected));
      btn.tabIndex = selected ? 0 : -1;

      let badgeHtml = '';
      if (t.id === 'skills') {
        if (canEvo) badgeHtml = '<span class="jcs-tab-badge evo">EVO!</span>';
        else if (prog.skillPoints > 0) badgeHtml = `<span class="jcs-tab-badge">${prog.skillPoints}</span>`;
      } else if (t.id === 'cards') {
        const used = (prog.equippedCards ?? []).filter(Boolean).length;
        badgeHtml = `<span style="font-size:10px;color:#9eb0c9">${used}/3</span>`;
      }

      btn.innerHTML = `
        <span class="jcs-tab-ico">${t.icon}</span>
        <span class="jcs-tab-lbl">${escapeHtml(t.label)}</span>
        ${badgeHtml}
      `;
      btn.onclick = () => this.switchTab(t.id);
      btn.onkeydown = (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowDown') nextIdx = (idx + 1) % TAB_DEFS.length;
        else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + TAB_DEFS.length) % TAB_DEFS.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = TAB_DEFS.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          const nextTab = TAB_DEFS[nextIdx];
          this.switchTab(nextTab.id);
          this.root.querySelector<HTMLButtonElement>(`#jcs-tab-${nextTab.id}`)?.focus();
        }
      };
      tabButtons.push(btn);
      tablist.appendChild(btn);
    });

    aside.appendChild(tablist);

    const foot = document.createElement('div');
    foot.className = 'jcs-rail-foot';
    foot.innerHTML = `
      <div><strong>Dica Tática:</strong></div>
      <div>Passe o mouse <strong>1s</strong> sobre qualquer skill para detalhes completos, ou clique em <strong>👁 Tiles</strong> para testar no grid 7×7.</div>
    `;
    aside.appendChild(foot);

    return aside;
  }

  private buildLeftColumn(engine: TacticalEngine, heroId: string, prog: HeroProgress): HTMLElement {
    const col = document.createElement('section');
    col.className = 'jcs-card jcs-col';
    col.setAttribute('aria-label', 'Equipamentos, Cartas e Bônus Ativos');

    const inner = document.createElement('div');
    inner.className = 'jcs-col-inner jcs-scroll jcs-left-scroll';

    const cls = engine.getHeroClass(heroId);
    const dualWield = canClassDualWield(cls.id);
    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    const mainIs2H = mainRef?.def.kind === 'weapon2h';

    // ── EQUIPAMENTOS (3 SLOTS)
    const eqHead = document.createElement('div');
    eqHead.className = 'jcs-sec-head';
    eqHead.innerHTML = `
      <h2 class="jcs-sec-title">Equipamentos</h2>
      <span class="jcs-sec-meta">${dualWield ? 'Dual Wield ⚔' : 'Arma + Escudo'}</span>
    `;
    inner.appendChild(eqHead);

    const eqList = document.createElement('div');
    eqList.className = 'jcs-slot-list';

    for (const slot of EQUIP_SLOTS) {
      const slotId = prog.equipped?.[slot] ?? null;
      const ref = resolveOwnedEquipmentRef(slotId, engine.save.ownedEquipment);
      const lockedBy2H = slot === 'offHand' && mainIs2H;
      const isFocused = this.activeTab === 'equipment' && this.equipSlotFilter === slot;

      const row = document.createElement('div');
      row.className = `jcs-equip-slot ${isFocused ? 'focused' : ''} ${lockedBy2H ? 'locked-2h' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-slot-main-btn';

      if (lockedBy2H) {
        btn.innerHTML = `
          <span class="jcs-slot-ico">🔒</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${SLOT_LABELS[slot]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">🔒 Ocupado por Arma 2M</span>
            <span class="jcs-slot-sub">${escapeHtml(mainRef!.def.name)}</span>
          </span>
        `;
      } else if (ref) {
        const stats = resolveEquipmentStats(ref.def.id, ref.rarity);
        const chips = formatBonusChips(stats, 3).join(' • ');
        const rColor = EQUIP_RARITY_COLOR[ref.rarity];
        const rLabel = EQUIP_RARITY_LABEL[ref.rarity];
        btn.innerHTML = `
          <span class="jcs-slot-ico">${ref.def.icon}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">
              <span>${SLOT_LABELS[slot]}</span>
              <span class="jcs-rarity-tag" style="color:${rColor}">${rLabel}</span>
            </span>
            <span class="jcs-slot-name" style="color:${rColor}">${escapeHtml(ref.def.name)}</span>
            <span class="jcs-slot-sub">${escapeHtml(chips || ref.def.desc)}</span>
          </span>
        `;
      } else {
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="opacity:0.45">+</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${SLOT_LABELS[slot]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">— Vazio —</span>
            <span class="jcs-slot-sub">Clique para equipar</span>
          </span>
        `;
      }

      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.activeTab = 'equipment';
        this.equipSlotFilter = slot;
        this.render(false);
      };
      row.appendChild(btn);

      if (ref && !lockedBy2H) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'jcs-clear-btn';
        clearBtn.textContent = '×';
        clearBtn.setAttribute('aria-label', `Desequipar ${SLOT_LABELS[slot]}`);
        clearBtn.title = `Remover ${ref.def.name}`;
        clearBtn.onclick = (e) => {
          e.stopPropagation();
          if (engine.unequipHeroSlot(heroId, slot)) {
            this.cb.onPlaySfx?.('undo');
            this.notifyToast(`${ref.def.name} removido de ${SLOT_LABELS[slot]}.`);
            this.cb.onDataChanged();
            this.render(true);
          }
        };
        row.appendChild(clearBtn);
      }

      eqList.appendChild(row);
    }

    const offHint = document.createElement('div');
    offHint.className = 'jcs-slot-hint';
    offHint.textContent = dualWield
      ? 'Mão Secundária: Aceita Escudo ou 2ª Arma 1M (50% ATK)'
      : 'Mão Secundária: Aceita Escudo ou Vazio';
    eqList.appendChild(offHint);
    inner.appendChild(eqList);

    // ── CARTAS NO PERSONAGEM (3 SLOTS)
    const cardHead = document.createElement('div');
    cardHead.className = 'jcs-sec-head';
    const equippedCardsCount = (prog.equippedCards ?? []).filter(Boolean).length;
    cardHead.innerHTML = `
      <h2 class="jcs-sec-title">Cartas no Personagem</h2>
      <span class="jcs-sec-meta">${equippedCardsCount}/3</span>
    `;
    inner.appendChild(cardHead);

    const cardList = document.createElement('div');
    cardList.className = 'jcs-slot-list';

    ([0, 1, 2] as const).forEach((slotIdx) => {
      const cardId = prog.equippedCards?.[slotIdx] ?? null;
      const cardDef = cardId ? CARDS[cardId] : undefined;
      const isFocused = this.activeTab === 'cards' && this.selectedCardSlot === slotIdx;

      const row = document.createElement('div');
      row.className = `jcs-card-slot ${isFocused ? 'focused' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-card-slot-btn';

      if (cardDef) {
        const owned = engine.save.ownedCards?.[cardDef.id] ?? 0;
        const usedTotal = getCardEquippedCount(engine.save, cardDef.id);
        const rColor = EQUIP_RARITY_COLOR[cardDef.rarity];
        const summary = formatBonusChips(cardDef.effects, 2).join(' • ');
        btn.innerHTML = `
          <span class="jcs-card-ico" style="border-color:${rColor}">${cardDef.icon}</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">
              <span>Slot ${slotIdx + 1}</span>
              <span style="color:#fde68a">(${usedTotal}/${owned} uso)</span>
            </span>
            <span class="jcs-slot-name" style="color:${rColor}">${escapeHtml(cardDef.name)}</span>
            <span class="jcs-slot-sub">${escapeHtml(summary)}</span>
          </span>
        `;
      } else {
        btn.innerHTML = `
          <span class="jcs-card-ico" style="opacity:0.45">🃏</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">Slot ${slotIdx + 1}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">— Vazio —</span>
            <span class="jcs-slot-sub">Clique para escolher carta</span>
          </span>
        `;
      }

      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.activeTab = 'cards';
        this.selectedCardSlot = slotIdx;
        this.render(false);
      };
      row.appendChild(btn);

      if (cardDef) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'jcs-clear-btn';
        clearBtn.textContent = '×';
        clearBtn.setAttribute('aria-label', `Remover carta do Slot ${slotIdx + 1}`);
        clearBtn.title = `Remover ${cardDef.name}`;
        clearBtn.onclick = (e) => {
          e.stopPropagation();
          if (engine.unequipHeroCard(heroId, slotIdx)) {
            this.cb.onPlaySfx?.('undo');
            this.notifyToast(`${cardDef.name} removida do Slot ${slotIdx + 1}.`);
            this.cb.onDataChanged();
            this.render(true);
          }
        };
        row.appendChild(clearBtn);
      }

      cardList.appendChild(row);
    });
    inner.appendChild(cardList);

    // ── RESUMO DE BÔNUS ATIVOS
    const perksHead = document.createElement('div');
    perksHead.className = 'jcs-sec-head';
    perksHead.innerHTML = `<h2 class="jcs-sec-title">Resumo de Bônus Ativos</h2>`;
    inner.appendChild(perksHead);

    const perks = collectActiveEquipmentAndCardPerks(engine, heroId);
    const perksBox = document.createElement('div');
    perksBox.className = 'jcs-perks-wrap';
    if (perks.length === 0) {
      perksBox.innerHTML = `<span style="font-size:10.5px;color:#94a3b8">Nenhum bônus especial ativo de equipamentos ou cartas.</span>`;
    } else {
      for (const p of perks) {
        const pill = document.createElement('span');
        pill.className = `jcs-perk-pill ${p.kind === 'special' ? 'special' : ''}`;
        pill.textContent = p.text;
        perksBox.appendChild(pill);
      }
    }
    inner.appendChild(perksBox);

    col.appendChild(inner);
    return col;
  }

  private buildCenterColumn(engine: TacticalEngine, heroId: string, prog: HeroProgress): HTMLElement {
    const col = document.createElement('main');
    col.className = 'jcs-card jcs-col jcs-col-center';
    col.setAttribute('role', 'tabpanel');
    col.setAttribute('aria-labelledby', `jcs-tab-${this.activeTab}`);

    const tabMeta = TAB_DEFS.find((t) => t.id === this.activeTab) ?? TAB_DEFS[0];

    const head = document.createElement('div');
    head.className = 'jcs-center-head';
    head.innerHTML = `
      <h2 class="jcs-font-title jcs-center-title">${tabMeta.icon} ${escapeHtml(tabMeta.label)}</h2>
      <span style="font-size:11px;color:#9eb0c9">${escapeHtml(engine.getHeroClass(heroId).name)}</span>
    `;
    col.appendChild(head);

    const scroll = document.createElement('div');
    scroll.className = 'jcs-center-scroll jcs-scroll';

    switch (this.activeTab) {
      case 'overview':
        this.renderOverviewPanel(scroll, engine, heroId, prog);
        break;
      case 'equipment':
        this.renderEquipmentPanel(scroll, engine, heroId, prog);
        break;
      case 'cards':
        this.renderCardsPanel(scroll, engine, heroId, prog);
        break;
      case 'skills':
        this.renderSkillsPanel(scroll, engine, heroId, prog);
        break;
      case 'preview':
        this.renderPreviewPanel(scroll, engine, heroId, prog);
        break;
    }

    col.appendChild(scroll);
    return col;
  }

  private renderOverviewPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    const cls = engine.getHeroClass(heroId);
    const dualWield = canClassDualWield(cls.id);
    const eqCount = EQUIP_SLOTS.filter((s) => Boolean(prog.equipped?.[s])).length;
    const cardCount = (prog.equippedCards ?? []).filter(Boolean).length;
    const canEvo = engine.canEvolve(heroId);

    const stage = document.createElement('div');
    stage.className = 'jcs-portrait-stage';
    stage.innerHTML = `
      <div class="jcs-portrait-frame">
        <img src="${PORTRAIT_URLS[cls.portrait]}" alt="Retrato de ${escapeHtml(cls.name)}" />
        <span class="jcs-portrait-emblem">${escapeHtml(cls.emblem)} Tier ${cls.tier}</span>
      </div>
      <div class="jcs-overview-info">
        <div>
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:${cls.accent}">
            ${escapeHtml(cls.role)}
          </div>
          <div class="jcs-font-title" style="font-size:21px;font-weight:700;color:#fff8e7;margin-top:2px">
            ${escapeHtml(cls.name)}
          </div>
        </div>

        <div class="jcs-parchment-note">${escapeHtml(cls.tagline)}</div>

        <div class="jcs-overview-grid">
          <div class="jcs-mini-box">
            <span>Estilo de Armas</span>
            <strong>${dualWield ? '⚔ Dual Wield (1M + 1M)' : '🛡 Arma + Escudo'}</strong>
          </div>
          <div class="jcs-mini-box">
            <span>Equipamento / Cartas</span>
            <strong>${eqCount}/3 Itens • ${cardCount}/3 Cartas</strong>
          </div>
          <div class="jcs-mini-box">
            <span>Loadout de Skills</span>
            <strong>${prog.equippedSkills.length}/${MAX_EQUIPPED_SKILLS} Slots • ${prog.skillPoints} pts livre(s)</strong>
          </div>
          <div class="jcs-mini-box">
            <span>Arte Suprema</span>
            <strong>${cls.ultimateId ? escapeHtml((engine.getSkillDef(cls.ultimateId) ?? SKILLS[cls.ultimateId])?.name ?? 'Desbloqueada') : `🔒 Tier 2 (Nvl ${DEMO_EVOLUTION_LEVEL})`}</strong>
          </div>
        </div>

        <div>
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#dfc37d;margin-bottom:4px">
            Postura no Modo Automático
          </div>
          <div class="jcs-role-pills" id="jcsOverviewRoles"></div>
        </div>

        ${canEvo ? `
          <button type="button" id="jcsOverviewEvoCta" class="jcs-action-btn emerald">
            ★ Evolução Tier 2 Disponível! Abrir Skills &amp; Evoluções →
          </button>
        ` : ''}

        <div class="jcs-quick-links">
          <button type="button" class="jcs-action-btn" data-jump-tab="equipment">⚔ Gerenciar Equipamentos</button>
          <button type="button" class="jcs-action-btn" data-jump-tab="cards">🃏 Equipar Cartas</button>
          <button type="button" class="jcs-action-btn" data-jump-tab="skills">✦ Skills &amp; Loadout</button>
          <button type="button" class="jcs-action-btn" data-jump-tab="preview">👁 Testar Tiles 7×7</button>
        </div>
      </div>
    `;

    const rolesWrap = stage.querySelector<HTMLElement>('#jcsOverviewRoles')!;
    const currentRole: HeroAIRole = prog.aiRole ?? 'tactical';
    for (const r of ['guardian', 'tactical', 'aggressive', 'support'] as HeroAIRole[]) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jcs-pill-btn ${currentRole === r ? 'active' : ''}`;
      btn.textContent = AI_ROLE_LABELS[r];
      btn.onclick = () => {
        if (engine.setAIRole(heroId, r)) {
          this.cb.onPlaySfx?.('click');
          this.cb.onDataChanged();
          this.render(true);
        }
      };
      rolesWrap.appendChild(btn);
    }

    const evoCta = stage.querySelector<HTMLButtonElement>('#jcsOverviewEvoCta');
    if (evoCta) evoCta.onclick = () => this.switchTab('skills');

    stage.querySelectorAll<HTMLButtonElement>('[data-jump-tab]').forEach((b) => {
      b.onclick = () => {
        const next = b.dataset.jumpTab as CenterTab;
        if (next) this.switchTab(next);
      };
    });

    container.appendChild(stage);
  }

  private renderEquipmentPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    const cls = engine.getHeroClass(heroId);
    const dualWield = canClassDualWield(cls.id);
    const owned = engine.save.ownedEquipment ?? [];

    const bar = document.createElement('div');
    bar.className = 'jcs-filter-bar';

    const slotFilters = document.createElement('div');
    slotFilters.className = 'jcs-filter-group';
    const slotChoices: Array<{ id: EquipSlotFilter; label: string }> = [
      { id: 'all', label: 'Todos' },
      { id: 'mainHand', label: 'Mão Principal' },
      { id: 'offHand', label: 'Mão Secundária' },
      { id: 'armor', label: 'Armadura' },
    ];
    for (const sc of slotChoices) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jcs-pill-btn ${this.equipSlotFilter === sc.id ? 'active' : ''}`;
      btn.textContent = sc.label;
      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.equipSlotFilter = sc.id;
        this.render(false);
      };
      slotFilters.appendChild(btn);
    }
    bar.appendChild(slotFilters);

    const compatBtn = document.createElement('button');
    compatBtn.type = 'button';
    compatBtn.className = `jcs-pill-btn ${this.equipCompatOnly ? 'active' : ''}`;
    compatBtn.textContent = this.equipCompatOnly ? `✓ Compatíveis (${cls.shortName})` : 'Mostrar Todos';
    compatBtn.onclick = () => {
      this.cb.onPlaySfx?.('click');
      this.equipCompatOnly = !this.equipCompatOnly;
      this.render(false);
    };
    bar.appendChild(compatBtn);
    container.appendChild(bar);

    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    if (this.equipSlotFilter === 'offHand') {
      const note = document.createElement('div');
      note.className = 'jcs-banner-warn';
      note.textContent = mainRef?.def.kind === 'weapon2h'
        ? `🔒 Mão Principal usa "${mainRef.def.name}" (2 Mãos). Equipar um item aqui removerá a arma de 2 Mãos.`
        : dualWield
        ? '⚔ Dual Wield ativo: aceita Escudos ou 2ª Arma 1M (ofensiva da 2ª arma aplica 50%).'
        : '🛡 Esta classe aceita Escudos na Mão Secundária (ou pode ficar vazia).';
      container.appendChild(note);
    }

    const resolveTargetSlotForItem = (def: EquipmentDef): EquipSlot => {
      if (def.kind === 'armor') return 'armor';
      if (def.kind === 'shield') return 'offHand';
      if (def.kind === 'weapon2h') return 'mainHand';
      if (this.equipSlotFilter === 'offHand') return 'offHand';
      return 'mainHand';
    };

    const matchesSlotFilter = (def: EquipmentDef): boolean => {
      if (this.equipSlotFilter === 'all') return true;
      if (this.equipSlotFilter === 'mainHand') return def.kind === 'weapon1h' || def.kind === 'weapon2h';
      if (this.equipSlotFilter === 'offHand') return def.kind === 'shield' || def.kind === 'weapon1h';
      return def.kind === 'armor';
    };

    const entries = owned
      .map((item) => {
        const def = EQUIPMENT[item.defId];
        if (!def || !matchesSlotFilter(def)) return null;
        const targetSlot = resolveTargetSlotForItem(def);
        const compat = canClassUseEquipment(cls.id, def, targetSlot);
        const owner = findEquipmentOwner(engine.save, item.instanceId);
        const equippedHere = owner?.heroId === heroId && owner.slot === targetSlot;
        return { item, def, targetSlot, compat, owner, equippedHere };
      })
      .filter((e): e is NonNullable<typeof e> => Boolean(e))
      .filter((e) => (this.equipCompatOnly ? e.compat.ok || e.equippedHere : true))
      .sort((a, b) => {
        if (a.equippedHere !== b.equippedHere) return a.equippedHere ? -1 : 1;
        if (a.compat.ok !== b.compat.ok) return a.compat.ok ? -1 : 1;
        const rd = RARITY_RANK[b.item.rarity] - RARITY_RANK[a.item.rarity];
        if (rd !== 0) return rd;
        return a.def.name.localeCompare(b.def.name, 'pt-BR');
      });

    const list = document.createElement('div');
    list.className = 'jcs-item-list';

    if (entries.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'jcs-mini-box';
      empty.innerHTML = '<span>Inventário</span><strong>Nenhum equipamento encontrado para este filtro.</strong>';
      list.appendChild(empty);
      container.appendChild(list);
      return;
    }

    for (const entry of entries) {
      const { item, def, targetSlot, compat, owner, equippedHere } = entry;
      const rColor = EQUIP_RARITY_COLOR[item.rarity];
      const rLabel = EQUIP_RARITY_LABEL[item.rarity];
      const resolvedStats = resolveEquipmentStats(def.id, item.rarity);
      const statChips = formatBonusChips(resolvedStats, 8);
      const deltas = compat.ok && !equippedHere ? simulateEquipmentComparison(engine, heroId, item, targetSlot) : null;

      const deltaChips: string[] = [];
      if (deltas) {
        for (const dm of DELTA_STAT_META) {
          const d = deltas[dm.key];
          if (!d) continue;
          const sign = d > 0 ? '+' : '';
          deltaChips.push(
            `<span class="jcs-stat-pill ${d > 0 ? 'jcs-delta-pos' : 'jcs-delta-neg'}">${sign}${d}${dm.suffix ?? ''} ${dm.label}</span>`
          );
        }
      }

      let ownerHtml = '';
      if (owner && owner.heroId !== heroId) {
        const ownerCls = engine.getHeroClass(owner.heroId);
        ownerHtml = `<span class="jcs-owner-warn">⚠ Em uso por ${escapeHtml(ownerCls.shortName)} (${SLOT_LABELS[owner.slot]})</span>`;
      } else if (owner && owner.heroId === heroId && owner.slot !== targetSlot) {
        ownerHtml = `<span class="jcs-stat-pill">Equipado na ${SLOT_LABELS[owner.slot]}</span>`;
      }

      const row = document.createElement('div');
      row.className = `jcs-item-row ${equippedHere ? 'equipped' : ''} ${!compat.ok ? 'incompat' : ''}`;
      row.innerHTML = `
        <div class="jcs-item-top">
          <div class="jcs-item-ident">
            <span class="jcs-item-ico" style="border-color:${rColor}">${def.icon}</span>
            <div style="min-width:0">
              <div class="jcs-item-title">
                <span style="color:${rColor}">${escapeHtml(def.name)}</span>
                <span class="jcs-rarity-tag" style="color:${rColor}">${rLabel}</span>
                <span class="jcs-stat-pill">${KIND_LABELS[def.kind]}</span>
              </div>
              <div class="jcs-item-desc">${escapeHtml(def.desc)}</div>
            </div>
          </div>
          <div class="jcs-filter-group" style="flex-shrink:0"></div>
        </div>
        <div class="jcs-chips-row">
          ${statChips.map((c) => `<span class="jcs-stat-pill">${escapeHtml(c)}</span>`).join('')}
          ${ownerHtml}
        </div>
        ${deltaChips.length > 0 ? `
          <div class="jcs-chips-row">
            <span style="font-size:10px;color:#9eb0c9;font-weight:700;align-self:center">Ao equipar (${SLOT_LABELS[targetSlot]}):</span>
            ${deltaChips.join('')}
          </div>
        ` : !compat.ok ? `
          <div style="font-size:10.5px;color:#fca5a5">✕ ${escapeHtml(compat.reason ?? 'Incompatível')}</div>
        ` : ''}
      `;

      const actionsEl = row.querySelector<HTMLElement>('.jcs-filter-group')!;
      if (equippedHere) {
        const unBtn = document.createElement('button');
        unBtn.type = 'button';
        unBtn.className = 'jcs-action-btn danger';
        unBtn.textContent = 'Desequipar';
        unBtn.onclick = () => {
          if (engine.unequipHeroSlot(heroId, targetSlot)) {
            this.cb.onPlaySfx?.('undo');
            this.notifyToast(`${def.name} desequipado.`);
            this.cb.onDataChanged();
            this.render(true);
          }
        };
        actionsEl.appendChild(unBtn);
      } else if (compat.ok) {
        const eqBtn = document.createElement('button');
        eqBtn.type = 'button';
        eqBtn.className = `jcs-action-btn ${owner && owner.heroId !== heroId ? '' : 'primary'}`;
        eqBtn.textContent = owner && owner.heroId !== heroId
          ? 'Transferir & Equipar'
          : owner && owner.heroId === heroId && owner.slot !== targetSlot
          ? `Mover p/ ${targetSlot === 'offHand' ? 'Mão 2' : 'Mão 1'}`
          : this.equipSlotFilter === 'all' && def.kind === 'weapon1h'
          ? 'Equipar Mão 1'
          : 'Equipar';
        eqBtn.onclick = () => {
          const res = engine.equipHeroItem(heroId, item.instanceId, targetSlot);
          if (res.ok) {
            this.cb.onPlaySfx?.('equip');
            this.notifyToast(`${def.name} equipado em ${SLOT_LABELS[targetSlot]}!`);
            this.cb.onDataChanged();
            this.render(true);
          } else {
            this.notifyToast(res.reason ?? 'Não foi possível equipar.');
          }
        };
        actionsEl.appendChild(eqBtn);

        if (this.equipSlotFilter === 'all' && def.kind === 'weapon1h' && dualWield && !(owner?.heroId === heroId && owner.slot === 'offHand')) {
          const offBtn = document.createElement('button');
          offBtn.type = 'button';
          offBtn.className = 'jcs-action-btn';
          offBtn.textContent = 'Mão 2 (50%)';
          offBtn.title = 'Equipar como 2ª Arma na Mão Secundária (50% ATK/MATK/Dist)';
          offBtn.onclick = () => {
            const res = engine.equipHeroItem(heroId, item.instanceId, 'offHand');
            if (res.ok) {
              this.cb.onPlaySfx?.('equip');
              this.notifyToast(`${def.name} equipado na Mão Secundária!`);
              this.cb.onDataChanged();
              this.render(true);
            } else {
              this.notifyToast(res.reason ?? 'Não foi possível equipar.');
            }
          };
          actionsEl.appendChild(offBtn);
        }
      }

      list.appendChild(row);
    }

    container.appendChild(list);
  }

  private renderCardsPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    const topBar = document.createElement('div');
    topBar.className = 'jcs-filter-bar';

    const slotGroup = document.createElement('div');
    slotGroup.className = 'jcs-filter-group';
    ([0, 1, 2] as const).forEach((idx) => {
      const cid = prog.equippedCards?.[idx] ?? null;
      const cdef = cid ? CARDS[cid] : undefined;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jcs-pill-btn ${this.selectedCardSlot === idx ? 'active' : ''}`;
      btn.textContent = cdef ? `Slot ${idx + 1}: ${cdef.icon} ${cdef.name.replace('Carta ', '')}` : `Slot ${idx + 1}: Vazio`;
      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.selectedCardSlot = idx;
        this.render(false);
      };
      slotGroup.appendChild(btn);
    });
    topBar.appendChild(slotGroup);

    const curCardId = prog.equippedCards?.[this.selectedCardSlot] ?? null;
    if (curCardId) {
      const remBtn = document.createElement('button');
      remBtn.type = 'button';
      remBtn.className = 'jcs-action-btn danger';
      remBtn.style.minHeight = '28px';
      remBtn.textContent = `Limpar Slot ${this.selectedCardSlot + 1}`;
      remBtn.onclick = () => {
        if (engine.unequipHeroCard(heroId, this.selectedCardSlot)) {
          this.cb.onPlaySfx?.('undo');
          this.notifyToast(`Slot ${this.selectedCardSlot + 1} limpo.`);
          this.cb.onDataChanged();
          this.render(true);
        }
      };
      topBar.appendChild(remBtn);
    }
    container.appendChild(topBar);

    const tip = document.createElement('div');
    tip.className = 'jcs-parchment-note';
    tip.style.fontSize = '11px';
    tip.textContent = 'Cada herói possui 3 slots diretos de cartas. É permitido repetir a mesma carta se você possuir cópias suficientes no grimório!';
    container.appendChild(tip);

    const list = document.createElement('div');
    list.className = 'jcs-item-list';

    for (const cardId of CARD_IDS) {
      const card = CARDS[cardId];
      if (!card) continue;
      const owned = engine.save.ownedCards?.[cardId] ?? 0;
      const usedTotal = getCardEquippedCount(engine.save, cardId);
      const usedExcludingTarget = getCardEquippedCount(engine.save, cardId, { heroId, slotIndex: this.selectedCardSlot });
      const availableForSlot = Math.max(0, owned - usedExcludingTarget);
      const isInThisSlot = curCardId === cardId;
      const rColor = EQUIP_RARITY_COLOR[card.rarity];
      const rLabel = EQUIP_RARITY_LABEL[card.rarity];

      // Find holders across roster for clear UX and transfer button
      const holders: Array<{ hid: string; name: string; count: number }> = [];
      for (const hid of getHeroRosterIds(engine)) {
        const hp = engine.save.heroes[hid];
        const count = (hp?.equippedCards ?? []).filter((c) => c === cardId).length;
        if (count > 0) {
          holders.push({ hid, name: engine.getHeroClass(hid).shortName, count });
        }
      }
      const otherHolder = holders.find((h) => h.hid !== heroId);

      const row = document.createElement('div');
      row.className = `jcs-item-row ${isInThisSlot ? 'equipped' : ''} ${owned === 0 ? 'incompat' : ''}`;
      row.innerHTML = `
        <div class="jcs-item-top">
          <div class="jcs-item-ident">
            <span class="jcs-item-ico" style="border-color:${rColor}">${card.icon}</span>
            <div style="min-width:0">
              <div class="jcs-item-title">
                <span style="color:${rColor}">${escapeHtml(card.name)}</span>
                <span class="jcs-rarity-tag" style="color:${rColor}">${rLabel}</span>
                <span class="jcs-stat-pill" style="color:#fde68a">Estoque: ${owned} • Em uso: ${usedTotal} • Livres: ${Math.max(0, owned - usedTotal)}</span>
              </div>
              <div class="jcs-item-desc">${escapeHtml(card.subtitle)} — ${escapeHtml(card.desc)}</div>
            </div>
          </div>
          <div class="jcs-filter-group" style="flex-shrink:0"></div>
        </div>
        <div class="jcs-chips-row">
          ${formatBonusChips(card.effects, 6).map((c) => `<span class="jcs-stat-pill">${escapeHtml(c)}</span>`).join('')}
          ${holders.map((h) => `<span class="jcs-owner-warn">Em ${escapeHtml(h.name)} ×${h.count}</span>`).join('')}
        </div>
      `;

      const actBox = row.querySelector<HTMLElement>('.jcs-filter-group')!;
      if (isInThisSlot) {
        const remBtn = document.createElement('button');
        remBtn.type = 'button';
        remBtn.className = 'jcs-action-btn danger';
        remBtn.textContent = 'Remover';
        remBtn.onclick = () => {
          if (engine.unequipHeroCard(heroId, this.selectedCardSlot)) {
            this.cb.onPlaySfx?.('undo');
            this.notifyToast(`${card.name} removida do Slot ${this.selectedCardSlot + 1}.`);
            this.cb.onDataChanged();
            this.render(true);
          }
        };
        actBox.appendChild(remBtn);
      } else if (owned === 0) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jcs-action-btn';
        btn.disabled = true;
        btn.textContent = '0 Cópias';
        actBox.appendChild(btn);
      } else if (availableForSlot > 0) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jcs-action-btn primary';
        btn.textContent = `Equipar Slot ${this.selectedCardSlot + 1}`;
        btn.onclick = () => {
          const res = engine.equipHeroCard(heroId, this.selectedCardSlot, cardId, false);
          if (res.ok) {
            this.cb.onPlaySfx?.('equip');
            this.notifyToast(`${card.name} equipada no Slot ${this.selectedCardSlot + 1}!`);
            this.cb.onDataChanged();
            this.render(true);
          } else {
            this.notifyToast(res.reason ?? 'Não foi possível equipar carta.');
          }
        };
        actBox.appendChild(btn);
      } else if (otherHolder) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jcs-action-btn';
        btn.textContent = `Transferir de ${otherHolder.name}`;
        btn.onclick = () => {
          const res = engine.equipHeroCard(heroId, this.selectedCardSlot, cardId, true);
          if (res.ok) {
            this.cb.onPlaySfx?.('equip');
            this.notifyToast(`${card.name} transferida de ${otherHolder.name} para Slot ${this.selectedCardSlot + 1}!`);
            this.cb.onDataChanged();
            this.render(true);
          } else {
            this.notifyToast(res.reason ?? 'Não foi possível transferir.');
          }
        };
        actBox.appendChild(btn);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jcs-action-btn';
        btn.disabled = true;
        btn.textContent = 'Todas neste herói';
        actBox.appendChild(btn);
      }

      list.appendChild(row);
    }

    container.appendChild(list);
  }

  private renderSkillsPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    const cls = engine.getHeroClass(heroId);
    const choices = getClassChoicesForHero(heroId);
    const unlockedEvo = prog.level >= DEMO_EVOLUTION_LEVEL;

    // ── EVOLUÇÕES DE CLASSE (TIER 1 -> TIER 2)
    const evoHead = document.createElement('div');
    evoHead.className = 'jcs-sec-head';
    evoHead.innerHTML = `
      <h3 class="jcs-sec-title">⚡ Evoluções Tier 2 ${cls.tier === 1 ? '(Escolha um Caminho)' : '(Ramo Ativo • Pode alternar)'}</h3>
      <span class="jcs-sec-meta">Demo: Nvl ${DEMO_EVOLUTION_LEVEL} • Campanha: Nvl ${RECOMMENDED_EVOLUTION_LEVEL}</span>
    `;
    container.appendChild(evoHead);

    const evoGrid = document.createElement('div');
    evoGrid.className = 'jcs-evo-grid';

    for (const ch of choices) {
      evoGrid.appendChild(this.buildEvolutionCard(engine, heroId, prog, cls, ch, unlockedEvo));
    }
    container.appendChild(evoGrid);

    // ── ÁRVORE DE SKILLS & LOADOUT LIVRE DE 5 SLOTS
    const treeHead = document.createElement('div');
    treeHead.className = 'jcs-sec-head';
    treeHead.innerHTML = `
      <h3 class="jcs-sec-title">✦ Árvore Completa &amp; Loadout Livre (Ativas + Passivas)</h3>
      <span class="jcs-sec-meta">Pontos de Skill: <strong style="color:#fde047">${prog.skillPoints}</strong> • Loadout: <strong>${prog.equippedSkills.length}/${MAX_EQUIPPED_SKILLS}</strong></span>
    `;
    container.appendChild(treeHead);

    const grid = document.createElement('div');
    grid.className = 'jcs-skill-grid';

    const poolEntries = getCompleteHeroSkillIds(engine, heroId);
    for (const { id: sid, source } of poolEntries) {
      const def = engine.getSkillDef(sid) ?? SKILLS[sid];
      if (!def) continue;
      grid.appendChild(this.buildSkillTreeCard(engine, heroId, prog, def, source));
    }

    if (cls.ultimateId) {
      const ultDef = engine.getSkillDef(cls.ultimateId) ?? SKILLS[cls.ultimateId];
      if (ultDef) {
        grid.appendChild(this.buildUltimateTreeCard(ultDef));
      }
    }

    container.appendChild(grid);
  }

  private buildEvolutionCard(
    engine: TacticalEngine,
    heroId: string,
    prog: HeroProgress,
    curCls: HeroClassDef,
    choice: HeroClassDef,
    unlockedEvo: boolean
  ): HTMLElement {
    const isCurrent = curCls.id === choice.id;
    const bonuses: string[] = [];
    if (choice.bonusHp) bonuses.push(`+${choice.bonusHp} HP`);
    if (choice.bonusPm) bonuses.push(`+${choice.bonusPm} PM`);
    if (choice.bonusSpd) bonuses.push(`+${choice.bonusSpd} Vel`);
    if (choice.bonusJump) bonuses.push(`+${choice.bonusJump} Salto`);

    const card = document.createElement('div');
    card.className = `jcs-evo-card ${isCurrent ? 'current' : ''} ${unlockedEvo && !isCurrent ? 'ready' : ''}`;
    card.style.setProperty('--evo-accent', choice.accent);

    card.innerHTML = `
      <div class="jcs-evo-top">
        <img src="${PORTRAIT_URLS[choice.portrait]}" alt="${escapeHtml(choice.name)}" />
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:800;color:#fff8e7">${escapeHtml(choice.emblem)} ${escapeHtml(choice.name)}</div>
          <div style="font-size:10px;font-weight:700;color:${choice.accent}">${escapeHtml(choice.role)}</div>
          <div style="font-size:9.5px;color:#fde68a;font-weight:700;margin-top:1px">${escapeHtml(bonuses.join(' • '))}</div>
        </div>
      </div>
      <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3">${escapeHtml(choice.tagline)}</div>
      <div style="font-size:9.5px;font-weight:800;color:#9eb0c9;text-transform:uppercase;letter-spacing:0.04em">Desbloqueia:</div>
      <div class="jcs-evo-skills-box"></div>
      <button type="button" class="jcs-action-btn ${!isCurrent && unlockedEvo ? 'emerald' : ''}" ${!unlockedEvo || isCurrent ? 'disabled' : ''}>
        ${isCurrent ? '✓ Classe Ativa' : unlockedEvo ? (curCls.tier === 1 ? '✦ Evoluir!' : '⇄ Trocar Ramo') : `🔒 Requer Nvl ${DEMO_EVOLUTION_LEVEL}`}
      </button>
    `;

    const chipsBox = card.querySelector<HTMLElement>('.jcs-evo-skills-box')!;
    for (const sid of [...choice.skills, choice.passiveId]) {
      const def = engine.getSkillDef(sid) ?? SKILLS[sid];
      if (!def) continue;
      const chip = document.createElement('span');
      chip.className = 'jcs-evo-skill-chip';
      chip.textContent = `${def.icon} ${def.name}`;
      this.registerTooltip(
        chip,
        () => ({
          skill: def,
          level: prog.skills[sid] ?? 0,
          equipped: prog.equippedSkills.includes(sid),
        })
      );
      chipsBox.appendChild(chip);
    }

    if (choice.ultimateId) {
      const ultDef = engine.getSkillDef(choice.ultimateId) ?? SKILLS[choice.ultimateId];
      if (ultDef) {
        const uChip = document.createElement('span');
        uChip.className = 'jcs-evo-skill-chip ult';
        uChip.textContent = `☀ Suprema: ${ultDef.name}`;
        this.registerTooltip(
          uChip,
          () => ({
            skill: ultDef,
            level: 1,
            equipped: curCls.id === choice.id,
          })
        );
        chipsBox.appendChild(uChip);
      }
    }

    const evoBtn = card.querySelector<HTMLButtonElement>('button')!;
    evoBtn.onclick = () => {
      if (engine.evolveClass(heroId, choice.id)) {
        this.cb.onPlaySfx?.('levelup');
        this.notifyToast(`${curCls.name} evoluiu para ${choice.name}!`);
        this.cb.onDataChanged();
        this.render(true);
      }
    };

    return card;
  }

  private buildSkillTreeCard(
    engine: TacticalEngine,
    heroId: string,
    prog: HeroProgress,
    def: SkillDef,
    source: 'tier1' | 'tier2' | 'learned'
  ): HTMLElement {
    const lvl = prog.skills[def.id] ?? 0;
    const maxed = lvl >= MAX_SKILL_LEVEL;
    const slotIndex = prog.equippedSkills.indexOf(def.id);
    const isEquipped = slotIndex !== -1;
    const canUpgrade = prog.skillPoints > 0 && !maxed;
    const loadoutFull = prog.equippedSkills.length >= MAX_EQUIPPED_SKILLS;

    let pipsHtml = '';
    for (let i = 0; i < MAX_SKILL_LEVEL; i++) {
      pipsHtml += `<span class="jcs-pip ${i < lvl ? 'on' : ''}"></span>`;
    }

    const curText = lvl > 0 ? def.levels[lvl - 1].summary : 'Bloqueada — invista 1 pt para aprender';
    const nextText = !maxed ? `Próx Lv ${lvl + 1}: ${def.levels[lvl].summary}` : 'Nível Máximo (Lv 3)';

    const card = document.createElement('div');
    card.className = `jcs-skill-card ${lvl > 0 ? 'unlocked' : ''} ${isEquipped ? 'equipped' : ''} ${def.isPassive ? 'passive' : ''}`;
    card.innerHTML = `
      <div class="jcs-sk-head">
        <div class="jcs-sk-ico">${def.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12px;font-weight:800;color:#fff8e7;line-height:1.15">${escapeHtml(def.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:3px">
            <span class="jcs-tag ${def.isPassive ? 'pas' : 'act'}">${def.isPassive ? 'Passiva' : 'Ativa'}</span>
            <span class="jcs-tag tier">${source === 'tier1' ? 'Tier 1' : source === 'tier2' ? 'Tier 2' : 'Extra'}</span>
            <span class="jcs-pips">${pipsHtml}</span>
            <span style="font-size:9.5px;color:#fde68a;font-weight:700">Lv ${lvl}/3</span>
          </div>
        </div>
      </div>
      <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3">${escapeHtml(def.desc)}</div>
      <div style="font-size:10px;font-weight:700;color:#f8f5ec;padding:4px 6px;border-radius:6px;background:rgba(9,14,26,0.6)">
        ${escapeHtml(curText)}
      </div>
      <div style="font-size:9.5px;font-weight:700;color:${maxed ? '#6ee7b7' : '#fde68a'}">
        ${escapeHtml(nextText)}
      </div>
      <div class="jcs-sk-actions"></div>
    `;

    this.registerTooltip(
      card,
      () => ({
        skill: def,
        level: lvl,
        equipped: isEquipped,
      })
    );

    const actions = card.querySelector<HTMLElement>('.jcs-sk-actions')!;

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = `jcs-action-btn ${canUpgrade ? 'primary' : ''}`;
    upBtn.disabled = !canUpgrade;
    upBtn.textContent = maxed ? 'MAX' : lvl === 0 ? 'Desbloquear (1 pt)' : '+ Evoluir (1 pt)';
    upBtn.onclick = () => {
      if (engine.upgradeSkill(heroId, def.id)) {
        this.cb.onPlaySfx?.('levelup');
        this.notifyToast(`${def.name} evoluiu para Nível ${lvl + 1}!`);
        this.cb.onDataChanged();
        this.render(true);
      }
    };
    actions.appendChild(upBtn);

    const eqBtn = document.createElement('button');
    eqBtn.type = 'button';
    if (lvl === 0) {
      eqBtn.className = 'jcs-action-btn';
      eqBtn.disabled = true;
      eqBtn.textContent = 'Bloqueada';
    } else if (isEquipped) {
      eqBtn.className = 'jcs-action-btn danger';
      eqBtn.textContent = `Desequipar [#${slotIndex + 1}]`;
      eqBtn.onclick = () => {
        if (engine.unequipHeroSkill(heroId, def.id)) {
          this.cb.onPlaySfx?.('undo');
          this.notifyToast(`${def.name} removida do loadout.`);
          this.cb.onDataChanged();
          this.render(true);
        }
      };
    } else {
      eqBtn.className = `jcs-action-btn ${!loadoutFull ? 'emerald' : ''}`;
      eqBtn.disabled = loadoutFull;
      eqBtn.textContent = loadoutFull ? 'Loadout 5/5' : 'Equipar';
      eqBtn.onclick = () => {
        const res = engine.equipHeroSkill(heroId, def.id);
        if (res.ok) {
          this.cb.onPlaySfx?.('equip');
          this.notifyToast(`${def.name} equipada no loadout!`);
          this.cb.onDataChanged();
          this.render(true);
        } else {
          this.notifyToast(res.reason ?? 'Loadout cheio.');
        }
      };
    }
    actions.appendChild(eqBtn);

    const tileBtn = document.createElement('button');
    tileBtn.type = 'button';
    tileBtn.className = 'jcs-action-btn';
    tileBtn.setAttribute('aria-label', `Pré-visualizar tiles de ${def.name}`);
    tileBtn.textContent = '👁 Tiles';
    tileBtn.onclick = () => {
      this.cb.onPlaySfx?.('click');
      this.selectedPreviewSkillId = def.id;
      this.activeTab = 'preview';
      this.render(false);
    };
    actions.appendChild(tileBtn);

    return card;
  }

  private buildUltimateTreeCard(def: SkillDef): HTMLElement {
    const spec = def.levels[0];
    const card = document.createElement('div');
    card.className = 'jcs-skill-card ultimate';
    card.innerHTML = `
      <div class="jcs-sk-head">
        <div class="jcs-sk-ico" style="border-color:#fde047">${def.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12px;font-weight:800;color:#fef08a">${escapeHtml(def.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;margin-top:3px">
            <span class="jcs-tag ult">Arte Suprema</span>
            <span class="jcs-tag tier">100% Fúria</span>
          </div>
        </div>
      </div>
      <div style="font-size:10.5px;color:#f3ebd3;line-height:1.3">${escapeHtml(def.desc)}</div>
      <div style="font-size:10px;font-weight:700;color:#fef08a;padding:4px 6px;border-radius:6px;background:rgba(9,14,26,0.6)">
        ${escapeHtml(spec.summary)}
      </div>
      <div class="jcs-sk-actions">
        <button type="button" class="jcs-action-btn" data-preview-ult="1">👁 Tiles</button>
      </div>
    `;

    this.registerTooltip(card, () => ({ skill: def, level: 1, equipped: true }));

    card.querySelector<HTMLButtonElement>('[data-preview-ult]')!.onclick = () => {
      this.cb.onPlaySfx?.('click');
      this.selectedPreviewSkillId = def.id;
      this.activeTab = 'preview';
      this.render(false);
    };
    return card;
  }

  private renderPreviewPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    this.ensureValidPreviewSkill();
    const skillIds = this.getPreviewableSkillIds(heroId);

    const pillsWrap = document.createElement('div');
    pillsWrap.className = 'jcs-preview-pills';

    const resolveLearnedLevel = (def: SkillDef): 1 | 2 | 3 => {
      const raw = def.isUltimate ? 1 : (prog.skills[def.id] ?? 1);
      return Math.max(1, Math.min(3, raw)) as 1 | 2 | 3;
    };

    const pillButtons = new Map<string, HTMLButtonElement>();
    for (const sid of skillIds) {
      const def = engine.getSkillDef(sid) ?? SKILLS[sid];
      if (!def) continue;
      const isSelected = this.selectedPreviewSkillId === sid;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jcs-pill-btn ${isSelected ? 'active' : ''}`;
      btn.textContent = `${def.icon} ${def.name}${def.isUltimate ? ' (Suprema)' : ''}`;
      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.selectedPreviewSkillId = sid;
        pillButtons.forEach((b, id) => b.classList.toggle('active', id === sid));
        if (this.previewWidget) {
          this.previewWidget.setSkill(def, resolveLearnedLevel(def));
          this.previewWidget.playPulse();
        } else {
          this.render(false);
        }
      };
      pillButtons.set(sid, btn);
      pillsWrap.appendChild(btn);
    }
    container.appendChild(pillsWrap);

    const activeDef =
      (this.selectedPreviewSkillId && (engine.getSkillDef(this.selectedPreviewSkillId) ?? SKILLS[this.selectedPreviewSkillId])) ||
      null;

    if (!activeDef) {
      const empty = document.createElement('div');
      empty.className = 'jcs-mini-box';
      empty.textContent = 'Nenhuma habilidade disponível para pré-visualização.';
      container.appendChild(empty);
      return;
    }

    const stage = document.createElement('div');
    stage.className = 'jcs-preview-stage';

    const host = document.createElement('div');
    host.className = 'jcs-preview-widget-host';
    stage.appendChild(host);
    container.appendChild(stage);

    this.previewWidget = new SkillTilePreviewWidget(host);
    this.previewWidget.setSkill(activeDef, resolveLearnedLevel(activeDef));
    this.previewWidget.playPulse();
  }

  private buildRightColumn(engine: TacticalEngine, heroId: string, prog: HeroProgress): HTMLElement {
    const col = document.createElement('section');
    col.className = 'jcs-card jcs-col';
    col.setAttribute('aria-label', 'Loadout de Skills e Atributos');

    const inner = document.createElement('div');
    inner.className = 'jcs-col-inner jcs-scroll jcs-right-scroll';

    const cls = engine.getHeroClass(heroId);
    const baseRo = getBaseRoStatsForHero(heroId);
    const savedRo = prog.roStats ?? baseRo;
    const roPreview = engine.previewHeroRoStats(heroId, this.draftRoStats);
    const derived = roPreview?.next ?? engine.getHeroDerivedStats(heroId);
    const deltas = roPreview?.deltas;

    // ── 1. LOADOUT ATUAL (5 SLOTS LIVRES + SUPREMA)
    const loadHead = document.createElement('div');
    loadHead.className = 'jcs-sec-head';
    loadHead.innerHTML = `
      <h2 class="jcs-sec-title">Loadout Atual</h2>
      <span class="jcs-sec-meta">${prog.equippedSkills.length}/${MAX_EQUIPPED_SKILLS} Slots</span>
    `;
    inner.appendChild(loadHead);

    const loadList = document.createElement('div');
    loadList.className = 'jcs-loadout-list';

    for (let i = 0; i < MAX_EQUIPPED_SKILLS; i++) {
      const sid = prog.equippedSkills[i];
      const def = sid ? (engine.getSkillDef(sid) ?? SKILLS[sid]) : null;

      const row = document.createElement('div');
      row.className = `jcs-loadout-row ${def ? '' : 'empty'}`;

      if (def) {
        const lvl = prog.skills[def.id] ?? 1;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jcs-loadout-main';
        btn.innerHTML = `
          <span class="jcs-slot-idx">[${i + 1}]</span>
          <span>${def.icon}</span>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;color:#fff8e7">${escapeHtml(def.name)}</span>
          <span class="jcs-tag ${def.isPassive ? 'pas' : 'act'}">${def.isPassive ? 'Pas' : 'Atv'}</span>
          <span style="font-size:10px;color:#fde68a;font-weight:800">Lv${lvl}</span>
        `;
        btn.onclick = () => {
          this.cb.onPlaySfx?.('click');
          this.selectedPreviewSkillId = def.id;
          this.activeTab = 'preview';
          this.render(false);
        };
        this.registerTooltip(btn, () => ({ skill: def, level: lvl, equipped: true }));
        row.appendChild(btn);

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'jcs-clear-btn';
        rmBtn.style.width = '20px';
        rmBtn.style.height = '20px';
        rmBtn.style.minHeight = '20px';
        rmBtn.textContent = '×';
        rmBtn.setAttribute('aria-label', `Desequipar ${def.name} do slot ${i + 1}`);
        rmBtn.onclick = (e) => {
          e.stopPropagation();
          if (engine.unequipHeroSkill(heroId, def.id)) {
            this.cb.onPlaySfx?.('undo');
            this.notifyToast(`${def.name} removida do loadout.`);
            this.cb.onDataChanged();
            this.render(true);
          }
        };
        row.appendChild(rmBtn);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'jcs-loadout-main';
        btn.innerHTML = `
          <span class="jcs-slot-idx">[${i + 1}]</span>
          <span>Slot livre — clique para escolher</span>
        `;
        btn.onclick = () => this.switchTab('skills');
        row.appendChild(btn);
      }
      loadList.appendChild(row);
    }

    // Arte Suprema slot
    const ultDef = cls.ultimateId ? (engine.getSkillDef(cls.ultimateId) ?? SKILLS[cls.ultimateId]) : null;
    const ultRow = document.createElement('div');
    ultRow.className = `jcs-loadout-row ult ${ultDef ? '' : 'locked'}`;
    if (ultDef) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-loadout-main';
      btn.innerHTML = `
        <span>${ultDef.icon}</span>
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;color:#fef08a">${escapeHtml(ultDef.name)}</span>
        <span class="jcs-tag ult">Suprema</span>
      `;
      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.selectedPreviewSkillId = ultDef.id;
        this.activeTab = 'preview';
        this.render(false);
      };
      this.registerTooltip(btn, () => ({ skill: ultDef, level: 1, equipped: true }));
      ultRow.appendChild(btn);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-loadout-main';
      btn.innerHTML = `<span>🔒 Desbloqueia ao evoluir para Tier 2 (Nvl ${DEMO_EVOLUTION_LEVEL})</span>`;
      btn.onclick = () => this.switchTab('skills');
      ultRow.appendChild(btn);
    }
    loadList.appendChild(ultRow);
    inner.appendChild(loadList);

    // ── 2. ATRIBUTOS DERIVADOS
    const derHead = document.createElement('div');
    derHead.className = 'jcs-sec-head';
    derHead.innerHTML = `
      <h2 class="jcs-sec-title">Atributos Derivados</h2>
      ${this.hasUnsavedRoDraft() ? '<span class="jcs-sec-meta" style="color:#4ade80">Prévia RO</span>' : ''}
    `;
    inner.appendChild(derHead);

    const derGrid = document.createElement('div');
    derGrid.className = 'jcs-derived-grid';
    for (const dm of DERIVED_DISPLAY_META) {
      const val = derived?.[dm.key] ?? 0;
      const d = deltas?.[dm.key] ?? 0;
      const deltaHtml = d !== 0
        ? `<span class="${d > 0 ? 'jcs-d-pos' : 'jcs-d-neg'}">${d > 0 ? '+' : ''}${d}${dm.suffix ?? ''}</span>`
        : '';
      const cell = document.createElement('div');
      cell.className = 'jcs-derived-cell';
      cell.innerHTML = `
        <span class="jcs-derived-lbl">${dm.label}</span>
        <span class="jcs-derived-val">${val}${dm.suffix ?? ''}${deltaHtml}</span>
      `;
      derGrid.appendChild(cell);
    }
    inner.appendChild(derGrid);

    // ── 3. ATRIBUTOS ESTILO RAGNAROK ONLINE
    const remPts = roPreview?.remainingPoints ?? prog.statPoints;
    const roHead = document.createElement('div');
    roHead.className = 'jcs-sec-head';
    roHead.innerHTML = `
      <h2 class="jcs-sec-title">Atributos (RO)</h2>
      <span class="jcs-sec-meta" style="color:${remPts > 0 ? '#fde047' : '#cbd5e1'}">Pontos Livres: <strong>${remPts}</strong></span>
    `;
    inner.appendChild(roHead);

    const roList = document.createElement('div');
    roList.className = 'jcs-ro-list';

    for (const key of RO_ATTR_KEYS) {
      const meta = RO_ATTR_META[key];
      const curDraft = this.draftRoStats[key];
      const curSaved = savedRo[key];
      const diff = curDraft - curSaved;
      const canDec = curDraft > baseRo[key];
      const canInc = remPts > 0;

      const row = document.createElement('div');
      row.className = 'jcs-ro-row';
      row.title = `${meta.label}: ${meta.desc}`;
      row.innerHTML = `
        <div class="jcs-ro-meta">
          <span class="jcs-ro-short">${meta.short}</span>
          <span class="jcs-ro-name">${escapeHtml(meta.label)}</span>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-ro-dec="${key}" aria-label="Diminuir ${meta.label}" ${canDec ? '' : 'disabled'}>−</button>
          <span class="jcs-ro-val ${diff > 0 ? 'changed' : diff < 0 ? 'lowered' : ''}">
            ${curDraft}${diff !== 0 ? `<small style="font-size:9px"> (${diff > 0 ? '+' : ''}${diff})</small>` : ''}
          </span>
          <button type="button" class="jcs-step-btn" data-ro-inc="${key}" aria-label="Aumentar ${meta.label}" ${canInc ? '' : 'disabled'}>+</button>
        </div>
      `;

      row.querySelector<HTMLButtonElement>(`[data-ro-dec="${key}"]`)!.onclick = () => {
        if (this.draftRoStats[key] > baseRo[key]) {
          this.draftRoStats = { ...this.draftRoStats, [key]: this.draftRoStats[key] - 1 };
          this.cb.onPlaySfx?.('click');
          this.render(true);
        }
      };

      row.querySelector<HTMLButtonElement>(`[data-ro-inc="${key}"]`)!.onclick = () => {
        if (remPts > 0) {
          this.draftRoStats = { ...this.draftRoStats, [key]: this.draftRoStats[key] + 1 };
          this.cb.onPlaySfx?.('click');
          this.render(true);
        }
      };

      roList.appendChild(row);
    }
    inner.appendChild(roList);

    const hasDraft = this.hasUnsavedRoDraft();
    const hasAllocated = RO_ATTR_KEYS.some((k) => savedRo[k] > baseRo[k]) || hasDraft;

    const roActions = document.createElement('div');
    roActions.className = 'jcs-ro-actions';

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = `jcs-action-btn ${hasDraft && roPreview?.valid ? 'primary' : ''}`;
    confirmBtn.disabled = !hasDraft || !roPreview?.valid;
    confirmBtn.textContent = 'Confirmar Pontos';
    confirmBtn.onclick = () => {
      const res = engine.applyHeroRoStats(heroId, this.draftRoStats);
      if (res.ok) {
        this.syncDraftFromSaved();
        this.cb.onPlaySfx?.('levelup');
        this.notifyToast('Atributos confirmados!');
        this.cb.onDataChanged();
        this.render(true);
      } else {
        this.notifyToast(res.reason ?? 'Não foi possível aplicar atributos.');
      }
    };
    roActions.appendChild(confirmBtn);

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'jcs-action-btn danger';
    resetBtn.disabled = !hasAllocated;
    resetBtn.textContent = 'Resetar';
    resetBtn.onclick = () => {
      if (engine.resetHeroRoStats(heroId)) {
        this.syncDraftFromSaved();
        this.cb.onPlaySfx?.('undo');
        this.notifyToast('Atributos resetados — pontos devolvidos!');
        this.cb.onDataChanged();
        this.render(true);
      }
    };
    roActions.appendChild(resetBtn);

    inner.appendChild(roActions);
    col.appendChild(inner);
    return col;
  }

  private buildFooterCarousel(engine: TacticalEngine, heroId: string): HTMLElement {
    const roster = getHeroRosterIds(engine);
    const curIdx = Math.max(0, roster.indexOf(heroId));

    const footer = document.createElement('footer');
    footer.className = 'jcs-footer';
    footer.setAttribute('aria-label', 'Carrossel de personagens da equipe');

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'jcs-nav-arrow';
    prevBtn.textContent = '←';
    prevBtn.setAttribute('aria-label', 'Personagem anterior');
    prevBtn.onclick = () => {
      if (roster.length <= 1) return;
      const prevIdx = (curIdx - 1 + roster.length) % roster.length;
      this.switchHero(roster[prevIdx]);
    };
    footer.appendChild(prevBtn);

    const strip = document.createElement('div');
    strip.className = 'jcs-roster-strip';

    roster.forEach((hid, idx) => {
      const cls = engine.getHeroClass(hid);
      const prog = engine.save.heroes[hid];
      const canEvo = engine.canEvolve(hid);
      const totalPts = (prog?.skillPoints ?? 0) + (prog?.statPoints ?? 0);
      const isCur = hid === heroId;

      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `jcs-roster-chip ${isCur ? 'active' : ''}`;
      chip.setAttribute('aria-current', isCur ? 'true' : 'false');
      chip.innerHTML = `
        <img src="${SPRITE_URLS[cls.sprite]}" alt="${escapeHtml(cls.name)}" />
        <div class="jcs-roster-meta">
          <span class="jcs-roster-name">
            <span style="color:#dfc37d;font-size:10px">${String(idx + 1).padStart(2, '0')}</span>
            <span>${escapeHtml(cls.shortName)}</span>
          </span>
          <span class="jcs-roster-sub">
            <span>Nvl ${prog?.level ?? 1}</span>
            ${canEvo ? '<span class="jcs-dot-evo">★ EVO</span>' : ''}
            ${totalPts > 0 ? `<span class="jcs-dot-pts">+${totalPts} pt</span>` : ''}
          </span>
        </div>
      `;
      chip.onclick = () => this.switchHero(hid);
      strip.appendChild(chip);
    });
    footer.appendChild(strip);

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'jcs-nav-arrow';
    nextBtn.textContent = '→';
    nextBtn.setAttribute('aria-label', 'Próximo personagem');
    nextBtn.onclick = () => {
      if (roster.length <= 1) return;
      const nextIdx = (curIdx + 1) % roster.length;
      this.switchHero(roster[nextIdx]);
    };
    footer.appendChild(nextBtn);

    return footer;
  }
}
