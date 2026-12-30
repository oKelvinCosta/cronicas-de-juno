import type { TacticalEngine } from '../../core/engine.ts';
import { findEquipmentOwner } from '../../core/progression.ts';
import { computeHeroDerivedStats } from '../../core/stats.ts';
import type {
  DerivedHeroStats,
  ElementType,
  EquipRarity,
  EquipSlot,
  HeroAIRole,
  HeroProgress,
  HeroStatBonuses,
  ItemKind,
  OwnedEquipment,
  RoAttrKey,
  RoStats,
  SkillDef,
  SkillLevelSpec,
} from '../../core/types.ts';
import { HERO_BASE_CLASS, HERO_CLASSES, type HeroClassDef } from '../../data/classes.ts';
import { canClassUseEquipment, resolveOwnedEquipmentRef } from '../../data/equipment.ts';
import type { SkillTilePreviewWidget } from '../skillTilePreview.ts';
import type { SkillTooltipData } from '../skillTooltip.ts';

export interface CharacterSheetCallbacks {
  onBackToSquad: () => void;
  onDataChanged: () => void;
  onToast?: (msg: string) => void;
  onPlaySfx?: (kind: 'click' | 'equip' | 'levelup' | 'undo') => void;
}

export type SheetTab = 'attrs' | 'skills' | 'cards';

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
  { key: 'bonusPa', label: 'PA Bônus', prefix: '+' },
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
  { key: 'kbResist', label: 'Resist. KB', prefix: '+' },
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
  { key: 'maxPa', label: 'PA', prefix: '+' },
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
  { key: 'kbResist', label: 'Resist. KB', prefix: '+' },
  { key: 'turn1BonusPm', label: 'PM T1', prefix: '+' },
];

export interface SheetHost {
  cb: CharacterSheetCallbacks;
  heroId: string;
  draftRoStats: RoStats | null;
  detailsExpanded: boolean;
  selectedSkillId: string | null;
  selectedCardSlot: 0 | 1 | 2;
  cardFilter: 'all' | 'owned';
  openEquipPickerSlot: EquipSlot | null;
  evoModalOpen: boolean;
  pendingLeaveAction: (() => void) | null;
  previewWidget: SkillTilePreviewWidget | null;
  suppressEntryAnim: boolean;
  render(): void;
  hasUnsavedDraft(): boolean;
  getDraftPointsRemaining(prog: HeroProgress): number;
  registerTooltip(el: HTMLElement, getData: () => SkillTooltipData | null): void;
  getClassSkillLists(heroId: string, prog: HeroProgress): {
    baseClass: HeroClassDef;
    curClass: HeroClassDef;
    baseSkills: string[];
    evoSkills: string[];
    ultimateId?: string;
    allSelectable: string[];
  };
  runAutoEquip(engine: TacticalEngine, curCls: HeroClassDef): void;
}

export function formatBonusesShort(bonuses: HeroStatBonuses): string {
  const parts: string[] = [];
  for (const meta of BONUS_LABELS) {
    const val = bonuses[meta.key];
    if (typeof val === 'number' && val !== 0) {
      parts.push(`${meta.prefix ?? ''}${Math.abs(val)}${meta.suffix ?? ''} ${meta.label}`);
    }
  }
  return parts.join(' • ') || 'Sem bônus';
}

export function resolveScaleMode(sk: SkillDef): 'atk' | 'matk' | 'rangedAtk' | 'hybrid' | 'adaptive' {
  if (sk.statType) return sk.statType;
  if (sk.arcShot && sk.element === 'wind') return 'rangedAtk';
  if (sk.element === 'physical') return 'atk';
  return 'matk';
}

export function describeScaleMode(sk: SkillDef): { label: string; formula: string } {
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

export function computeEstimatedDamage(derived: DerivedHeroStats, sk: SkillDef, spec: SkillLevelSpec): number | null {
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

export function computeEstimatedHeal(derived: DerivedHeroStats, spec: SkillLevelSpec): number | null {
  if (!spec.heal || spec.heal <= 0) return null;
  const matkBonus = Math.floor((derived.matk ?? 0) * 0.2);
  const healMult = 1 + (derived.healBonusPct ?? 0) / 100;
  return Math.max(1, Math.round((spec.heal + matkBonus) * healMult));
}

export function getNextBreakpointHint(key: RoAttrKey, val: number): string {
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

export function getClassSkillListsForHero(heroId: string, prog: HeroProgress): {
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

export function runAutoEquipForHero(host: SheetHost, engine: TacticalEngine, curCls: HeroClassDef): void {
    const spawnBase = engine.state.stage.spawns.find((s) => s.id === host.heroId);
    const scoreDerived = (d: DerivedHeroStats): number => {
      const isCaster = ['mage', 'wizard', 'alchemist', 'acolyte', 'priestess', 'draco'].includes(curCls.id);
      const isRanged = ['archer_novice', 'hunter', 'druid'].includes(curCls.id);
      const isTank = ['guardian', 'bastion'].includes(curCls.id);
      return (
        d.atk * (isCaster ? 0.8 : isTank ? 1.6 : 2.1) +
        d.matk * (isCaster ? 2.3 : 0.7) +
        d.rangedAtk * (isRanged ? 2.3 : 0.6) +
        d.def * (isTank ? 2.0 : 1.4) +
        d.mdef * (isTank ? 1.6 : 1.2) +
        d.maxHp * (isTank ? 0.4 : 0.25) +
        d.spd * 1.5 +
        d.critPct * 1.0 +
        d.evasionPct * 1.0 +
        d.startShield * 0.7
      );
    };
    let changed = 0;
    for (const slot of EQUIP_SLOTS) {
      const curProg = engine.save.heroes[host.heroId];
      if (!curProg) break;
      const curMain = resolveOwnedEquipmentRef(curProg.equipped?.mainHand, engine.save.ownedEquipment);
      if (slot === 'offHand' && curMain?.def.kind === 'weapon2h') continue;
      let bestScore = scoreDerived(computeHeroDerivedStats(host.heroId, curProg, spawnBase, engine.save.ownedEquipment));
      let bestId: string | null = null;
      for (const owned of engine.save.ownedEquipment) {
        const ref = resolveOwnedEquipmentRef(owned.instanceId, engine.save.ownedEquipment);
        if (!ref) continue;
        const owner = findEquipmentOwner(engine.save, owned.instanceId);
        if (owner) continue; // only free unequipped items (never steal from allies)
        if (!canClassUseEquipment(curCls.id, ref.def, slot)) continue;
        const simProg: HeroProgress = {
          ...curProg,
          equipped: { ...curProg.equipped, [slot]: owned.instanceId },
        };
        if (ref.def.kind === 'weapon2h') simProg.equipped.offHand = null;
        const sc = scoreDerived(computeHeroDerivedStats(host.heroId, simProg, spawnBase, engine.save.ownedEquipment));
        if (sc > bestScore + 0.5) {
          bestScore = sc;
          bestId = owned.instanceId;
        }
      }
      if (bestId) {
        const res = engine.equipHeroItem(host.heroId, bestId, slot);
        if (res.ok) changed++;
      }
    }
    if (changed > 0) {
      host.cb.onPlaySfx?.('equip');
      host.cb.onToast?.(`⚡ ${changed} equipamento(s) aprimorado(s)!`);
      host.cb.onDataChanged();
      host.render();
    } else {
      host.cb.onPlaySfx?.('click');
      host.cb.onToast?.('✓ Já está com os melhores itens livres!');
    }
}

export {
  EQUIP_SLOTS,
  SLOT_LABELS,
  SLOT_ICONS,
  KIND_LABELS,
  AI_ROLE_LABELS,
  ATTR_SHORT_HINT,
  ELEMENT_META,
  RARITY_RANK,
  SECONDARY_STAT_META,
  BONUS_LABELS,
};
