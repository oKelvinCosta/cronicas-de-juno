import './prologueScreen.css';
import { PROLOGUE_SLIDES, type PrologueSlide } from '../data/dialogue.ts';
import { escapeHtml } from './sharedStyles.ts';

const TYPE_SPEED_MS = 20;

export interface PrologueScreenCallbacks {
  onComplete: () => void;
  onPlaySfx?: (kind: 'click' | 'blip') => void;
}

export class PrologueScreenUI {
  private cb: PrologueScreenCallbacks;
  private root: HTMLElement;
  private slides: PrologueSlide[] = PROLOGUE_SLIDES;
  private idx = 0;
  private chars = 0;
  private typeTimer: number | null = null;
  private visible = false;
  private keyBound = false;

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (!this.visible) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this.handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.goTo(this.idx - 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.finish();
    }
  };

  constructor(cb: PrologueScreenCallbacks) {
    this.cb = cb;
    this.root = document.createElement('div');
    this.root.id = 'prologueOverlay';
    this.root.className = 'jp-overlay hidden';
    this.root.setAttribute('role', 'dialog');
    this.root.setAttribute('aria-modal', 'true');
    this.root.setAttribute('aria-label', 'Prólogo — Ecos de Ymir');
    document.body.appendChild(this.root);
  }

  isVisible(): boolean {
    return this.visible;
  }

  show(): void {
    this.idx = 0;
    this.visible = true;
    this.root.classList.remove('hidden');
    if (!this.keyBound) {
      window.addEventListener('keydown', this.onKeyDown, true);
      this.keyBound = true;
    }
    this.preloadSlides();
    this.render();
  }

  hide(): void {
    this.visible = false;
    this.clearTimer();
    this.root.classList.add('hidden');
    if (this.keyBound) {
      window.removeEventListener('keydown', this.onKeyDown, true);
      this.keyBound = false;
    }
  }

  private preloadSlides(): void {
    for (const s of this.slides) {
      const img = new Image();
      img.src = s.imageUrl;
    }
  }

  private clearTimer(): void {
    if (this.typeTimer !== null) {
      window.clearInterval(this.typeTimer);
      this.typeTimer = null;
    }
  }

  private goTo(nextIdx: number): void {
    if (nextIdx < 0 || nextIdx >= this.slides.length) return;
    this.cb.onPlaySfx?.('click');
    this.idx = nextIdx;
    this.render();
  }

  private handleNext(): void {
    const slide = this.slides[this.idx];
    if (!slide) {
      this.finish();
      return;
    }
    if (this.chars < slide.text.length) {
      this.completeTyping();
      return;
    }
    if (this.idx < this.slides.length - 1) {
      this.goTo(this.idx + 1);
    } else {
      this.finish();
    }
  }

  private finish(): void {
    this.cb.onPlaySfx?.('click');
    this.hide();
    this.cb.onComplete();
  }

  private completeTyping(): void {
    this.clearTimer();
    const slide = this.slides[this.idx];
    if (!slide) return;
    this.chars = slide.text.length;
    const textEl = this.root.querySelector<HTMLElement>('#jpSlideText');
    if (textEl) textEl.textContent = slide.text;
  }

  private render(): void {
    this.clearTimer();
    const slide = this.slides[this.idx];
    if (!slide) return;

    this.root.style.setProperty('--jp-accent', slide.accent);
    const bgs = this.slides
      .map(
        (s, i) =>
          `<div class="jp-bg-layer ${i === this.idx ? 'active' : ''}" style="background-image:url('${s.imageUrl}')"></div>`
      )
      .join('');
    const dots = this.slides
      .map(
        (s, i) =>
          `<button type="button" class="jp-dot ${i === this.idx ? 'active' : ''}" data-slide="${i}" aria-label="Ir para ${escapeHtml(s.title)}"></button>`
      )
      .join('');

    const isLast = this.idx === this.slides.length - 1;
    this.root.innerHTML = `
      ${bgs}
      <div class="jp-scrim"></div>
      <div class="jp-top">
        <span class="jp-counter">${this.idx + 1} / ${this.slides.length}</span>
        <button id="jpSkipBtn" type="button" class="jp-skip">Pular</button>
      </div>
      <section class="jp-content">
        <span class="jp-eyebrow">${escapeHtml(slide.eyebrow)}</span>
        <h1 class="jp-title">${escapeHtml(slide.title)}</h1>
        <p class="jp-motto">${escapeHtml(slide.motto)}</p>
        <div id="jpTextBox" class="jp-text-box" role="button" tabindex="0" aria-label="Avançar texto">
          <p id="jpSlideText" class="jp-text"></p>
        </div>
        <div class="jp-controls">
          <div class="jp-dots" role="tablist" aria-label="Capítulos do prólogo">
            ${dots}
          </div>
          <div class="jp-btns">
            <button id="jpPrevBtn" type="button" class="jp-btn" ${this.idx === 0 ? 'disabled' : ''}>← Anterior</button>
            <button id="jpNextBtn" type="button" class="jp-btn primary">${isLast ? 'Começar Jornada →' : 'Próximo →'}</button>
          </div>
        </div>
      </section>
    `;

    this.root.querySelector<HTMLButtonElement>('#jpSkipBtn')?.addEventListener('click', () => this.finish());
    this.root.querySelector<HTMLButtonElement>('#jpPrevBtn')?.addEventListener('click', () => this.goTo(this.idx - 1));
    this.root.querySelector<HTMLButtonElement>('#jpNextBtn')?.addEventListener('click', () => this.handleNext());
    this.root.querySelector<HTMLElement>('#jpTextBox')?.addEventListener('click', () => this.handleNext());
    this.root.querySelectorAll<HTMLButtonElement>('.jp-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.slide);
        if (Number.isFinite(i)) this.goTo(i);
      });
    });

    this.chars = 0;
    const textEl = this.root.querySelector<HTMLElement>('#jpSlideText');
    this.typeTimer = window.setInterval(() => {
      if (!textEl) {
        this.clearTimer();
        return;
      }
      this.chars += 2;
      if (this.chars >= slide.text.length) {
        this.completeTyping();
      } else {
        textEl.textContent = slide.text.slice(0, this.chars);
        if (this.chars % 10 === 0) this.cb.onPlaySfx?.('blip');
      }
    }, TYPE_SPEED_MS);
  }
}
