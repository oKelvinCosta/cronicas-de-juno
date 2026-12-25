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
import { PORTRAIT_URLS } from '../render/assets.ts';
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
