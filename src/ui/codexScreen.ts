import './codexScreen.css';
import type { SaveData } from '../core/types.ts';
import {
  CODEX_CHARACTERS,
  FACTION_META,
  PROLOGUE_SLIDES,
  type CodexCharacterEntry,
} from '../data/dialogue.ts';
import { PORTRAIT_URLS } from '../render/assets.ts';
import { escapeHtml } from './sharedStyles.ts';

export interface CodexScreenCallbacks {
  onReplayPrologue: () => void;
  onPlaySfx?: (kind: 'click') => void;
}

type CodexTab = 'factions' | 'characters';

export class CodexScreenUI {
  private cb: CodexScreenCallbacks;
  private root: HTMLElement;
  private visible = false;
  private activeTab: CodexTab = 'factions';
  private save: SaveData | null = null;
  private keyBound = false;

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (!this.visible) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      this.hide();
    }
  };

  constructor(cb: CodexScreenCallbacks) {
    this.cb = cb;
    this.root = document.createElement('div');
    this.root.id = 'codexOverlay';
    this.root.className = 'jcx-backdrop hidden';
    this.root.setAttribute('role', 'dialog');
    this.root.setAttribute('aria-modal', 'true');
    this.root.setAttribute('aria-label', 'Crônicas — Ecos de Ymir');
    this.root.addEventListener('click', (e) => {
      if (e.target === this.root) this.hide();
    });
    document.body.appendChild(this.root);
  }

  isVisible(): boolean {
    return this.visible;
  }

  show(save: SaveData, initialTab: CodexTab = 'factions'): void {
    this.save = save;
    this.activeTab = initialTab;
    this.visible = true;
    this.root.classList.remove('hidden');
    if (!this.keyBound) {
      window.addEventListener('keydown', this.onKeyDown, true);
      this.keyBound = true;
    }
    this.render();
  }

  hide(): void {
    this.visible = false;
    this.root.classList.add('hidden');
    if (this.keyBound) {
      window.removeEventListener('keydown', this.onKeyDown, true);
      this.keyBound = false;
    }
  }

  private isRevealed(entry: CodexCharacterEntry): boolean {
    if (!entry.revealStageId || !this.save) return true;
    return (
      this.save.unlockedStages.includes(entry.revealStageId) ||
      this.save.completedStages.includes(entry.revealStageId) ||
      Boolean(this.save.seenIntros?.includes(entry.revealStageId))
    );
  }

  private renderCharCards(entries: CodexCharacterEntry[]): string {
    return entries
      .map((entry) => {
        const revealed = this.isRevealed(entry);
        const fMeta = FACTION_META[entry.faction];
        const portrait = PORTRAIT_URLS[entry.sprite] ?? `./assets/portraits/${entry.sprite}.webp`;
        if (!revealed) {
          return `
            <article class="jcx-char-card locked" style="--jcx-accent:${fMeta.color}">
              <img class="jcx-char-portrait" src="${portrait}" alt="Desconhecido" loading="lazy" />
              <div class="jcx-char-meta">
                <div class="jcx-char-top">
                  <span class="jcx-char-name">???</span>
                  <span class="jcx-char-badge">${escapeHtml(fMeta.label)}</span>
                </div>
                <span class="jcx-char-role">Ainda não encontrado</span>
                <p class="jcx-char-bio">Avance na campanha para revelar este registro.</p>
              </div>
            </article>
          `;
        }
        return `
          <article class="jcx-char-card" style="--jcx-accent:${fMeta.color}">
            <img class="jcx-char-portrait" src="${portrait}" alt="${escapeHtml(entry.name)}" loading="lazy" />
            <div class="jcx-char-meta">
              <div class="jcx-char-top">
                <span class="jcx-char-name">${escapeHtml(entry.name)}</span>
                <span class="jcx-char-badge">${escapeHtml(fMeta.label)}</span>
              </div>
              <span class="jcx-char-role">${escapeHtml(entry.role)}</span>
              <p class="jcx-char-bio">${escapeHtml(entry.bio)}</p>
            </div>
          </article>
        `;
      })
      .join('');
  }

  private render(): void {
    const endingsCount = new Set([
      ...(this.save?.unlockedEndings ?? []),
      ...(this.save?.demoEnding ? [this.save.demoEnding] : []),
    ]).size;

    const choicesHtml = (() => {
      const items: Array<{ label: string; value: string; accent: string }> = [];
      const mc = this.save?.moralChoices;
      if (mc?.esgoto4 === 'absorb') {
        items.push({ label: 'Ato I · Fase 4 (Fragmento)', value: 'Absorver por Completo (+6% dano)', accent: '#f97316' });
      } else if (mc?.esgoto4 === 'share') {
        items.push({ label: 'Ato I · Fase 4 (Fragmento)', value: 'Conter e Repartir (+12 Escudo T1)', accent: '#38bdf8' });
      }
      if (mc?.esgoto6 === 'leak') {
        items.push({ label: 'Ato I · Fase 6 (Prova de Varek)', value: 'Vazar a Prova (+20 Fúria inicial)', accent: '#fb923c' });
      } else if (mc?.esgoto6 === 'hold') {
        items.push({ label: 'Ato I · Fase 6 (Prova de Varek)', value: 'Guardar a Prova (+18 Escudo T1)', accent: '#60a5fa' });
      }
      if (this.save?.demoEnding === 'pillars') {
        items.push({ label: 'Final da Demo', value: 'Final A — Os Novos Pilares', accent: '#38bdf8' });
      } else if (this.save?.demoEnding === 'chains') {
        items.push({ label: 'Final da Demo', value: 'Final B — A Queda das Correntes', accent: '#fb923c' });
      }
      if (items.length === 0) return '';
      return `
        <div style="margin-bottom:14px">
          <h4 class="jcx-section-label">Escolhas da Jornada</h4>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${items
              .map(
                (it) => `
                  <div style="flex:1 1 210px;padding:8px 11px;border-radius:10px;background:rgba(15,23,42,.72);border:1px solid ${it.accent}66">
                    <div style="font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8">${escapeHtml(it.label)}</div>
                    <div style="font-size:12.5px;font-weight:700;color:${it.accent};margin-top:2px">${escapeHtml(it.value)}</div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      `;
    })();

    const bodyHtml =
      this.activeTab === 'factions'
        ? `
          ${choicesHtml}
          <div class="jcx-factions-grid">
            ${PROLOGUE_SLIDES.map(
              (s) => `
                <article class="jcx-faction-card" style="--jcx-accent:${s.accent}">
                  <img class="jcx-faction-img" src="${s.imageUrl}" alt="${escapeHtml(s.title)}" loading="lazy" />
                  <div class="jcx-faction-body">
                    <span class="jcx-faction-eyebrow">${escapeHtml(s.eyebrow)}</span>
                    <h3 class="jcx-faction-name">${escapeHtml(s.title)}</h3>
                    <p class="jcx-faction-motto">${escapeHtml(s.motto)}</p>
                    <p class="jcx-faction-text">${escapeHtml(s.text)}</p>
                  </div>
                </article>
              `
            ).join('')}
          </div>
        `
        : `
          <div>
            <h4 class="jcx-section-label">Esquadrão Principal</h4>
            <div class="jcx-chars-grid">
              ${this.renderCharCards(CODEX_CHARACTERS.filter((c) => c.group === 'hero'))}
            </div>
          </div>
          <div>
            <h4 class="jcx-section-label">Guardiões, Facções &amp; Chefes</h4>
            <div class="jcx-chars-grid">
              ${this.renderCharCards(CODEX_CHARACTERS.filter((c) => c.group === 'npc'))}
            </div>
          </div>
        `;

    this.root.innerHTML = `
      <div class="jcx-card">
        <header class="jcx-head">
          <div class="jcx-title-wrap">
            <h2 class="jcx-title">📖 Crônicas — Ecos de Ymir</h2>
            <span class="jcx-sub">Registros dos 3 impérios, heróis e adversários</span>
          </div>
          <button id="jcxCloseBtn" type="button" class="jcx-close" aria-label="Fechar Crônicas">×</button>
        </header>

        <nav class="jcx-tabs" aria-label="Abas das Crônicas">
          <button type="button" class="jcx-tab ${this.activeTab === 'factions' ? 'active' : ''}" data-tab="factions">Impérios &amp; Facções</button>
          <button type="button" class="jcx-tab ${this.activeTab === 'characters' ? 'active' : ''}" data-tab="characters">Elenco &amp; Chefes</button>
          <span class="jcx-endings-pill" title="Finais da demo desbloqueados">★ Finais ${endingsCount}/2</span>
        </nav>

        <div class="jcx-body juno-scroll">
          ${bodyHtml}
        </div>

        <footer class="jcx-foot">
          <button id="jcxReplayBtn" type="button" class="jcx-foot-btn">🎬 Rever Prólogo</button>
          <button id="jcxOkBtn" type="button" class="jcx-foot-btn">Fechar</button>
        </footer>
      </div>
    `;

    this.root.querySelector<HTMLButtonElement>('#jcxCloseBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.hide();
    });
    this.root.querySelector<HTMLButtonElement>('#jcxOkBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.hide();
    });
    this.root.querySelector<HTMLButtonElement>('#jcxReplayBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.hide();
      this.cb.onReplayPrologue();
    });
    this.root.querySelectorAll<HTMLButtonElement>('.jcx-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.tab as CodexTab | undefined;
        if (t && t !== this.activeTab) {
          this.cb.onPlaySfx?.('click');
          this.activeTab = t;
          this.render();
        }
      });
    });
  }
}
