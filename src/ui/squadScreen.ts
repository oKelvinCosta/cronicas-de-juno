import type { EquipRarity, EquipSlot, HeroAIRole, HeroClassId } from '../core/types.ts';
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
import { PORTRAIT_URLS, SPRITE_URLS } from '../render/assets.ts';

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

const SLOT_META: Array<{ slot: EquipSlot; short: string; label: string }> = [
  { slot: 'mainHand', short: 'M1', label: 'Mão 1' },
  { slot: 'offHand', short: 'M2', label: 'Mão 2' },
  { slot: 'armor', short: 'ARM', label: 'Armadura' },
];

function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function classifyHeroCategory(
  classId: HeroClassId,
  derived: { atk: number; matk: number; rangedAtk: number }
): Exclude<SquadFilter, 'all'> {
  if (classId === 'swordsman' || classId === 'knight' || classId === 'templar' || classId === 'monk') {
    return 'vanguard';
  }
  if (classId === 'archer_novice' || classId === 'hunter' || classId === 'druid') {
    return 'ranged';
  }
  if (classId === 'acolyte' || classId === 'priestess') {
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
  if (classId === 'acolyte' || classId === 'priestess' || classId === 'druid') {
    return { label: 'MATK', value: derived.matk };
  }
  return { label: 'ATK', value: derived.atk };
}

const SQUAD_CSS = `
/* ── Crônicas de Juno: Squad Screen ─────────────────────────────────── */
#${OVERLAY_ID} {
  position: fixed;
  inset: 0;
  z-index: 54;
  display: flex;
  flex-direction: column;
  padding: 18px 22px 20px;
  color: #f8f5ec;
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(56, 102, 162, 0.22), transparent 55%),
    linear-gradient(165deg, rgba(16, 24, 40, 0.96), rgba(9, 14, 24, 0.98));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  overflow: hidden;
}
#${OVERLAY_ID}.hidden {
  display: none !important;
}
.jsq-shell {
  max-width: 1240px;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 0;
}

/* Header */
.jsq-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 16px;
  border-radius: 15px;
  background: linear-gradient(145deg, rgba(28, 41, 64, 0.94), rgba(14, 21, 36, 0.96));
  border: 1.5px solid rgba(229, 201, 132, 0.78);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 245, 212, 0.16);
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
  border-radius: 10px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(16, 24, 40, 0.92);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.12s, border-color 0.12s, transform 0.12s;
}
.jsq-back-btn:hover {
  border-color: #fef08a;
  filter: brightness(1.14);
  transform: translateX(-2px);
}
.jsq-title-wrap h1 {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 21px;
  color: #fae3a2;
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
  background: rgba(13, 20, 34, 0.85);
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
  box-shadow: 0 0 12px rgba(250, 204, 21, 0.32);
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

/* Scrollable Grid Area */
.jsq-grid-wrap {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 2px 4px 10px;
}
.jsq-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(335px, 1fr));
  gap: 14px;
}
.jsq-empty {
  padding: 36px 20px;
  text-align: center;
  border-radius: 14px;
  background: rgba(14, 22, 38, 0.72);
  border: 1px dashed rgba(223, 195, 125, 0.35);
  color: #9eb0c9;
  font-size: 13.5px;
}

/* Hero Card */
.jsq-card {
  border-radius: 15px;
  background: linear-gradient(155deg, rgba(28, 41, 64, 0.92), rgba(14, 21, 36, 0.96));
  border: 1.5px solid rgba(223, 195, 125, 0.55);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s, box-shadow 0.16s;
}
.jsq-card:hover {
  transform: translateY(-2px);
  border-color: #fae3a2;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.62), 0 0 22px rgba(250, 204, 21, 0.16);
}
.jsq-card.evo-ready {
  border-color: rgba(52, 211, 153, 0.8);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5), 0 0 18px rgba(52, 211, 153, 0.22);
}

.jsq-card-main {
  width: 100%;
  border: none;
  background: transparent;
  padding: 13px 14px 11px;
  color: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.jsq-card-main:focus-visible,
.jsq-back-btn:focus-visible,
.jsq-filter-btn:focus-visible,
.jsq-ai-select:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}

.jsq-card-top {
  display: flex;
  align-items: center;
  gap: 12px;
}
.jsq-visuals {
  position: relative;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
}
.jsq-portrait {
  width: 68px;
  height: 68px;
  border-radius: 11px;
  object-fit: cover;
  border: 1.5px solid var(--cls-accent, #dfc37d);
  background: #141e30;
  display: block;
}
.jsq-sprite {
  position: absolute;
  right: -6px;
  bottom: -4px;
  width: 40px;
  height: 40px;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.85));
  pointer-events: none;
}

.jsq-identity {
  flex: 1;
  min-width: 0;
}
.jsq-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.jsq-name {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 16.5px;
  font-weight: 700;
  color: #fae3a2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsq-tier-pill {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(12, 18, 32, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.48);
  color: #fde68a;
  white-space: nowrap;
}
.jsq-role {
  margin-top: 2px;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--cls-accent, #bae6fd);
}
.jsq-xp-row {
  margin-top: 7px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  color: #dce6f5;
  font-variant-numeric: tabular-nums;
}
.jsq-xp-track {
  flex: 1;
  height: 6px;
  border-radius: 999px;
  background: rgba(10, 15, 26, 0.92);
  border: 1px solid rgba(223, 195, 125, 0.34);
  overflow: hidden;
}
.jsq-xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #b45309, #facc15);
}

/* Pending Badges */
.jsq-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.jsq-pending {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 999px;
  letter-spacing: 0.25px;
}
.jsq-pending.stat {
  background: rgba(56, 189, 248, 0.18);
  border: 1px solid rgba(56, 189, 248, 0.55);
  color: #bae6fd;
}
.jsq-pending.skill {
  background: rgba(245, 158, 11, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.62);
  color: #fef08a;
}
.jsq-pending.evo {
  background: rgba(16, 185, 129, 0.24);
  border: 1px solid rgba(52, 211, 153, 0.72);
  color: #a7f3d0;
}

/* Derived Stats Grid */
.jsq-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
.jsq-stat-box {
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(11, 17, 30, 0.72);
  border: 1px solid rgba(223, 195, 125, 0.2);
  text-align: center;
}
.jsq-stat-lbl {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: #9eb0c9;
}
.jsq-stat-val {
  margin-top: 2px;
  font-size: 13.5px;
  font-weight: 800;
  color: #fff8e7;
  font-variant-numeric: tabular-nums;
}

/* Loadout Mini-Indicators */
.jsq-loadout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 7px 9px;
  border-radius: 9px;
  background: rgba(10, 15, 26, 0.64);
  border: 1px solid rgba(148, 163, 184, 0.2);
}
.jsq-slots-group {
  display: flex;
  align-items: center;
  gap: 5px;
}
.jsq-eq-slot {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: rgba(18, 28, 46, 0.9);
  border: 1.5px solid var(--slot-col, rgba(148, 163, 184, 0.3));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #e2e8f0;
}
.jsq-eq-slot.empty {
  opacity: 0.45;
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
}
.jsq-card-pips {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 0 4px;
}
.jsq-card-pip {
  width: 11px;
  height: 11px;
  transform: rotate(45deg);
  border-radius: 2px;
  border: 1.5px solid var(--pip-col, rgba(148, 163, 184, 0.45));
  background: rgba(12, 18, 32, 0.92);
}
.jsq-card-pip.on {
  background: var(--pip-col, #facc15);
  box-shadow: 0 0 8px var(--pip-col, rgba(250, 204, 21, 0.6));
}
.jsq-skills-chip {
  font-size: 11px;
  font-weight: 700;
  color: #dce6f5;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(24, 34, 54, 0.88);
  border: 1px solid rgba(223, 195, 125, 0.3);
}

/* Card Footer Bar (AI Role + Open CTA hint) */
.jsq-card-footer {
  padding: 8px 14px;
  background: rgba(10, 15, 26, 0.78);
  border-top: 1px solid rgba(223, 195, 125, 0.22);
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
  color: #9eb0c9;
}
.jsq-ai-select {
  height: 28px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid rgba(223, 195, 125, 0.48);
  background: rgba(20, 30, 48, 0.95);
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

@media (max-width: 640px) {
  #${OVERLAY_ID} { padding: 12px; }
  .jsq-grid { grid-template-columns: 1fr; }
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
              const offense = getPrimaryOffense(cls.id, derived);
              const curRole: HeroAIRole = prog.aiRole ?? DEFAULT_HERO_AI_ROLES[hid] ?? 'tactical';

              const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, save.ownedEquipment);
              const mainIs2h = mainRef?.def.kind === 'weapon2h';

              const slotsHtml = SLOT_META.map(({ slot, short, label }) => {
                const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], save.ownedEquipment);
                if (ref) {
                  const rarity: EquipRarity = ref.rarity;
                  const col = EQUIP_RARITY_COLOR[rarity] ?? '#cbd5e1';
                  const rLbl = EQUIP_RARITY_LABEL[rarity] ?? 'Comum';
                  return `<span class="jsq-eq-slot" style="--slot-col:${col}" title="${esc(`${label}: ${ref.def.name} (${rLbl})`)}">${esc(ref.def.icon)}</span>`;
                }
                const blocked2h = slot === 'offHand' && mainIs2h;
                return `<span class="jsq-eq-slot empty" title="${esc(blocked2h ? `${label}: Ocupada por arma de 2 mãos` : `${label}: Vazio`)}">${blocked2h ? '2M' : short}</span>`;
              }).join('');

              const cardsPipsHtml = [0, 1, 2]
                .map((i) => {
                  const cid = prog.equippedCards?.[i] ?? null;
                  const card = cid ? CARDS[cid] : undefined;
                  if (card) {
                    const col = EQUIP_RARITY_COLOR[card.rarity] ?? card.accent;
                    return `<span class="jsq-card-pip on" style="--pip-col:${col}" title="${esc(`Carta ${i + 1}: ${card.name}`)}"></span>`;
                  }
                  return `<span class="jsq-card-pip" title="Slot de Carta ${i + 1}: Vazio"></span>`;
                })
                .join('');

              const validEquippedSkills = (prog.equippedSkills ?? []).filter(
                (sid) => Boolean(SKILLS[sid]) && !SKILLS[sid].isUltimate && (prog.skills[sid] ?? 0) >= 1
              ).length;

              const pendingBadges: string[] = [];
              if ((prog.statPoints ?? 0) > 0) {
                pendingBadges.push(`<span class="jsq-pending stat">+${prog.statPoints} Atrib</span>`);
              }
              if ((prog.skillPoints ?? 0) > 0) {
                pendingBadges.push(`<span class="jsq-pending skill">+${prog.skillPoints} Skill</span>`);
              }
              if (canEvolve) {
                pendingBadges.push('<span class="jsq-pending evo">★ Evolução!</span>');
              }

              const roleOptionsHtml = AI_ROLES.map(
                (r) =>
                  `<option value="${r.id}" ${curRole === r.id ? 'selected' : ''}>${esc(r.label)}</option>`
              ).join('');

              return `
                <article class="jsq-card ${canEvolve ? 'evo-ready' : ''}" style="--cls-accent:${esc(cls.accent)}">
                  <button type="button" class="jsq-card-main" data-hero-id="${esc(hid)}" aria-label="Abrir ficha de ${esc(cls.name)}">
                    <div class="jsq-card-top">
                      <div class="jsq-visuals">
                        <img class="jsq-portrait" src="${esc(PORTRAIT_URLS[cls.portrait])}" alt="${esc(cls.name)}" />
                        <img class="jsq-sprite" src="${esc(SPRITE_URLS[cls.sprite])}" alt="" aria-hidden="true" />
                      </div>
                      <div class="jsq-identity">
                        <div class="jsq-name-row">
                          <span class="jsq-name">${esc(cls.emblem)} ${esc(cls.name)}</span>
                          <span class="jsq-tier-pill">Tier ${cls.tier} • Nvl ${prog.level}</span>
                        </div>
                        <div class="jsq-role">${esc(cls.role)}</div>
                        <div class="jsq-xp-row">
                          <div class="jsq-xp-track"><div class="jsq-xp-fill" style="width:${xpPct}%"></div></div>
                          <span>${prog.xp}/${needXp} XP</span>
                        </div>
                      </div>
                    </div>

                    ${pendingBadges.length > 0 ? `<div class="jsq-badges">${pendingBadges.join('')}</div>` : ''}

                    <div class="jsq-stats">
                      <div class="jsq-stat-box">
                        <div class="jsq-stat-lbl">HP</div>
                        <div class="jsq-stat-val">${derived.maxHp}</div>
                      </div>
                      <div class="jsq-stat-box">
                        <div class="jsq-stat-lbl">${esc(offense.label)}</div>
                        <div class="jsq-stat-val">${offense.value}</div>
                      </div>
                      <div class="jsq-stat-box">
                        <div class="jsq-stat-lbl">DEF</div>
                        <div class="jsq-stat-val">${derived.def}</div>
                      </div>
                      <div class="jsq-stat-box">
                        <div class="jsq-stat-lbl">VEL</div>
                        <div class="jsq-stat-val">${derived.spd}</div>
                      </div>
                    </div>

                    <div class="jsq-loadout">
                      <div class="jsq-slots-group" title="Equipamentos: Mão 1, Mão 2, Armadura">
                        ${slotsHtml}
                      </div>
                      <div class="jsq-card-pips" title="Cartas equipadas (até 3)">
                        ${cardsPipsHtml}
                      </div>
                      <span class="jsq-skills-chip">Skills: ${validEquippedSkills}/${MAX_EQUIPPED_SKILLS}</span>
                    </div>
                  </button>

                  <div class="jsq-card-footer">
                    <label class="jsq-ai-wrap">
                      <span>IA:</span>
                      <select
                        class="jsq-ai-select"
                        data-ai-hero="${esc(hid)}"
                        aria-label="Papel de IA para ${esc(cls.name)}"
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

    this.overlay.innerHTML = `
      <div class="jsq-shell">
        <header class="jsq-header">
          <div class="jsq-head-left">
            <button id="jsqBackBtn" type="button" class="jsq-back-btn">
              <span>←</span>
              <span>Mapa do Continente</span>
            </button>
            <div class="jsq-title-wrap">
              <h1>⚔ Equipe de Juno</h1>
              <span>${heroEntries.length} ${heroEntries.length === 1 ? 'Herói' : 'Heróis'} na Companhia • Clique em um cartão para abrir Ficha &amp; Inventário</span>
            </div>
          </div>

          <div class="jsq-head-right">
            <div class="jsq-filters" role="group" aria-label="Filtrar heróis por função">
              ${FILTER_TABS.map(
                (t) => `
                  <button
                    type="button"
                    class="jsq-filter-btn ${this.filter === t.id ? 'active' : ''}"
                    data-filter="${t.id}"
                    aria-pressed="${this.filter === t.id ? 'true' : 'false'}"
                  >
                    ${esc(t.label)} (${counts[t.id]})
                  </button>
                `
              ).join('')}
            </div>
            <div class="jsq-gold-pill" title="Ouro disponível">
              <span>💰</span>
              <span>${save.gold}</span>
            </div>
          </div>
        </header>

        <div class="jsq-grid-wrap">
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
