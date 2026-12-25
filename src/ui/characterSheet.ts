import type { TacticalEngine } from '../core/engine.ts';
import {
  MAX_EQUIPPED_BOSS_CARDS,
  MAX_EQUIPPED_PASSIVES,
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
  ElementType,
  EquipRarity,
  EquipSlot,
  HeroAIRole,
  HeroClassId,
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

type SheetTab = 'attrs' | 'skills' | 'cards';

const STYLE_ID = 'juno-charsheet-css';
const OVERLAY_ID = 'junoCharacterSheetOverlay';
const EQUIP_SLOTS: EquipSlot[] = ['mainHand', 'offHand', 'armor'];

const SLOT_LABELS: Record<EquipSlot, string> = {
  mainHand: 'Mão Principal',
  offHand: 'Mão Secundária',
  armor: 'Armadura',
};

const SLOT_ICONS: Record<EquipSlot, string> = {
  mainHand: '⚔',
  offHand: '🛡',
  armor: '🦺',
};

const KIND_LABELS: Record<ItemKind, string> = {
  weapon1h: '1 Mão',
  weapon2h: '2 Mãos',
  shield: 'Escudo',
  armor: 'Armadura',
};

const AI_ROLE_LABELS: Record<HeroAIRole, string> = {
  guardian: 'Guardião',
  tactical: 'Tático',
  aggressive: 'Agressivo',
  support: 'Suporte',
};

const ATTR_SHORT_HINT: Record<RoAttrKey, string> = {
  str: 'ATK melee • HP • Colisão',
  agi: 'Esquiva • Velocidade',
  vit: 'HP • DEF • DEFM',
  int: 'MATK • Cura • Elemental',
  dex: 'DIST • Crítico • Vel',
  luk: 'Crítico (todas skills) • Fúria',
};

const ELEMENT_META: Record<ElementType, { label: string; color: string }> = {
  physical: { label: 'Físico', color: '#cbd5e1' },
  light: { label: 'Luz', color: '#fde047' },
  dark: { label: 'Trevas', color: '#c084fc' },
  water: { label: 'Água', color: '#38bdf8' },
  wind: { label: 'Vento', color: '#86efac' },
  fire: { label: 'Fogo', color: '#fb923c' },
  nature: { label: 'Natureza', color: '#4ade80' },
  storm: { label: 'Raio', color: '#93c5fd' },
};

const RARITY_RANK: Record<EquipRarity, number> = {
  epic: 4,
  rare: 3,
  uncommon: 2,
  common: 1,
};

const SECONDARY_STAT_META: Array<{ key: keyof DerivedHeroStats; label: string; suffix?: string; prefix?: string }> = [
  { key: 'collisionBonusPct', label: 'Colisão', prefix: '+', suffix: '%' },
  { key: 'vsFlyingBonusPct', label: 'Vs Voador', prefix: '+', suffix: '%' },
  { key: 'elemDmgPct', label: 'Elemental', prefix: '+', suffix: '%' },
  { key: 'healBonusPct', label: 'Cura', prefix: '+', suffix: '%' },
  { key: 'furyGainPct', label: 'Ganho Fúria', prefix: '+', suffix: '%' },
  { key: 'backstabBonusPct', label: 'Costas', prefix: '+', suffix: '%' },
  { key: 'highGroundBonusPct', label: 'Terreno Alto', prefix: '+', suffix: '%' },
  { key: 'collisionDmgRedPct', label: 'Res. Colisão', prefix: '-', suffix: '%' },
  { key: 'startShield', label: 'Escudo Inicial', prefix: '+' },
  { key: 'regenPerTurn', label: 'Regen / Turno', prefix: '+' },
  { key: 'kbBonus', label: 'Empurrão Melee', prefix: '+' },
  { key: 'turn1BonusPm', label: 'PM Turno 1', prefix: '+' },
  { key: 'jump', label: 'Salto' },
];

const BONUS_LABELS: Array<{ key: keyof HeroStatBonuses; label: string; suffix?: string; prefix?: string }> = [
  { key: 'maxHp', label: 'HP', prefix: '+' },
  { key: 'atk', label: 'ATK', prefix: '+' },
  { key: 'matk', label: 'MATK', prefix: '+' },
  { key: 'rangedAtk', label: 'DIST', prefix: '+' },
  { key: 'def', label: 'DEF', prefix: '+' },
  { key: 'mdef', label: 'DEFM', prefix: '+' },
  { key: 'spd', label: 'Vel', prefix: '+' },
  { key: 'maxPm', label: 'PM', prefix: '+' },
  { key: 'jump', label: 'Salto', prefix: '+' },
  { key: 'critPct', label: 'Crit', prefix: '+', suffix: '%' },
  { key: 'evasionPct', label: 'Esq', prefix: '+', suffix: '%' },
  { key: 'vsFlyingBonusPct', label: 'Vs Voador', prefix: '+', suffix: '%' },
  { key: 'elemDmgPct', label: 'Elem', prefix: '+', suffix: '%' },
  { key: 'healBonusPct', label: 'Cura', prefix: '+', suffix: '%' },
  { key: 'furyGainPct', label: 'Fúria', prefix: '+', suffix: '%' },
  { key: 'collisionBonusPct', label: 'Colisão', prefix: '+', suffix: '%' },
  { key: 'collisionDmgRedPct', label: 'Res. Colisão', prefix: '-', suffix: '%' },
  { key: 'backstabBonusPct', label: 'Costas', prefix: '+', suffix: '%' },
  { key: 'highGroundBonusPct', label: 'Alto', prefix: '+', suffix: '%' },
  { key: 'startShield', label: 'Esc Ini', prefix: '+' },
  { key: 'regenPerTurn', label: 'Regen', prefix: '+', suffix: '/t' },
  { key: 'kbBonus', label: 'KB Melee', prefix: '+' },
  { key: 'turn1BonusPm', label: 'PM T1', prefix: '+' },
];

const CSS = `
#${OVERLAY_ID} {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(223, 195, 125, 0.14), transparent 55%),
    rgba(6, 10, 18, 0.88);
  backdrop-filter: blur(8px);
  color: #f8f5ec;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, sans-serif);
}
#${OVERLAY_ID}.hidden { display: none; }

.jcs-frame {
  width: min(1240px, 100%);
  height: min(690px, calc(100vh - 20px));
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  background: linear-gradient(160deg, rgba(20, 30, 48, 0.98) 0%, rgba(11, 17, 30, 0.99) 100%);
  border: 1.5px solid rgba(223, 195, 125, 0.72);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.72),
    0 0 28px rgba(223, 195, 125, 0.10),
    inset 0 1px 0 rgba(255, 246, 214, 0.18);
  overflow: hidden;
  position: relative;
}

/* Header */
.jcs-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  background: linear-gradient(180deg, rgba(28, 41, 64, 0.95), rgba(15, 23, 39, 0.92));
  border-bottom: 1px solid rgba(223, 195, 125, 0.34);
  flex-shrink: 0;
}
.jcs-hdr-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.jcs-back-btn {
  padding: 6px 12px;
  font-size: 12px;
  white-space: nowrap;
}
.jcs-hero-strip {
  display: flex;
  align-items: center;
  gap: 5px;
}
.jcs-hero-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 7px 3px 3px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: rgba(11, 17, 30, 0.72);
  color: #cbd5e1;
  font-size: 10.5px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.14s, background 0.14s, color 0.14s;
  white-space: nowrap;
}
.jcs-hero-chip img {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
  object-position: top;
  border: 1px solid rgba(223, 195, 125, 0.4);
}
.jcs-hero-chip:hover { border-color: rgba(223, 195, 125, 0.65); color: #fff; }
.jcs-hero-chip.active {
  background: linear-gradient(135deg, rgba(223, 195, 125, 0.26), rgba(32, 46, 72, 0.92));
  border-color: #fae3a2;
  color: #fae3a2;
  box-shadow: 0 0 12px rgba(223, 195, 125, 0.2);
}
.jcs-evo-pill {
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid #fde047;
  background: linear-gradient(135deg, rgba(180, 83, 9, 0.55), rgba(217, 119, 6, 0.35));
  color: #fef08a;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  animation: jcsPulse 2s ease-in-out infinite;
  white-space: nowrap;
}
@keyframes jcsPulse {
  0%, 100% { box-shadow: 0 0 6px rgba(250, 204, 21, 0.35); }
  50% { box-shadow: 0 0 16px rgba(250, 204, 21, 0.72); }
}

.jcs-tabs {
  display: flex;
  align-items: center;
  gap: 5px;
  background: rgba(8, 13, 24, 0.78);
  padding: 4px;
  border-radius: 11px;
  border: 1px solid rgba(223, 195, 125, 0.25);
  flex-shrink: 0;
}
.jcs-tab {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: #9eb0c9;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.14s ease;
}
.jcs-tab:hover { color: #f8f5ec; background: rgba(255, 255, 255, 0.05); }
.jcs-tab.active {
  background: linear-gradient(135deg, #f0cf7b 0%, #c8912a 100%);
  color: #17141d;
  border-color: #fef3c7;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(217, 145, 24, 0.3);
}

/* Body */
.jcs-body {
  flex: 1;
  min-height: 0;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Panel card helper */
.jcs-card {
  border-radius: 12px;
  background: linear-gradient(160deg, rgba(16, 24, 40, 0.92), rgba(10, 15, 27, 0.94));
  border: 1px solid rgba(223, 195, 125, 0.26);
  box-shadow: inset 0 1px 0 rgba(255, 246, 214, 0.07);
}
.jcs-sec-title {
  font-family: var(--juno-font-title, Georgia, serif);
  font-size: 13px;
  font-weight: 700;
  color: #fae3a2;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

/* ═══ TAB 1: CONCEPT A (Atributos & Equip) ═══ */
.jcs-attrs-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 272px minmax(360px, 1fr) 288px;
  gap: 12px;
}

/* Left pedestal + 3 vertical equip slots */
.jcs-left-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.jcs-pedestal {
  padding: 12px 12px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background:
    radial-gradient(ellipse at 50% 42%, rgba(223, 195, 125, 0.16), transparent 62%),
    linear-gradient(165deg, rgba(20, 31, 52, 0.95), rgba(9, 14, 24, 0.98));
  position: relative;
}
.jcs-pedestal-stage {
  width: 118px;
  height: 112px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  position: relative;
}
.jcs-pedestal-ring {
  position: absolute;
  bottom: 4px;
  width: 96px;
  height: 22px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(223, 195, 125, 0.34), rgba(56, 189, 248, 0.08) 55%, transparent 72%);
  border: 1px solid rgba(223, 195, 125, 0.45);
}
.jcs-pedestal-stage img {
  max-height: 104px;
  max-width: 104px;
  image-rendering: auto;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.65));
  position: relative;
  z-index: 1;
}
.jcs-ped-name {
  font-family: var(--juno-font-title, Georgia, serif);
  font-size: 16px;
  font-weight: 700;
  color: #fae3a2;
  text-align: center;
}
.jcs-ped-meta {
  font-size: 11px;
  color: #9eb0c9;
  display: flex;
  align-items: center;
  gap: 6px;
}
.jcs-xp-bar {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.25);
  overflow: hidden;
}
.jcs-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #c8912a, #fde047);
}
.jcs-ai-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  color: #9eb0c9;
  margin-top: 2px;
}
.jcs-ai-select {
  background: rgba(10, 15, 28, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.34);
  color: #f8f5ec;
  border-radius: 6px;
  padding: 2px 6px;
  font-size: 10.5px;
  cursor: pointer;
}

.jcs-equip-box {
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;
  min-height: 0;
}
.jcs-slot-btn {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 9px;
  border-radius: 9px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(10, 16, 28, 0.78);
  color: #f8f5ec;
  cursor: pointer;
  text-align: left;
  width: 100%;
  transition: border-color 0.14s, background 0.14s;
}
.jcs-slot-btn:hover { border-color: rgba(223, 195, 125, 0.7); background: rgba(26, 38, 62, 0.85); }
.jcs-slot-ico {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.34);
  flex-shrink: 0;
}
.jcs-slot-meta { flex: 1; min-width: 0; }
.jcs-slot-k { font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #9eb0c9; }
.jcs-slot-name { font-size: 12px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jcs-slot-stats { font-size: 10px; color: #86efac; margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jcs-slot-hint { font-size: 9.5px; color: #9eb0c9; }

/* Center RO Allocator */
.jcs-ro-col {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
}
.jcs-ro-pts {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(234, 179, 8, 0.16);
  border: 1px solid rgba(250, 204, 21, 0.5);
  color: #fde047;
  font-size: 11px;
  font-weight: 800;
}
.jcs-ro-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: 1;
  justify-content: center;
}
.jcs-ro-row {
  display: grid;
  grid-template-columns: 78px minmax(110px, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(9, 14, 25, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.2);
}
.jcs-ro-row.rec {
  border-color: rgba(223, 195, 125, 0.56);
  background: linear-gradient(90deg, rgba(223, 195, 125, 0.11), rgba(9, 14, 25, 0.78));
}
.jcs-ro-key {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.jcs-ro-short { font-size: 14px; font-weight: 800; color: #fae3a2; display: flex; align-items: center; gap: 4px; }
.jcs-ro-star {
  font-size: 8.5px;
  font-weight: 800;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(250, 204, 21, 0.22);
  border: 1px solid rgba(250, 204, 21, 0.55);
  color: #fef08a;
  white-space: nowrap;
}
.jcs-ro-full { font-size: 10px; color: #9eb0c9; }
.jcs-ro-desc { font-size: 11px; color: #dce6f5; line-height: 1.25; }
.jcs-ro-bp { font-size: 10px; color: #7dd3fc; margin-top: 2px; }
.jcs-ro-ctrl {
  display: flex;
  align-items: center;
  gap: 7px;
}
.jcs-step-btn {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid rgba(223, 195, 125, 0.45);
  background: rgba(22, 33, 54, 0.92);
  color: #fae3a2;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.jcs-step-btn:hover:not(:disabled) { background: rgba(223, 195, 125, 0.25); }
.jcs-step-btn:disabled { opacity: 0.3; cursor: not-allowed; }
.jcs-ro-val {
  min-width: 44px;
  text-align: center;
  font-size: 16px;
  font-weight: 800;
  color: #fff;
}
.jcs-ro-delta { font-size: 11px; color: #4ade80; font-weight: 800; margin-left: 2px; }
.jcs-ro-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 4px;
  border-top: 1px solid rgba(223, 195, 125, 0.18);
}
.jcs-ro-note {
  font-size: 10.5px;
  color: #fde68a;
  background: rgba(234, 179, 8, 0.08);
  border: 1px solid rgba(250, 204, 21, 0.25);
  border-radius: 8px;
  padding: 5px 9px;
}

/* Right Combat Summary */
.jcs-right-col {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-height: 0;
  overflow-y: auto;
}
.jcs-big-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px;
}
.jcs-stat-tile {
  padding: 8px 10px;
  border-radius: 9px;
  background: rgba(9, 14, 25, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.2);
}
.jcs-stat-k { font-size: 10px; color: #9eb0c9; text-transform: uppercase; letter-spacing: 0.04em; }
.jcs-stat-v { font-size: 18px; font-weight: 800; color: #f8f5ec; margin-top: 1px; display: flex; align-items: baseline; gap: 5px; }
.jcs-delta-pos { color: #4ade80; font-size: 11px; font-weight: 800; }
.jcs-delta-neg { color: #f87171; font-size: 11px; font-weight: 800; }
.jcs-crit-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}
.jcs-mini-pill {
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.28);
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.jcs-drawer-btn {
  width: 100%;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid rgba(223, 195, 125, 0.34);
  background: rgba(20, 31, 52, 0.78);
  color: #fae3a2;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.jcs-drawer-btn:hover { background: rgba(34, 50, 82, 0.88); }
.jcs-sec-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.jcs-sec-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 7px;
  border-radius: 6px;
  background: rgba(9, 14, 24, 0.6);
  font-size: 11px;
  color: #cbd5e1;
}
.jcs-sec-item strong { color: #f8f5ec; }
.jcs-syn-note {
  font-size: 10.5px;
  line-height: 1.35;
  color: #bae6fd;
  background: rgba(14, 116, 144, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.3);
  border-radius: 8px;
  padding: 7px 9px;
}

/* ═══ TAB 2: CONCEPT B (Skills & Árvore) ═══ */
.jcs-skills-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.jcs-loadout-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 11px;
  flex-shrink: 0;
}
.jcs-loadout-slots {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.jcs-lo-slot {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 8px;
  border: 1px solid rgba(223, 195, 125, 0.5);
  background: rgba(20, 31, 52, 0.9);
  color: #fae3a2;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.jcs-lo-slot.passive { border-color: rgba(56, 189, 248, 0.6); color: #bae6fd; }
.jcs-lo-slot.empty {
  border-style: dashed;
  border-color: rgba(148, 163, 184, 0.3);
  background: rgba(9, 14, 24, 0.5);
  color: #64748b;
  cursor: default;
}
.jcs-skills-grid {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 82px minmax(360px, 1fr) 365px;
  gap: 10px;
}

/* Tier rail */
.jcs-tier-rail {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 6px;
}
.jcs-tier-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 10px 4px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(10, 16, 28, 0.72);
  color: #9eb0c9;
  cursor: pointer;
  text-align: center;
}
.jcs-tier-btn strong { font-size: 15px; font-family: var(--juno-font-title, Georgia, serif); }
.jcs-tier-btn span { font-size: 9px; font-weight: 700; line-height: 1.15; }
.jcs-tier-btn.active {
  background: linear-gradient(155deg, rgba(223, 195, 125, 0.26), rgba(30, 44, 70, 0.96));
  border-color: #fae3a2;
  color: #fae3a2;
}
.jcs-tier-btn.ready {
  border-color: #fde047;
  color: #fef08a;
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.24);
}
.jcs-tier-btn.locked { opacity: 0.55; cursor: default; }

/* Tree canvas */
.jcs-tree-canvas {
  padding: 12px 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background:
    linear-gradient(rgba(223, 195, 125, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(223, 195, 125, 0.03) 1px, transparent 1px),
    linear-gradient(160deg, rgba(14, 21, 36, 0.96), rgba(8, 13, 24, 0.98));
  background-size: 28px 28px, 28px 28px, 100% 100%;
}
.jcs-tree-row {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.jcs-tree-lbl {
  font-size: 10.5px;
  font-weight: 800;
  color: #dfc37d;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  display: flex;
  align-items: center;
  gap: 8px;
}
.jcs-tree-lbl::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, rgba(223, 195, 125, 0.45), transparent);
}
.jcs-node-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}
.jcs-connector {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 14px;
  color: rgba(223, 195, 125, 0.65);
  font-size: 11px;
  line-height: 1;
}
.jcs-node {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1.5px solid rgba(148, 163, 184, 0.28);
  background: rgba(14, 21, 36, 0.92);
  color: #f8f5ec;
  cursor: pointer;
  text-align: left;
  transition: transform 0.12s, border-color 0.12s, box-shadow 0.12s;
}
.jcs-node:hover { border-color: rgba(223, 195, 125, 0.72); transform: translateY(-1px); }
.jcs-node.selected {
  border-color: #fde047;
  background: linear-gradient(135deg, rgba(223, 195, 125, 0.22), rgba(22, 34, 58, 0.96));
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.26);
}
.jcs-node.locked { opacity: 0.56; }
.jcs-node.ult {
  border-color: rgba(245, 158, 11, 0.65);
  background: linear-gradient(135deg, rgba(180, 83, 9, 0.26), rgba(18, 26, 44, 0.94));
}
.jcs-node-ico {
  width: 38px;
  height: 38px;
  border-radius: 9px;
  background: rgba(8, 13, 24, 0.92);
  border: 1.5px solid rgba(223, 195, 125, 0.4);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  flex-shrink: 0;
}
.jcs-node-meta { flex: 1; min-width: 0; }
.jcs-node-name { font-size: 12px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.jcs-node-sub { display: flex; align-items: center; gap: 4px; margin-top: 3px; flex-wrap: wrap; }
.jcs-pill {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.3);
  color: #cbd5e1;
}
.jcs-pill.eq { background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.6); color: #a7f3d0; }
.jcs-pill.pas { background: rgba(14, 116, 144, 0.28); border-color: rgba(56, 189, 248, 0.55); color: #bae6fd; }
.jcs-pill.ult { background: rgba(180, 83, 9, 0.42); border-color: #fde047; color: #fef08a; }
.jcs-pill.lvl { background: rgba(234, 179, 8, 0.16); border-color: rgba(250, 204, 21, 0.5); color: #fef08a; }

/* Right Skill Inspector */
.jcs-inspector {
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-height: 0;
  overflow-y: auto;
}
.jcs-insp-head {
  display: flex;
  align-items: center;
  gap: 7px;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}
.jcs-insp-ico {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: rgba(8, 13, 24, 0.94);
  border: 1.5px solid #dfc37d;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
}
.jcs-insp-name { font-family: var(--juno-font-title, Georgia, serif); font-size: 14px; font-weight: 700; color: #fae3a2; }
.jcs-insp-actions {
  display: flex;
  gap: 6px;
}
.jcs-insp-actions button { flex: 1; padding: 5px 8px; font-size: 10.5px; }
.jcs-scale-card {
  padding: 5px 8px;
  border-radius: 9px;
  background: rgba(9, 14, 25, 0.82);
  border: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 10px;
}
.jcs-scale-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.jcs-scale-row strong { color: #fde047; }
.jcs-insp-desc { font-size: 10.5px; line-height: 1.25; color: #dce6f5; margin: 0; }
.jcs-insp-lvls {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.jcs-insp-lvl {
  font-size: 9.5px;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(9, 14, 24, 0.65);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #9eb0c9;
  display: flex;
  gap: 6px;
}
.jcs-insp-lvl.cur {
  border-color: rgba(250, 204, 21, 0.72);
  background: rgba(164, 114, 24, 0.24);
  color: #fff8e6;
  font-weight: 700;
}
.jcs-preview-mount {
  min-height: 175px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(223, 195, 125, 0.25);
  background: rgba(7, 11, 20, 0.85);
}
.jcs-preview-mount .jsp-root {
  padding: 6px 7px;
  gap: 5px;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}
.jcs-preview-mount .jsp-header { display: none; }
.jcs-preview-mount .jsp-canvas-wrap {
  aspect-ratio: auto;
  min-height: 122px;
  height: 126px;
  max-height: 132px;
}
.jcs-preview-mount .jsp-controls { padding: 4px 6px; gap: 4px; }
.jcs-preview-mount .jsp-btn {
  min-inline-size: 38px;
  min-block-size: 24px;
  padding: 2px 7px;
  font-size: 10px;
}

/* ═══ TAB 3: CARTAS ═══ */
.jcs-cards-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
  overflow-y: auto;
}
.jcs-card-slots {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.jcs-card-slot {
  padding: 11px;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  border-radius: 12px;
  border: 1.5px solid rgba(223, 195, 125, 0.3);
  background: rgba(11, 17, 30, 0.88);
}
.jcs-card-slot.active {
  border-color: #fde047;
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.24);
}
.jcs-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 10px;
}
.jcs-inv-card {
  padding: 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* Modals (Equipment Picker / Evolution / Confirm Discard) */
.jcs-modal-backdrop {
  position: absolute;
  inset: 0;
  z-index: 20;
  background: rgba(5, 8, 16, 0.78);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.jcs-modal {
  width: min(680px, 100%);
  max-height: calc(100% - 20px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px 16px;
  border-radius: 14px;
  background: linear-gradient(160deg, rgba(22, 33, 54, 0.99), rgba(10, 15, 27, 0.99));
  border: 1.5px solid rgba(223, 195, 125, 0.72);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.78);
  overflow-y: auto;
}
.jcs-picker-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
  overflow-y: auto;
  max-height: 360px;
}
.jcs-picker-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 11px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: rgba(9, 14, 24, 0.85);
}
.jcs-evo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.jcs-evo-card {
  padding: 13px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.jcs-evo-card img {
  height: 78px;
  object-fit: contain;
  align-self: center;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.6));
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

function ensureStyles(): void {
  if (typeof document === 'undefined') return;
  ensureSharedUiStyles();
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.appendChild(style);
}

function formatBonusesShort(bonuses: HeroStatBonuses): string {
  const parts: string[] = [];
  for (const meta of BONUS_LABELS) {
    const val = bonuses[meta.key];
    if (typeof val === 'number' && val !== 0) {
      parts.push(`${meta.prefix ?? ''}${Math.abs(val)}${meta.suffix ?? ''} ${meta.label}`);
    }
  }
  return parts.join(' • ') || 'Sem bônus';
}

function resolveScaleMode(sk: SkillDef): 'atk' | 'matk' | 'rangedAtk' | 'hybrid' | 'adaptive' {
  if (sk.statType) return sk.statType;
  if (sk.arcShot && sk.element === 'wind') return 'rangedAtk';
  if (sk.element === 'physical') return 'atk';
  return 'matk';
}

function describeScaleMode(sk: SkillDef): { label: string; formula: string } {
  const mode = resolveScaleMode(sk);
  switch (mode) {
    case 'atk':
      return { label: '⚔ ATK (FOR)', formula: '40% do ATK − 35% DEF alvo' };
    case 'rangedAtk':
      return { label: '🏹 DIST (DES)', formula: '40% de DIST − 35% DEF alvo' };
    case 'hybrid':
      return { label: '✦ Híbrido (ATK+MATK)', formula: '70% maior + 30% menor (40%)' };
    case 'adaptive':
      return { label: '✦ Adaptativo', formula: '40% do maior ATK/MATK/DIST' };
    default:
      return { label: '✦ MATK (INT)', formula: '40% do MATK − 35% DEFM alvo' };
  }
}

function computeEstimatedDamage(derived: DerivedHeroStats, sk: SkillDef, spec: SkillLevelSpec): number | null {
  if (!spec.dmg || spec.dmg <= 0) return null;
  const mode = resolveScaleMode(sk);
  let off = derived.matk;
  if (mode === 'atk') off = derived.atk;
  else if (mode === 'rangedAtk') off = derived.rangedAtk;
  else if (mode === 'adaptive') off = Math.max(derived.atk, derived.matk, derived.rangedAtk);
  else if (mode === 'hybrid') off = Math.round(Math.max(derived.atk, derived.matk) * 0.7 + Math.min(derived.atk, derived.matk) * 0.3);
  const base = Math.max(8, spec.dmg + Math.round(off * 0.4));
  const elemMult = sk.element !== 'physical' ? 1 + (derived.elemDmgPct ?? 0) / 100 : 1;
  return Math.max(6, Math.round(base * elemMult));
}

function computeEstimatedHeal(derived: DerivedHeroStats, spec: SkillLevelSpec): number | null {
  if (!spec.heal || spec.heal <= 0) return null;
  const matkBonus = Math.floor((derived.matk ?? 0) * 0.2);
  const healMult = 1 + (derived.healBonusPct ?? 0) / 100;
  return Math.max(1, Math.round((spec.heal + matkBonus) * healMult));
}

function getNextBreakpointHint(key: RoAttrKey, val: number): string {
  switch (key) {
    case 'str':
      return `+1 FOR → +2 ATK, +1 HP, +1% Colisão`;
    case 'agi': {
      const toSpd = 3 - (val % 3);
      return `Próx. +1 Vel em +${toSpd} AGI`;
    }
    case 'vit': {
      const toMdef = 2 - (val % 2);
      return `+1 VIT → +3 HP, +1 DEF (DEFM em +${toMdef})`;
    }
    case 'int':
      return `+1 INT → +2 MATK, +1 DEFM, +1% Cura/Elem`;
    case 'dex': {
      const toCrit = 2 - (val % 2);
      const toSpd = 4 - (val % 4);
      return `+1% Crítico em +${toCrit} DES • +1 Vel em +${toSpd}`;
    }
    case 'luk': {
      const toOff = 3 - (val % 3);
      return `+1 SOR → +1% Crítico/Fúria (+ATK/MATK em +${toOff})`;
    }
  }
}

export class CharacterSheetUI {
  private cb: CharacterSheetCallbacks;
  private el: HTMLElement | null = null;
  private engine: TacticalEngine | null = null;
  private heroId = 'h1';
  private tab: SheetTab = 'attrs';
  private draftRoStats: RoStats | null = null;
  private detailsExpanded = false;
  private selectedSkillId: string | null = null;
  private selectedCardSlot: 0 | 1 | 2 = 0;
  private openEquipPickerSlot: EquipSlot | null = null;
  private evoModalOpen = false;
  private pendingLeaveAction: (() => void) | null = null;
  private previewWidget: SkillTilePreviewWidget | null = null;
  private tooltipCleanups: Array<() => void> = [];
  private escBound = false;

  constructor(cb: CharacterSheetCallbacks) {
    this.cb = cb;
  }

  public show(engine: TacticalEngine, heroId?: string): void {
    ensureStyles();
    this.engine = engine;
    const heroIds = Object.keys(engine.save.heroes);
    this.heroId = heroId && engine.save.heroes[heroId] ? heroId : (heroIds[0] ?? 'h1');
    this.draftRoStats = { ...(engine.save.heroes[this.heroId]?.roStats ?? getBaseRoStatsForHero(this.heroId)) };
    this.openEquipPickerSlot = null;
    this.evoModalOpen = false;
    this.pendingLeaveAction = null;
    this.selectedSkillId = null;

    if (!this.el) {
      this.el = document.createElement('div');
      this.el.id = OVERLAY_ID;
      document.body.appendChild(this.el);
    }
    this.el.classList.remove('hidden');

    if (!this.escBound) {
      this.escBound = true;
      window.addEventListener('keydown', this.handleKeyDown);
    }
    this.render();
  }

  public hide(): void {
    this.clearTooltips();
    hideSkillTooltip();
    if (this.previewWidget) {
      this.previewWidget.destroy();
      this.previewWidget = null;
    }
    if (this.el) {
      this.el.classList.add('hidden');
    }
    this.openEquipPickerSlot = null;
    this.evoModalOpen = false;
    this.pendingLeaveAction = null;
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (!this.el || this.el.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      if (this.pendingLeaveAction) {
        this.pendingLeaveAction = null;
        this.render();
      } else if (this.openEquipPickerSlot) {
        this.openEquipPickerSlot = null;
        this.render();
      } else if (this.evoModalOpen) {
        this.evoModalOpen = false;
        this.render();
      } else {
        this.requestLeave(() => {
          this.hide();
          this.cb.onBackToSquad();
        });
      }
    }
  };

  private hasUnsavedDraft(): boolean {
    if (!this.engine || !this.draftRoStats) return false;
    const saved = this.engine.save.heroes[this.heroId]?.roStats ?? getBaseRoStatsForHero(this.heroId);
    return RO_ATTR_KEYS.some((k) => (this.draftRoStats![k] ?? 0) !== (saved[k] ?? 0));
  }

  private getDraftPointsRemaining(prog: HeroProgress): number {
    const saved = prog.roStats ?? getBaseRoStatsForHero(this.heroId);
    const draft = this.draftRoStats ?? saved;
    let spent = 0;
    for (const k of RO_ATTR_KEYS) {
      spent += (draft[k] ?? 0) - (saved[k] ?? 0);
    }
    return (prog.statPoints ?? 0) - spent;
  }

  private requestLeave(action: () => void): void {
    if (this.hasUnsavedDraft()) {
      this.pendingLeaveAction = action;
      this.render();
      return;
    }
    action();
  }

  private getSpawnBaseForHero(engine: TacticalEngine, heroId: string) {
    const spawn = engine.state.stage.spawns.find((s) => s.id === heroId && s.team === 'hero');
    if (spawn) return spawn;
    return DEFAULT_HERO_SPAWN_BASE[heroId] ?? { maxHp: 100, maxPa: 3, maxPm: 3, spd: 13, jump: 1 };
  }

  private clearTooltips(): void {
    for (const fn of this.tooltipCleanups) fn();
    this.tooltipCleanups = [];
  }

  private registerTooltip(el: HTMLElement, getData: () => SkillTooltipData | null): void {
    this.tooltipCleanups.push(attachSkillHoverTooltip(el, getData, 250));
  }

  private getClassSkillLists(heroId: string, prog: HeroProgress): {
    baseClass: HeroClassDef;
    curClass: HeroClassDef;
    baseSkills: string[];
    evoSkills: string[];
    ultimateId?: string;
    allSelectable: string[];
  } {
    const baseId = HERO_BASE_CLASS[heroId] ?? 'swordsman';
    const baseClass = HERO_CLASSES[baseId];
    const curClass = HERO_CLASSES[prog.classId ?? baseId] ?? baseClass;
    const baseSkills = [
      ...baseClass.skills,
      ...(baseClass.passiveId ? [baseClass.passiveId] : []),
    ];
    const evoSkills =
      curClass.id !== baseClass.id
        ? [...curClass.skills, ...(curClass.passiveId ? [curClass.passiveId] : [])]
        : [];
    const ultimateId = curClass.ultimateId;
    const allSelectable = [
      ...baseSkills,
      ...evoSkills,
      ...(ultimateId ? [ultimateId] : []),
    ];
    return { baseClass, curClass, baseSkills, evoSkills, ultimateId, allSelectable };
  }

  private render(): void {
    if (!this.el || !this.engine) return;
    this.clearTooltips();
    hideSkillTooltip();
    if (this.previewWidget) {
      this.previewWidget.destroy();
      this.previewWidget = null;
    }

    const engine = this.engine;
    const prog = engine.save.heroes[this.heroId];
    if (!prog) return;

    if (!this.draftRoStats) {
      this.draftRoStats = { ...(prog.roStats ?? getBaseRoStatsForHero(this.heroId)) };
    }

    const spawnBase = this.getSpawnBaseForHero(engine, this.heroId);
    const curDerived = computeHeroDerivedStats(this.heroId, prog, spawnBase, engine.save.ownedEquipment);
    const draftProg: HeroProgress = { ...prog, roStats: this.draftRoStats };
    const nextDerived = computeHeroDerivedStats(this.heroId, draftProg, spawnBase, engine.save.ownedEquipment);
    const curCls = HERO_CLASSES[prog.classId ?? HERO_BASE_CLASS[this.heroId]];
    const canEvolve = engine.canEvolve(this.heroId);

    const frame = document.createElement('div');
    frame.className = 'jcs-frame';

    // Header
    const header = this.buildHeader(engine, prog);
    frame.appendChild(header);

    // Body
    const body = document.createElement('div');
    body.className = 'jcs-body';
    if (this.tab === 'attrs') {
      body.appendChild(this.buildAttrsEquipTab(engine, prog, curCls, curDerived, nextDerived, canEvolve));
    } else if (this.tab === 'skills') {
      body.appendChild(this.buildSkillsTreeTab(engine, prog, curCls, curDerived));
    } else {
      body.appendChild(this.buildCardsTab(engine, prog, curDerived));
    }
    frame.appendChild(body);

    // Modals
    if (this.openEquipPickerSlot) {
      frame.appendChild(this.buildEquipPickerModal(engine, prog, curCls, this.openEquipPickerSlot, curDerived, spawnBase));
    }
    if (this.evoModalOpen) {
      frame.appendChild(this.buildEvolutionModal(engine, prog, curCls));
    }
    if (this.pendingLeaveAction) {
      frame.appendChild(this.buildUnsavedModal());
    }

    this.el.textContent = '';
    this.el.appendChild(frame);
  }

  private buildHeader(engine: TacticalEngine, prog: HeroProgress): HTMLElement {
    const hdr = document.createElement('div');
    hdr.className = 'jcs-header';

    const left = document.createElement('div');
    left.className = 'jcs-hdr-left';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'juno-btn-glass jcs-back-btn';
    backBtn.textContent = '← Esquadrão';
    backBtn.onclick = () => {
      this.cb.onPlaySfx?.('undo');
      this.requestLeave(() => {
        this.hide();
        this.cb.onBackToSquad();
      });
    };
    left.appendChild(backBtn);

    const heroStrip = document.createElement('div');
    heroStrip.className = 'jcs-hero-strip';
    for (const hid of Object.keys(engine.save.heroes)) {
      const hp = engine.save.heroes[hid];
      const cls = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[hid]];
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `jcs-hero-chip ${hid === this.heroId ? 'active' : ''}`;
      const pUrl = PORTRAIT_URLS[cls.portrait] ?? '';
      chip.innerHTML = `${pUrl ? `<img src="${escapeHtml(pUrl)}" alt="" />` : ''}<span>${escapeHtml(cls.shortName)}</span>`;
      chip.onclick = () => {
        if (hid === this.heroId) return;
        this.cb.onPlaySfx?.('click');
        this.requestLeave(() => {
          this.heroId = hid;
          this.draftRoStats = { ...(engine.save.heroes[hid].roStats ?? getBaseRoStatsForHero(hid)) };
          this.selectedSkillId = null;
          this.openEquipPickerSlot = null;
          this.evoModalOpen = false;
          this.render();
        });
      };
      heroStrip.appendChild(chip);
    }
    left.appendChild(heroStrip);

    const tabs = document.createElement('div');
    tabs.className = 'jcs-tabs';
    const cardCount = (prog.equippedCards ?? []).filter(Boolean).length;
    const tabItems: Array<{ id: SheetTab; label: string }> = [
      { id: 'attrs', label: 'Atributos & Equip' },
      { id: 'skills', label: `Skills & Árvore${prog.skillPoints > 0 ? ` (${prog.skillPoints})` : ''}` },
      { id: 'cards', label: `Cartas (${cardCount}/3)` },
    ];
    for (const t of tabItems) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `jcs-tab ${this.tab === t.id ? 'active' : ''}`;
      b.textContent = t.label;
      b.onclick = () => {
        if (this.tab === t.id) return;
        this.cb.onPlaySfx?.('click');
        this.tab = t.id;
        this.render();
      };
      tabs.appendChild(b);
    }

    hdr.append(left, tabs);
    return hdr;
  }

  private buildAttrsEquipTab(
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    curDerived: DerivedHeroStats,
    nextDerived: DerivedHeroStats,
    canEvolve: boolean
  ): HTMLElement {
    const grid = document.createElement('div');
    grid.className = 'jcs-attrs-grid';

    // LEFT COLUMN: Pedestal + 3 Vertical Equipment Slots
    const leftCol = document.createElement('div');
    leftCol.className = 'jcs-left-col';

    const pedestal = document.createElement('div');
    pedestal.className = 'jcs-card jcs-pedestal';
    const spriteUrl = SPRITE_URLS[curCls.sprite] ?? PORTRAIT_URLS[curCls.portrait] ?? '';
    const xpNext = xpForNextLevel(prog.level);
    const xpPct = Math.min(100, Math.round(((prog.xp ?? 0) / Math.max(1, xpNext)) * 100));
    pedestal.innerHTML = `
      <div class="jcs-pedestal-stage">
        <div class="jcs-pedestal-ring"></div>
        ${spriteUrl ? `<img src="${escapeHtml(spriteUrl)}" alt="${escapeHtml(curCls.name)}" />` : ''}
      </div>
      <div class="jcs-ped-name">${escapeHtml(curCls.name)}</div>
      <div class="jcs-ped-meta">
        <span>Nv ${prog.level}</span>
        <span>•</span>
        <span>${escapeHtml(curCls.role)}</span>
      </div>
      <div class="jcs-xp-bar" title="XP ${prog.xp}/${xpNext}"><div class="jcs-xp-fill" style="width:${xpPct}%"></div></div>
      <div class="jcs-ai-row">
        <span>Postura IA</span>
        <select class="jcs-ai-select" aria-label="Postura IA">
          ${(['guardian', 'tactical', 'aggressive', 'support'] as HeroAIRole[])
            .map((r) => `<option value="${r}" ${prog.aiRole === r ? 'selected' : ''}>${AI_ROLE_LABELS[r]}</option>`)
            .join('')}
        </select>
      </div>
    `;
    const aiSel = pedestal.querySelector<HTMLSelectElement>('.jcs-ai-select')!;
    aiSel.onchange = () => {
      engine.setAIRole(this.heroId, aiSel.value as HeroAIRole);
      this.cb.onPlaySfx?.('click');
      this.cb.onDataChanged();
      this.cb.onToast?.(`IA de ${curCls.shortName}: ${AI_ROLE_LABELS[aiSel.value as HeroAIRole]}`);
    };
    if (canEvolve || curCls.tier >= 2) {
      const evoBtn = document.createElement('button');
      evoBtn.type = 'button';
      evoBtn.className = 'jcs-evo-pill';
      evoBtn.style.cssText = 'width:100%;margin-top:2px;padding:5px 8px;';
      evoBtn.textContent = curCls.tier === 1 ? '✦ Evoluir!' : '⇄ Ramos';
      evoBtn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.evoModalOpen = true;
        this.render();
      };
      pedestal.appendChild(evoBtn);
    }
    leftCol.appendChild(pedestal);

    const equipBox = document.createElement('div');
    equipBox.className = 'jcs-card jcs-equip-box';
    const eqTitle = document.createElement('div');
    eqTitle.className = 'jcs-sec-title';
    eqTitle.innerHTML = `<span>Equipamento</span><span style="font-size:10px;color:#9eb0c9">${canClassDualWield(curCls.id) ? 'Dual Wield' : '1 Arma'}</span>`;
    equipBox.appendChild(eqTitle);

    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    const offRef = resolveOwnedEquipmentRef(prog.equipped?.offHand, engine.save.ownedEquipment);
    const isDual = mainRef?.def.kind === 'weapon1h' && offRef?.def.kind === 'weapon1h';

    for (const slot of EQUIP_SLOTS) {
      const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], engine.save.ownedEquipment);
      const isOffBlockedBy2H = slot === 'offHand' && mainRef?.def.kind === 'weapon2h';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-slot-btn';
      if (ref) {
        btn.style.borderColor = `${EQUIP_RARITY_COLOR[ref.rarity]}88`;
        const effStats = resolveEquipmentStats(ref.def.id, ref.rarity);
        const halfTag = slot === 'offHand' && isDual ? ' (50%)' : '';
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="border-color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.icon)}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${SLOT_LABELS[slot]}${halfTag}</div>
            <div class="jcs-slot-name" style="color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.name)}</div>
            <div class="jcs-slot-stats">${escapeHtml(formatBonusesShort(effStats))}</div>
          </span>
        `;
      } else {
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="opacity:0.48">${SLOT_ICONS[slot]}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${SLOT_LABELS[slot]}</div>
            <div class="jcs-slot-name" style="color:#64748b">${isOffBlockedBy2H ? 'Ocupada (Arma 2M)' : 'Vazio'}</div>
            <div class="jcs-slot-hint">${isOffBlockedBy2H ? 'Troque a arma 2M para liberar' : 'Clique para equipar'}</div>
          </span>
        `;
      }
      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.openEquipPickerSlot = slot;
        this.render();
      };
      equipBox.appendChild(btn);
    }
    leftCol.appendChild(equipBox);
    grid.appendChild(leftCol);

    // CENTER COLUMN: Spacious 6-row RO Allocator
    const roCol = document.createElement('div');
    roCol.className = 'jcs-card jcs-ro-col';
    const baseRo = getBaseRoStatsForHero(this.heroId);
    const savedRo = prog.roStats ?? baseRo;
    const draftRo = this.draftRoStats ?? savedRo;
    const remaining = this.getDraftPointsRemaining(prog);
    const dirty = this.hasUnsavedDraft();

    const roHdr = document.createElement('div');
    roHdr.className = 'jcs-sec-title';
    roHdr.innerHTML = `
      <span>Atributos (Sistema RO)</span>
      <span class="jcs-ro-pts">✦ ${remaining} ${remaining === 1 ? 'ponto' : 'pontos'}</span>
    `;
    roCol.appendChild(roHdr);

    const roList = document.createElement('div');
    roList.className = 'jcs-ro-list';
    for (const key of RO_ATTR_KEYS) {
      const meta = RO_ATTR_META[key];
      const isRec = curCls.recommendedStats.includes(key);
      const val = draftRo[key] ?? baseRo[key];
      const diff = val - (savedRo[key] ?? baseRo[key]);
      const row = document.createElement('div');
      row.className = `jcs-ro-row ${isRec ? 'rec' : ''}`;
      row.innerHTML = `
        <div class="jcs-ro-key">
          <div class="jcs-ro-short">${meta.short}${isRec ? `<span class="jcs-ro-star">★ Ideal</span>` : ''}</div>
          <div class="jcs-ro-full">${meta.label}</div>
        </div>
        <div>
          <div class="jcs-ro-desc">${ATTR_SHORT_HINT[key]}</div>
          <div class="jcs-ro-bp">${getNextBreakpointHint(key, val)}</div>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-op="-" ${val <= baseRo[key] ? 'disabled' : ''}>−</button>
          <div class="jcs-ro-val">${val}${diff > 0 ? `<span class="jcs-ro-delta">+${diff}</span>` : diff < 0 ? `<span class="jcs-delta-neg">${diff}</span>` : ''}</div>
          <button type="button" class="jcs-step-btn" data-op="+" ${remaining <= 0 ? 'disabled' : ''}>+</button>
        </div>
      `;
      row.querySelector<HTMLButtonElement>('[data-op="-"]')!.onclick = () => {
        if (!this.draftRoStats || this.draftRoStats[key] <= baseRo[key]) return;
        this.draftRoStats[key]--;
        this.cb.onPlaySfx?.('click');
        this.render();
      };
      row.querySelector<HTMLButtonElement>('[data-op="+"]')!.onclick = () => {
        if (!this.draftRoStats || this.getDraftPointsRemaining(prog) <= 0) return;
        this.draftRoStats[key]++;
        this.cb.onPlaySfx?.('click');
        this.render();
      };
      roList.appendChild(row);
    }
    roCol.appendChild(roList);

    const critNote = document.createElement('div');
    critNote.className = 'jcs-ro-note';
    critNote.textContent = '★ Dica: SOR aumenta a chance de Crítico (+50% dano) em TODAS as skills ofensivas (físicas e mágicas)!';
    roCol.appendChild(critNote);

    const roActions = document.createElement('div');
    roActions.className = 'jcs-ro-actions';

    const leftBtns = document.createElement('div');
    leftBtns.style.cssText = 'display:flex;gap:6px';
    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'juno-btn-glass';
    undoBtn.style.cssText = 'padding:6px 11px;font-size:11.5px';
    undoBtn.textContent = 'Desfazer';
    undoBtn.disabled = !dirty;
    undoBtn.onclick = () => {
      this.draftRoStats = { ...savedRo };
      this.cb.onPlaySfx?.('undo');
      this.render();
    };
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'juno-btn-glass';
    resetBtn.style.cssText = 'padding:6px 11px;font-size:11.5px';
    resetBtn.textContent = 'Resetar Base';
    resetBtn.onclick = () => {
      this.draftRoStats = { ...baseRo };
      this.cb.onPlaySfx?.('undo');
      this.render();
    };
    leftBtns.append(undoBtn, resetBtn);

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'juno-btn-gold';
    applyBtn.style.cssText = 'padding:7px 18px;font-size:12px';
    applyBtn.textContent = '✓ Confirmar Pontos';
    applyBtn.disabled = !dirty;
    applyBtn.onclick = () => {
      if (!this.draftRoStats) return;
      const res = engine.applyHeroRoStats(this.heroId, this.draftRoStats);
      if (res.ok) {
        this.cb.onPlaySfx?.('levelup');
        this.cb.onDataChanged();
        this.cb.onToast?.('Atributos salvos!');
        this.draftRoStats = { ...(engine.save.heroes[this.heroId].roStats) };
        this.render();
      } else if (res.reason) {
        this.cb.onToast?.(res.reason);
      }
    };

    roActions.append(leftBtns, applyBtn);
    roCol.appendChild(roActions);
    grid.appendChild(roCol);

    // RIGHT COLUMN: Compact Resumo de Combate (6 hero numbers + collapsible Detalhes)
    const rightCol = document.createElement('div');
    rightCol.className = 'jcs-card jcs-right-col juno-scroll';

    const sumTitle = document.createElement('div');
    sumTitle.className = 'jcs-sec-title';
    sumTitle.textContent = 'Resumo de Combate';
    rightCol.appendChild(sumTitle);

    const fmtDelta = (k: keyof DerivedHeroStats) => {
      const d = nextDerived[k] - curDerived[k];
      if (d === 0) return '';
      return d > 0 ? `<span class="jcs-delta-pos">+${d}</span>` : `<span class="jcs-delta-neg">${d}</span>`;
    };

    const big = document.createElement('div');
    big.className = 'jcs-big-stats';
    big.innerHTML = `
      <div class="jcs-stat-tile"><div class="jcs-stat-k">HP Máx</div><div class="jcs-stat-v">${nextDerived.maxHp}${fmtDelta('maxHp')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">ATK Melee</div><div class="jcs-stat-v">${nextDerived.atk}${fmtDelta('atk')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">MATK Mag</div><div class="jcs-stat-v">${nextDerived.matk}${fmtDelta('matk')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DIST Arco</div><div class="jcs-stat-v">${nextDerived.rangedAtk}${fmtDelta('rangedAtk')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DEF / DEFM</div><div class="jcs-stat-v">${nextDerived.def}/${nextDerived.mdef}${fmtDelta('def')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">Vel • PM</div><div class="jcs-stat-v">${nextDerived.spd} • ${nextDerived.maxPm}${fmtDelta('spd')}</div></div>
    `;
    rightCol.appendChild(big);

    const critRow = document.createElement('div');
    critRow.className = 'jcs-crit-row';
    critRow.innerHTML = `
      <div class="jcs-mini-pill"><span>★ Crítico</span><strong style="color:#fde047">${nextDerived.critPct}%</strong></div>
      <div class="jcs-mini-pill"><span>↷ Esquiva</span><strong style="color:#7dd3fc">${nextDerived.evasionPct}%</strong></div>
    `;
    rightCol.appendChild(critRow);

    if (curCls.statSynergyNote) {
      const syn = document.createElement('div');
      syn.className = 'jcs-syn-note';
      syn.textContent = `✦ ${curCls.statSynergyNote}`;
      rightCol.appendChild(syn);
    }

    const drawerBtn = document.createElement('button');
    drawerBtn.type = 'button';
    drawerBtn.className = 'jcs-drawer-btn';
    drawerBtn.innerHTML = `<span>Detalhes Avançados</span><span>${this.detailsExpanded ? '▾' : '▸'}</span>`;
    drawerBtn.onclick = () => {
      this.cb.onPlaySfx?.('click');
      this.detailsExpanded = !this.detailsExpanded;
      this.render();
    };
    rightCol.appendChild(drawerBtn);

    if (this.detailsExpanded) {
      const list = document.createElement('div');
      list.className = 'jcs-sec-list';
      for (const m of SECONDARY_STAT_META) {
        const val = nextDerived[m.key];
        const delta = nextDerived[m.key] - curDerived[m.key];
        const item = document.createElement('div');
        item.className = 'jcs-sec-item';
        const dHtml = delta !== 0 ? ` <span class="${delta > 0 ? 'jcs-delta-pos' : 'jcs-delta-neg'}">(${delta > 0 ? '+' : ''}${delta})</span>` : '';
        item.innerHTML = `<span>${m.label}</span><strong>${m.prefix ?? ''}${val}${m.suffix ?? ''}${dHtml}</strong>`;
        list.appendChild(item);
      }
      rightCol.appendChild(list);
    }

    grid.appendChild(rightCol);
    return grid;
  }

  private buildSkillsTreeTab(
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    derived: DerivedHeroStats
  ): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = 'jcs-skills-wrap';

    const { baseClass, baseSkills, evoSkills, ultimateId, allSelectable } = this.getClassSkillLists(this.heroId, prog);
    if (!this.selectedSkillId || !allSelectable.includes(this.selectedSkillId)) {
      this.selectedSkillId = allSelectable[0] ?? null;
    }

    // Loadout strip (fixed wording: "X/5 Slots Equipados")
    const loBar = document.createElement('div');
    loBar.className = 'jcs-card jcs-loadout-bar';
    const equipped = prog.equippedSkills ?? [];
    const passiveCount = equipped.filter((sid) => SKILLS[sid]?.isPassive).length;

    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'jcs-loadout-slots';
    const countLbl = document.createElement('span');
    countLbl.style.cssText = 'font-size:11.5px;font-weight:800;color:#fae3a2;margin-right:4px';
    countLbl.textContent = `${equipped.length}/${MAX_EQUIPPED_SKILLS} Slots Equipados`;
    slotsWrap.appendChild(countLbl);

    for (let i = 0; i < MAX_EQUIPPED_SKILLS; i++) {
      const sid = equipped[i];
      const def = sid ? (engine.getSkillDef(sid) ?? SKILLS[sid]) : null;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `jcs-lo-slot ${def ? (def.isPassive ? 'passive' : '') : 'empty'}`;
      if (def) {
        chip.textContent = `${def.icon} ${def.name} ×`;
        chip.title = 'Clique para desequipar';
        chip.onclick = () => {
          engine.unequipHeroSkill(this.heroId, sid);
          this.cb.onPlaySfx?.('undo');
          this.cb.onDataChanged();
          this.render();
        };
      } else {
        chip.textContent = '+ Slot livre';
        chip.disabled = true;
      }
      slotsWrap.appendChild(chip);
    }

    const spBadge = document.createElement('div');
    spBadge.className = 'jcs-ro-pts';
    spBadge.textContent = `✦ ${prog.skillPoints} ${prog.skillPoints === 1 ? 'Ponto' : 'Pontos'} • Passiva ${passiveCount}/${MAX_EQUIPPED_PASSIVES}`;
    loBar.append(slotsWrap, spBadge);
    wrap.appendChild(loBar);

    // 3-Column Concept B Grid
    const grid = document.createElement('div');
    grid.className = 'jcs-skills-grid';

    // Left Tier Rail
    const rail = document.createElement('div');
    rail.className = 'jcs-card jcs-tier-rail';
    const canEvo = engine.canEvolve(this.heroId);
    const t1 = document.createElement('button');
    t1.type = 'button';
    t1.className = `jcs-tier-btn ${curCls.tier === 1 ? 'active' : ''}`;
    t1.innerHTML = `<strong>1ª</strong><span>${escapeHtml(baseClass.shortName)}</span>`;
    t1.onclick = () => {
      if (baseSkills[0]) {
        this.selectedSkillId = baseSkills[0];
        this.render();
      }
    };
    const t2 = document.createElement('button');
    t2.type = 'button';
    t2.className = `jcs-tier-btn ${curCls.tier === 2 ? 'active' : canEvo ? 'ready' : ''}`;
    t2.innerHTML = `<strong>2ª</strong><span>${curCls.tier === 2 ? escapeHtml(curCls.shortName) : canEvo ? 'Evoluir!' : `Nv ${DEMO_EVOLUTION_LEVEL}`}</span>`;
    t2.onclick = () => {
      if (curCls.tier === 2 && evoSkills[0]) {
        this.selectedSkillId = evoSkills[0];
        this.render();
      } else {
        this.evoModalOpen = true;
        this.render();
      }
    };
    const t3 = document.createElement('div');
    t3.className = 'jcs-tier-btn locked';
    t3.innerHTML = `<strong>3ª</strong><span>Em Breve 🔒</span>`;
    rail.append(t1, t2, t3);
    grid.appendChild(rail);

    // Center Skill Tree Canvas
    const tree = document.createElement('div');
    tree.className = 'jcs-card jcs-tree-canvas juno-scroll';

    const makeNode = (sid: string, isUlt = false): HTMLElement | null => {
      const def = engine.getSkillDef(sid) ?? SKILLS[sid];
      if (!def) return null;
      const lvl = isUlt ? (curCls.tier >= 2 ? 1 : 0) : (prog.skills[sid] ?? 0);
      const isEq = !isUlt && equipped.includes(sid);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jcs-node ${this.selectedSkillId === sid ? 'selected' : ''} ${lvl === 0 ? 'locked' : ''} ${isUlt ? 'ult' : ''}`;
      const elMeta = ELEMENT_META[def.element] ?? ELEMENT_META.physical;
      const pills: string[] = [];
      if (isUlt) pills.push(`<span class="jcs-pill ult">Suprema</span>`);
      else if (def.isPassive) pills.push(`<span class="jcs-pill pas">Passiva</span>`);
      else pills.push(`<span class="jcs-pill">Ativa</span>`);
      pills.push(`<span class="jcs-pill lvl">${isUlt ? '100% Fúria' : `Lv ${lvl}/${MAX_SKILL_LEVEL}`}</span>`);
      if (isEq) pills.push(`<span class="jcs-pill eq">✓ Equipada</span>`);

      btn.innerHTML = `
        <span class="jcs-node-ico" style="border-color:${isEq ? '#4ade80' : elMeta.color}">${escapeHtml(def.icon)}</span>
        <span class="jcs-node-meta">
          <div class="jcs-node-name">${escapeHtml(def.name)}</div>
          <div class="jcs-node-sub">${pills.join('')}</div>
        </span>
      `;
      btn.onclick = () => {
        this.cb.onPlaySfx?.('click');
        this.selectedSkillId = sid;
        this.render();
      };
      this.registerTooltip(btn, () => ({
        skill: def,
        level: lvl,
        equipped: isEq,
      }));
      return btn;
    };

    // Tier 1 Row (EXACT 2 base skills)
    const r1 = document.createElement('div');
    r1.className = 'jcs-tree-row';
    r1.innerHTML = `<div class="jcs-tree-lbl">1ª Classe • ${escapeHtml(baseClass.name)} (2 Skills Base)</div>`;
    const r1Nodes = document.createElement('div');
    r1Nodes.className = 'jcs-node-row';
    for (const sid of baseSkills) {
      const n = makeNode(sid);
      if (n) r1Nodes.appendChild(n);
    }
    r1.appendChild(r1Nodes);
    tree.appendChild(r1);

    const conn1 = document.createElement('div');
    conn1.className = 'jcs-connector';
    conn1.textContent = '▼   ▼';
    tree.appendChild(conn1);

    // Tier 2 Row (4 evolution skills or unlock banner)
    const r2 = document.createElement('div');
    r2.className = 'jcs-tree-row';
    if (curCls.tier === 2) {
      r2.innerHTML = `<div class="jcs-tree-lbl">2ª Classe • ${escapeHtml(curCls.name)} (4 Skills)</div>`;
      const r2Nodes = document.createElement('div');
      r2Nodes.className = 'jcs-node-row';
      for (const sid of evoSkills) {
        const n = makeNode(sid);
        if (n) r2Nodes.appendChild(n);
      }
      r2.appendChild(r2Nodes);
      tree.appendChild(r2);

      if (ultimateId) {
        const conn2 = document.createElement('div');
        conn2.className = 'jcs-connector';
        conn2.textContent = '▼';
        tree.appendChild(conn2);

        const ru = document.createElement('div');
        ru.className = 'jcs-tree-row';
        ru.innerHTML = `<div class="jcs-tree-lbl">Arte Suprema (100% Fúria)</div>`;
        const un = makeNode(ultimateId, true);
        if (un) ru.appendChild(un);
        tree.appendChild(ru);
      }
    } else {
      r2.innerHTML = `<div class="jcs-tree-lbl">2ª Classe • Evoluções (Requer Nvl ${DEMO_EVOLUTION_LEVEL})</div>`;
      const evoPrompt = document.createElement('div');
      evoPrompt.className = 'jcs-card';
      evoPrompt.style.cssText = 'padding:12px;display:flex;align-items:center;justify-content:space-between;gap:10px';
      const [c1, c2] = getClassChoicesForHero(this.heroId);
      evoPrompt.innerHTML = `
        <div style="font-size:11.5px;color:#dce6f5">
          <strong style="color:#fae3a2">${escapeHtml(c1.shortName)}</strong> ou <strong style="color:#fae3a2">${escapeHtml(c2.shortName)}</strong>
          <div style="font-size:10.5px;color:#9eb0c9;margin-top:2px">+4 novas skills + Arte Suprema (recomendado Nv ${RECOMMENDED_EVOLUTION_LEVEL}; demo libera no Nv ${DEMO_EVOLUTION_LEVEL}).</div>
        </div>
      `;
      const eb = document.createElement('button');
      eb.type = 'button';
      eb.className = canEvo ? 'juno-btn-gold' : 'juno-btn-glass';
      eb.style.cssText = 'padding:7px 12px;font-size:11px;white-space:nowrap';
      eb.textContent = canEvo ? '✦ Evoluir!' : `🔒 Nv ${prog.level}/${DEMO_EVOLUTION_LEVEL}`;
      eb.onclick = () => {
        this.evoModalOpen = true;
        this.render();
      };
      evoPrompt.appendChild(eb);
      r2.appendChild(evoPrompt);
      tree.appendChild(r2);
    }

    const r3 = document.createElement('div');
    r3.className = 'jcs-tree-row';
    r3.innerHTML = `<div class="jcs-tree-lbl" style="opacity:0.5">3ª Classe • Em Breve 🔒</div>`;
    tree.appendChild(r3);
    grid.appendChild(tree);

    // Right Dedicated Skill Inspector
    const insp = document.createElement('div');
    insp.className = 'jcs-card jcs-inspector juno-scroll';
    const selDef = this.selectedSkillId ? (engine.getSkillDef(this.selectedSkillId) ?? SKILLS[this.selectedSkillId]) : null;
    if (selDef) {
      const isUlt = Boolean(selDef.isUltimate);
      const curLvl = isUlt ? (curCls.tier >= 2 ? 1 : 0) : (prog.skills[selDef.id] ?? 0);
      const previewLvl = Math.max(1, curLvl) as 1 | 2 | 3;
      const spec = selDef.levels[previewLvl - 1];
      const isEq = !isUlt && equipped.includes(selDef.id);
      const scaleInfo = describeScaleMode(selDef);
      const estDmg = computeEstimatedDamage(derived, selDef, spec);
      const estHeal = computeEstimatedHeal(derived, spec);
      const elMeta = ELEMENT_META[selDef.element] ?? ELEMENT_META.physical;

      const head = document.createElement('div');
      head.className = 'jcs-insp-head';
      head.innerHTML = `
        <div class="jcs-insp-ico" style="border-color:${elMeta.color}">${escapeHtml(selDef.icon)}</div>
        <div style="min-width:0;flex:1">
          <div class="jcs-insp-name">${escapeHtml(selDef.name)}</div>
          <div class="jcs-node-sub">
            <span class="jcs-pill">${isUlt ? 'Suprema' : selDef.isPassive ? 'Passiva' : `${spec.pa} PA`}</span>
            <span class="jcs-pill" style="color:${elMeta.color}">${elMeta.label}</span>
            <span class="jcs-pill lvl">${isUlt ? '100% Fúria' : `Lv ${curLvl}/${MAX_SKILL_LEVEL}`}</span>
          </div>
        </div>
      `;
      insp.appendChild(head);

      if (!isUlt) {
        const acts = document.createElement('div');
        acts.className = 'jcs-insp-actions';

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'juno-btn-gold';
        upBtn.textContent = curLvl >= MAX_SKILL_LEVEL ? '✓ Nível Máx' : curLvl === 0 ? '+ Aprender (1 pt)' : `+ Subir Lv ${curLvl + 1}`;
        upBtn.disabled = prog.skillPoints <= 0 || curLvl >= MAX_SKILL_LEVEL;
        upBtn.onclick = () => {
          if (engine.upgradeSkill(this.heroId, selDef.id)) {
            this.cb.onPlaySfx?.('levelup');
            this.cb.onDataChanged();
            this.render();
          }
        };

        const eqBtn = document.createElement('button');
        eqBtn.type = 'button';
        eqBtn.className = 'juno-btn-glass';
        eqBtn.textContent = isEq ? 'Desequipar' : 'Equipar';
        eqBtn.disabled = curLvl === 0;
        eqBtn.onclick = () => {
          if (isEq) {
            engine.unequipHeroSkill(this.heroId, selDef.id);
            this.cb.onPlaySfx?.('undo');
          } else {
            const res = engine.equipHeroSkill(this.heroId, selDef.id);
            if (!res.ok && res.reason) {
              this.cb.onToast?.(res.reason);
              return;
            }
            this.cb.onPlaySfx?.('equip');
          }
          this.cb.onDataChanged();
          this.render();
        };
        acts.append(upBtn, eqBtn);
        insp.appendChild(acts);
      }

      // Explicit Scaling & Crit card
      const scaleCard = document.createElement('div');
      scaleCard.className = 'jcs-scale-card';
      scaleCard.innerHTML = `
        <div class="jcs-scale-row"><span>Escala com:</span><strong>${scaleInfo.label}</strong></div>
        <div class="jcs-scale-row" style="font-size:9.8px;color:#9eb0c9"><span>Fórmula:</span><span>${scaleInfo.formula}</span></div>
        ${estDmg !== null ? `<div class="jcs-scale-row"><span>Dano estimado (base):</span><strong style="color:#fca5a5">~${estDmg}</strong></div>` : ''}
        ${estHeal !== null ? `<div class="jcs-scale-row"><span>Cura estimada (MATK):</span><strong style="color:#86efac">+${estHeal} HP</strong></div>` : ''}
        <div class="jcs-scale-row"><span>Crítico via SOR:</span><strong style="color:${estDmg !== null ? '#fde047' : '#94a3b8'}">${estDmg !== null ? `${derived.critPct}% (1.5× dano)` : 'Não aplicável'}</strong></div>
      `;
      insp.appendChild(scaleCard);

      const desc = document.createElement('p');
      desc.className = 'jcs-insp-desc';
      desc.textContent = selDef.desc;
      insp.appendChild(desc);

      const lvls = document.createElement('div');
      lvls.className = 'jcs-insp-lvls';
      const maxShown = isUlt ? 1 : 3;
      for (let i = 0; i < maxShown; i++) {
        const row = document.createElement('div');
        row.className = `jcs-insp-lvl ${previewLvl === i + 1 ? 'cur' : ''}`;
        row.innerHTML = `<span>Lv ${i + 1}</span><span>${escapeHtml(selDef.levels[i].summary)}</span>`;
        lvls.appendChild(row);
      }
      insp.appendChild(lvls);

      // Embedded 5x5 Isometric Preview Widget
      const previewMount = document.createElement('div');
      previewMount.className = 'jcs-preview-mount';
      insp.appendChild(previewMount);
      requestAnimationFrame(() => {
        if (!previewMount.isConnected) return;
        this.previewWidget = new SkillTilePreviewWidget(previewMount);
        this.previewWidget.setSkill(selDef, previewLvl, curCls.sprite);
      });
    }
    grid.appendChild(insp);

    wrap.appendChild(grid);
    return wrap;
  }

  private buildCardsTab(engine: TacticalEngine, prog: HeroProgress, derived: DerivedHeroStats): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = 'jcs-cards-wrap juno-scroll';

    const hdr = document.createElement('div');
    hdr.className = 'jcs-sec-title';
    const equippedCards = prog.equippedCards ?? [null, null, null];
    const epicUsed = equippedCards.filter((cid) => cid && CARDS[cid]?.rarity === 'epic').length;
    hdr.innerHTML = `
      <span>Slots de Cartas (Clique em um slot para selecionar)</span>
      <span style="font-size:11px;color:#cbd5e1">Boss/Épica: <strong style="color:#f472b6">${epicUsed}/${MAX_EQUIPPED_BOSS_CARDS}</strong> • HP ${derived.maxHp} • ATK ${derived.atk} • MATK ${derived.matk}</span>
    `;
    wrap.appendChild(hdr);

    const slotsRow = document.createElement('div');
    slotsRow.className = 'jcs-card-slots';
    for (let i = 0; i < 3; i++) {
      const idx = i as 0 | 1 | 2;
      const cid = equippedCards[idx];
      const def = cid ? CARDS[cid] : null;
      const slot = document.createElement('div');
      slot.className = `jcs-card-slot ${this.selectedCardSlot === idx ? 'active' : ''}`;
      if (def) {
        slot.style.borderColor = this.selectedCardSlot === idx ? '#fde047' : `${def.accent}99`;
        slot.innerHTML = `
          <span style="font-size:26px">${escapeHtml(def.icon)}</span>
          <div style="flex:1;min-width:0">
            <div style="font-size:9.5px;color:#9eb0c9">Slot ${idx + 1} • ${EQUIP_RARITY_LABEL[def.rarity]}</div>
            <div style="font-size:12.5px;font-weight:800;color:${def.accent}">${escapeHtml(def.name)}</div>
            <div style="font-size:10.5px;color:#86efac">${escapeHtml(formatBonusesShort(def.effects))}</div>
          </div>
          <button type="button" class="juno-btn-glass" style="padding:4px 8px;font-size:10.5px">×</button>
        `;
        slot.querySelector('button')!.onclick = (e) => {
          e.stopPropagation();
          engine.unequipHeroCard(this.heroId, idx);
          this.cb.onPlaySfx?.('undo');
          this.cb.onDataChanged();
          this.render();
        };
      } else {
        slot.innerHTML = `
          <span style="font-size:24px;opacity:0.38">🃏</span>
          <div>
            <div style="font-size:10px;color:#9eb0c9">Slot ${idx + 1}</div>
            <div style="font-size:12px;color:#64748b">Vazio — selecione uma carta abaixo</div>
          </div>
        `;
      }
      slot.onclick = () => {
        this.selectedCardSlot = idx;
        this.cb.onPlaySfx?.('click');
        this.render();
      };
      slotsRow.appendChild(slot);
    }
    wrap.appendChild(slotsRow);

    const invTitle = document.createElement('div');
    invTitle.className = 'jcs-sec-title';
    invTitle.textContent = 'Coleção de Cartas';
    wrap.appendChild(invTitle);

    const grid = document.createElement('div');
    grid.className = 'jcs-card-grid';
    for (const cid of CARD_IDS) {
      const def = CARDS[cid];
      if (!def) continue;
      const qty = engine.save.ownedCards?.[cid] ?? 0;
      const used = getCardEquippedCount(engine.save, cid);
      const avail = Math.max(0, qty - used);
      const card = document.createElement('div');
      card.className = 'jcs-card jcs-inv-card';
      card.style.opacity = qty > 0 ? '1' : '0.48';
      card.style.borderColor = `${def.accent}66`;
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <div style="display:flex;align-items:center;gap:7px">
            <span style="font-size:22px">${escapeHtml(def.icon)}</span>
            <div>
              <div style="font-size:12px;font-weight:800;color:${def.accent}">${escapeHtml(def.name)}</div>
              <div style="font-size:9.5px;color:#9eb0c9">${EQUIP_RARITY_LABEL[def.rarity]}${def.rarity === 'epic' ? ' • Máx 1/herói' : ''}</div>
            </div>
          </div>
          <span class="jcs-pill">${avail}/${qty}</span>
        </div>
        <div style="font-size:10.5px;color:#86efac;font-weight:700">${escapeHtml(formatBonusesShort(def.effects))}</div>
        <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3">${escapeHtml(def.desc)}</div>
      `;
      const eqBtn = document.createElement('button');
      eqBtn.type = 'button';
      eqBtn.className = avail > 0 ? 'juno-btn-gold' : 'juno-btn-glass';
      eqBtn.style.cssText = 'padding:5px 10px;font-size:11px;margin-top:auto';
      eqBtn.textContent = qty === 0 ? 'Não obtida' : avail > 0 ? `Equipar no Slot ${this.selectedCardSlot + 1}` : 'Transferir';
      eqBtn.disabled = qty === 0;
      eqBtn.onclick = () => {
        const res = engine.equipHeroCard(this.heroId, this.selectedCardSlot, cid, true);
        if (!res.ok) {
          this.cb.onToast?.(res.reason ?? 'Não foi possível equipar a carta.');
          return;
        }
        this.cb.onPlaySfx?.('equip');
        this.cb.onDataChanged();
        this.render();
      };
      card.appendChild(eqBtn);
      grid.appendChild(card);
    }
    wrap.appendChild(grid);
    return wrap;
  }

  private buildEquipPickerModal(
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    slot: EquipSlot,
    curDerived: DerivedHeroStats,
    spawnBase: { maxHp?: number; maxPm?: number; spd?: number; jump?: number }
  ): HTMLElement {
    const backdrop = document.createElement('div');
    backdrop.className = 'jcs-modal-backdrop';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) {
        this.openEquipPickerSlot = null;
        this.render();
      }
    };

    const modal = document.createElement('div');
    modal.className = 'jcs-modal';
    const compatible: OwnedEquipment[] = (engine.save.ownedEquipment ?? [])
      .filter((owned) => {
        const ref = resolveOwnedEquipmentRef(owned.instanceId, engine.save.ownedEquipment);
        return ref && canClassUseEquipment(curCls.id, ref.def, slot).ok;
      })
      .sort((a, b) => (RARITY_RANK[b.rarity] ?? 0) - (RARITY_RANK[a.rarity] ?? 0));

    const itemCountLbl = compatible.length === 1 ? '1 item compatível' : `${compatible.length} itens compatíveis`;
    modal.innerHTML = `
      <div class="jcs-sec-title">
        <span>${SLOT_ICONS[slot]} ${SLOT_LABELS[slot]} — ${itemCountLbl}</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
    `;
    modal.querySelector<HTMLButtonElement>('.jcs-close-modal')!.onclick = () => {
      this.openEquipPickerSlot = null;
      this.render();
    };

    if (prog.equipped?.[slot]) {
      const unBtn = document.createElement('button');
      unBtn.type = 'button';
      unBtn.className = 'juno-btn-glass';
      unBtn.style.cssText = 'padding:6px 10px;font-size:11px;align-self:flex-start';
      unBtn.textContent = '× Remover item equipado neste slot';
      unBtn.onclick = () => {
        engine.unequipHeroSlot(this.heroId, slot);
        this.openEquipPickerSlot = null;
        this.cb.onPlaySfx?.('undo');
        this.cb.onDataChanged();
        this.render();
      };
      modal.appendChild(unBtn);
    }

    const list = document.createElement('div');
    list.className = 'jcs-picker-list juno-scroll';
    for (const owned of compatible) {
      const ref = resolveOwnedEquipmentRef(owned.instanceId, engine.save.ownedEquipment);
      if (!ref) continue;
      const owner = findEquipmentOwner(engine.save, owned.instanceId);
      const isHere = owner?.heroId === this.heroId && owner?.slot === slot;
      const eff = resolveEquipmentStats(ref.def.id, ref.rarity);
      const simProg: HeroProgress = {
        ...prog,
        equipped: { ...prog.equipped, [slot]: owned.instanceId },
      };
      if (ref.def.kind === 'weapon2h') simProg.equipped.offHand = null;
      const simDerived = computeHeroDerivedStats(this.heroId, simProg, spawnBase, engine.save.ownedEquipment);
      const deltaAtk = simDerived.atk - curDerived.atk;
      const deltaMatk = simDerived.matk - curDerived.matk;
      const deltaDef = simDerived.def - curDerived.def;
      const deltaDist = simDerived.rangedAtk - curDerived.rangedAtk;
      const deltaParts: string[] = [];
      if (deltaAtk) deltaParts.push(`${deltaAtk > 0 ? '+' : ''}${deltaAtk} ATK`);
      if (deltaMatk) deltaParts.push(`${deltaMatk > 0 ? '+' : ''}${deltaMatk} MATK`);
      if (deltaDist) deltaParts.push(`${deltaDist > 0 ? '+' : ''}${deltaDist} DIST`);
      if (deltaDef) deltaParts.push(`${deltaDef > 0 ? '+' : ''}${deltaDef} DEF`);

      const row = document.createElement('div');
      row.className = 'jcs-picker-row';
      row.style.borderColor = `${EQUIP_RARITY_COLOR[ref.rarity]}66`;
      const ownerTag = owner && !isHere ? ` • Em ${HERO_CLASSES[engine.save.heroes[owner.heroId]?.classId ?? HERO_BASE_CLASS[owner.heroId]]?.shortName ?? owner.heroId}` : '';
      row.innerHTML = `
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="jcs-slot-ico" style="border-color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.icon)}</span>
          <div style="min-width:0">
            <div style="font-size:12px;font-weight:800;color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.name)} <span style="font-size:9.5px;color:#9eb0c9">(${KIND_LABELS[ref.def.kind]}${ownerTag})</span></div>
            <div style="font-size:10.5px;color:#86efac">${escapeHtml(formatBonusesShort(eff))}</div>
            ${deltaParts.length > 0 && !isHere ? `<div style="font-size:10px;color:#fde047">Variação: ${deltaParts.join(' • ')}</div>` : ''}
          </div>
        </div>
      `;
      const actBtn = document.createElement('button');
      actBtn.type = 'button';
      actBtn.className = isHere ? 'juno-btn-glass' : 'juno-btn-gold';
      actBtn.style.cssText = 'padding:5px 12px;font-size:11px;white-space:nowrap';
      actBtn.textContent = isHere ? '✓ Equipado' : 'Equipar';
      actBtn.disabled = isHere;
      actBtn.onclick = () => {
        const res = engine.equipHeroItem(this.heroId, owned.instanceId, slot);
        if (!res.ok) {
          this.cb.onToast?.(res.reason ?? 'Não foi possível equipar.');
          return;
        }
        this.openEquipPickerSlot = null;
        this.cb.onPlaySfx?.('equip');
        this.cb.onDataChanged();
        this.render();
      };
      row.appendChild(actBtn);
      list.appendChild(row);
    }

    if (compatible.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'font-size:12px;color:#9eb0c9;padding:12px;text-align:center';
      empty.textContent = 'Nenhum item compatível com este slot e classe.';
      list.appendChild(empty);
    }
    modal.appendChild(list);
    backdrop.appendChild(modal);
    return backdrop;
  }

  private buildEvolutionModal(engine: TacticalEngine, prog: HeroProgress, curCls: HeroClassDef): HTMLElement {
    const backdrop = document.createElement('div');
    backdrop.className = 'jcs-modal-backdrop';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) {
        this.evoModalOpen = false;
        this.render();
      }
    };
    const modal = document.createElement('div');
    modal.className = 'jcs-modal';
    const unlocked = prog.level >= DEMO_EVOLUTION_LEVEL;
    modal.innerHTML = `
      <div class="jcs-sec-title">
        <span>✦ Evolução de Classe</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
      <div style="font-size:11px;color:#cbd5e1">
        Recomendado: Nvl ${RECOMMENDED_EVOLUTION_LEVEL} • Nesta demo liberado no Nvl ${DEMO_EVOLUTION_LEVEL} (atual: <strong>Nvl ${prog.level}</strong>).
      </div>
    `;
    modal.querySelector<HTMLButtonElement>('.jcs-close-modal')!.onclick = () => {
      this.evoModalOpen = false;
      this.render();
    };

    const grid = document.createElement('div');
    grid.className = 'jcs-evo-grid';
    for (const choice of getClassChoicesForHero(this.heroId)) {
      const isCur = curCls.id === choice.id;
      const incompatibleGear: string[] = [];
      for (const slot of EQUIP_SLOTS) {
        const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], engine.save.ownedEquipment);
        if (ref && !canClassUseEquipment(choice.id as HeroClassId, ref.def, slot).ok) {
          incompatibleGear.push(ref.def.name);
        }
      }
      const card = document.createElement('div');
      card.className = 'jcs-card jcs-evo-card';
      card.style.borderColor = isCur ? '#4ade80' : `${choice.accent}88`;
      const spUrl = SPRITE_URLS[choice.sprite] ?? '';
      card.innerHTML = `
        ${spUrl ? `<img src="${escapeHtml(spUrl)}" alt="${escapeHtml(choice.name)}" />` : ''}
        <div style="text-align:center;font-family:var(--juno-font-title,Georgia,serif);font-size:15px;font-weight:700;color:${choice.accent}">${escapeHtml(choice.name)}</div>
        <div style="text-align:center;font-size:10.5px;color:#9eb0c9">${escapeHtml(choice.role)}</div>
        <div style="font-size:11px;color:#dce6f5;line-height:1.3">${escapeHtml(choice.tagline)}</div>
        ${incompatibleGear.length > 0 ? `<div style="font-size:10px;color:#fbbf24;background:rgba(180,83,9,0.22);border:1px solid rgba(251,191,36,0.4);border-radius:6px;padding:4px 7px">⚠ Desequipa: ${escapeHtml(incompatibleGear.join(', '))}</div>` : ''}
      `;
      const skillsBox = document.createElement('div');
      skillsBox.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px';
      const ids = choice.passiveId ? [...choice.skills, choice.passiveId] : [...choice.skills];
      for (const sid of ids) {
        const def = engine.getSkillDef(sid) ?? SKILLS[sid];
        if (!def) continue;
        const chip = document.createElement('span');
        chip.className = 'jcs-pill';
        chip.textContent = `${def.icon} ${def.name}`;
        skillsBox.appendChild(chip);
      }
      card.appendChild(skillsBox);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isCur ? 'juno-btn-glass' : 'juno-btn-gold';
      btn.style.cssText = 'padding:7px 12px;font-size:11.5px;margin-top:auto';
      btn.textContent = isCur ? '✓ Classe Ativa' : unlocked ? (curCls.tier === 1 ? '✦ Evoluir' : '⇄ Trocar Ramo') : `🔒 Nvl ${DEMO_EVOLUTION_LEVEL}`;
      btn.disabled = isCur || !unlocked;
      btn.onclick = () => {
        if (engine.evolveClass(this.heroId, choice.id)) {
          this.evoModalOpen = false;
          this.selectedSkillId = null;
          this.cb.onPlaySfx?.('levelup');
          this.cb.onDataChanged();
          this.cb.onToast?.(`Classe alterada para ${choice.name}!`);
          this.render();
        }
      };
      card.appendChild(btn);
      grid.appendChild(card);
    }
    modal.appendChild(grid);
    backdrop.appendChild(modal);
    return backdrop;
  }

  private buildUnsavedModal(): HTMLElement {
    const backdrop = document.createElement('div');
    backdrop.className = 'jcs-modal-backdrop';
    const modal = document.createElement('div');
    modal.className = 'jcs-modal';
    modal.style.maxWidth = '420px';
    modal.innerHTML = `
      <div class="jcs-sec-title"><span>Pontos RO não confirmados</span></div>
      <div style="font-size:12px;color:#dce6f5;line-height:1.4">
        Você ajustou atributos sem clicar em <strong>Confirmar Pontos</strong>. Deseja descartar as alterações?
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
        <button type="button" class="juno-btn-glass jcs-stay" style="padding:6px 12px;font-size:11.5px">Continuar Editando</button>
        <button type="button" class="juno-btn-gold jcs-discard" style="padding:6px 12px;font-size:11.5px">Descartar</button>
      </div>
    `;
    modal.querySelector<HTMLButtonElement>('.jcs-stay')!.onclick = () => {
      this.pendingLeaveAction = null;
      this.render();
    };
    modal.querySelector<HTMLButtonElement>('.jcs-discard')!.onclick = () => {
      const act = this.pendingLeaveAction;
      this.pendingLeaveAction = null;
      this.draftRoStats = null;
      act?.();
    };
    backdrop.appendChild(modal);
    return backdrop;
  }
}
