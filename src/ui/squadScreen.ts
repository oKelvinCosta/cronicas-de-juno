import './squadScreen.css';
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
import { PORTRAIT_URLS, SPRITE_URLS } from '../render/assets.ts';
import { ensureSharedUiStyles, escapeHtml } from './sharedStyles.ts';

export interface SquadScreenCallbacks {
  onBackToMap: () => void;
  onSelectHero: (heroId: string) => void;
  onSetHeroAIRole: (heroId: string, role: HeroAIRole) => void;
}

type SquadFilter = 'all' | 'vanguard' | 'ranged' | 'support';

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
        : `<div class="jsq-pedestal-row">${filtered
            .map(({ hid, prog, cls, derived }) => {
              const canEvolve = engine.canEvolve(hid);
              const statPts = prog.statPoints ?? 0;
              const skillPts = prog.skillPoints ?? 0;
              const totalPts = statPts + skillPts;
              const hasAttention = canEvolve || totalPts > 0;
              const curRole: HeroAIRole = prog.aiRole ?? DEFAULT_HERO_AI_ROLES[hid] ?? 'tactical';
              const spriteUrl = SPRITE_URLS[cls.sprite] ?? PORTRAIT_URLS[cls.portrait];
              const power = Math.round(
                derived.maxHp * 0.25 +
                  derived.atk * 2.1 +
                  derived.matk * 2.1 +
                  derived.rangedAtk * 1.0 +
                  derived.def * 1.4 +
                  derived.mdef * 1.4 +
                  derived.spd * 2
              );
              const badgeTitle = [
                canEvolve ? 'Evolução disponível' : '',
                skillPts > 0 ? `${skillPts} pt(s) de skill` : '',
                statPts > 0 ? `${statPts} pt(s) de atributo` : '',
              ]
                .filter(Boolean)
                .join(' • ');
              const badgeText = canEvolve ? '★' : `${totalPts}`;

              const roleOptionsHtml = AI_ROLES.map(
                (r) =>
                  `<option value="${r.id}" ${curRole === r.id ? 'selected' : ''}>${escapeHtml(r.label)}</option>`
              ).join('');

              return `
                <article class="jsq-ped-card ${hasAttention ? 'attention' : ''}" style="--cls-accent:${escapeHtml(cls.accent)}">
                  <button type="button" class="jsq-ped-main" data-hero-id="${escapeHtml(hid)}" aria-label="Abrir ficha de ${escapeHtml(cls.name)}">
                    ${
                      hasAttention
                        ? `<span class="jsq-red-badge" title="${escapeHtml(badgeTitle)}" aria-label="${escapeHtml(badgeTitle)}">${escapeHtml(badgeText)}</span>`
                        : ''
                    }
                    <div class="jsq-sprite-stage">
                      <span class="jsq-cls-gem" aria-hidden="true"></span>
                      <img class="jsq-sprite-img" src="${escapeHtml(spriteUrl)}" alt="${escapeHtml(cls.name)}" />
                      <div class="jsq-pedestal">
                        <div class="jsq-ped-top"></div>
                        <div class="jsq-ped-front">${prog.level}</div>
                      </div>
                    </div>
                    <div class="jsq-ped-name">${escapeHtml(cls.shortName)}</div>
                    <div class="jsq-ped-cls">${escapeHtml(cls.name)}</div>
                    <div class="jsq-ped-power">⚡ ${power}</div>
                    ${
                      hasAttention
                        ? `<div class="jsq-ped-hint">${canEvolve ? 'Evoluir!' : `${totalPts} pt${totalPts === 1 ? '' : 's'} pendente${totalPts === 1 ? '' : 's'}`}</div>`
                        : '<div class="jsq-ped-hint ok">Pronto</div>'
                    }
                  </button>

                  <label class="jsq-ped-ai-wrap">
                    <select
                      class="jsq-ai-select"
                      data-ai-hero="${escapeHtml(hid)}"
                      aria-label="Papel de IA para ${escapeHtml(cls.name)}"
                    >
                      ${roleOptionsHtml}
                    </select>
                  </label>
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

    this.overlay.querySelectorAll<HTMLButtonElement>('.jsq-ped-main[data-hero-id]').forEach((btn) => {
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
