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
  HeroProgress,
  HeroStatBonuses,
  ItemKind,
  OwnedEquipment,
  RoAttrKey,
  RoStats,
  SkillDef,
  SkillLevelSpec,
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
import { ensureSharedUiStyles, escapeHtml } from './sharedStyles.ts';
import { SkillTilePreviewWidget } from './skillTilePreview.ts';
import { attachSkillHoverTooltip, hideSkillTooltip, type SkillTooltipData } from './skillTooltip.ts';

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

const TAB_DEFS: Array<{ id: CenterTab; icon: string; short: string; label: string }> = [
  { id: 'overview', icon: '👤', short: 'Retrato', label: 'Visão Geral' },
  { id: 'equipment', icon: '⚔', short: 'Itens', label: 'Itens & Equipamentos' },
  { id: 'cards', icon: '🃏', short: 'Cartas', label: 'Cartas (3 Slots)' },
  { id: 'skills', icon: '✦', short: 'Skills', label: 'Skills & Evoluções' },
  { id: 'preview', icon: '👁', short: 'Tiles', label: 'Preview de Tiles' },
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
  { key: 'vsFlyingBonusPct', label: 'Luz vs Voador', format: (v) => `+${v}% Luz vs Voador` },
  { key: 'turn1BonusPm', label: 'PM Turno 1', format: (v) => `+${v} PM Turno 1` },
  { key: 'regenPerTurn', label: 'Regen', format: (v) => `Regen +${v} HP/t` },
  { key: 'startShield', label: 'Escudo Inicial', format: (v) => `Escudo Inicial +${v}` },
  { key: 'collisionBonusPct', label: 'Colisão', format: (v) => `+${v}% Colisão` },
  { key: 'collisionDmgRedPct', label: 'Res. Colisão', format: (v) => `-${v}% Dano Colisão` },
  { key: 'kbBonus', label: 'Empurrão', format: (v) => `+${v} KB Melee` },
  { key: 'backstabBonusPct', label: 'Costas', format: (v) => `+${v}% Costas` },
  { key: 'highGroundBonusPct', label: 'Terreno Alto', format: (v) => `+${v}% Terreno Alto` },
  { key: 'healBonusPct', label: 'Cura', format: (v) => `+${v}% Cura` },
  { key: 'elemDmgPct', label: 'Elemental', format: (v) => `+${v}% Elemental` },
  { key: 'furyGainPct', label: 'Fúria', format: (v) => `+${v}% Fúria` },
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
  const preferred = ['h1', 'h2', 'h3', 'h4', 'h5'];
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

function formatCompactSkillSpec(def: SkillDef, spec: SkillLevelSpec): string {
  if (def.isPassive) return '◈ Passiva (0 PA)';
  const rangeStr =
    def.selfCastOnly && spec.maxRange === 0
      ? 'Próprio'
      : spec.minRange === spec.maxRange
      ? `Alc ${spec.minRange}`
      : `Alc ${spec.minRange}–${spec.maxRange}`;
  const costStr = def.isUltimate ? '100% Fúria' : `${spec.pa} PA`;
  return `◆ ${costStr} • ${rangeStr}`;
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

function getCompleteHeroSkillIds(
  engine: TacticalEngine,
  heroId: string
): Array<{ id: string; source: 'tier1' | 'tier2' | 'learned' }> {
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
    radial-gradient(ellipse at 50% 8%, rgba(68, 104, 164, 0.28) 0%, rgba(10, 16, 28, 0.95) 68%),
    linear-gradient(180deg, rgba(13, 20, 35, 0.98), rgba(8, 13, 23, 0.99));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  overflow: hidden;
}

#${OVERLAY_ID}.hidden {
  display: none !important;
}

#${OVERLAY_ID} *,
#${OVERLAY_ID} *::before,
#${OVERLAY_ID} *::after {
  box-sizing: border-box;
}

#${OVERLAY_ID} :where(button, [tabindex]):focus-visible {
  outline: 2px solid var(--juno-gold-vivid, #fde047);
  outline-offset: 2px;
}

.jcs-font-title {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
}

.jcs-shell {
  width: min(1480px, 100%);
  height: 100dvh;
  margin: 0 auto;
  padding: 8px 14px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 8px;
  position: relative;
}

.jcs-scroll {
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}

.jcs-card {
  background: var(--juno-panel, linear-gradient(155deg, rgba(22, 33, 54, 0.96), rgba(11, 17, 30, 0.98)));
  border: 1px solid rgba(223, 195, 125, 0.44);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 245, 214, 0.1);
  border-radius: 12px;
}

/* ── HEADER ─────────────────────────────────────────────────────────────── */
.jcs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 12px;
  background: linear-gradient(90deg, rgba(29, 43, 68, 0.95) 0%, rgba(18, 28, 46, 0.97) 55%, rgba(27, 39, 61, 0.95) 100%);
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
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: radial-gradient(circle at 50% 62%, rgba(250, 227, 162, 0.24), rgba(12, 18, 32, 0.92) 72%);
  border: 1.5px solid rgba(229, 201, 132, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.jcs-sprite-pedestal img {
  display: block;
  width: 42px;
  height: 42px;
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
  width: 112px;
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
  flex-shrink: 0;
}

.jcs-stat-chip {
  padding: 4px 10px;
  border-radius: 8px;
  background: rgba(11, 17, 30, 0.82);
  border: 1px solid rgba(223, 195, 125, 0.36);
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 54px;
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
  font-variant-numeric: tabular-nums;
}

.jcs-back-btn {
  min-height: 34px;
  padding: 0 14px;
  font-size: 12.5px;
  white-space: nowrap;
}

/* ── MAIN 3-STRIP BODY (COMPACT RAIL + WIDE CENTER + CLEAN RIGHT STATS) ── */
.jcs-body {
  display: grid;
  grid-template-columns: 100px minmax(0, 1fr) 296px;
  gap: 10px;
  min-height: 0;
  min-width: 0;
}

/* 1. COMPACT LEFT VERTICAL TAB RAIL */
.jcs-rail {
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 0;
}

.jcs-tablist {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jcs-tab-btn {
  position: relative;
  width: 100%;
  min-height: 62px;
  padding: 8px 5px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(12, 18, 32, 0.8);
  color: #cfd9e8;
  font-size: 11px;
  font-weight: 700;
  text-align: center;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: background 0.14s, border-color 0.14s, color 0.14s;
}

.jcs-tab-btn:hover {
  background: rgba(34, 49, 76, 0.88);
  border-color: rgba(223, 195, 125, 0.56);
  color: #fff8e7;
}

.jcs-tab-btn[aria-selected="true"] {
  background: linear-gradient(160deg, rgba(164, 114, 24, 0.42), rgba(30, 45, 72, 0.95));
  border-color: #fae3a2;
  color: #fffbeb;
}

.jcs-tab-btn[aria-selected="true"]::before {
  content: "";
  position: absolute;
  inset-block: 8px;
  inset-inline-start: 3px;
  border-inline-start: 3px solid #fde047;
  border-radius: 2px;
}

.jcs-tab-ico {
  font-size: 18px;
  line-height: 1;
}

.jcs-tab-lbl {
  line-height: 1.15;
  letter-spacing: 0.01em;
}

.jcs-rail-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  font-size: 8.5px;
  font-weight: 800;
  line-height: 1;
  padding: 2px 5px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.92);
  border: 1px solid rgba(158, 176, 201, 0.35);
  color: #9eb0c9;
  font-variant-numeric: tabular-nums;
}

.jcs-rail-badge.pts {
  background: #f59e0b;
  border-color: #fef08a;
  color: #17141d;
}

.jcs-rail-badge.evo {
  background: #10b981;
  border-color: #6ee7b7;
  color: #052e16;
}

/* SHARED PANEL STRUCTURE */
.jcs-col {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}

.jcs-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 4px;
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
  font-size: 10.5px;
  font-weight: 700;
  color: #93c5fd;
  font-variant-numeric: tabular-nums;
}

/* 2. WIDE CENTER PANEL */
.jcs-center-head {
  padding: 8px 14px 7px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  background: rgba(14, 22, 38, 0.55);
  flex-shrink: 0;
}

.jcs-center-title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  color: #fce29d;
}

.jcs-center-sub {
  font-size: 11px;
  color: #9eb0c9;
}

.jcs-center-scroll {
  flex: 1;
  min-height: 0;
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Action & Pill Buttons */
.jcs-pill-btn {
  min-height: 28px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.36);
  background: rgba(13, 20, 34, 0.86);
  color: #d6deeb;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}

.jcs-pill-btn:hover {
  border-color: #fde68a;
  color: #fff;
}

.jcs-pill-btn.active {
  background: linear-gradient(135deg, rgba(196, 134, 24, 0.88), rgba(124, 74, 16, 0.94));
  border-color: #fef08a;
  color: #fffbeb;
}

.jcs-action-btn {
  min-height: 30px;
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid rgba(223, 195, 125, 0.58);
  background: linear-gradient(160deg, rgba(34, 50, 78, 0.94), rgba(16, 26, 44, 0.98));
  color: #fae8be;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  transition: filter 0.12s, border-color 0.12s, transform 0.1s;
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
  background: rgba(127, 29, 29, 0.56);
  border-color: rgba(248, 113, 113, 0.56);
  color: #fecaca;
}

.jcs-action-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.jcs-link-btn {
  border: none;
  background: transparent;
  padding: 2px 6px;
  border-radius: 6px;
  color: #93c5fd;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.jcs-link-btn:hover {
  color: #fef08a;
  background: rgba(223, 195, 125, 0.12);
}

.jcs-clear-btn {
  width: 24px;
  height: 24px;
  min-width: 24px;
  min-height: 24px;
  border-radius: 6px;
  border: 1px solid rgba(248, 113, 113, 0.42);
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

.jcs-mini-icon-btn {
  width: 24px;
  height: 24px;
  min-width: 24px;
  min-height: 24px;
  border-radius: 6px;
  border: 1px solid rgba(148, 163, 184, 0.4);
  background: rgba(24, 36, 58, 0.88);
  color: #dbeafe;
  font-size: 11px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.jcs-mini-icon-btn:hover {
  border-color: #fde047;
  color: #fffbeb;
}

/* ── OVERVIEW TAB ───────────────────────────────────────────────────────── */
.jcs-ov-hero {
  display: grid;
  grid-template-columns: 152px minmax(0, 1fr);
  gap: 14px;
  align-items: stretch;
  padding: 10px 12px;
  border-radius: 12px;
  background:
    radial-gradient(circle at 22% 30%, rgba(250, 227, 162, 0.14), transparent 58%),
    rgba(10, 16, 28, 0.76);
  border: 1px solid rgba(223, 195, 125, 0.36);
}

.jcs-portrait-frame {
  position: relative;
  border-radius: 11px;
  overflow: hidden;
  border: 2px solid rgba(235, 208, 138, 0.76);
  background: #10192b;
  aspect-ratio: 3 / 4;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.52);
}

.jcs-portrait-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.jcs-portrait-emblem {
  position: absolute;
  bottom: 7px;
  left: 7px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(11, 17, 30, 0.9);
  border: 1px solid rgba(235, 208, 138, 0.65);
  font-size: 10.5px;
  font-weight: 800;
  color: #fde68a;
}

.jcs-ov-identity {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.jcs-ov-head-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.jcs-style-badge {
  font-size: 10.5px;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.86);
  border: 1px solid rgba(223, 195, 125, 0.36);
  color: #fde68a;
  white-space: nowrap;
}

.jcs-parchment-note {
  padding: 8px 11px;
  border-radius: 9px;
  background: linear-gradient(145deg, rgba(244, 232, 198, 0.1), rgba(223, 195, 125, 0.04));
  border-left: 3px solid #dfc37d;
  font-size: 12px;
  line-height: 1.42;
  color: #f3ebd3;
}

.jcs-role-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.jcs-ov-dashboard {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  align-items: start;
}

.jcs-ov-box {
  padding: 9px 10px;
  border-radius: 11px;
  background: rgba(10, 16, 28, 0.72);
  border: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

/* ── SHARED SLOT CARDS (OVERVIEW + ITEMS + CARDS) ───────────────────────── */
.jcs-slots-stack {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.jcs-slots-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.jcs-slot-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border-radius: 9px;
  background: rgba(12, 19, 33, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.28);
  min-width: 0;
  transition: border-color 0.14s, background 0.14s;
}

.jcs-slot-card:hover {
  border-color: rgba(250, 227, 162, 0.62);
}

.jcs-slot-card.focused {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(44, 60, 90, 0.72), rgba(14, 22, 38, 0.95));
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.16);
}

.jcs-slot-card.locked-2h {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.36);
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
  width: 32px;
  height: 32px;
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
  flex-wrap: wrap;
}

.jcs-rarity-tag {
  font-size: 8.5px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(15, 23, 42, 0.92);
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

/* Loadout Rows in Overview */
.jcs-loadout-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.jcs-loadout-row {
  display: flex;
  align-items: center;
  gap: 5px;
  min-height: 31px;
  padding: 3px 7px;
  border-radius: 8px;
  background: rgba(12, 19, 33, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.28);
  font-size: 11px;
  transition: border-color 0.12s;
}

.jcs-loadout-row:hover {
  border-color: rgba(250, 227, 162, 0.62);
}

.jcs-loadout-row.empty {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.28);
  color: #7e8fa8;
}

.jcs-loadout-row.ult {
  margin-top: 2px;
  background: linear-gradient(90deg, rgba(164, 102, 18, 0.32), rgba(14, 22, 38, 0.94));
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
  width: 20px;
  flex-shrink: 0;
}

/* ── EQUIPMENT & CARDS PANELS ───────────────────────────────────────────── */
.jcs-rule-banner {
  padding: 7px 10px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.78);
  border: 1px solid rgba(125, 211, 252, 0.36);
  font-size: 11px;
  color: #dbeafe;
  line-height: 1.35;
}

.jcs-rule-banner.warn {
  background: rgba(180, 83, 9, 0.22);
  border-color: rgba(251, 191, 36, 0.55);
  color: #fde68a;
}

.jcs-filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.jcs-filter-group {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.jcs-item-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.jcs-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.jcs-item-row {
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(12, 19, 34, 0.9);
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
  gap: 10px;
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
  font-size: 11px;
  color: #cbd5e1;
  margin-top: 2px;
  line-height: 1.35;
}

.jcs-chips-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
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
  background: rgba(22, 101, 52, 0.44);
  border-color: rgba(74, 222, 128, 0.65);
  color: #86efac;
}

.jcs-delta-neg {
  background: rgba(127, 29, 29, 0.46);
  border-color: rgba(248, 113, 113, 0.65);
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

/* ── SKILLS & EVOLUTIONS ────────────────────────────────────────────────── */
.jcs-evo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.jcs-evo-card {
  padding: 10px 11px;
  border-radius: 10px;
  background: rgba(12, 19, 34, 0.9);
  border: 1.5px solid rgba(148, 163, 184, 0.32);
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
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
  gap: 10px;
}

.jcs-evo-top img {
  display: block;
  width: 48px;
  height: 48px;
  border-radius: 9px;
  object-fit: cover;
  border: 1.5px solid var(--evo-accent, #dfc37d);
  flex-shrink: 0;
}

.jcs-evo-tagline {
  font-size: 11px;
  color: #dce6f5;
  line-height: 1.4;
}
.jcs-syn-banner {
  padding: 5px 8px;
  border-radius: 7px;
  font-size: 10px;
  line-height: 1.38;
  color: #bae6fd;
  background: rgba(14, 72, 112, 0.28);
  border: 1px solid rgba(56, 189, 248, 0.42);
}
.jcs-ro-star {
  margin-left: 4px;
  padding: 0.5px 5px;
  border-radius: 999px;
  font-size: 8.5px;
  font-weight: 800;
  color: #fef08a;
  background: rgba(180, 120, 20, 0.34);
  border: 1px solid rgba(250, 204, 21, 0.58);
}

.jcs-evo-skills-box {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.jcs-evo-skill-chip {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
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

.jcs-skill-bar-strip {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}

.jcs-skill-bar-slot {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 6px;
  border-radius: 7px;
  background: rgba(11, 17, 30, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.35);
  font-size: 10px;
  min-width: 0;
}

.jcs-skill-bar-slot.empty {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.26);
  color: #7e8fa8;
}

.jcs-skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(238px, 1fr));
  gap: 9px;
}

.jcs-skill-card {
  padding: 9px 10px;
  border-radius: 10px;
  background: rgba(13, 20, 35, 0.92);
  border: 1px solid rgba(148, 163, 184, 0.28);
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.jcs-skill-card.unlocked {
  border-color: rgba(223, 195, 125, 0.54);
}

.jcs-skill-card.equipped {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(44, 60, 88, 0.68), rgba(14, 22, 36, 0.95));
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
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: rgba(10, 16, 28, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.58);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
}

.jcs-sk-meta-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  color: #cbd5e1;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(9, 14, 26, 0.62);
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
}

.jcs-sk-actions .jcs-action-btn {
  min-height: 27px;
  padding: 3px 8px;
  font-size: 10.5px;
  flex: 1;
}

/* Preview Tab */
.jcs-preview-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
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
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 3. CLEAN RIGHT COLUMN (DERIVED + RO STATS ONLY — FITS 1280×720 WITHOUT SCROLL) */
.jcs-right-inner {
  flex: 1;
  min-height: 0;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.jcs-derived-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
}

.jcs-derived-cell {
  padding: 5px 7px;
  border-radius: 7px;
  background: rgba(11, 17, 30, 0.86);
  border: 1px solid rgba(148, 163, 184, 0.24);
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.jcs-derived-lbl {
  font-size: 9px;
  font-weight: 800;
  color: #9eb0c9;
  letter-spacing: 0.05em;
}

.jcs-derived-val {
  font-size: 13px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-top: 2px;
}

.jcs-d-pos { color: #4ade80; font-size: 10px; font-weight: 800; }
.jcs-d-neg { color: #f87171; font-size: 10px; font-weight: 800; }

/* RO Stats Allocation */
.jcs-ro-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.jcs-ro-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 7px;
  border-radius: 7px;
  background: rgba(11, 17, 30, 0.86);
  border: 1px solid rgba(223, 195, 125, 0.24);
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
  font-size: 11px;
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
  min-width: 44px;
  text-align: center;
  font-size: 12.5px;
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

.jcs-ro-diff {
  font-size: 9.5px;
  font-weight: 700;
}

.jcs-step-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid rgba(223, 195, 125, 0.54);
  background: rgba(24, 35, 56, 0.94);
  color: #fef3c7;
  font-size: 13px;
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
  gap: 7px;
  margin-top: auto;
  padding-top: 4px;
}

.jcs-ro-actions .jcs-action-btn {
  flex: 1;
  min-height: 34px;
  font-size: 11.5px;
}

/* 4. FOOTER CAROUSEL */
.jcs-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 5px 12px;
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
  transform: translateY(-1px);
}

.jcs-roster-chip img {
  display: block;
  width: 32px;
  height: 32px;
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

/* INTERNAL TOAST (TOP CENTER — NO COLLISION WITH CAROUSEL OR COLUMNS) */
.jcs-toast {
  position: absolute;
  top: 68px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 30;
  padding: 7px 16px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(28, 40, 62, 0.97), rgba(14, 21, 34, 0.99));
  border: 1px solid rgba(250, 227, 162, 0.85);
  color: #fff6dc;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.58);
  pointer-events: none;
  max-width: min(560px, calc(100vw - 32px));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.jcs-toast.hidden {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .jcs-xp-fill,
  .jcs-tab-btn,
  .jcs-action-btn,
  .jcs-roster-chip,
  .jcs-slot-card {
    transition: none;
  }
}

@media (forced-colors: active) {
  .jcs-tab-btn[aria-selected="true"] {
    outline: 2px solid Highlight;
  }
  .jcs-tab-btn[aria-selected="true"]::before {
    border-inline-start-color: Highlight;
  }
}

@media (max-width: 1080px) {
  .jcs-shell {
    overflow-y: auto;
  }
  .jcs-body {
    grid-template-columns: 96px minmax(0, 1fr);
    grid-template-rows: auto auto;
    overflow: visible;
  }
  .jcs-col-center {
    min-height: 420px;
  }
  .jcs-right-col {
    grid-column: 1 / -1;
  }
}

@media (max-width: 780px) {
  .jcs-body {
    grid-template-columns: 1fr;
  }
  .jcs-tablist {
    flex-direction: row;
    overflow-x: auto;
  }
  .jcs-tab-btn {
    min-width: 74px;
    min-height: 52px;
  }
  .jcs-tab-btn[aria-selected="true"]::before {
    inset: auto 8px 3px;
    border-inline-start: none;
    border-block-end: 3px solid #fde047;
  }
  .jcs-ov-hero,
  .jcs-ov-dashboard,
  .jcs-slots-grid-3,
  .jcs-cards-grid,
  .jcs-evo-grid,
  .jcs-skill-bar-strip {
    grid-template-columns: 1fr;
  }
}

/* ── MOBILE & TOUCH ADAPTATIONS ─────────────────────────────────────────── */
.jcs-shell {
  height: var(--app-h, 100dvh);
}
.jcs-scroll,
.jcs-roster-strip,
.jcs-tablist {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

/* Touch targets */
html.is-touch .jcs-back-btn,
html.is-touch .jcs-tab-btn,
html.is-touch .jcs-action-btn,
html.is-touch .jcs-pill-btn,
html.is-touch .jcs-nav-arrow {
  min-height: 44px;
}
html.is-touch .jcs-nav-arrow {
  min-width: 44px;
}
html.is-touch .jcs-step-btn {
  min-width: 38px;
  min-height: 38px;
  font-size: 16px;
}
html.is-touch .jcs-clear-btn,
html.is-touch .jcs-mini-icon-btn {
  min-width: 34px;
  min-height: 34px;
  position: relative;
}
html.is-touch .jcs-clear-btn::after,
html.is-touch .jcs-mini-icon-btn::after {
  content: "";
  position: absolute;
  inset: -6px;
}
html.is-touch .jcs-ro-actions .jcs-action-btn {
  min-height: 44px;
}
html.is-touch .jcs-sk-actions .jcs-action-btn {
  min-height: 40px;
}
html.is-touch .jcs-toast {
  max-width: calc(100vw - 24px);
  white-space: normal;
  text-align: center;
}

@media (pointer: coarse) {
  .jcs-back-btn,
  .jcs-tab-btn,
  .jcs-action-btn,
  .jcs-pill-btn,
  .jcs-nav-arrow {
    min-height: 44px;
  }
  .jcs-nav-arrow { min-width: 44px; }
  .jcs-step-btn {
    min-width: 38px;
    min-height: 38px;
    font-size: 16px;
  }
  .jcs-ro-actions .jcs-action-btn { min-height: 44px; }
  .jcs-sk-actions .jcs-action-btn { min-height: 40px; }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) — Side-by-side 3-strip layout */
html.is-short .jcs-shell {
  height: var(--app-h, 100dvh);
  overflow: hidden;
  padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
  gap: 5px;
}
html.is-short .jcs-header {
  padding: 4px 8px;
  gap: 8px;
  flex-wrap: nowrap;
}
html.is-short .jcs-sprite-pedestal {
  width: 36px;
  height: 36px;
}
html.is-short .jcs-sprite-pedestal img {
  width: 32px;
  height: 32px;
}
html.is-short .jcs-hero-name {
  font-size: 14.5px;
}
html.is-short .jcs-xp-wrap,
html.is-short .jcs-head-stats {
  display: none;
}
html.is-short .jcs-gold-pill {
  padding: 4px 8px;
  font-size: 11px;
}
html.is-short .jcs-back-btn {
  min-height: 44px;
  height: 44px;
  padding: 0 11px;
  font-size: 11.5px;
}
html.is-short .jcs-body {
  grid-template-columns: 72px minmax(0, 1fr) 232px;
  grid-template-rows: minmax(0, 1fr);
  gap: 6px;
  min-height: 0;
  overflow: hidden;
}
html.is-short .jcs-rail {
  padding: 5px 4px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
html.is-short .jcs-tablist {
  flex-direction: column;
  overflow-x: visible;
  gap: 4px;
}
html.is-short .jcs-tab-btn {
  min-width: 0;
  min-height: 44px;
  padding: 5px 3px;
  gap: 2px;
  font-size: 10.5px;
}
html.is-short .jcs-tab-btn[aria-selected="true"]::before {
  inset: 6px auto 6px 2px;
  border-inline-start: 3px solid #fde047;
  border-block-end: none;
}
html.is-short .jcs-tab-ico {
  font-size: 15px;
}
html.is-short .jcs-col-center {
  min-height: 0;
}
html.is-short .jcs-right-col {
  grid-column: auto;
  min-height: 0;
}
html.is-short .jcs-center-head {
  padding: 5px 10px;
}
html.is-short .jcs-center-title {
  font-size: 13.5px;
}
html.is-short .jcs-center-scroll {
  padding: 7px 9px;
  gap: 7px;
}
html.is-short .jcs-right-inner {
  padding: 6px 8px;
  gap: 5px;
}
html.is-short .jcs-derived-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
}
html.is-short .jcs-derived-cell {
  padding: 4px 5px;
}
html.is-short .jcs-ro-row {
  padding: 3px 5px;
  gap: 4px;
}
html.is-short .jcs-ro-name {
  display: none;
}
html.is-short .jcs-ro-val {
  min-width: 34px;
  font-size: 11.5px;
}
html.is-short .jcs-ov-hero {
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 9px;
  padding: 7px 9px;
}
html.is-short .jcs-ov-dashboard,
html.is-short .jcs-slots-grid-3,
html.is-short .jcs-cards-grid,
html.is-short .jcs-evo-grid,
html.is-short .jcs-skill-bar-strip {
  grid-template-columns: 1fr;
}
html.is-short .jcs-skill-grid {
  grid-template-columns: 1fr;
}
html.is-short .jcs-preview-stage {
  min-height: 180px;
}
html.is-short .jcs-footer {
  padding: 3px 8px;
  gap: 6px;
}
html.is-short .jcs-nav-arrow {
  width: 44px;
  height: 44px;
}
html.is-short .jcs-roster-chip {
  padding: 3px 9px 3px 5px;
  min-height: 40px;
}
html.is-short .jcs-roster-chip img {
  width: 26px;
  height: 26px;
}
html.is-short .jcs-roster-sub {
  display: none;
}
html.is-short .jcs-toast {
  top: 52px;
  max-width: calc(100vw - 24px);
  white-space: normal;
  text-align: center;
}

@media (max-height: 500px) {
  .jcs-shell {
    height: var(--app-h, 100dvh);
    overflow: hidden;
    padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
    gap: 5px;
  }
  .jcs-header { padding: 4px 8px; gap: 8px; flex-wrap: nowrap; }
  .jcs-sprite-pedestal { width: 36px; height: 36px; }
  .jcs-sprite-pedestal img { width: 32px; height: 32px; }
  .jcs-hero-name { font-size: 14.5px; }
  .jcs-xp-wrap, .jcs-head-stats { display: none; }
  .jcs-body {
    grid-template-columns: 72px minmax(0, 1fr) 232px;
    grid-template-rows: minmax(0, 1fr);
    gap: 6px;
    min-height: 0;
    overflow: hidden;
  }
  .jcs-rail {
    padding: 5px 4px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .jcs-tablist { flex-direction: column; overflow-x: visible; gap: 4px; }
  .jcs-tab-btn { min-width: 0; min-height: 44px; padding: 5px 3px; gap: 2px; font-size: 10.5px; }
  .jcs-tab-btn[aria-selected="true"]::before {
    inset: 6px auto 6px 2px;
    border-inline-start: 3px solid #fde047;
    border-block-end: none;
  }
  .jcs-tab-ico { font-size: 15px; }
  .jcs-col-center { min-height: 0; }
  .jcs-right-col { grid-column: auto; min-height: 0; }
  .jcs-center-head { padding: 5px 10px; }
  .jcs-center-scroll { padding: 7px 9px; gap: 7px; }
  .jcs-right-inner { padding: 6px 8px; gap: 5px; }
  .jcs-ro-name { display: none; }
  .jcs-ro-val { min-width: 34px; font-size: 11.5px; }
  .jcs-ov-hero { grid-template-columns: 96px minmax(0, 1fr); gap: 9px; padding: 7px 9px; }
  .jcs-ov-dashboard,
  .jcs-slots-grid-3,
  .jcs-cards-grid,
  .jcs-evo-grid,
  .jcs-skill-bar-strip,
  .jcs-skill-grid {
    grid-template-columns: 1fr;
  }
  .jcs-footer { padding: 3px 8px; gap: 6px; }
  .jcs-roster-chip { padding: 3px 9px 3px 5px; min-height: 40px; }
  .jcs-roster-chip img { width: 26px; height: 26px; }
  .jcs-roster-sub { display: none; }
}

@media (orientation: portrait) {
  .jcs-shell {
    height: var(--app-h, 100dvh);
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    padding: max(8px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
  }
  .jcs-header { flex-wrap: wrap; }
  .jcs-head-stats { display: none; }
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
    ensureSharedUiStyles();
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

  private registerTooltip(el: HTMLElement, getData: () => SkillTooltipData | null): void {
    this.tooltipDisposers.push(
      attachSkillHoverTooltip(
        el,
        () => {
          const data = getData();
          return data ? { ...data, context: 'sheet' } : null;
        },
        1000
      )
    );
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

    const prevCenterScroll = preserveScroll
      ? (this.root.querySelector<HTMLElement>('.jcs-center-scroll')?.scrollTop ?? 0)
      : 0;
    const prevRightScroll = preserveScroll
      ? (this.root.querySelector<HTMLElement>('.jcs-right-inner')?.scrollTop ?? 0)
      : 0;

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
    body.appendChild(this.buildCenterColumn(engine, heroId, prog));
    body.appendChild(this.buildRightColumn(engine, heroId, prog));
    shell.appendChild(body);

    shell.appendChild(this.buildFooterCarousel(engine, heroId));
    shell.appendChild(this.toastEl);

    this.root.appendChild(shell);

    if (preserveScroll) {
      const centerEl = this.root.querySelector<HTMLElement>('.jcs-center-scroll');
      const rightEl = this.root.querySelector<HTMLElement>('.jcs-right-inner');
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
    const stats = engine.getHeroDerivedStats(heroId);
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
              <div class="jcs-xp-track" role="progressbar" aria-label="Experiência do nível" aria-valuenow="${prog.xp}" aria-valuemin="0" aria-valuemax="${needXp}">
                <div class="jcs-xp-fill" style="width:${xpPct}%"></div>
              </div>
              <span class="jcs-xp-txt">${prog.xp}/${needXp} XP</span>
            </div>
          </div>
        </div>
      </div>

      <div class="jcs-head-stats" aria-label="Resumo tático de ação e movimento">
        <div class="jcs-stat-chip"><span>PA</span><strong>${pa}</strong></div>
        <div class="jcs-stat-chip"><span>PM</span><strong>${stats?.maxPm ?? 4}</strong></div>
        <div class="jcs-stat-chip"><span>Salto</span><strong>${stats?.jump ?? 1}</strong></div>
      </div>

      <div class="jcs-head-right">
        <div class="jcs-gold-pill" title="Tesouro do esquadrão">🪙 ${engine.save.gold} Ouro</div>
        <button id="jcsBackBtn" type="button" class="juno-btn-glass jcs-back-btn">← Voltar à Equipe</button>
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

    const tablist = document.createElement('div');
    tablist.className = 'jcs-tablist';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-orientation', 'vertical');
    tablist.setAttribute('aria-label', 'Seções da ficha');

    const canEvo = engine.canEvolve(heroId);
    const eqCount = EQUIP_SLOTS.filter((s) => Boolean(prog.equipped?.[s])).length;
    const cardCount = (prog.equippedCards ?? []).filter(Boolean).length;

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
        if (canEvo) badgeHtml = '<span class="jcs-rail-badge evo" title="Evolução Tier 2 disponível">EVO</span>';
        else if (prog.skillPoints > 0) {
          badgeHtml = `<span class="jcs-rail-badge pts" title="${prog.skillPoints} ponto(s) de skill">${prog.skillPoints}</span>`;
        }
      } else if (t.id === 'cards') {
        badgeHtml = `<span class="jcs-rail-badge">${cardCount}/3</span>`;
      } else if (t.id === 'equipment') {
        badgeHtml = `<span class="jcs-rail-badge">${eqCount}/3</span>`;
      }

      btn.innerHTML = `
        ${badgeHtml}
        <span class="jcs-tab-ico" aria-hidden="true">${t.icon}</span>
        <span class="jcs-tab-lbl">${escapeHtml(t.short)}</span>
      `;
      btn.onclick = () => this.switchTab(t.id);
      btn.onkeydown = (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIdx = (idx + 1) % TAB_DEFS.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') nextIdx = (idx - 1 + TAB_DEFS.length) % TAB_DEFS.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = TAB_DEFS.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          const nextTab = TAB_DEFS[nextIdx];
          this.switchTab(nextTab.id);
          this.root.querySelector<HTMLButtonElement>(`#jcs-tab-${nextTab.id}`)?.focus();
        }
      };
      tablist.appendChild(btn);
    });

    aside.appendChild(tablist);
    return aside;
  }

  private buildCenterColumn(engine: TacticalEngine, heroId: string, prog: HeroProgress): HTMLElement {
    const col = document.createElement('main');
    col.className = 'jcs-card jcs-col jcs-col-center';
    col.setAttribute('role', 'tabpanel');
    col.setAttribute('aria-labelledby', `jcs-tab-${this.activeTab}`);

    const tabMeta = TAB_DEFS.find((t) => t.id === this.activeTab) ?? TAB_DEFS[0];
    const cls = engine.getHeroClass(heroId);

    const head = document.createElement('div');
    head.className = 'jcs-center-head';
    head.innerHTML = `
      <h2 class="jcs-font-title jcs-center-title">${tabMeta.icon} ${escapeHtml(tabMeta.label)}</h2>
      <span class="jcs-center-sub">${escapeHtml(cls.name)} • Passe o mouse 1s sobre skills para detalhes completos</span>
    `;
    col.appendChild(head);

    const scroll = document.createElement('div');
    scroll.className = 'jcs-center-scroll jcs-scroll juno-scroll';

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

  private buildEquipSlotsContainer(
    engine: TacticalEngine,
    heroId: string,
    prog: HeroProgress,
    mode: 'overview' | 'panel'
  ): HTMLElement {
    const cls = engine.getHeroClass(heroId);
    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    const mainIs2H = mainRef?.def.kind === 'weapon2h';

    const wrap = document.createElement('div');
    wrap.className = mode === 'overview' ? 'jcs-slots-stack' : 'jcs-slots-grid-3';

    for (const slot of EQUIP_SLOTS) {
      const slotId = prog.equipped?.[slot] ?? null;
      const ref = resolveOwnedEquipmentRef(slotId, engine.save.ownedEquipment);
      const lockedBy2H = slot === 'offHand' && mainIs2H;
      const isFocused = mode === 'panel' && this.equipSlotFilter === slot;

      const row = document.createElement('div');
      row.className = `jcs-slot-card ${isFocused ? 'focused' : ''} ${lockedBy2H ? 'locked-2h' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-slot-main-btn';

      if (lockedBy2H) {
        btn.innerHTML = `
          <span class="jcs-slot-ico" aria-hidden="true">🔒</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${SLOT_LABELS[slot]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">Travado por Arma 2M</span>
            <span class="jcs-slot-sub">${escapeHtml(mainRef!.def.name)}</span>
          </span>
        `;
      } else if (ref) {
        const stats = resolveEquipmentStats(ref.def.id, ref.rarity);
        const chips = formatBonusChips(stats, 3).join(' • ');
        const rColor = EQUIP_RARITY_COLOR[ref.rarity];
        const rLabel = EQUIP_RARITY_LABEL[ref.rarity];
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="border-color:${rColor}">${ref.def.icon}</span>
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
        const emptySub =
          slot === 'offHand'
            ? canClassDualWield(cls.id)
              ? 'Escudo ou 2ª Arma 1M'
              : 'Escudo ou Vazio'
            : 'Clique para equipar';
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="opacity:0.45">+</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">${SLOT_LABELS[slot]}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">— Vazio —</span>
            <span class="jcs-slot-sub">${emptySub}</span>
          </span>
        `;
      }

      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.equipSlotFilter = slot;
        if (this.activeTab !== 'equipment') {
          this.activeTab = 'equipment';
        }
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

      wrap.appendChild(row);
    }

    return wrap;
  }

  private buildCardSlotsContainer(
    engine: TacticalEngine,
    heroId: string,
    prog: HeroProgress,
    mode: 'overview' | 'panel'
  ): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = mode === 'overview' ? 'jcs-slots-stack' : 'jcs-slots-grid-3';

    ([0, 1, 2] as const).forEach((slotIdx) => {
      const cardId = prog.equippedCards?.[slotIdx] ?? null;
      const cardDef = cardId ? CARDS[cardId] : undefined;
      const isFocused = mode === 'panel' && this.selectedCardSlot === slotIdx;

      const row = document.createElement('div');
      row.className = `jcs-slot-card ${isFocused ? 'focused' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-slot-main-btn';
      if (mode === 'panel') {
        btn.setAttribute('aria-pressed', String(isFocused));
      }

      if (cardDef) {
        const owned = engine.save.ownedCards?.[cardDef.id] ?? 0;
        const usedTotal = getCardEquippedCount(engine.save, cardDef.id);
        const rColor = EQUIP_RARITY_COLOR[cardDef.rarity];
        const summary = formatBonusChips(cardDef.effects, 3).join(' • ');
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="border-color:${rColor}">${cardDef.icon}</span>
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
          <span class="jcs-slot-ico" style="opacity:0.45">🃏</span>
          <span class="jcs-slot-body">
            <span class="jcs-slot-kicker">Slot ${slotIdx + 1}</span>
            <span class="jcs-slot-name" style="color:#94a3b8">— Vazio —</span>
            <span class="jcs-slot-sub">Clique para escolher carta</span>
          </span>
        `;
      }

      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.selectedCardSlot = slotIdx;
        if (this.activeTab !== 'cards') {
          this.activeTab = 'cards';
        }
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

      wrap.appendChild(row);
    });

    return wrap;
  }

  private renderOverviewPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    const cls = engine.getHeroClass(heroId);
    const dualWield = canClassDualWield(cls.id);
    const eqCount = EQUIP_SLOTS.filter((s) => Boolean(prog.equipped?.[s])).length;
    const cardCount = (prog.equippedCards ?? []).filter(Boolean).length;
    const canEvo = engine.canEvolve(heroId);

    // ── 1. CLEAN PORTRAIT + IDENTITY / BIO / AI ROLE
    const heroBox = document.createElement('div');
    heroBox.className = 'jcs-ov-hero';
    heroBox.innerHTML = `
      <div class="jcs-portrait-frame">
        <img src="${PORTRAIT_URLS[cls.portrait]}" alt="Retrato de ${escapeHtml(cls.name)}" />
        <span class="jcs-portrait-emblem">${escapeHtml(cls.emblem)} Tier ${cls.tier}</span>
      </div>
      <div class="jcs-ov-identity">
        <div class="jcs-ov-head-row">
          <div>
            <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:${cls.accent}">
              ${escapeHtml(cls.role)}
            </div>
            <h3 class="jcs-font-title" style="margin:2px 0 0;font-size:20px;font-weight:700;color:#fff8e7">
              ${escapeHtml(cls.name)}
            </h3>
          </div>
          <span class="jcs-style-badge">${dualWield ? '⚔ Dual Wield (1M + 1M)' : '🛡 Arma + Escudo'}</span>
        </div>

        <div class="jcs-parchment-note">${escapeHtml(cls.tagline)}</div>

        <div>
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#dfc37d;margin-bottom:5px">
            Postura no Modo Automático
          </div>
          <div class="jcs-role-pills" id="jcsOverviewRoles"></div>
        </div>

        ${canEvo ? `
          <button type="button" id="jcsOverviewEvoCta" class="jcs-action-btn emerald">
            ★ Evolução Tier 2 Disponível! Abrir Skills &amp; Evoluções →
          </button>
        ` : ''}
      </div>
    `;

    const rolesWrap = heroBox.querySelector<HTMLElement>('#jcsOverviewRoles')!;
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

    const evoCta = heroBox.querySelector<HTMLButtonElement>('#jcsOverviewEvoCta');
    if (evoCta) evoCta.onclick = () => this.switchTab('skills');

    container.appendChild(heroBox);

    // ── 2. CLICKABLE EQUIPMENT & CARDS + QUICK BATTLE LOADOUT
    const dash = document.createElement('div');
    dash.className = 'jcs-ov-dashboard';

    // Left: Equipamentos & Cartas
    const gearBox = document.createElement('div');
    gearBox.className = 'jcs-ov-box';

    const eqHead = document.createElement('div');
    eqHead.className = 'jcs-sec-head';
    eqHead.innerHTML = `
      <h3 class="jcs-sec-title">⚔ Equipamentos (${eqCount}/3)</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="equipment">Gerenciar →</button>
    `;
    gearBox.appendChild(eqHead);
    gearBox.appendChild(this.buildEquipSlotsContainer(engine, heroId, prog, 'overview'));

    const cardHead = document.createElement('div');
    cardHead.className = 'jcs-sec-head';
    cardHead.style.marginTop = '4px';
    cardHead.innerHTML = `
      <h3 class="jcs-sec-title">🃏 Cartas (${cardCount}/3)</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="cards">Gerenciar →</button>
    `;
    gearBox.appendChild(cardHead);
    gearBox.appendChild(this.buildCardSlotsContainer(engine, heroId, prog, 'overview'));

    // Right: Loadout Rápido de Batalha
    const loadBox = document.createElement('div');
    loadBox.className = 'jcs-ov-box';

    const loadHead = document.createElement('div');
    loadHead.className = 'jcs-sec-head';
    loadHead.innerHTML = `
      <h3 class="jcs-sec-title">✦ Loadout de Batalha (${prog.equippedSkills.length}/${MAX_EQUIPPED_SKILLS})</h3>
      <button type="button" class="jcs-link-btn" data-ov-jump="skills">Editar Skills →</button>
    `;
    loadBox.appendChild(loadHead);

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
        btn.onclick = () => this.switchTab('skills');
        this.registerTooltip(btn, () => ({ skill: def, level: lvl, equipped: true }));
        row.appendChild(btn);

        const pvBtn = document.createElement('button');
        pvBtn.type = 'button';
        pvBtn.className = 'jcs-mini-icon-btn';
        pvBtn.textContent = '👁';
        pvBtn.setAttribute('aria-label', `Pré-visualizar tiles de ${def.name}`);
        pvBtn.title = 'Pré-visualizar Tiles 7×7';
        pvBtn.onclick = (e) => {
          e.stopPropagation();
          this.cb.onPlaySfx?.('click');
          this.selectedPreviewSkillId = def.id;
          this.activeTab = 'preview';
          this.render(false);
        };
        row.appendChild(pvBtn);

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'jcs-clear-btn';
        rmBtn.textContent = '×';
        rmBtn.setAttribute('aria-label', `Desequipar ${def.name} do slot ${i + 1}`);
        rmBtn.title = `Desequipar ${def.name}`;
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
          <span>Slot livre — clique para escolher skill</span>
        `;
        btn.onclick = () => this.switchTab('skills');
        row.appendChild(btn);
      }
      loadList.appendChild(row);
    }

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
      btn.onclick = () => this.switchTab('skills');
      this.registerTooltip(btn, () => ({ skill: ultDef, level: 1, equipped: true }));
      ultRow.appendChild(btn);

      const pvBtn = document.createElement('button');
      pvBtn.type = 'button';
      pvBtn.className = 'jcs-mini-icon-btn';
      pvBtn.textContent = '👁';
      pvBtn.setAttribute('aria-label', `Pré-visualizar tiles de ${ultDef.name}`);
      pvBtn.title = 'Pré-visualizar Tiles 7×7';
      pvBtn.onclick = (e) => {
        e.stopPropagation();
        this.cb.onPlaySfx?.('click');
        this.selectedPreviewSkillId = ultDef.id;
        this.activeTab = 'preview';
        this.render(false);
      };
      ultRow.appendChild(pvBtn);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-loadout-main';
      btn.innerHTML = `<span>🔒 Arte Suprema • Tier 2 (Nvl ${DEMO_EVOLUTION_LEVEL})</span>`;
      btn.onclick = () => this.switchTab('skills');
      ultRow.appendChild(btn);
    }
    loadList.appendChild(ultRow);
    loadBox.appendChild(loadList);

    dash.appendChild(gearBox);
    dash.appendChild(loadBox);

    dash.querySelectorAll<HTMLButtonElement>('[data-ov-jump]').forEach((b) => {
      b.onclick = () => {
        const next = b.dataset.ovJump as CenterTab;
        if (next) this.switchTab(next);
      };
    });

    container.appendChild(dash);
  }

  private renderEquipmentPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    const cls = engine.getHeroClass(heroId);
    const dualWield = canClassDualWield(cls.id);
    const owned = engine.save.ownedEquipment ?? [];
    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    const mainIs2H = mainRef?.def.kind === 'weapon2h';

    // ── 1. TOP 3 EQUIPPED SLOTS
    container.appendChild(this.buildEquipSlotsContainer(engine, heroId, prog, 'panel'));

    // ── 2. CLEAR HAND RULE BANNER
    const ruleBanner = document.createElement('div');
    ruleBanner.className = `jcs-rule-banner ${mainIs2H ? 'warn' : ''}`;
    ruleBanner.textContent = mainIs2H
      ? `🔒 Arma 2M ativa ("${mainRef!.def.name}") trava a Mão Secundária. Equipar um Escudo ou Arma 1M na Mão Secundária substituirá a arma de 2 Mãos.`
      : dualWield
      ? `⚔ Dual Wield (${cls.shortName}): Mão Secundária aceita Escudo, 2ª Arma 1M (50% ATK/MATK/DIST; bônus especiais 100%) ou pode ficar Vazia.`
      : `🛡 Postura Padrão (${cls.shortName}): Mão Secundária aceita Escudo ou pode ficar Vazia.`;
    container.appendChild(ruleBanner);

    // ── 3. FILTER BAR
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

    const rightBar = document.createElement('div');
    rightBar.className = 'jcs-filter-group';

    const compatBtn = document.createElement('button');
    compatBtn.type = 'button';
    compatBtn.className = `jcs-pill-btn ${this.equipCompatOnly ? 'active' : ''}`;
    compatBtn.textContent = this.equipCompatOnly ? `✓ Compatíveis (${cls.shortName})` : 'Mostrar Todos';
    compatBtn.onclick = () => {
      this.cb.onPlaySfx?.('click');
      this.equipCompatOnly = !this.equipCompatOnly;
      this.render(false);
    };
    rightBar.appendChild(compatBtn);

    bar.appendChild(rightBar);
    container.appendChild(bar);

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

    const countSpan = document.createElement('span');
    countSpan.className = 'jcs-sec-meta';
    countSpan.textContent = `${entries.length} ite(m)`;
    rightBar.appendChild(countSpan);

    // ── 4. FILTERED CHEST LIST
    const list = document.createElement('div');
    list.className = 'jcs-item-list';

    if (entries.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'jcs-rule-banner';
      empty.textContent = 'Nenhum equipamento encontrado no baú para este filtro.';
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
        eqBtn.textContent =
          owner && owner.heroId !== heroId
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

        if (
          this.equipSlotFilter === 'all' &&
          def.kind === 'weapon1h' &&
          dualWield &&
          !(owner?.heroId === heroId && owner.slot === 'offHand')
        ) {
          const offBtn = document.createElement('button');
          offBtn.type = 'button';
          offBtn.className = 'jcs-action-btn';
          offBtn.textContent = 'Mão 2 (50%)';
          offBtn.title = 'Equipar como 2ª Arma na Mão Secundária (50% ATK/MATK/DIST)';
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
    // ── 1. TOP 3 CARD SLOTS OF HERO
    container.appendChild(this.buildCardSlotsContainer(engine, heroId, prog, 'panel'));

    const tip = document.createElement('div');
    tip.className = 'jcs-rule-banner';
    tip.innerHTML = `Editando <strong>Slot ${this.selectedCardSlot + 1}</strong> — clique em um dos 3 slots acima para trocar o alvo. Cartas repetidas podem ser empilhadas se houver cópias livres!`;
    container.appendChild(tip);

    // ── 2. 5 CARDS IN WIDE 2-COLUMN GRID
    const curCardId = prog.equippedCards?.[this.selectedCardSlot] ?? null;
    const grid = document.createElement('div');
    grid.className = 'jcs-cards-grid';

    for (const cardId of CARD_IDS) {
      const card = CARDS[cardId];
      if (!card) continue;
      const owned = engine.save.ownedCards?.[cardId] ?? 0;
      const usedTotal = getCardEquippedCount(engine.save, cardId);
      const usedExcludingTarget = getCardEquippedCount(engine.save, cardId, {
        heroId,
        slotIndex: this.selectedCardSlot,
      });
      const availableForSlot = Math.max(0, owned - usedExcludingTarget);
      const isInThisSlot = curCardId === cardId;
      const rColor = EQUIP_RARITY_COLOR[card.rarity];
      const rLabel = EQUIP_RARITY_LABEL[card.rarity];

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
              </div>
              <div style="font-size:10px;color:#fde68a;font-weight:700;margin-top:2px">
                Estoque: ${owned} • Em uso: ${usedTotal} • Livres: ${Math.max(0, owned - usedTotal)}
              </div>
            </div>
          </div>
          <div class="jcs-filter-group" style="flex-shrink:0"></div>
        </div>
        <div class="jcs-item-desc">${escapeHtml(card.subtitle)} — ${escapeHtml(card.desc)}</div>
        <div class="jcs-chips-row" style="margin-top:auto">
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
        btn.textContent = `Transferir (${otherHolder.name})`;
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
        btn.textContent = 'Em uso aqui';
        actBox.appendChild(btn);
      }

      grid.appendChild(row);
    }

    container.appendChild(grid);
  }

  private renderSkillsPanel(container: HTMLElement, engine: TacticalEngine, heroId: string, prog: HeroProgress): void {
    const cls = engine.getHeroClass(heroId);
    const choices = getClassChoicesForHero(heroId);
    const unlockedEvo = prog.level >= DEMO_EVOLUTION_LEVEL;

    // ── 1. EVOLUÇÕES TIER 2 (2 CARDS AMPLOS SEM TRUNCAMENTO)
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

    // ── 2. LOADOUT ATIVO (5 SLOTS COMPACTOS)
    const loadoutHead = document.createElement('div');
    loadoutHead.className = 'jcs-sec-head';
    loadoutHead.innerHTML = `
      <h3 class="jcs-sec-title">✦ Loadout de Batalha (${prog.equippedSkills.length}/${MAX_EQUIPPED_SKILLS} Slots Livres)</h3>
      <span class="jcs-sec-meta">Pontos de Skill: <strong style="color:#fde047">${prog.skillPoints}</strong></span>
    `;
    container.appendChild(loadoutHead);

    const loadoutBar = document.createElement('div');
    loadoutBar.className = 'jcs-skill-bar-strip';
    for (let i = 0; i < MAX_EQUIPPED_SKILLS; i++) {
      const sid = prog.equippedSkills[i];
      const def = sid ? (engine.getSkillDef(sid) ?? SKILLS[sid]) : null;
      const cell = document.createElement('div');
      cell.className = `jcs-skill-bar-slot ${def ? '' : 'empty'}`;

      if (def) {
        const lvl = prog.skills[def.id] ?? 1;
        cell.innerHTML = `
          <span style="color:#dfc37d;font-weight:800">[${i + 1}]</span>
          <span>${def.icon}</span>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff8e7;font-weight:700">${escapeHtml(def.name)}</span>
        `;
        this.registerTooltip(cell, () => ({ skill: def, level: lvl, equipped: true }));

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'jcs-clear-btn';
        rmBtn.style.width = '20px';
        rmBtn.style.height = '20px';
        rmBtn.style.minWidth = '20px';
        rmBtn.style.minHeight = '20px';
        rmBtn.textContent = '×';
        rmBtn.setAttribute('aria-label', `Desequipar ${def.name}`);
        rmBtn.onclick = () => {
          if (engine.unequipHeroSkill(heroId, def.id)) {
            this.cb.onPlaySfx?.('undo');
            this.notifyToast(`${def.name} removida do loadout.`);
            this.cb.onDataChanged();
            this.render(true);
          }
        };
        cell.appendChild(rmBtn);
      } else {
        cell.innerHTML = `<span style="color:#dfc37d;font-weight:800">[${i + 1}]</span><span>Livre</span>`;
      }
      loadoutBar.appendChild(cell);
    }
    container.appendChild(loadoutBar);

    // ── 3. GRADE LIMPA DE SKILLS (2-3 COLUNAS, SEM PAREDE DE TEXTO)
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
          <div style="font-size:14px;font-weight:800;color:#fff8e7">${escapeHtml(choice.emblem)} ${escapeHtml(choice.name)}</div>
          <div style="font-size:10.5px;font-weight:700;color:${choice.accent}">${escapeHtml(choice.role)}</div>
          <div style="font-size:10px;color:#fde68a;font-weight:700;margin-top:2px">${escapeHtml(bonuses.join(' • '))}</div>
        </div>
      </div>
      <div class="jcs-evo-tagline">${escapeHtml(choice.tagline)}</div>
      ${choice.statSynergyNote ? `<div class="jcs-syn-banner">✦ ${escapeHtml(choice.statSynergyNote)}</div>` : ''}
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
      this.registerTooltip(chip, () => ({
        skill: def,
        level: prog.skills[sid] ?? 0,
        equipped: prog.equippedSkills.includes(sid),
      }));
      chipsBox.appendChild(chip);
    }

    if (choice.ultimateId) {
      const ultDef = engine.getSkillDef(choice.ultimateId) ?? SKILLS[choice.ultimateId];
      if (ultDef) {
        const uChip = document.createElement('span');
        uChip.className = 'jcs-evo-skill-chip ult';
        uChip.textContent = `☀ Suprema: ${ultDef.name}`;
        this.registerTooltip(uChip, () => ({
          skill: ultDef,
          level: 1,
          equipped: curCls.id === choice.id,
        }));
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
    const activeSpec: SkillLevelSpec = def.levels[Math.max(0, lvl - 1)];

    let pipsHtml = '';
    for (let i = 0; i < MAX_SKILL_LEVEL; i++) {
      pipsHtml += `<span class="jcs-pip ${i < lvl ? 'on' : ''}"></span>`;
    }

    const card = document.createElement('div');
    card.className = `jcs-skill-card ${lvl > 0 ? 'unlocked' : ''} ${isEquipped ? 'equipped' : ''} ${def.isPassive ? 'passive' : ''}`;
    card.innerHTML = `
      <div class="jcs-sk-head">
        <div class="jcs-sk-ico">${def.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12.5px;font-weight:800;color:#fff8e7;line-height:1.18">${escapeHtml(def.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:3px">
            <span class="jcs-tag ${def.isPassive ? 'pas' : 'act'}">${def.isPassive ? 'Passiva' : 'Ativa'}</span>
            <span class="jcs-tag tier">${source === 'tier1' ? 'Tier 1' : source === 'tier2' ? 'Tier 2' : 'Extra'}</span>
            <span class="jcs-pips">${pipsHtml}</span>
            <span style="font-size:9.5px;color:#fde68a;font-weight:800">Lv ${lvl}/3</span>
          </div>
        </div>
      </div>
      <div class="jcs-sk-meta-line">
        <span>${escapeHtml(formatCompactSkillSpec(def, activeSpec))}</span>
        <span style="color:${isEquipped ? '#86efac' : lvl === 0 ? '#94a3b8' : '#fde68a'};font-weight:800">
          ${isEquipped ? `✓ Slot #${slotIndex + 1}` : lvl === 0 ? 'Bloqueada' : 'Disponível'}
        </span>
      </div>
      <div class="jcs-sk-actions"></div>
    `;

    this.registerTooltip(card, () => ({
      skill: def,
      level: lvl,
      equipped: isEquipped,
    }));

    const actions = card.querySelector<HTMLElement>('.jcs-sk-actions')!;

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = `jcs-action-btn ${canUpgrade ? 'primary' : ''}`;
    upBtn.disabled = !canUpgrade;
    upBtn.textContent = maxed ? 'MAX' : lvl === 0 ? 'Desbloquear' : '+ Evoluir';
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
      eqBtn.textContent = `Remover #${slotIndex + 1}`;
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
      eqBtn.textContent = loadoutFull ? 'Cheio (5/5)' : 'Equipar';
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
    tileBtn.style.flex = '0 0 auto';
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
          <div style="font-size:12.5px;font-weight:800;color:#fef08a">${escapeHtml(def.name)}</div>
          <div style="display:flex;align-items:center;gap:4px;margin-top:3px">
            <span class="jcs-tag ult">Arte Suprema</span>
            <span class="jcs-tag tier">100% Fúria</span>
          </div>
        </div>
      </div>
      <div class="jcs-sk-meta-line">
        <span>${escapeHtml(formatCompactSkillSpec(def, spec))}</span>
        <span style="color:#fef08a;font-weight:800">Fixa</span>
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
    const cls = engine.getHeroClass(heroId);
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
          this.previewWidget.setSkill(def, resolveLearnedLevel(def), cls.sprite);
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
      (this.selectedPreviewSkillId &&
        (engine.getSkillDef(this.selectedPreviewSkillId) ?? SKILLS[this.selectedPreviewSkillId])) ||
      null;

    if (!activeDef) {
      const empty = document.createElement('div');
      empty.className = 'jcs-rule-banner';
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
    this.previewWidget.setSkill(activeDef, resolveLearnedLevel(activeDef), cls.sprite);
    this.previewWidget.playPulse();
  }

  private buildRightColumn(engine: TacticalEngine, heroId: string, prog: HeroProgress): HTMLElement {
    const col = document.createElement('aside');
    col.className = 'jcs-card jcs-col jcs-right-col';
    col.setAttribute('aria-label', 'Atributos derivados e distribuição RO');

    const inner = document.createElement('div');
    inner.className = 'jcs-right-inner juno-scroll';

    const baseRo = getBaseRoStatsForHero(heroId);

    // ── 1. ATRIBUTOS DERIVADOS (3×3)
    const derHead = document.createElement('div');
    derHead.className = 'jcs-sec-head';
    derHead.innerHTML = `
      <h2 class="jcs-sec-title">Atributos Derivados</h2>
      <span class="jcs-sec-meta" data-ro-preview-badge style="color:#4ade80">Prévia RO</span>
    `;
    inner.appendChild(derHead);

    const derGrid = document.createElement('div');
    derGrid.className = 'jcs-derived-grid';
    for (const dm of DERIVED_DISPLAY_META) {
      const cell = document.createElement('div');
      cell.className = 'jcs-derived-cell';
      cell.setAttribute('data-derived-key', dm.key);
      cell.innerHTML = `
        <span class="jcs-derived-lbl">${dm.label}</span>
        <span class="jcs-derived-val">
          <span data-derived-num>0</span>
          <span data-derived-delta></span>
        </span>
      `;
      derGrid.appendChild(cell);
    }
    inner.appendChild(derGrid);

    // ── 2. ATRIBUTOS ESTILO RAGNAROK ONLINE (FOR, AGI, VIT, INT, DES, SOR)
    const roHead = document.createElement('div');
    roHead.className = 'jcs-sec-head';
    roHead.style.marginTop = '2px';
    roHead.innerHTML = `
      <h2 class="jcs-sec-title">Atributos (RO)</h2>
      <span class="jcs-sec-meta" data-ro-points>Pontos Livres: <strong>${prog.statPoints}</strong></span>
    `;
    inner.appendChild(roHead);

    const curCls = engine.getHeroClass(heroId);
    if (curCls.statSynergyNote) {
      const synNote = document.createElement('div');
      synNote.className = 'jcs-syn-banner';
      synNote.textContent = `✦ ${curCls.statSynergyNote}`;
      inner.appendChild(synNote);
    }

    const roList = document.createElement('div');
    roList.className = 'jcs-ro-list';

    for (const key of RO_ATTR_KEYS) {
      const meta = RO_ATTR_META[key];
      const isMainAttr = curCls.recommendedStats?.includes(key);
      const row = document.createElement('div');
      row.className = 'jcs-ro-row';
      row.title = `${meta.label}: ${meta.desc}`;
      row.innerHTML = `
        <div class="jcs-ro-meta">
          <span class="jcs-ro-short">${meta.short}</span>
          <span class="jcs-ro-name">${escapeHtml(meta.label)}${isMainAttr ? '<span class="jcs-ro-star" title="Atributo principal desta classe">★ Principal</span>' : ''}</span>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-ro-dec="${key}" aria-label="Diminuir ${meta.label}">−</button>
          <span class="jcs-ro-val" data-ro-val="${key}">
            <span data-ro-num>0</span><small class="jcs-ro-diff" data-ro-diff></small>
          </span>
          <button type="button" class="jcs-step-btn" data-ro-inc="${key}" aria-label="Aumentar ${meta.label}">+</button>
        </div>
      `;

      const decBtn = row.querySelector<HTMLButtonElement>(`[data-ro-dec="${key}"]`)!;
      const incBtn = row.querySelector<HTMLButtonElement>(`[data-ro-inc="${key}"]`)!;

      decBtn.onclick = () => {
        if (this.draftRoStats[key] > baseRo[key]) {
          this.draftRoStats = { ...this.draftRoStats, [key]: this.draftRoStats[key] - 1 };
          this.cb.onPlaySfx?.('click');
          this.updateRoDraftUI(engine);
        }
      };

      incBtn.onclick = () => {
        const preview = engine.previewHeroRoStats(heroId, this.draftRoStats);
        const rem = preview?.remainingPoints ?? 0;
        if (rem > 0) {
          this.draftRoStats = { ...this.draftRoStats, [key]: this.draftRoStats[key] + 1 };
          this.cb.onPlaySfx?.('click');
          this.updateRoDraftUI(engine);
        }
      };

      roList.appendChild(row);
    }
    inner.appendChild(roList);

    // ── 3. BOTÕES CONFIRMAR / RESETAR
    const roActions = document.createElement('div');
    roActions.className = 'jcs-ro-actions';

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'jcs-action-btn';
    confirmBtn.setAttribute('data-ro-confirm', '1');
    confirmBtn.textContent = 'Confirmar Pontos';
    confirmBtn.onclick = () => {
      const res = engine.applyHeroRoStats(heroId, this.draftRoStats);
      if (res.ok) {
        this.syncDraftFromSaved();
        this.cb.onPlaySfx?.('levelup');
        this.notifyToast('Atributos confirmados!');
        this.cb.onDataChanged();
        this.updateRoDraftUI(engine);
        this.updateFooterRosterPoints(engine, heroId);
      } else {
        this.notifyToast(res.reason ?? 'Não foi possível aplicar atributos.');
      }
    };
    roActions.appendChild(confirmBtn);

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'jcs-action-btn danger';
    resetBtn.setAttribute('data-ro-reset', '1');
    resetBtn.textContent = 'Resetar';
    resetBtn.onclick = () => {
      if (engine.resetHeroRoStats(heroId)) {
        this.syncDraftFromSaved();
        this.cb.onPlaySfx?.('undo');
        this.notifyToast('Atributos resetados — pontos devolvidos!');
        this.cb.onDataChanged();
        this.updateRoDraftUI(engine);
        this.updateFooterRosterPoints(engine, heroId);
      }
    };
    roActions.appendChild(resetBtn);

    inner.appendChild(roActions);
    col.appendChild(inner);

    // Populate initial incremental RO & derived values inside the newly constructed column
    this.updateRoDraftUI(engine, col);
    return col;
  }

  /**
   * Incrementally updates RO draft counters, remaining points, derived stat cells + deltas,
   * and button states without rebuilding the DOM (preserving scroll positions and preview canvas).
   */
  private updateRoDraftUI(engine: TacticalEngine, scope: ParentNode = this.root): void {
    const heroId = this.selectedHeroId;
    const prog = engine.save.heroes[heroId];
    if (!prog) return;

    const baseRo = getBaseRoStatsForHero(heroId);
    const savedRo = prog.roStats ?? baseRo;
    const roPreview = engine.previewHeroRoStats(heroId, this.draftRoStats);
    const derived = roPreview?.next ?? engine.getHeroDerivedStats(heroId);
    const deltas = roPreview?.deltas;
    const remPts = roPreview?.remainingPoints ?? prog.statPoints;
    const hasDraft = this.hasUnsavedRoDraft();
    const hasAllocated = RO_ATTR_KEYS.some((k) => savedRo[k] > baseRo[k]) || hasDraft;

    const previewBadge = scope.querySelector<HTMLElement>('[data-ro-preview-badge]');
    if (previewBadge) {
      previewBadge.style.visibility = hasDraft ? 'visible' : 'hidden';
    }

    for (const dm of DERIVED_DISPLAY_META) {
      const cell = scope.querySelector<HTMLElement>(`[data-derived-key="${dm.key}"]`);
      if (!cell) continue;
      const numEl = cell.querySelector<HTMLElement>('[data-derived-num]');
      const deltaEl = cell.querySelector<HTMLElement>('[data-derived-delta]');
      const val = derived?.[dm.key] ?? 0;
      const d = deltas?.[dm.key] ?? 0;

      if (numEl) {
        numEl.textContent = `${val}${dm.suffix ?? ''}`;
      }
      if (deltaEl) {
        if (d !== 0) {
          deltaEl.textContent = `${d > 0 ? '+' : ''}${d}${dm.suffix ?? ''}`;
          deltaEl.className = d > 0 ? 'jcs-d-pos' : 'jcs-d-neg';
        } else {
          deltaEl.textContent = '';
          deltaEl.className = '';
        }
      }
    }

    const pointsEl = scope.querySelector<HTMLElement>('[data-ro-points]');
    if (pointsEl) {
      pointsEl.style.color = remPts > 0 ? '#fde047' : '#cbd5e1';
      const strongEl = pointsEl.querySelector('strong');
      if (strongEl) strongEl.textContent = String(remPts);
    }

    const confirmBtn = scope.querySelector<HTMLButtonElement>('[data-ro-confirm]');
    const resetBtn = scope.querySelector<HTMLButtonElement>('[data-ro-reset]');

    for (const key of RO_ATTR_KEYS) {
      const curDraft = this.draftRoStats[key];
      const curSaved = savedRo[key];
      const diff = curDraft - curSaved;
      const canDec = curDraft > baseRo[key];
      const canInc = remPts > 0;

      const valEl = scope.querySelector<HTMLElement>(`[data-ro-val="${key}"]`);
      if (valEl) {
        valEl.classList.toggle('changed', diff > 0);
        valEl.classList.toggle('lowered', diff < 0);
        const numEl = valEl.querySelector<HTMLElement>('[data-ro-num]');
        const diffEl = valEl.querySelector<HTMLElement>('[data-ro-diff]');
        if (numEl) numEl.textContent = String(curDraft);
        if (diffEl) diffEl.textContent = diff !== 0 ? ` (${diff > 0 ? '+' : ''}${diff})` : '';
      }

      const decBtn = scope.querySelector<HTMLButtonElement>(`[data-ro-dec="${key}"]`);
      if (decBtn) {
        const wasFocused = document.activeElement === decBtn && decBtn.matches(':focus-visible');
        decBtn.disabled = !canDec;
        if (!canDec && wasFocused) {
          scope.querySelector<HTMLButtonElement>(`[data-ro-inc="${key}"]`)?.focus();
        }
      }

      const incBtn = scope.querySelector<HTMLButtonElement>(`[data-ro-inc="${key}"]`);
      if (incBtn) {
        const wasFocused = document.activeElement === incBtn && incBtn.matches(':focus-visible');
        incBtn.disabled = !canInc;
        if (!canInc && wasFocused) {
          if (confirmBtn && hasDraft && roPreview?.valid) confirmBtn.focus();
          else scope.querySelector<HTMLButtonElement>(`[data-ro-dec="${key}"]`)?.focus();
        }
      }
    }

    if (confirmBtn) {
      confirmBtn.disabled = !hasDraft || !roPreview?.valid;
      confirmBtn.classList.toggle('primary', hasDraft && Boolean(roPreview?.valid));
    }
    if (resetBtn) {
      resetBtn.disabled = !hasAllocated;
    }
  }

  private updateFooterRosterPoints(engine: TacticalEngine, heroId: string): void {
    const prog = engine.save.heroes[heroId];
    const ptsEl = this.root.querySelector<HTMLElement>(`[data-roster-pts="${heroId}"]`);
    if (!prog || !ptsEl) return;
    const totalPts = (prog.skillPoints ?? 0) + (prog.statPoints ?? 0);
    if (totalPts > 0) {
      ptsEl.textContent = `+${totalPts} pt`;
      ptsEl.style.display = '';
    } else {
      ptsEl.textContent = '';
      ptsEl.style.display = 'none';
    }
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
    strip.className = 'jcs-roster-strip juno-scroll';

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
            <span class="jcs-dot-pts" data-roster-pts="${hid}" style="${totalPts > 0 ? '' : 'display:none'}">${totalPts > 0 ? `+${totalPts} pt` : ''}</span>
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
