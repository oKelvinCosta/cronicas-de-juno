import type { EquipRarity, HeroAIRole, HeroClassId } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import { computeHeroDerivedStats } from '../core/stats.ts';
import {
  DEFAULT_HERO_AI_ROLES,
  MAX_EQUIPPED_SKILLS,
  xpForNextLevel,
} from '../core/progression.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  resolveOwnedEquipmentRef,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import { SKILLS } from '../data/skills.ts';
import { PORTRAIT_URLS } from '../render/assets.ts';
import { ensureSharedUiStyles, escapeHtml } from './sharedStyles.ts';

export interface SquadScreenCallbacks {
  onBackToMap: () => void;
  onSelectHero: (heroId: string) => void;
  onSetHeroAIRole: (heroId: string, role: HeroAIRole) => void;
}

type SquadFilter = 'all' | 'vanguard' | 'ranged' | 'support';

const STYLE_ID = 'juno-squad-css';
const OVERLAY_ID = 'squadScreenOverlay';

const FILTER_TABS: Array<{ id: SquadFilter; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'vanguard', label: 'Vanguarda' },
  { id: 'ranged', label: 'Atirador' },
  { id: 'support', label: 'Suporte' },
];

const AI_ROLES: Array<{ id: HeroAIRole; label: string }> = [
  { id: 'guardian', label: '🛡 Guardião' },
  { id: 'tactical', label: '🎯 Tático' },
  { id: 'aggressive', label: '⚔ Agressivo' },
  { id: 'support', label: '✚ Suporte' },
];

const SLOT_LABELS = [
  { slot: 'mainHand' as const, label: 'Mão 1' },
  { slot: 'offHand' as const, label: 'Mão 2' },
  { slot: 'armor' as const, label: 'Armadura' },
];

function classifyHeroCategory(
  classId: HeroClassId,
  derived: { atk: number; matk: number; rangedAtk: number }
): Exclude<SquadFilter, 'all'> {
  if (
    classId === 'swordsman' ||
    classId === 'knight' ||
    classId === 'templar' ||
    classId === 'monk' ||
    classId === 'thief' ||
    classId === 'assassin' ||
    classId === 'corsair'
  ) {
    return 'vanguard';
  }
  if (classId === 'archer_novice' || classId === 'hunter' || classId === 'druid') {
    return 'ranged';
  }
  if (classId === 'acolyte' || classId === 'priestess' || classId === 'mage' || classId === 'wizard' || classId === 'alchemist') {
    return 'support';
  }
  if (derived.rangedAtk >= derived.atk && derived.rangedAtk >= derived.matk) return 'ranged';
  if (derived.matk > derived.atk) return 'support';
  return 'vanguard';
}

function getPrimaryOffense(
  classId: HeroClassId,
  derived: { atk: number; matk: number; rangedAtk: number }
): { label: string; value: number } {
  if (classId === 'archer_novice' || classId === 'hunter') {
    return { label: 'DIST', value: derived.rangedAtk };
  }
  if (
    classId === 'acolyte' ||
    classId === 'priestess' ||
    classId === 'druid' ||
    classId === 'mage' ||
    classId === 'wizard' ||
    classId === 'alchemist'
  ) {
    return { label: 'MATK', value: derived.matk };
  }
  return { label: 'ATK', value: derived.atk };
}

const STOPWORDS = new Set(['de', 'da', 'do', 'das', 'dos', 'e']);

function shortenEquipName(name: string): string {
  const clean = name.trim();
  if (clean.length <= 16) return clean;
  const meaningful = clean.split(/\s+/).filter((w) => !STOPWORDS.has(w.toLowerCase()));
  if (meaningful.length >= 2) {
    const joined = `${meaningful[0]} ${meaningful[1]}`;
    if (joined.length <= 17) return joined;
  }
  return `${clean.slice(0, 15)}…`;
}

const SQUAD_CSS = `
/* ── Crônicas de Juno: Squad Screen (Unicorn Overlord / FE inspired) ─── */
#${OVERLAY_ID} {
  position: fixed;
  inset: 0;
  z-index: 54;
  display: flex;
  flex-direction: column;
  padding: 18px 24px 20px;
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  background:
    radial-gradient(ellipse at 50% 10%, rgba(56, 102, 162, 0.2), transparent 55%),
    radial-gradient(ellipse at 50% 95%, rgba(164, 114, 24, 0.08), transparent 52%),
    linear-gradient(165deg, #111a2c 0%, #090e18 100%);
  overflow: hidden;
}
#${OVERLAY_ID}.hidden {
  display: none !important;
}
.jsq-shell {
  max-width: 1220px;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}

/* Header */
.jsq-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 11px 16px;
  border-radius: 14px;
  background: var(--juno-panel, linear-gradient(155deg, rgba(24, 35, 56, 0.96), rgba(12, 18, 32, 0.98)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.72));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 245, 212, 0.12);
}
.jsq-head-left {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}
.jsq-back-btn {
  height: 36px;
  padding: 0 14px;
  font-size: 12px;
}
.jsq-back-btn:hover:not(:disabled) {
  transform: translateX(-2px);
}
.jsq-title-wrap h1 {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 20px;
  color: var(--juno-gold-bright, #fae3a2);
  line-height: 1.15;
}
.jsq-title-wrap span {
  display: block;
  font-size: 11px;
  color: #bae6fd;
  margin-top: 2px;
  font-weight: 600;
}

.jsq-head-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.jsq-filters {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.jsq-filter-btn {
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.38);
  background: rgba(13, 20, 34, 0.88);
  color: #cbd5e1;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}
.jsq-filter-btn:hover {
  border-color: #fde68a;
  color: #fffbeb;
}
.jsq-filter-btn.active {
  background: linear-gradient(135deg, rgba(196, 134, 24, 0.92), rgba(124, 74, 16, 0.95));
  border-color: #fef08a;
  color: #fffbeb;
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.28);
}
.jsq-gold-pill {
  height: 34px;
  padding: 0 13px;
  border-radius: 999px;
  background: rgba(180, 120, 20, 0.22);
  border: 1px solid rgba(250, 204, 21, 0.55);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 800;
  color: #fef08a;
  font-variant-numeric: tabular-nums;
}

/* Vertically Centered Scrollable Grid Area */
.jsq-grid-wrap {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  padding: 10px 4px 16px;
}
.jsq-grid {
  margin-block: auto;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 376px));
  justify-content: center;
  gap: 16px;
}
.jsq-empty {
  margin-block: auto;
  padding: 36px 20px;
  text-align: center;
  border-radius: 14px;
  background: rgba(14, 22, 38, 0.72);
  border: 1px dashed rgba(223, 195, 125, 0.35);
  color: var(--juno-text-muted, #9eb0c9);
  font-size: 13.5px;
}

/* Clean Hero Card (Minimal Nested Boxes) */
.jsq-card {
  border-radius: 15px;
  background: linear-gradient(160deg, rgba(26, 38, 60, 0.96), rgba(13, 20, 34, 0.98));
  border: 1.5px solid rgba(223, 195, 125, 0.52);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 245, 212, 0.12);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s, box-shadow 0.16s;
}
.jsq-card:hover {
  transform: translateY(-2px);
  border-color: var(--juno-gold-bright, #fae3a2);
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.64), 0 0 22px rgba(250, 204, 21, 0.15);
}
.jsq-card.evo-ready {
  border-color: rgba(52, 211, 153, 0.82);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.52), 0 0 20px rgba(52, 211, 153, 0.2);
}

.jsq-card-main {
  flex: 1;
  width: 100%;
  border: none;
  background: transparent;
  padding: 15px 16px 13px;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.jsq-card-main:focus-visible,
.jsq-filter-btn:focus-visible,
.jsq-ai-select:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}

.jsq-card-top {
  display: flex;
  align-items: center;
  gap: 13px;
}
.jsq-portrait-frame {
  width: 72px;
  height: 72px;
  padding: 2px;
  border-radius: 12px;
  flex-shrink: 0;
  background: linear-gradient(145deg, #f8e19c, #9c6e21);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.52), inset 0 0 0 1px rgba(255, 250, 232, 0.28);
}
.jsq-portrait {
  width: 100%;
  height: 100%;
  border-radius: 10px;
  object-fit: cover;
  border: 1px solid rgba(11, 17, 30, 0.85);
  background: #141e30;
  display: block;
}

.jsq-identity {
  flex: 1;
  min-width: 0;
}
.jsq-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.jsq-name {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 16.5px;
  font-weight: 700;
  color: var(--juno-gold-bright, #fae3a2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsq-subline {
  margin-top: 2px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--cls-accent, #bae6fd);
}
.jsq-lvl-text {
  font-size: 11px;
  font-weight: 700;
  color: #cbd5e1;
  white-space: nowrap;
}
.jsq-xp-row {
  margin-top: 7px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #cfdbe9;
  font-variant-numeric: tabular-nums;
}
.jsq-xp-track {
  flex: 1;
  height: 5px;
  border-radius: 999px;
  background: rgba(10, 15, 26, 0.92);
  border: 1px solid rgba(223, 195, 125, 0.3);
  overflow: hidden;
}
.jsq-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #b45309, #facc15);
}

/* Single Discreet Pending Indicator */
.jsq-pending-row {
  min-height: 20px;
  display: flex;
  align-items: center;
}
.jsq-pending {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  font-weight: 800;
  padding: 2px 9px;
  border-radius: 999px;
  letter-spacing: 0.25px;
}
.jsq-pending.points {
  background: rgba(245, 158, 11, 0.16);
  border: 1px solid rgba(251, 191, 36, 0.55);
  color: #fef08a;
}
.jsq-pending.evo {
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(52, 211, 153, 0.68);
  color: #a7f3d0;
}
.jsq-pending.ready {
  color: #64748b;
  font-weight: 600;
  padding: 0;
}

/* Clean Hairline Stats Bar (No 4 Heavy Inner Boxes) */
.jsq-card-lower {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.jsq-stats-bar {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 8px 0;
  border-top: 1px solid rgba(223, 195, 125, 0.2);
  border-bottom: 1px solid rgba(223, 195, 125, 0.2);
}
.jsq-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  border-right: 1px solid rgba(223, 195, 125, 0.14);
}
.jsq-stat-item:last-child {
  border-right: none;
}
.jsq-stat-lbl {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.55px;
  color: var(--juno-text-muted, #9eb0c9);
}
.jsq-stat-val {
  font-size: 14px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
}

/* Single Readable Loadout Line */
.jsq-loadout-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: #dce6f5;
  min-width: 0;
}
.jsq-gear-summary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
  white-space: nowrap;
}
.jsq-gear-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--gear-col, #e2e8f0);
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsq-gear-sep {
  color: rgba(158, 176, 201, 0.45);
}
.jsq-gear-empty {
  color: #7c8da6;
  font-weight: 600;
}
.jsq-loadout-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 700;
  color: #e2e8f0;
  font-variant-numeric: tabular-nums;
}
.jsq-meta-sep {
  color: rgba(223, 195, 125, 0.4);
}
.jsq-meta-cards {
  color: #fde68a;
}
.jsq-meta-skills {
  color: #bae6fd;
}

/* Card Footer Bar (AI Role + Open CTA hint) */
.jsq-card-footer {
  padding: 8px 16px;
  background: rgba(9, 14, 24, 0.84);
  border-top: 1px solid rgba(223, 195, 125, 0.2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.jsq-ai-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--juno-text-muted, #9eb0c9);
}
.jsq-ai-select {
  height: 28px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid rgba(223, 195, 125, 0.46);
  background: rgba(20, 30, 48, 0.96);
  color: #faeed0;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
}
.jsq-ai-select:hover { border-color: #fef08a; }
.jsq-open-hint {
  font-size: 11px;
  font-weight: 700;
  color: #fde68a;
  pointer-events: none;
}

@media (max-width: 680px) {
  #${OVERLAY_ID} { padding: 12px; }
  .jsq-grid { grid-template-columns: 1fr; }
}

/* Touch Targets */
html.is-touch .jsq-back-btn,
html.is-touch .jsq-filter-btn,
html.is-touch .jsq-ai-select {
  min-height: 44px;
}
html.is-touch .jsq-grid-wrap {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}
html.is-touch .jsq-card-footer {
  min-height: 52px;
}

@media (pointer: coarse) {
  .jsq-back-btn,
  .jsq-filter-btn,
  .jsq-ai-select {
    min-height: 44px;
  }
  .jsq-grid-wrap {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short #${OVERLAY_ID} {
  height: var(--app-h, 100dvh);
  padding: max(6px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
}
html.is-short .jsq-shell {
  gap: 8px;
}
html.is-short .jsq-header {
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scrollbar-width: none;
  padding: 6px 10px;
  gap: 8px;
}
html.is-short .jsq-header::-webkit-scrollbar {
  display: none;
}
html.is-short .jsq-head-left,
html.is-short .jsq-head-right,
html.is-short .jsq-filters {
  flex-wrap: nowrap;
  flex-shrink: 0;
  gap: 8px;
}
html.is-short .jsq-title-wrap h1 {
  font-size: 16px;
  white-space: nowrap;
}
html.is-short .jsq-title-wrap span {
  display: none;
}
html.is-short .jsq-back-btn,
html.is-short .jsq-filter-btn {
  min-height: 44px;
  height: 44px;
  white-space: nowrap;
}
html.is-short .jsq-gold-pill {
  height: 36px;
  flex-shrink: 0;
  white-space: nowrap;
}
html.is-short .jsq-grid-wrap {
  padding: 4px 2px 10px;
}
html.is-short .jsq-grid {
  margin-block: 0;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 10px;
}
html.is-short .jsq-card-main {
  padding: 10px 12px 9px;
  gap: 8px;
}
html.is-short .jsq-portrait-frame {
  width: 54px;
  height: 54px;
}
html.is-short .jsq-name {
  font-size: 14.5px;
}
html.is-short .jsq-card-footer {
  padding: 6px 12px;
}

@media (max-height: 500px) {
  #${OVERLAY_ID} {
    height: var(--app-h, 100dvh);
    padding: max(6px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }
  .jsq-shell { gap: 8px; }
  .jsq-header {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding: 6px 10px;
    gap: 8px;
  }
  .jsq-head-left, .jsq-head-right, .jsq-filters {
    flex-wrap: nowrap;
    flex-shrink: 0;
    gap: 8px;
  }
  .jsq-title-wrap h1 { font-size: 16px; white-space: nowrap; }
  .jsq-title-wrap span { display: none; }
  .jsq-grid {
    margin-block: 0;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 10px;
  }
  .jsq-card-main { padding: 10px 12px 9px; gap: 8px; }
  .jsq-portrait-frame { width: 54px; height: 54px; }
}

@media (orientation: portrait) {
  #${OVERLAY_ID} {
    height: var(--app-h, 100dvh);
    padding: max(10px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) max(12px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .jsq-filters {
    overflow-x: auto;
    flex-wrap: nowrap;
    max-width: 100%;
    -webkit-overflow-scrolling: touch;
  }
  .jsq-grid {
    margin-block: 0;
    grid-template-columns: 1fr;
  }
}
`;

export class SquadScreenUI {
  private cb: SquadScreenCallbacks;
  private overlay: HTMLElement;
  private visible = false;
  private filter: SquadFilter = 'all';
  private engineRef: TacticalEngine | null = null;
  private keyBound = false;

  private readonly onWindowKeyDown = (e: KeyboardEvent): void => {
    if (!this.visible) return;
    if (document.querySelector('.jc-help-backdrop, dialog[open]')) return;
    const sheet = document.getElementById('junoCharacterSheetOverlay');
    if (sheet && !sheet.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.cb.onBackToMap();
    }
  };

  constructor(cb: SquadScreenCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.overlay = this.createOverlay();
    document.body.appendChild(this.overlay);
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = SQUAD_CSS;
    document.head.appendChild(style);
  }

  private createOverlay(): HTMLElement {
    const existing = document.getElementById(OVERLAY_ID);
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = OVERLAY_ID;
    el.className = 'hidden';
    return el;
  }

  private bindKeys(bind: boolean): void {
    if (bind && !this.keyBound) {
      window.addEventListener('keydown', this.onWindowKeyDown, true);
      this.keyBound = true;
    } else if (!bind && this.keyBound) {
      window.removeEventListener('keydown', this.onWindowKeyDown, true);
      this.keyBound = false;
    }
  }

  show(engine: TacticalEngine): void {
    this.engineRef = engine;
    this.visible = true;
    this.overlay.classList.remove('hidden');
    this.bindKeys(true);
    this.render(engine);
  }

  hide(): void {
    this.visible = false;
    this.overlay.classList.add('hidden');
    this.bindKeys(false);
  }

  isVisible(): boolean {
    return this.visible;
  }

  private render(engine: TacticalEngine): void {
    const save = engine.save;
    const heroIds = Object.keys(save.heroes);

    const heroEntries = heroIds.map((hid) => {
      const prog = save.heroes[hid];
      const cls = engine.getHeroClass(hid);
      const spawn = engine.state.stage.spawns.find((s) => s.id === hid);
      const derived = computeHeroDerivedStats(hid, prog, spawn, save.ownedEquipment);
      const category = classifyHeroCategory(cls.id, derived);
      return { hid, prog, cls, derived, category };
    });

    const showFilters = heroEntries.length > 4;
    if (!showFilters && this.filter !== 'all') {
      this.filter = 'all';
    }

    const counts: Record<SquadFilter, number> = {
      all: heroEntries.length,
      vanguard: heroEntries.filter((h) => h.category === 'vanguard').length,
      ranged: heroEntries.filter((h) => h.category === 'ranged').length,
      support: heroEntries.filter((h) => h.category === 'support').length,
    };

    const filtered =
      this.filter === 'all'
        ? heroEntries
        : heroEntries.filter((h) => h.category === this.filter);

    const cardsHtml =
      filtered.length === 0
        ? '<div class="jsq-empty">Nenhum personagem corresponde a este filtro no momento.</div>'
        : `<div class="jsq-grid">${filtered
            .map(({ hid, prog, cls, derived }) => {
              const needXp = xpForNextLevel(prog.level);
              const xpPct = Math.min(100, Math.round((prog.xp / needXp) * 100));
              const canEvolve = engine.canEvolve(hid);
              const hasPoints = (prog.statPoints ?? 0) > 0 || (prog.skillPoints ?? 0) > 0;
              const offense = getPrimaryOffense(cls.id, derived);
              const curRole: HeroAIRole = prog.aiRole ?? DEFAULT_HERO_AI_ROLES[hid] ?? 'tactical';

              const equippedGear = SLOT_LABELS.map(({ slot, label }) => {
                const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], save.ownedEquipment);
                if (!ref) return null;
                const rarity: EquipRarity = ref.rarity;
                const col = EQUIP_RARITY_COLOR[rarity] ?? '#e2e8f0';
                const rLbl = EQUIP_RARITY_LABEL[rarity] ?? 'Comum';
                return {
                  icon: ref.def.icon,
                  shortName: shortenEquipName(ref.def.name),
                  title: `${label}: ${ref.def.name} (${rLbl})`,
                  color: col,
                };
              }).filter((item): item is NonNullable<typeof item> => item !== null);

              const gearHtml =
                equippedGear.length === 0
                  ? '<span class="jsq-gear-empty" title="Nenhum equipamento equipado">Sem equip.</span>'
                  : equippedGear
                      .map((g, idx) => {
                        // Show name for primary gear, icon-only for 3rd item so single line never crowds.
                        const label = idx === 0 || equippedGear.length <= 2 ? `${escapeHtml(g.icon)} ${escapeHtml(g.shortName)}` : escapeHtml(g.icon);
                        return `<span class="jsq-gear-chip" style="--gear-col:${g.color}" title="${escapeHtml(g.title)}">${label}</span>`;
                      })
                      .join('<span class="jsq-gear-sep" aria-hidden="true">•</span>');

              const equippedCardCount = [0, 1, 2].filter((i) => {
                const cid = prog.equippedCards?.[i] ?? null;
                return Boolean(cid && CARDS[cid]);
              }).length;

              const validEquippedSkills = (prog.equippedSkills ?? []).filter(
                (sid) => Boolean(SKILLS[sid]) && !SKILLS[sid].isUltimate && (prog.skills[sid] ?? 0) >= 1
              ).length;

              const pendingHtml = canEvolve
                ? '<span class="jsq-pending evo">✦ Evoluir!</span>'
                : hasPoints
                ? '<span class="jsq-pending points">✦ Pontos disponíveis</span>'
                : '<span class="jsq-pending ready">Pronto para combate</span>';

              const roleOptionsHtml = AI_ROLES.map(
                (r) =>
                  `<option value="${r.id}" ${curRole === r.id ? 'selected' : ''}>${escapeHtml(r.label)}</option>`
              ).join('');

              return `
                <article class="jsq-card ${canEvolve ? 'evo-ready' : ''}" style="--cls-accent:${escapeHtml(cls.accent)}">
                  <button type="button" class="jsq-card-main" data-hero-id="${escapeHtml(hid)}" aria-label="Abrir ficha de ${escapeHtml(cls.name)}">
                    <div class="jsq-card-top">
                      <div class="jsq-portrait-frame">
                        <img class="jsq-portrait" src="${escapeHtml(PORTRAIT_URLS[cls.portrait])}" alt="${escapeHtml(cls.name)}" />
                      </div>
                      <div class="jsq-identity">
                        <div class="jsq-name-row">
                          <span class="jsq-name">${escapeHtml(cls.emblem)} ${escapeHtml(cls.name)}</span>
                        </div>
                        <div class="jsq-subline">
                          <span>${escapeHtml(cls.role)}</span>
                          <span class="jsq-lvl-text">Tier ${cls.tier} • Nvl ${prog.level}</span>
                        </div>
                        <div class="jsq-xp-row">
                          <div class="jsq-xp-track"><div class="jsq-xp-fill" style="width:${xpPct}%"></div></div>
                          <span>${prog.xp}/${needXp} XP</span>
                        </div>
                      </div>
                    </div>

                    <div class="jsq-pending-row">${pendingHtml}</div>

                    <div class="jsq-card-lower">
                      <div class="jsq-stats-bar">
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">HP</span>
                          <span class="jsq-stat-val">${derived.maxHp}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">${escapeHtml(offense.label)}</span>
                          <span class="jsq-stat-val">${offense.value}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">DEF</span>
                          <span class="jsq-stat-val">${derived.def}</span>
                        </div>
                        <div class="jsq-stat-item">
                          <span class="jsq-stat-lbl">VEL</span>
                          <span class="jsq-stat-val">${derived.spd}</span>
                        </div>
                      </div>

                      <div class="jsq-loadout-line">
                        <div class="jsq-gear-summary">${gearHtml}</div>
                        <div class="jsq-loadout-meta">
                          <span class="jsq-meta-cards" title="Cartas equipadas (${equippedCardCount}/3)">🃏 ${equippedCardCount}/3</span>
                          <span class="jsq-meta-sep" aria-hidden="true">•</span>
                          <span class="jsq-meta-skills" title="Skills ativas equipadas">Skills ${validEquippedSkills}/${MAX_EQUIPPED_SKILLS}</span>
                        </div>
                      </div>
                    </div>
                  </button>

                  <div class="jsq-card-footer">
                    <label class="jsq-ai-wrap">
                      <span>IA:</span>
                      <select
                        class="jsq-ai-select"
                        data-ai-hero="${escapeHtml(hid)}"
                        aria-label="Papel de IA para ${escapeHtml(cls.name)}"
                      >
                        ${roleOptionsHtml}
                      </select>
                    </label>
                    <span class="jsq-open-hint">Abrir Ficha →</span>
                  </div>
                </article>
              `;
            })
            .join('')}</div>`;

    const filtersHtml = showFilters
      ? `<div class="jsq-filters" role="group" aria-label="Filtrar heróis por função">
           ${FILTER_TABS.map(
             (t) => `
               <button
                 type="button"
                 class="jsq-filter-btn ${this.filter === t.id ? 'active' : ''}"
                 data-filter="${t.id}"
                 aria-pressed="${this.filter === t.id ? 'true' : 'false'}"
               >
                 ${escapeHtml(t.label)} (${counts[t.id]})
               </button>
             `
           ).join('')}
         </div>`
      : '';

    this.overlay.innerHTML = `
      <div class="jsq-shell">
        <header class="jsq-header">
          <div class="jsq-head-left">
            <button id="jsqBackBtn" type="button" class="jsq-back-btn juno-btn-glass">
              <span>←</span>
              <span>Mapa do Continente</span>
            </button>
            <div class="jsq-title-wrap">
              <h1>⚔ Equipe de Juno</h1>
              <span>${heroEntries.length} ${heroEntries.length === 1 ? 'Herói' : 'Heróis'} na Companhia • Clique em um cartão para abrir Ficha &amp; Inventário</span>
            </div>
          </div>

          <div class="jsq-head-right">
            ${filtersHtml}
            <div class="jsq-gold-pill" title="Ouro disponível">
              <span>💰</span>
              <span>${save.gold}</span>
            </div>
          </div>
        </header>

        <div class="jsq-grid-wrap juno-scroll">
          ${cardsHtml}
        </div>
      </div>
    `;

    this.overlay.querySelector<HTMLButtonElement>('#jsqBackBtn')?.addEventListener('click', () => {
      this.cb.onBackToMap();
    });

    this.overlay.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.filter as SquadFilter;
        if (next && this.filter !== next) {
          this.filter = next;
          if (this.engineRef) this.render(this.engineRef);
        }
      });
    });

    this.overlay.querySelectorAll<HTMLButtonElement>('.jsq-card-main').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hid = btn.dataset.heroId;
        if (hid) this.cb.onSelectHero(hid);
      });
    });

    this.overlay.querySelectorAll<HTMLSelectElement>('.jsq-ai-select').forEach((sel) => {
      sel.addEventListener('click', (e) => e.stopPropagation());
      sel.addEventListener('pointerdown', (e) => e.stopPropagation());
      sel.addEventListener('change', (e) => {
        e.stopPropagation();
        const hid = sel.dataset.aiHero;
        const role = sel.value as HeroAIRole;
        if (hid && role) {
          this.cb.onSetHeroAIRole(hid, role);
        }
      });
    });
  }
}
