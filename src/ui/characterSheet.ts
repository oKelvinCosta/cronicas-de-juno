import './characterSheet.css';
import type { TacticalEngine } from '../core/engine.ts';
import {
  MAX_EQUIPPED_BOSS_CARDS,
  MAX_EQUIPPED_PASSIVES,
  MAX_EQUIPPED_SKILLS,
  MAX_SKILL_LEVEL,
  canEditHeroBuild,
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
import { CARDS } from '../data/cards.ts';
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
import { ILLUSTRATION_LAYOUT, ILLUSTRATION_URLS, PORTRAIT_URLS, SPRITE_URLS } from '../render/assets.ts';
import { resolveAssetUrl } from '../platform/quality.ts';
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

function ensureStyles(): void {
  ensureSharedUiStyles();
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
  private activeDrawer: SheetTab | null = null;
  private draftRoStats: RoStats | null = null;
  private detailsExpanded = false;
  private selectedSkillId: string | null = null;
  private selectedCardSlot: 0 | 1 | 2 = 0;
  private cardFilter: 'all' | 'owned' = 'all';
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
    this.activeDrawer = null;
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
    this.activeDrawer = null;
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
      } else if (this.activeDrawer) {
        this.closeActiveDrawer();
      } else {
        this.requestLeave(() => {
          this.hide();
          this.cb.onBackToSquad();
        });
      }
    }
  };

  private closeActiveDrawer(): void {
    if (this.activeDrawer === 'attrs' && this.hasUnsavedDraft()) {
      this.requestLeave(() => {
        this.activeDrawer = null;
        this.render();
      });
      return;
    }
    this.activeDrawer = null;
    this.render();
  }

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

  private suppressEntryAnim = false;

  private render(): void {
    if (!this.el || !this.engine) return;
    const savedScrolls: Array<[string, number]> = [];
    for (const sel of ['.jcs-drawer-body', '.jcs-overview', '.jcs-tree-canvas', '.jcs-inspector']) {
      const node = this.el.querySelector(sel);
      if (node && node.scrollTop > 0) savedScrolls.push([sel, node.scrollTop]);
    }
    const noAnim = this.suppressEntryAnim;
    this.suppressEntryAnim = false;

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
    frame.className = noAnim ? 'jcs-frame jcs-overview-mode jcs-no-anim' : 'jcs-frame jcs-overview-mode';

    // Subtle Opção B atmospheric background elements
    const crestBg = document.createElement('div');
    crestBg.className = 'jcs-crest-bg';
    crestBg.setAttribute('aria-hidden', 'true');
    const horizon = document.createElement('div');
    horizon.className = 'jcs-horizon-band';
    horizon.setAttribute('aria-hidden', 'true');
    frame.append(crestBg, horizon);

    // Full-body illustration layer (position: absolute, behind UI panels, cropped above knee)
    const rawIllusUrl = ILLUSTRATION_URLS[curCls.sprite] ?? ILLUSTRATION_URLS[curCls.portrait];
    if (rawIllusUrl) {
      const layout = ILLUSTRATION_LAYOUT[curCls.sprite] ?? ILLUSTRATION_LAYOUT[curCls.portrait];
      const illusWrap = document.createElement('div');
      illusWrap.className = 'jcs-ov-hero-bg';
      illusWrap.setAttribute('aria-hidden', 'true');
      const illusImg = document.createElement('img');
      illusImg.className = 'jcs-ov-hero-illus';
      illusImg.src = resolveAssetUrl(rawIllusUrl);
      illusImg.alt = '';
      illusImg.decoding = 'async';
      if (layout?.top) illusImg.style.setProperty('--illus-top', layout.top);
      if (layout?.scale !== undefined) illusImg.style.setProperty('--illus-scale', String(layout.scale));
      if (layout?.offsetX) illusImg.style.setProperty('--illus-x', layout.offsetX);
      illusWrap.appendChild(illusImg);
      frame.appendChild(illusWrap);
      frame.classList.add('has-illus');
    }

    // Silent preload of neighboring heroes' full-body illustrations for smooth switching
    const allHeroIds = Object.keys(engine.save.heroes);
    const curIdx = allHeroIds.indexOf(this.heroId);
    if (curIdx >= 0 && allHeroIds.length > 1) {
      const neighborIds = [
        allHeroIds[(curIdx - 1 + allHeroIds.length) % allHeroIds.length],
        allHeroIds[(curIdx + 1) % allHeroIds.length],
      ];
      for (const nid of neighborIds) {
        const nhp = engine.save.heroes[nid];
        const ncls = HERO_CLASSES[nhp.classId ?? HERO_BASE_CLASS[nid]];
        const nRaw = ncls ? (ILLUSTRATION_URLS[ncls.sprite] ?? ILLUSTRATION_URLS[ncls.portrait]) : undefined;
        if (nRaw) {
          const pre = new Image();
          pre.decoding = 'async';
          pre.src = resolveAssetUrl(nRaw);
        }
      }
    }

    // Header (SOMENTE botão Voltar + listagem de personagens — sem abas no topo)
    const header = this.buildHeader(engine);
    frame.appendChild(header);

    // Overview principal (3 colunas no landscape / empilhado no portrait)
    const overview = this.buildOverview(engine, prog, curCls, curDerived, canEvolve);
    frame.appendChild(overview);

    // Drawer / Bottom Sheet para Atributos, Skills & Cartas
    if (this.activeDrawer) {
      const backdrop = document.createElement('div');
      backdrop.className = 'jcs-drawer-backdrop';
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          this.cb.onPlaySfx?.('undo');
          this.closeActiveDrawer();
        }
      });

      const drawer = document.createElement('div');
      drawer.className = `jcs-drawer jcs-drawer-${this.activeDrawer}`;

      const dHead = document.createElement('div');
      dHead.className = 'jcs-drawer-head';
      const titleMap: Record<SheetTab, string> = {
        attrs: `📊 Atributos — ${curCls.shortName}`,
        skills: `⚔ Skills & Árvore — ${curCls.shortName}`,
        cards: `🃏 Cartas Táticas — ${curCls.shortName}`,
      };
      const dTitle = document.createElement('h2');
      dTitle.className = 'jcs-drawer-title';
      dTitle.textContent = titleMap[this.activeDrawer];
      const dClose = document.createElement('button');
      dClose.type = 'button';
      dClose.className = 'jcs-drawer-close';
      dClose.setAttribute('aria-label', 'Fechar painel');
      dClose.textContent = '×';
      dClose.onclick = () => {
        this.cb.onPlaySfx?.('undo');
        this.closeActiveDrawer();
      };
      dHead.append(dTitle, dClose);

      const dBody = document.createElement('div');
      dBody.className = 'jcs-drawer-body juno-scroll';
      if (this.activeDrawer === 'attrs') {
        dBody.appendChild(this.buildAttrsEquipTab(engine, prog, curCls, curDerived, nextDerived, canEvolve));
      } else if (this.activeDrawer === 'skills') {
        dBody.appendChild(this.buildSkillsTreeTab(engine, prog, curCls, curDerived));
      } else {
        dBody.appendChild(this.buildCardsTab(engine, prog, curDerived));
      }

      drawer.append(dHead, dBody);
      backdrop.appendChild(drawer);
      frame.appendChild(backdrop);
    }

    // Existing Modals (Equip Picker, Evolution, Unsaved Changes)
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
    for (const [sel, top] of savedScrolls) {
      const node = this.el.querySelector(sel);
      if (node) node.scrollTop = top;
    }
  }

  private buildHeader(engine: TacticalEngine): HTMLElement {
    const hdr = document.createElement('div');
    hdr.className = 'jcs-header jcs-header-clean';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'juno-btn-back jcs-back-btn';
    backBtn.title = 'Voltar';
    backBtn.setAttribute('aria-label', 'Voltar para o Esquadrão');
    backBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H6"/><path d="M12 5l-7 7 7 7"/></svg>';
    backBtn.onclick = () => {
      this.cb.onPlaySfx?.('undo');
      this.requestLeave(() => {
        this.hide();
        this.cb.onBackToSquad();
      });
    };

    const heroStrip = document.createElement('div');
    heroStrip.className = 'jcs-hero-strip';
    for (const hid of Object.keys(engine.save.heroes)) {
      const hp = engine.save.heroes[hid];
      const cls = HERO_CLASSES[hp.classId ?? HERO_BASE_CLASS[hid]];
      const hasPts = (hp.statPoints ?? 0) > 0 || (hp.skillPoints ?? 0) > 0 || engine.canEvolve(hid);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `jcs-hero-chip ${hid === this.heroId ? 'active' : ''}`;
      const pUrl = PORTRAIT_URLS[cls.portrait] ?? '';
      chip.innerHTML = `${pUrl ? `<img src="${escapeHtml(pUrl)}" alt="" />` : ''}<span>${escapeHtml(cls.shortName)}</span>${hasPts ? '<span class="jcs-red-badge" aria-label="Pontos ou evolução pendentes">!</span>' : ''}`;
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

    hdr.append(backBtn, heroStrip);
    return hdr;
  }

  private buildOverview(
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    derived: DerivedHeroStats,
    canEvolve: boolean
  ): HTMLElement {
    const ov = document.createElement('main');
    ov.className = 'jcs-overview juno-scroll';

    const xpNext = xpForNextLevel(prog.level);
    const xpPct = Math.min(100, Math.round(((prog.xp ?? 0) / Math.max(1, xpNext)) * 100));
    const power = Math.round(
      derived.maxHp * 0.25 + derived.atk * 2.1 + derived.matk * 2.1 + derived.def * 1.4 + derived.mdef * 1.4 + derived.spd * 2
    );
    const freePts = prog.statPoints ?? 0;
    const cardCount = (prog.equippedCards ?? []).filter(Boolean).length;
    const spriteUrl = SPRITE_URLS[curCls.sprite] ?? PORTRAIT_URLS[curCls.portrait] ?? '';
    const portraitUrl = PORTRAIT_URLS[curCls.portrait] ?? spriteUrl;
    const aiOrder: HeroAIRole[] = ['guardian', 'tactical', 'aggressive', 'support'];
    const curAi = (prog.aiRole ?? 'tactical') as HeroAIRole;
    const tierStars = curCls.tier >= 2 ? '★★' : '★<span class="off">★</span>';
    const editGate = canEditHeroBuild(engine.save, this.heroId);
    const allLocked = !editGate.attrs && !editGate.skills && !editGate.gear;
    const lockStyle = 'opacity:0.5;cursor:not-allowed;';

    // ── COLUNA ESQUERDA ──────────────────────────────────────────────
    const left = document.createElement('section');
    left.className = 'jcs-ov-left';
    left.innerHTML = `
      <div class="jcs-ov-id-block">
        <div class="jcs-ov-hero-id">
          <div class="jcs-ov-crest">${curCls.tier >= 2 ? '👑' : '⚜'}</div>
          <div class="jcs-ov-id-text">
            <div class="jcs-ov-name">${escapeHtml(curCls.shortName)}</div>
            <div class="jcs-ov-sub">${escapeHtml(curCls.name)} • ${escapeHtml(curCls.role)}</div>
          </div>
        </div>

        <div class="jcs-ov-meta-row">
          <div class="jcs-ov-lv-card">
            <div><small>Nível • Marco ${editGate.nextMilestone}</small><b>${prog.level}</b></div>
            <button type="button" class="juno-btn-plus" data-open-drawer="attrs" aria-disabled="${!editGate.attrs}" style="${editGate.attrs ? '' : lockStyle}" title="${escapeHtml(editGate.attrs ? 'Alocar atributos' : editGate.reason)}">${editGate.attrs ? '+' : '🔒'}</button>
          </div>
          <div class="jcs-ov-lv-card">
            <div><small>Classe</small><b>Tier ${curCls.tier}</b></div>
            <button type="button" class="juno-btn-plus" data-open-evolve title="Evoluir classe" ${canEvolve || curCls.tier >= 2 ? '' : 'disabled'}>+</button>
          </div>
        </div>

        <div class="jcs-ov-power">
          <span>Poder Tático</span>
          <b>🔥 ${power}</b>
        </div>
        ${
          allLocked
            ? `<div style="margin-top:6px;padding:4px 8px;border-radius:8px;background:rgba(15,23,42,0.72);border:1px solid rgba(148,163,184,0.35);font-size:10px;color:#cbd5e1;text-align:center;">🔒 Edição liberada no Marco (Nvl ${editGate.nextMilestone})</div>`
            : ''
        }
      </div>

      <div class="jcs-ov-trait">
        <div class="jcs-ov-trait-orb">${spriteUrl ? `<img src="${escapeHtml(spriteUrl)}" alt="" />` : '⚔'}</div>
        <div class="jcs-ov-trait-info">
          <div class="jcs-ov-trait-label">Rank &amp; Postura IA</div>
          <div class="jcs-ov-stars">${tierStars}</div>
          <button type="button" class="jcs-ov-ai-pill" data-cycle-ai title="Trocar postura da IA">
            IA: ${escapeHtml(AI_ROLE_LABELS[curAi])} ↻
          </button>
        </div>
        ${
          canEvolve || curCls.tier >= 2
            ? '<button type="button" class="juno-btn-plus diamond" data-open-evolve title="Evoluir / Ramos"><span>+</span></button>'
            : ''
        }
      </div>

      <div class="jcs-ov-attrs-block">
        <div class="jcs-ov-sec-label">
          <span>✦ Atributos ${freePts > 0 ? `<span class="jcs-red-badge">${freePts}</span>` : ''}</span>
          <span class="jcs-ov-pts-hint ${freePts > 0 ? 'hot' : ''}">${freePts > 0 ? `${freePts} pts livres` : editGate.attrs ? 'Toque p/ editar' : '🔒 Marco Nvl ' + editGate.nextMilestone}</span>
        </div>
        <button type="button" class="jcs-ov-attr-grid" data-open-drawer="attrs" aria-disabled="${!editGate.attrs}" style="${editGate.attrs ? '' : lockStyle}" title="${escapeHtml(editGate.attrs ? 'Abrir alocação de atributos' : editGate.reason)}" aria-label="Abrir alocação de atributos">
          <span class="jcs-ov-stat"><span>ATK</span><b>${derived.atk}</b></span>
          <span class="jcs-ov-stat"><span>MATK</span><b>${derived.matk}</b></span>
          <span class="jcs-ov-stat"><span>DEF</span><b>${derived.def}</b></span>
          <span class="jcs-ov-stat"><span>DEFM</span><b>${derived.mdef}</b></span>
          <span class="jcs-ov-stat"><span>HP</span><b>${derived.maxHp}</b></span>
          <span class="jcs-ov-stat"><span>PM</span><b>${derived.maxPm}</b></span>
        </button>
      </div>
    `;

    // ── COLUNA CENTRO ────────────────────────────────────────────────
    const hasIllus = Boolean(ILLUSTRATION_URLS[curCls.sprite] ?? ILLUSTRATION_URLS[curCls.portrait]);
    const center = document.createElement('section');
    center.className = 'jcs-ov-center';
    center.innerHTML = `
      <div class="jcs-ov-art-wrap">
        ${!hasIllus && portraitUrl ? `<img class="jcs-ov-art" src="${escapeHtml(portraitUrl)}" alt="${escapeHtml(curCls.name)}" />` : ''}
      </div>
      ${!hasIllus ? '<div class="jcs-ov-shadow" aria-hidden="true"></div>' : ''}
      <div class="jcs-ov-center-actions">
        ${
          canEvolve || curCls.tier >= 2
            ? `<button type="button" class="juno-btn-ornate jcs-ov-evo-btn" data-open-evolve>${curCls.tier === 1 ? 'Evoluir' : 'Ramos'}${canEvolve ? ' <span class="jcs-red-badge">!</span>' : ''}</button>`
            : ''
        }
        <button type="button" class="juno-btn-chip" data-open-drawer="cards" aria-disabled="${!editGate.gear}" style="${editGate.gear ? '' : lockStyle}" title="${escapeHtml(editGate.gear ? 'Gerenciar cartas' : editGate.reason)}">${editGate.gear ? '🃏' : '🔒'} ${cardCount}/3 Cartas</button>
      </div>
    `;

    // ── COLUNA DIREITA ───────────────────────────────────────────────
    const right = document.createElement('section');
    right.className = 'jcs-ov-right';

    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    const gearHtml = EQUIP_SLOTS.map((slot) => {
      const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], engine.save.ownedEquipment);
      const isOffBlocked = slot === 'offHand' && mainRef?.def.kind === 'weapon2h';
      const rCol = ref ? EQUIP_RARITY_COLOR[ref.rarity] : 'rgba(255,255,255,0.18)';
      const ico = ref ? ref.def.icon : isOffBlocked ? '🚫' : SLOT_ICONS[slot];
      const lbl = slot === 'mainHand' ? 'Principal' : slot === 'offHand' ? 'Secund.' : 'Armadura';
      return `
        <button
          type="button"
          class="jcs-ov-gear-slot ${ref ? 'filled' : ''}"
          style="--r-col:${escapeHtml(rCol)};${editGate.gear ? '' : lockStyle}"
          data-open-slot="${slot}"
          aria-disabled="${!editGate.gear}"
          title="${escapeHtml(editGate.gear ? (ref ? ref.def.name : SLOT_LABELS[slot]) : editGate.reason)}"
        >
          <span class="jcs-ov-gear-ico">${escapeHtml(ico)}</span>
          <small>${escapeHtml(lbl)}</small>
        </button>
      `;
    }).join('');

    const eqSkills = prog.equippedSkills ?? [];
    const skOrbsHtml: string[] = [];
    for (let i = 0; i < MAX_EQUIPPED_SKILLS; i++) {
      const sid = eqSkills[i];
      const def = sid ? (engine.getSkillDef(sid) ?? SKILLS[sid]) : null;
      if (def) {
        const isUlt = Boolean(curCls.ultimateId && sid === curCls.ultimateId);
        skOrbsHtml.push(
          `<button type="button" class="jcs-ov-sk-orb ${isUlt ? 'ult' : ''}" data-open-skill="${escapeHtml(sid)}" aria-disabled="${!editGate.skills}" style="${editGate.skills ? '' : lockStyle}" title="${escapeHtml(editGate.skills ? def.name : editGate.reason)}">${escapeHtml(def.icon)}</button>`
        );
      } else {
        skOrbsHtml.push(
          `<button type="button" class="jcs-ov-sk-orb empty" data-open-drawer="skills" aria-disabled="${!editGate.skills}" style="${editGate.skills ? '' : lockStyle}" title="${escapeHtml(editGate.skills ? 'Equipar skill' : editGate.reason)}" aria-label="Equipar skill">${editGate.skills ? '+' : '🔒'}</button>`
        );
      }
    }

    right.innerHTML = `
      <div class="jcs-ov-mini-wrap">
        <div class="jcs-ov-sec-tag">Miniatura ✦</div>
        <div class="jcs-ov-sprite-card">
          ${spriteUrl ? `<img src="${escapeHtml(spriteUrl)}" alt="" />` : ''}
          <div class="jcs-ov-pedestal"></div>
          <div class="jcs-xp-bar" title="XP ${prog.xp}/${xpNext}"><div class="jcs-xp-fill" style="width:${xpPct}%"></div></div>
          <small>XP ${xpPct}%</small>
        </div>
      </div>

      <div class="jcs-ov-gear-block">
        <div class="jcs-ov-sec-tag" style="display:flex;align-items:center;justify-content:flex-end;gap:8px">
          <span>Equipamentos ✦</span>
          <button type="button" data-auto-equip="1" aria-disabled="${!editGate.gear}" class="juno-btn-glass" style="padding:2px 8px;font-size:10px;font-weight:800;border-radius:999px;color:#fde047;border-color:rgba(250,204,21,0.5);${editGate.gear ? '' : lockStyle}" title="${escapeHtml(editGate.gear ? 'Equipa automaticamente os melhores itens livres da mochila' : editGate.reason)}">${editGate.gear ? '⚡ Otimizar' : '🔒 Bloqueado'}</button>
        </div>
        <div class="jcs-ov-gear-row">${gearHtml}</div>
      </div>

      <div class="jcs-ov-skills-block">
        <div class="jcs-ov-sec-tag">Skills Equipadas ${prog.skillPoints > 0 ? `<span class="jcs-red-badge">${prog.skillPoints}</span>` : ''} ✦</div>
        <div class="jcs-ov-skills-dock">
          <button type="button" class="jcs-ov-sk-swap ${prog.skillPoints > 0 ? 'has-badge' : ''}" data-open-drawer="skills" aria-disabled="${!editGate.skills}" style="${editGate.skills ? '' : lockStyle}" title="${escapeHtml(editGate.skills ? 'Abrir árvore de skills' : editGate.reason)}" aria-label="Gerenciar skills">${editGate.skills ? '⇄' : '🔒'}${prog.skillPoints > 0 ? `<span class="jcs-red-badge float">${prog.skillPoints}</span>` : ''}</button>
          ${skOrbsHtml.join('')}
        </div>
      </div>
    `;

    ov.append(left, center, right);

    // Wire events
    ov.querySelectorAll<HTMLButtonElement>('[data-open-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = btn.dataset.openDrawer as SheetTab;
        if (d === 'attrs' && !editGate.attrs) {
          this.cb.onToast?.(editGate.reason);
          return;
        }
        if (d === 'skills' && !editGate.skills) {
          this.cb.onToast?.(editGate.reason);
          return;
        }
        if (d === 'cards' && !editGate.gear) {
          this.cb.onToast?.(editGate.reason);
          return;
        }
        this.cb.onPlaySfx?.('click');
        this.activeDrawer = d;
        this.render();
      });
    });
    ov.querySelectorAll<HTMLButtonElement>('[data-open-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!editGate.skills) {
          this.cb.onToast?.(editGate.reason);
          return;
        }
        this.selectedSkillId = btn.dataset.openSkill ?? null;
        this.cb.onPlaySfx?.('click');
        this.activeDrawer = 'skills';
        this.render();
      });
    });
    ov.querySelectorAll<HTMLButtonElement>('[data-open-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!editGate.gear) {
          this.cb.onToast?.(editGate.reason);
          return;
        }
        this.cb.onPlaySfx?.('click');
        this.openEquipPickerSlot = btn.dataset.openSlot as EquipSlot;
        this.render();
      });
    });
    ov.querySelector<HTMLButtonElement>('[data-auto-equip]')?.addEventListener('click', () => {
      if (!editGate.gear) {
        this.cb.onToast?.(editGate.reason);
        return;
      }
      this.runAutoEquip(engine, curCls);
    });
    ov.querySelectorAll<HTMLButtonElement>('[data-open-evolve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onPlaySfx?.('click');
        this.evoModalOpen = true;
        this.render();
      });
    });
    ov.querySelector<HTMLButtonElement>('[data-cycle-ai]')?.addEventListener('click', () => {
      const nextRole = aiOrder[(aiOrder.indexOf(curAi) + 1) % aiOrder.length];
      engine.setAIRole(this.heroId, nextRole);
      this.cb.onPlaySfx?.('click');
      this.cb.onDataChanged();
      this.cb.onToast?.(`IA de ${curCls.shortName}: ${AI_ROLE_LABELS[nextRole]}`);
      this.render();
    });

    return ov;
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
    eqTitle.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px';
    const eqLbl = document.createElement('span');
    eqLbl.textContent = 'Equipamento';
    const eqRight = document.createElement('div');
    eqRight.style.cssText = 'display:flex;align-items:center;gap:6px';
    const dwTag = document.createElement('span');
    dwTag.style.cssText = 'font-size:10px;color:#9eb0c9';
    dwTag.textContent = canClassDualWield(curCls.id) ? 'Dual Wield' : '1 Arma';
    const autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = 'juno-btn-glass';
    autoBtn.style.cssText = 'padding:2px 8px;font-size:10px;font-weight:800;border-radius:999px;color:#fde047;border-color:rgba(250,204,21,0.45)';
    autoBtn.title = 'Equipa automaticamente os melhores itens livres da mochila';
    autoBtn.textContent = '⚡ Otimizar';
    autoBtn.onclick = () => this.runAutoEquip(engine, curCls);
    eqRight.append(dwTag, autoBtn);
    eqTitle.append(eqLbl, eqRight);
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
        this.suppressEntryAnim = true;
        this.render();
      };
      row.querySelector<HTMLButtonElement>('[data-op="+"]')!.onclick = () => {
        if (!this.draftRoStats || this.getDraftPointsRemaining(prog) <= 0) return;
        this.draftRoStats[key]++;
        this.cb.onPlaySfx?.('click');
        this.suppressEntryAnim = true;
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
      this.suppressEntryAnim = true;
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
      this.suppressEntryAnim = true;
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
        this.suppressEntryAnim = true;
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
    rightCol.className = 'jcs-card jcs-right-col';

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

    // Passo 1 — Loadout strip (non-sticky so it NEVER covers skills while scrolling!)
    const loBar = document.createElement('section');
    loBar.className = 'jcs-card jcs-loadout-bar';
    const equipped = prog.equippedSkills ?? [];
    const passiveCount = equipped.filter((sid) => SKILLS[sid]?.isPassive).length;
    const hasSpentSkillPts = Object.values(prog.skills ?? {}).some((lvl) => (lvl ?? 0) > 0);
    const canEvo = engine.canEvolve(this.heroId);

    const loTop = document.createElement('div');
    loTop.className = 'jcs-lo-top';
    const titleWrap = document.createElement('div');
    titleWrap.className = 'jcs-lo-title-wrap';
    titleWrap.innerHTML = `
      <span class="jcs-lo-title"><span class="jcs-step-num">1</span> SLOTS EQUIPADOS <strong>${equipped.length}/${MAX_EQUIPPED_SKILLS}</strong> · Passivas ${passiveCount}/${MAX_EQUIPPED_PASSIVES}</span>
      <span class="jcs-lo-guide">${prog.skillPoints > 0 ? 'Você tem pontos livres! Selecione uma skill abaixo para aprender ou subir de nível.' : 'Toque em um slot para inspecionar ou no × para remover.'}</span>
    `;

    const loRight = document.createElement('div');
    loRight.className = 'jcs-lo-right';
    const spBadge = document.createElement('div');
    spBadge.className = `jcs-ro-pts ${prog.skillPoints > 0 ? 'has-pts' : ''}`;
    spBadge.innerHTML = `✦ ${prog.skillPoints} ${prog.skillPoints === 1 ? 'Ponto Livre' : 'Pontos Livres'}${prog.skillPoints > 0 ? ` <span class="jcs-red-badge">${prog.skillPoints}</span>` : ''}`;

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'juno-btn-glass jcs-reset-skills-btn';
    resetBtn.textContent = '↺ Resetar Skills';
    resetBtn.disabled = !hasSpentSkillPts;
    resetBtn.title = hasSpentSkillPts ? 'Devolve todos os pontos de skill para redistribuir' : 'Nenhum ponto gasto para resetar';
    resetBtn.onclick = () => {
      if (!engine.resetHeroSkills(this.heroId)) return;
      this.cb.onPlaySfx?.('undo');
      this.cb.onToast?.('Pontos de skill resetados!');
      this.cb.onDataChanged();
      this.render();
    };
    loRight.append(spBadge, resetBtn);
    loTop.append(titleWrap, loRight);

    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'jcs-loadout-slots';

    for (let i = 0; i < MAX_EQUIPPED_SKILLS; i++) {
      const sid = equipped[i];
      const def = sid ? (engine.getSkillDef(sid) ?? SKILLS[sid]) : null;
      const isSelected = Boolean(def && this.selectedSkillId === sid);
      const slot = document.createElement('div');
      slot.className = `jcs-lo-slot ${def ? (def.isPassive ? 'passive' : 'filled') : 'empty'} ${isSelected ? 'selected' : ''}`;
      if (def) {
        slot.innerHTML = `
          <button type="button" class="jcs-lo-select" title="Inspecionar ${escapeHtml(def.name)}">
            <span class="jcs-lo-idx">SLOT ${i + 1}${def.isPassive ? ' · PAS' : ''}</span>
            <span class="jcs-lo-main">${escapeHtml(def.icon)} ${escapeHtml(def.name)}</span>
          </button>
          <button type="button" class="jcs-lo-rm" title="Desequipar" aria-label="Desequipar ${escapeHtml(def.name)}">×</button>
        `;
        slot.querySelector<HTMLButtonElement>('.jcs-lo-select')!.onclick = () => {
          this.cb.onPlaySfx?.('click');
          this.selectedSkillId = sid;
          this.render();
        };
        slot.querySelector<HTMLButtonElement>('.jcs-lo-rm')!.onclick = (ev) => {
          ev.stopPropagation();
          engine.unequipHeroSkill(this.heroId, sid);
          this.cb.onPlaySfx?.('undo');
          this.cb.onDataChanged();
          this.render();
        };
      } else {
        slot.innerHTML = `
          <span class="jcs-lo-idx">SLOT ${i + 1}</span>
          <span class="jcs-lo-main">+ Vazio</span>
        `;
      }
      slotsWrap.appendChild(slot);
    }

    loBar.append(loTop, slotsWrap);
    wrap.appendChild(loBar);

    // 2-Column Didactic Grid (Step 2: Árvore de Skills | Step 3: Detalhes & Ações)
    const grid = document.createElement('div');
    grid.className = 'jcs-skills-grid';

    // Left/Main Skill Tree Canvas with compact horizontal tier pills
    const tree = document.createElement('section');
    tree.className = 'jcs-card jcs-tree-canvas';

    const treeHead = document.createElement('div');
    treeHead.className = 'jcs-tree-head';
    treeHead.innerHTML = `<span class="jcs-lo-title"><span class="jcs-step-num">2</span> ÁRVORE DE HABILIDADES</span>`;

    const rail = document.createElement('div');
    rail.className = 'jcs-tier-rail';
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
    t3.innerHTML = `<strong>3ª</strong><span>Em breve 🔒</span>`;
    rail.append(t1, t2, t3);
    treeHead.appendChild(rail);
    tree.appendChild(treeHead);

    const makeNode = (sid: string, isUlt = false): HTMLElement | null => {
      const def = engine.getSkillDef(sid) ?? SKILLS[sid];
      if (!def) return null;
      const lvl = isUlt ? (curCls.tier >= 2 ? 1 : 0) : (prog.skills[sid] ?? 0);
      const eqIdx = isUlt ? -1 : equipped.indexOf(sid);
      const isEq = eqIdx >= 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jcs-node ${this.selectedSkillId === sid ? 'selected' : ''} ${lvl === 0 ? 'locked' : ''} ${isUlt ? 'ult' : ''}`;
      const elMeta = ELEMENT_META[def.element] ?? ELEMENT_META.physical;
      const pills: string[] = [];
      if (isUlt) pills.push(`<span class="jcs-pill ult">Suprema</span>`);
      else if (def.isPassive) pills.push(`<span class="jcs-pill pas">Passiva</span>`);
      else pills.push(`<span class="jcs-pill">Ativa</span>`);
      pills.push(`<span class="jcs-pill lvl">${isUlt ? '100% Fúria' : `Lv ${lvl}/${MAX_SKILL_LEVEL}`}</span>`);
      if (isEq) pills.push(`<span class="jcs-pill eq">✓ Slot ${eqIdx + 1}</span>`);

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
      evoPrompt.className = 'jcs-card jcs-evo-prompt';
      const [c1, c2] = getClassChoicesForHero(this.heroId);
      evoPrompt.innerHTML = `
        <div style="font-size:11.5px;color:#dce6f5;min-width:0">
          <strong style="color:#fae3a2">${escapeHtml(c1.shortName)}</strong> ou <strong style="color:#fae3a2">${escapeHtml(c2.shortName)}</strong>
          <div style="font-size:10.5px;color:#9eb0c9;margin-top:2px">+4 novas skills + Arte Suprema (recomendado Nv ${RECOMMENDED_EVOLUTION_LEVEL}; demo libera no Nv ${DEMO_EVOLUTION_LEVEL}).</div>
        </div>
      `;
      const eb = document.createElement('button');
      eb.type = 'button';
      eb.className = canEvo ? 'juno-btn-gold' : 'juno-btn-glass';
      eb.style.cssText = 'padding:7px 12px;font-size:11px;white-space:nowrap;flex-shrink:0';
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

    // Passo 3 — Right Dedicated Skill Inspector
    const insp = document.createElement('section');
    insp.className = 'jcs-card jcs-inspector';
    const inspStep = document.createElement('div');
    inspStep.className = 'jcs-lo-title';
    inspStep.innerHTML = `<span class="jcs-step-num">3</span> DETALHES &amp; AÇÕES`;
    insp.appendChild(inspStep);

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
      const hitCount = Math.max(1, spec.hits ?? 1);
      const estDmgLabel =
        estDmg === null
          ? null
          : hitCount > 1
          ? `~${estDmg}×${hitCount} (~${estDmg * hitCount})`
          : `~${estDmg}`;
      const scaleCard = document.createElement('div');
      scaleCard.className = 'jcs-scale-card';
      scaleCard.innerHTML = `
        <div class="jcs-scale-row"><span>Escala com:</span><strong>${scaleInfo.label}</strong></div>
        <div class="jcs-scale-row" style="font-size:9.8px;color:#9eb0c9"><span>Fórmula:</span><span>${scaleInfo.formula}</span></div>
        ${estDmgLabel !== null ? `<div class="jcs-scale-row"><span>Dano estimado (base):</span><strong style="color:#fca5a5">${estDmgLabel}</strong></div>` : ''}
        ${estHeal !== null ? `<div class="jcs-scale-row"><span>Cura estimada (MATK):</span><strong style="color:#86efac">+${estHeal} HP</strong></div>` : ''}
        <div class="jcs-scale-row"><span>Crítico via SOR:</span><strong style="color:${estDmg !== null ? '#fde047' : '#94a3b8'}">${estDmg !== null ? `${derived.critPct}% (1.5×${hitCount > 1 ? ' por hit' : ' dano'})` : 'Não aplicável'}</strong></div>
        ${spec.cancelsCasts ? `<div class="jcs-scale-row"><span>Efeito tático:</span><strong style="color:#fbbf24">⚡ Interrompe conjuração</strong></div>` : ''}
        ${spec.summonUnit === 'earth-drake' ? `<div class="jcs-scale-row"><span>Efeito tático:</span><strong style="color:#86efac">🐉 Invoca Draco Terrestre (cobertura)</strong></div>` : ''}
        ${spec.transformsTo === 'draco' ? `<div class="jcs-scale-row"><span>Efeito tático:</span><strong style="color:#fca5a5">🪽 Voo • Imune ao abismo</strong></div>` : ''}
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
    wrap.className = 'jcs-cards-wrap';

    const hdr = document.createElement('div');
    hdr.className = 'jcs-sec-title';
    const equippedCards = prog.equippedCards ?? [null, null, null];
    const epicUsed = equippedCards.filter((cid) => cid && CARDS[cid]?.rarity === 'epic').length;
    const paChip = derived.bonusPa > 0 ? ` • <strong style="color:#fde047">+${derived.bonusPa} PA</strong>` : '';
    hdr.innerHTML = `
      <span>Slots de Cartas (Clique em um slot para selecionar)</span>
      <span style="font-size:11px;color:#cbd5e1">Boss/Épica: <strong style="color:#f472b6">${epicUsed}/${MAX_EQUIPPED_BOSS_CARDS}</strong>${paChip} • PM ${derived.maxPm} • HP ${derived.maxHp} • ATK ${derived.atk} • MATK ${derived.matk}</span>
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
          <span style="font-size:26px">🃏</span>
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

    const allCardIds = Object.keys(CARDS).filter((cid) => Boolean(CARDS[cid]));
    const ownedUniqueCount = allCardIds.filter((cid) => (engine.save.ownedCards?.[cid] ?? 0) > 0).length;
    const ownedTotalCopies = allCardIds.reduce((sum, cid) => sum + Math.max(0, engine.save.ownedCards?.[cid] ?? 0), 0);

    const invHead = document.createElement('div');
    invHead.className = 'jcs-sec-title';
    invHead.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap';
    invHead.innerHTML = `
      <span>Coleção de Cartas • <strong style="color:#86efac">${ownedUniqueCount}/${allCardIds.length}</strong> obtidas (${ownedTotalCopies} cópias)</span>
    `;
    const filterWrap = document.createElement('div');
    filterWrap.style.cssText = 'display:inline-flex;gap:6px';
    const makeFilterBtn = (mode: 'all' | 'owned', label: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = this.cardFilter === mode ? 'juno-btn-gold' : 'juno-btn-glass';
      b.style.cssText = 'padding:3px 9px;font-size:10.5px';
      b.textContent = label;
      b.onclick = () => {
        this.cardFilter = mode;
        this.cb.onPlaySfx?.('click');
        this.render();
      };
      return b;
    };
    filterWrap.append(
      makeFilterBtn('owned', `Obtidas (${ownedUniqueCount})`),
      makeFilterBtn('all', `Todas (${allCardIds.length})`)
    );
    invHead.appendChild(filterWrap);
    wrap.appendChild(invHead);

    const sortedCardIds = allCardIds
      .filter((cid) => this.cardFilter === 'all' || (engine.save.ownedCards?.[cid] ?? 0) > 0)
      .sort((a, b) => {
        const qa = (engine.save.ownedCards?.[a] ?? 0) > 0 ? 1 : 0;
        const qb = (engine.save.ownedCards?.[b] ?? 0) > 0 ? 1 : 0;
        if (qa !== qb) return qb - qa;
        const ra = RARITY_RANK[CARDS[a].rarity] ?? 0;
        const rb = RARITY_RANK[CARDS[b].rarity] ?? 0;
        if (ra !== rb) return rb - ra;
        return CARDS[a].name.localeCompare(CARDS[b].name, 'pt-BR');
      });

    const grid = document.createElement('div');
    grid.className = 'jcs-card-grid';
    if (sortedCardIds.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'grid-column:1/-1;text-align:center;color:#9eb0c9;padding:18px;font-size:12px';
      empty.textContent = 'Nenhuma carta obtida ainda. Derrote inimigos, chefes ou visite uma Loja!';
      grid.appendChild(empty);
    }
    for (const cid of sortedCardIds) {
      const def = CARDS[cid];
      if (!def) continue;
      const qty = engine.save.ownedCards?.[cid] ?? 0;
      const used = getCardEquippedCount(engine.save, cid);
      const avail = Math.max(0, qty - used);
      const card = document.createElement('div');
      card.className = 'jcs-card jcs-inv-card';
      card.style.opacity = qty > 0 ? '1' : '0.46';
      card.style.borderColor = qty > 0 ? def.accent : `${def.accent}44`;
      if (qty > 0) {
        card.style.boxShadow = `0 0 0 1px ${def.accent}33, inset 0 0 16px ${def.accent}12`;
      }
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <div style="display:flex;align-items:center;gap:7px">
            <span style="font-size:22px">🃏</span>
            <div>
              <div style="font-size:12px;font-weight:800;color:${def.accent}">${escapeHtml(def.name)}</div>
              <div style="font-size:9.5px;color:#9eb0c9">${EQUIP_RARITY_LABEL[def.rarity]}${def.rarity === 'epic' ? ' • Máx 1/herói' : ''}</div>
            </div>
          </div>
          <span class="jcs-pill" style="${qty > 0 ? 'background:rgba(16,185,129,0.22);border-color:rgba(52,211,153,0.65);color:#bbf7d0' : ''}">${qty > 0 ? `${avail}/${qty}` : '0'}</span>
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
    const sortedEntries = compatible
      .map((owned) => {
        const ref = resolveOwnedEquipmentRef(owned.instanceId, engine.save.ownedEquipment);
        if (!ref) return null;
        const owner = findEquipmentOwner(engine.save, owned.instanceId);
        const isHere = owner?.heroId === this.heroId && owner?.slot === slot;
        const simProg: HeroProgress = {
          ...prog,
          equipped: { ...prog.equipped, [slot]: owned.instanceId },
        };
        if (ref.def.kind === 'weapon2h') simProg.equipped.offHand = null;
        const simDerived = computeHeroDerivedStats(this.heroId, simProg, spawnBase, engine.save.ownedEquipment);
        const netScore =
          (simDerived.atk - curDerived.atk) * 2 +
          (simDerived.matk - curDerived.matk) * 2 +
          (simDerived.rangedAtk - curDerived.rangedAtk) * 2 +
          (simDerived.def - curDerived.def) * 1.5 +
          (simDerived.mdef - curDerived.mdef) * 1.2 +
          (simDerived.maxHp - curDerived.maxHp) * 0.25 +
          (simDerived.spd - curDerived.spd) * 1.5 +
          (simDerived.critPct - curDerived.critPct) +
          (simDerived.evasionPct - curDerived.evasionPct) +
          (simDerived.startShield - curDerived.startShield) * 0.6;
        return { owned, ref, owner, isHere, simDerived, netScore };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .sort((a, b) => {
        if (a.isHere !== b.isHere) return a.isHere ? -1 : 1;
        const aFree = !a.owner ? 1 : 0;
        const bFree = !b.owner ? 1 : 0;
        if (aFree !== bFree) return bFree - aFree;
        return b.netScore - a.netScore;
      });
    for (const entry of sortedEntries) {
      const { owned, ref, owner, isHere, simDerived, netScore } = entry;
      const eff = resolveEquipmentStats(ref.def.id, ref.rarity);
      const deltaMetrics: Array<[string, number]> = [
        ['HP', simDerived.maxHp - curDerived.maxHp],
        ['ATK', simDerived.atk - curDerived.atk],
        ['MATK', simDerived.matk - curDerived.matk],
        ['DIST', simDerived.rangedAtk - curDerived.rangedAtk],
        ['DEF', simDerived.def - curDerived.def],
        ['DEFM', simDerived.mdef - curDerived.mdef],
        ['VEL', simDerived.spd - curDerived.spd],
        ['CRIT%', simDerived.critPct - curDerived.critPct],
        ['ESQ%', simDerived.evasionPct - curDerived.evasionPct],
        ['ESC', simDerived.startShield - curDerived.startShield],
      ];
      const deltaSpans = deltaMetrics
        .filter(([, d]) => d !== 0)
        .map(([lbl, d]) => `<span style="color:${d > 0 ? '#86efac' : '#fca5a5'};font-weight:700">${d > 0 ? '+' : ''}${d} ${lbl}</span>`);
      const trendBadge = !isHere && deltaSpans.length > 0
        ? netScore > 0.5
          ? '<span style="font-size:9px;font-weight:800;padding:1px 5px;border-radius:999px;background:rgba(34,197,94,0.2);border:1px solid rgba(74,222,128,0.55);color:#86efac">▲ UP</span>'
          : netScore < -0.5
          ? '<span style="font-size:9px;font-weight:800;padding:1px 5px;border-radius:999px;background:rgba(239,68,68,0.18);border:1px solid rgba(248,113,113,0.45);color:#fca5a5">▼</span>'
          : ''
        : '';

      const row = document.createElement('div');
      row.className = 'jcs-picker-row';
      row.style.borderColor = `${EQUIP_RARITY_COLOR[ref.rarity]}66`;
      const ownerTag = owner && !isHere ? ` • Em ${HERO_CLASSES[engine.save.heroes[owner.heroId]?.classId ?? HERO_BASE_CLASS[owner.heroId]]?.shortName ?? owner.heroId}` : '';
      row.innerHTML = `
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="jcs-slot-ico" style="border-color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.icon)}</span>
          <div style="min-width:0">
            <div style="font-size:12px;font-weight:800;color:${EQUIP_RARITY_COLOR[ref.rarity]};display:flex;align-items:center;gap:5px;flex-wrap:wrap">${escapeHtml(ref.def.name)} <span style="font-size:9.5px;color:#9eb0c9">(${KIND_LABELS[ref.def.kind]}${ownerTag})</span>${trendBadge}</div>
            <div style="font-size:10.5px;color:#cbd5e1">${escapeHtml(formatBonusesShort(eff))}</div>
            ${deltaSpans.length > 0 && !isHere ? `<div style="font-size:10px;display:flex;flex-wrap:wrap;gap:6px;margin-top:2px">${deltaSpans.join('')}</div>` : ''}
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

  private runAutoEquip(engine: TacticalEngine, curCls: HeroClassDef): void {
    const editGate = canEditHeroBuild(engine.save, this.heroId);
    if (!editGate.gear) {
      this.cb.onToast?.(editGate.reason);
      return;
    }
    const spawnBase = engine.state.stage.spawns.find((s) => s.id === this.heroId);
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
      const curProg = engine.save.heroes[this.heroId];
      if (!curProg) break;
      const curMain = resolveOwnedEquipmentRef(curProg.equipped?.mainHand, engine.save.ownedEquipment);
      if (slot === 'offHand' && curMain?.def.kind === 'weapon2h') continue;
      let bestScore = scoreDerived(computeHeroDerivedStats(this.heroId, curProg, spawnBase, engine.save.ownedEquipment));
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
        const sc = scoreDerived(computeHeroDerivedStats(this.heroId, simProg, spawnBase, engine.save.ownedEquipment));
        if (sc > bestScore + 0.5) {
          bestScore = sc;
          bestId = owned.instanceId;
        }
      }
      if (bestId) {
        const res = engine.equipHeroItem(this.heroId, bestId, slot);
        if (res.ok) changed++;
      }
    }
    if (changed > 0) {
      this.cb.onPlaySfx?.('equip');
      this.cb.onToast?.(`⚡ ${changed} equipamento(s) aprimorado(s)!`);
      this.cb.onDataChanged();
      this.render();
    } else {
      this.cb.onPlaySfx?.('click');
      this.cb.onToast?.('✓ Já está com os melhores itens livres!');
    }
  }
}
