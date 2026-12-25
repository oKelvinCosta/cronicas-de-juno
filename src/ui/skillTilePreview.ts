import type {
  Coord,
  GameState,
  KnockbackPreview,
  ResolvedSkill,
  SkillDef,
  SpriteId,
  StageDef,
  TileRef,
  Unit,
} from '../core/types.ts';
import {
  distM,
  getAffectedTiles,
  getEffectiveKnockback,
  getSkillTiles,
  hasLineOfSight,
  kbVec,
  predictKnockback,
} from '../core/rules.ts';
import { resolveSkill } from '../data/skills.ts';
import { SPRITE_URLS } from '../render/assets.ts';
import { type CameraState, isoProject, screenToTile } from '../render/iso.ts';
import { drawMarchingKnockback } from '../render/unitAnimator.ts';
import { isTouchMode } from '../platform/device.ts';

const STYLE_ID = 'juno-skill-preview-css';
const GRID_SIZE = 7;
const HERO_COORD: Coord = { x: 3, y: 3 };
const ABYSS_COORD: Coord = { x: 6, y: 3 };
const PILLAR_COORD: Coord = { x: 3, y: 5 };
const HIGH_STEP_COORDS: readonly Coord[] = [
  { x: 1, y: 3 },
  { x: 2, y: 3 },
];

const WIDGET_CSS = `
/* ── Crônicas de Juno: Skill Tile Preview Widget ──────────────────── */
.jsp-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border-radius: 12px;
  background: linear-gradient(155deg, rgba(22, 33, 52, 0.96), rgba(12, 18, 30, 0.98));
  border: 1.5px solid rgba(223, 195, 125, 0.62);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 244, 210, 0.14);
  color: #f8f5ec;
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
  box-sizing: border-box;
  width: 100%;
}

.jsp-root *,
.jsp-root *::before,
.jsp-root *::after {
  box-sizing: border-box;
}

.jsp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.jsp-title-wrap {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.jsp-icon {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.55);
  flex-shrink: 0;
}

.jsp-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 13.5px;
  font-weight: 700;
  color: #fff6db;
  letter-spacing: 0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.jsp-badges {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}

.jsp-badge {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.03em;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.45);
  background: rgba(15, 23, 42, 0.78);
  color: #e2e8f0;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.jsp-badge.cost {
  border-color: rgba(125, 211, 252, 0.6);
  color: #bae6fd;
}

.jsp-badge.ult {
  border-color: rgba(253, 224, 71, 0.8);
  background: rgba(133, 77, 14, 0.55);
  color: #fef08a;
}

.jsp-badge.passive {
  border-color: rgba(196, 181, 253, 0.65);
  background: rgba(76, 29, 149, 0.45);
  color: #ede9fe;
}

.jsp-canvas-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  min-height: 185px;
  max-height: 260px;
  border-radius: 9px;
  overflow: hidden;
  border: 1px solid rgba(223, 195, 125, 0.36);
  background: radial-gradient(circle at 30% 18%, rgba(56, 86, 126, 0.58), rgba(14, 21, 36, 0.96) 76%);
}

.jsp-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  touch-action: none;
}

.jsp-legend {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 10px;
  color: rgba(226, 232, 240, 0.84);
  padding: 0 2px;
}

.jsp-legend-items {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.jsp-leg {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}

.jsp-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  display: inline-block;
  border: 1px solid rgba(255, 255, 255, 0.55);
}

.jsp-dot.range { background: rgba(56, 189, 248, 0.72); border-color: #bae6fd; }
.jsp-dot.heal { background: rgba(74, 222, 128, 0.74); border-color: #bbf7d0; }
.jsp-dot.aoe { background: rgba(249, 115, 22, 0.78); border-color: #fed7aa; }
.jsp-dot.kb { background: rgba(239, 68, 68, 0.85); border-color: #fef08a; border-radius: 999px; }

.jsp-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 6px 8px;
  border-radius: 8px;
  background: rgba(11, 16, 28, 0.76);
  border: 1px solid rgba(223, 195, 125, 0.34);
}

.jsp-lvl-group {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.jsp-btn {
  appearance: none;
  min-inline-size: 48px;
  min-block-size: 28px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid rgba(158, 176, 201, 0.38);
  background: rgba(22, 32, 50, 0.9);
  color: #e2e8f0;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-variant-numeric: tabular-nums;
}

@media (prefers-reduced-motion: no-preference) {
  .jsp-btn {
    transition: border-color 0.14s ease, background 0.14s ease, transform 0.1s ease, filter 0.14s ease;
  }
}

@media (hover: hover) {
  .jsp-btn:hover {
    border-color: #fae3a2;
    filter: brightness(1.14);
  }
}

.jsp-btn:focus-visible {
  outline: 2px solid #fde047;
  outline-offset: 2px;
}

.jsp-btn[aria-pressed="true"] {
  background: linear-gradient(135deg, rgba(180, 122, 24, 0.96), rgba(112, 68, 14, 0.98));
  border-color: #fef08a;
  color: #fffbeb;
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.35), inset 0 1px 0 rgba(255, 251, 235, 0.28);
}

.jsp-sep {
  width: 1px;
  height: 20px;
  border-left: 1px solid rgba(223, 195, 125, 0.35);
}

.jsp-sim-btn {
  border-color: rgba(250, 204, 21, 0.72);
  background: linear-gradient(135deg, rgba(30, 82, 124, 0.95), rgba(18, 48, 82, 0.98));
  color: #fef3c7;
  padding: 4px 12px;
}

.jsp-sim-btn:active {
  transform: scale(0.97);
}

.jsp-summary-box {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px 9px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.7);
  border: 1px solid rgba(148, 163, 184, 0.28);
}

.jsp-metrics {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.jsp-metric {
  font-size: 10.5px;
  font-weight: 700;
  color: #cbd5e1;
  background: rgba(30, 41, 59, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.32);
  border-radius: 5px;
  padding: 1px 6px;
  font-variant-numeric: tabular-nums;
}

.jsp-metric strong {
  color: #fef08a;
}

.jsp-summary-text {
  font-size: 12px;
  font-weight: 700;
  color: #fde68a;
  line-height: 1.35;
}

.jsp-hover-hint {
  font-size: 10.5px;
  color: rgba(203, 213, 225, 0.88);
  line-height: 1.3;
}

@media (pointer: coarse) {
  .jsp-btn {
    min-block-size: 44px;
    min-inline-size: 48px;
    padding: 6px 12px;
  }
}

html.is-touch .jsp-btn {
  min-block-size: 44px;
  min-inline-size: 48px;
  padding: 6px 12px;
}

html.is-short .jsp-root {
  gap: 6px;
  padding: 8px;
}
html.is-short .jsp-canvas-wrap {
  min-height: 148px;
  max-height: 200px;
}
html.is-short .jsp-hover-hint {
  font-size: 11px;
}

@media (max-height: 500px) {
  .jsp-root {
    gap: 6px;
    padding: 8px;
  }
  .jsp-canvas-wrap {
    min-height: 148px;
    max-height: 200px;
  }
  .jsp-hover-hint {
    font-size: 11px;
  }
}

@media (forced-colors: active) {
  .jsp-btn[aria-pressed="true"] {
    outline: 2px solid Highlight;
    color: HighlightText;
    background: Highlight;
  }
  .jsp-sep {
    border-color: ButtonText;
  }
}
`;

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  size: number;
}

function injectStyles(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = WIDGET_CSS;
  document.head.appendChild(style);
}

function coordKey(x: number, y: number): string {
  return `${x},${y}`;
}

function aoeLabel(sk: ResolvedSkill): string {
  switch (sk.aoe) {
    case 'cross': return 'Cruz (5)';
    case 'cross2': return 'Cruz++ (13)';
    case 'global': return 'Global';
    default: return sk.selfCastOnly ? 'Próprio' : '1 Tile';
  }
}

function rangeLabel(sk: ResolvedSkill): string {
  if (sk.isPassive) return 'Passiva';
  if (sk.selfCastOnly || (sk.minRange === 0 && sk.maxRange === 0)) return 'Próprio';
  if (sk.minRange === sk.maxRange) return `${sk.minRange}`;
  return `${sk.minRange}–${sk.maxRange}`;
}

const SPRITE_IMAGE_CACHE = new Map<SpriteId, HTMLImageElement>();
let PILLAR_IMAGE_CACHE: HTMLImageElement | null = null;

function getCachedSpriteImage(spriteId: SpriteId, onLoad: () => void): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;
  let img = SPRITE_IMAGE_CACHE.get(spriteId);
  if (!img) {
    img = new Image();
    img.src = SPRITE_URLS[spriteId] ?? SPRITE_URLS.knight;
    SPRITE_IMAGE_CACHE.set(spriteId, img);
  }
  if (!img.complete) {
    img.addEventListener('load', onLoad, { once: true });
  }
  return img;
}

function getCachedPillarImage(onLoad: () => void): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;
  if (!PILLAR_IMAGE_CACHE) {
    PILLAR_IMAGE_CACHE = new Image();
    PILLAR_IMAGE_CACHE.src = './assets/props/pillar.webp';
  }
  if (!PILLAR_IMAGE_CACHE.complete) {
    PILLAR_IMAGE_CACHE.addEventListener('load', onLoad, { once: true });
  }
  return PILLAR_IMAGE_CACHE;
}

export class SkillTilePreviewWidget {
  private container: HTMLElement;
  private rootEl!: HTMLElement;
  private headerTitleEl!: HTMLElement;
  private headerIconEl!: HTMLElement;
  private headerBadgesEl!: HTMLElement;
  private canvasWrapEl!: HTMLElement;
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private levelBtns: HTMLButtonElement[] = [];
  private simBtn!: HTMLButtonElement;
  private metricsEl!: HTMLElement;
  private summaryEl!: HTMLElement;
  private hintEl!: HTMLElement;
  private legRangeDotEl!: HTMLElement;
  private legRangeLblEl!: HTMLElement;
  private legAoeDotEl!: HTMLElement;
  private legAoeLblEl!: HTMLElement;

  private skill: SkillDef | null = null;
  private level: 1 | 2 | 3 = 1;
  private heroSpriteId: SpriteId = 'knight';
  private resolved: ResolvedSkill | null = null;
  private dummyCoord: Coord = { x: 5, y: 3 };
  private simState: GameState | null = null;
  private validTiles: TileRef[] = [];
  private validSet = new Set<string>();
  private hoverTile: Coord | null = null;
  private hoverBlockedLoS = false;
  private hoverOutOfRange = false;

  private width = 340;
  private height = 212;
  private dpr = 1;
  private cam: CameraState = {
    zoom: 1,
    panX: 0,
    panY: 16,
    rotation: 0,
    tileW: 40,
    tileH: 20,
    elevH: 11,
  };

  private rafId: number | null = null;
  private lastTs = 0;
  private simTime = 0;
  private pulseRemaining = 0;
  private pulseDuration = 0.95;
  private sparks: SparkParticle[] = [];
  private resizeObserver: ResizeObserver | null = null;
  private onWindowResize = () => this.resizeCanvas();
  private onAssetReady = () => {
    if (!this.destroyed) this.drawFrame();
  };
  private destroyed = false;

  private heroImg: HTMLImageElement | null = null;
  private harpyImg: HTMLImageElement | null = null;
  private pillarImg: HTMLImageElement | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
    injectStyles();
    this.buildDom();
    this.heroImg = getCachedSpriteImage(this.heroSpriteId, this.onAssetReady);
    this.harpyImg = getCachedSpriteImage('harpy-wind', this.onAssetReady);
    this.pillarImg = getCachedPillarImage(this.onAssetReady);
    this.bindEvents();
    this.resizeCanvas();
  }

  private buildDom(): void {
    this.container.innerHTML = '';

    const root = document.createElement('div');
    root.className = 'jsp-root';
    root.innerHTML = `
      <div class="jsp-header">
        <div class="jsp-title-wrap">
          <span class="jsp-icon" aria-hidden="true">✦</span>
          <h4 class="jsp-title">Preview Tático</h4>
        </div>
        <div class="jsp-badges"></div>
      </div>

      <div class="jsp-canvas-wrap">
        <canvas class="jsp-canvas" aria-label="Mini-tabuleiro isométrico 7 por 7 de alcance da habilidade"></canvas>
      </div>

      <div class="jsp-legend">
        <div class="jsp-legend-items">
          <span class="jsp-leg"><span class="jsp-dot range"></span><span class="jsp-leg-range">Alcance</span></span>
          <span class="jsp-leg"><span class="jsp-dot aoe"></span><span class="jsp-leg-aoe">Impacto / AoE</span></span>
          <span class="jsp-leg"><span class="jsp-dot kb"></span><span>KB / Colisão / Ring-Out</span></span>
        </div>
        <span>7×7 • ↑ Terreno Alto</span>
      </div>

      <div class="jsp-controls" role="toolbar" focusgroup="toolbar wrap" aria-label="Controles de preview da habilidade">
        <div class="jsp-lvl-group" role="group" aria-label="Nível da habilidade">
          <button type="button" class="jsp-btn" data-level="1" aria-pressed="true">Nvl 1</button>
          <button type="button" class="jsp-btn" data-level="2" aria-pressed="false">Nvl 2</button>
          <button type="button" class="jsp-btn" data-level="3" aria-pressed="false">Nvl 3</button>
        </div>
        <button type="button" class="jsp-btn jsp-sim-btn">▶ Simular</button>
      </div>

      <div class="jsp-summary-box" role="status" aria-live="polite">
        <div class="jsp-metrics"></div>
        <div class="jsp-summary-text">Selecione uma habilidade para visualizar alcance e impacto.</div>
        <div class="jsp-hover-hint">${isTouchMode() ? 'Toque nos tiles do 7×7 para testar alcance, AoE, Pilar e Abismo.' : 'Passe o mouse nos tiles do 7×7 para testar alcance, AoE, Pilar e Abismo.'}</div>
      </div>
    `;

    this.container.appendChild(root);
    this.rootEl = root;
    this.headerIconEl = root.querySelector('.jsp-icon') as HTMLElement;
    this.headerTitleEl = root.querySelector('.jsp-title') as HTMLElement;
    this.headerBadgesEl = root.querySelector('.jsp-badges') as HTMLElement;
    this.canvasWrapEl = root.querySelector('.jsp-canvas-wrap') as HTMLElement;
    this.canvas = root.querySelector('.jsp-canvas') as HTMLCanvasElement;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D unavailable');
    this.ctx = ctx;

    this.levelBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-level]'));
    this.simBtn = root.querySelector('.jsp-sim-btn') as HTMLButtonElement;
    this.metricsEl = root.querySelector('.jsp-metrics') as HTMLElement;
    this.summaryEl = root.querySelector('.jsp-summary-text') as HTMLElement;
    this.hintEl = root.querySelector('.jsp-hover-hint') as HTMLElement;
    this.legRangeDotEl = root.querySelector('.jsp-dot.range') as HTMLElement;
    this.legRangeLblEl = root.querySelector('.jsp-leg-range') as HTMLElement;
    this.legAoeDotEl = root.querySelector('.jsp-dot.aoe') as HTMLElement;
    this.legAoeLblEl = root.querySelector('.jsp-leg-aoe') as HTMLElement;
  }

  private bindEvents(): void {
    this.levelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = Number(btn.dataset.level) as 1 | 2 | 3;
        if (lvl === 1 || lvl === 2 || lvl === 3) {
          this.setLevel(lvl);
        }
      });
    });

    // Fallback keyboard roving/arrow navigation across toolbar controls when focusgroup is absent
    const toolbar = this.rootEl.querySelector('[role="toolbar"]') as HTMLElement | null;
    if (toolbar && !('focusGroup' in HTMLElement.prototype)) {
      const items = [...this.levelBtns, this.simBtn];
      items.forEach((b, i) => {
        b.tabIndex = i === 0 ? 0 : -1;
      });
      toolbar.addEventListener('focusin', (e) => {
        const target = e.target as HTMLButtonElement;
        if (items.includes(target)) {
          items.forEach((b) => {
            b.tabIndex = b === target ? 0 : -1;
          });
        }
      });
      toolbar.addEventListener('keydown', (e) => {
        const curIdx = items.indexOf(document.activeElement as HTMLButtonElement);
        if (curIdx < 0) return;
        const rtl = getComputedStyle(toolbar).direction === 'rtl';
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (curIdx + (rtl ? -1 : 1) + items.length) % items.length;
        else if (e.key === 'ArrowLeft') nextIdx = (curIdx + (rtl ? 1 : -1) + items.length) % items.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = items.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          items[nextIdx].focus();
        }
      });
    }

    this.simBtn.addEventListener('click', () => {
      this.playPulse();
    });

    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.addEventListener('click', this.handleCanvasClick);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resizeCanvas());
      this.resizeObserver.observe(this.canvasWrapEl);
    }
    window.addEventListener('resize', this.onWindowResize);
  }

  private handlePointerMove = (e: PointerEvent): void => {
    const rect = this.canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hit = screenToTile(mx, my, GRID_SIZE, this.cam, this.width, this.height, (x, y) => this.getSimElev(x, y));

    const prev = this.hoverTile;
    const sameTile = (!prev && !hit) || (prev && hit && prev.x === hit.x && prev.y === hit.y);
    if (sameTile) return;

    if (!hit) {
      this.hoverTile = null;
      this.hoverBlockedLoS = false;
      this.hoverOutOfRange = false;
      this.updateHoverHint();
      this.drawFrame();
      return;
    }

    this.hoverTile = hit;
    const isValid = this.validSet.has(coordKey(hit.x, hit.y));
    this.hoverBlockedLoS = false;
    this.hoverOutOfRange = false;

    if (!isValid && this.resolved && this.simState) {
      const d = distM(HERO_COORD.x, HERO_COORD.y, hit.x, hit.y);
      const inRange = d >= this.resolved.minRange && d <= this.resolved.maxRange;
      if (inRange && (this.resolved.requiresLoS || this.resolved.requiresLine)) {
        if (this.resolved.requiresLoS && !hasLineOfSight(this.simState, HERO_COORD, hit)) {
          this.hoverBlockedLoS = true;
        } else if (this.resolved.requiresLine && (hit.x === HERO_COORD.x || hit.y === HERO_COORD.y)) {
          // Only mark blocked if the pillar actually sits strictly between hero and hovered tile
          const minX = Math.min(HERO_COORD.x, hit.x);
          const maxX = Math.max(HERO_COORD.x, hit.x);
          const minY = Math.min(HERO_COORD.y, hit.y);
          const maxY = Math.max(HERO_COORD.y, hit.y);
          const pillarBetween =
            (hit.y === HERO_COORD.y && PILLAR_COORD.y === HERO_COORD.y && PILLAR_COORD.x > minX && PILLAR_COORD.x < maxX) ||
            (hit.x === HERO_COORD.x && PILLAR_COORD.x === HERO_COORD.x && PILLAR_COORD.y > minY && PILLAR_COORD.y < maxY);
          this.hoverBlockedLoS = pillarBetween;
        }
      }
      if (!this.hoverBlockedLoS) {
        this.hoverOutOfRange = true;
      }
    }

    this.updateHoverHint();
    this.drawFrame();
  };

  private handlePointerLeave = (): void => {
    if (this.hoverTile === null && !this.hoverBlockedLoS && !this.hoverOutOfRange) return;
    this.hoverTile = null;
    this.hoverBlockedLoS = false;
    this.hoverOutOfRange = false;
    this.updateHoverHint();
    this.drawFrame();
  };

  private handleCanvasClick = (e: MouseEvent): void => {
    const rect = this.canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hit = screenToTile(mx, my, GRID_SIZE, this.cam, this.width, this.height, (x, y) => this.getSimElev(x, y));
    if (hit && this.validSet.has(coordKey(hit.x, hit.y))) {
      this.hoverTile = hit;
      this.updateHoverHint();
      this.playPulse();
    }
  };

  private resizeCanvas(): void {
    if (this.destroyed) return;
    const rect = this.canvasWrapEl.getBoundingClientRect();
    const w = Math.max(220, Math.floor(rect.width || 340));
    const h = Math.max(150, Math.floor(rect.height || 212));
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.floor(w * this.dpr);
    this.canvas.height = Math.floor(h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const fitW = w / (GRID_SIZE * 1.15);
    const fitH = (h * 0.88) / (GRID_SIZE * 0.65);
    this.cam.tileW = Math.max(24, Math.min(54, Math.floor(Math.min(fitW, fitH))));
    this.cam.tileH = Math.floor(this.cam.tileW / 2);
    this.cam.elevH = Math.max(6, Math.floor(this.cam.tileH * 0.56));
    this.cam.panX = 0;
    this.cam.panY = Math.round(h * 0.04);

    this.drawFrame();
  }

  public setSkill(skill: SkillDef, initialLevel: 1 | 2 | 3 | number = 1, heroSpriteId?: SpriteId): void {
    if (this.destroyed) return;
    this.skill = skill;
    const clamped = Math.max(1, Math.min(3, Math.floor(initialLevel || 1))) as 1 | 2 | 3;
    this.level = clamped;
    if (heroSpriteId && heroSpriteId !== this.heroSpriteId) {
      this.heroSpriteId = heroSpriteId;
      this.heroImg = getCachedSpriteImage(heroSpriteId, this.onAssetReady);
    }
    this.hoverTile = null;
    this.hoverBlockedLoS = false;
    this.hoverOutOfRange = false;
    this.pulseRemaining = 0;
    this.sparks = [];
    this.stopLoop();
    this.rebuildSimulation();
    this.syncUi();
    this.drawFrame();
  }

  private setLevel(lvl: 1 | 2 | 3): void {
    if (this.level === lvl) return;
    this.level = lvl;
    this.rebuildSimulation();
    this.syncUi();
    this.playPulse();
  }

  public playPulse(): void {
    if (this.destroyed) return;
    this.pulseRemaining = this.pulseDuration;
    this.sparks = [];
    const target = this.getActivePreviewTarget();
    if (this.resolved) {
      const tiles = this.getPreviewAffectedTiles(target);
      const col = this.isSupportSkill(this.resolved) ? '#6ee7b7' : this.resolved.color || '#fb923c';
      for (const t of tiles) {
        const elev = Math.max(0, this.getSimElev(t.x, t.y));
        const pt = isoProject(t.x, t.y, elev, GRID_SIZE, this.cam, this.width, this.height);
        for (let i = 0; i < 4; i++) {
          const ang = (Math.PI * 2 * i) / 4 + Math.random() * 0.9;
          const spd = 22 + Math.random() * 44;
          this.sparks.push({
            x: pt.sx,
            y: pt.sy - 4,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd * 0.65 - 18,
            life: 0.55 + Math.random() * 0.25,
            max: 0.75,
            color: col,
            size: 2.0 + Math.random() * 1.6,
          });
        }
      }
    }
    this.drawFrame();
    this.ensureLoop();
  }

  public destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.stopLoop();
    this.heroImg?.removeEventListener('load', this.onAssetReady);
    this.harpyImg?.removeEventListener('load', this.onAssetReady);
    this.pillarImg?.removeEventListener('load', this.onAssetReady);
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    window.removeEventListener('resize', this.onWindowResize);
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.removeEventListener('click', this.handleCanvasClick);
    this.container.innerHTML = '';
  }

  private getSimElev(x: number, y: number): number {
    if (x < 0 || y < 0 || x >= GRID_SIZE || y >= GRID_SIZE) return -1;
    if (x === ABYSS_COORD.x && y === ABYSS_COORD.y) return -1;
    if (HIGH_STEP_COORDS.some((c) => c.x === x && c.y === y)) return 2;
    return 0;
  }

  private isSupportSkill(sk: ResolvedSkill): boolean {
    return sk.kind === 'heal' || sk.kind === 'buff' || sk.kind === 'transform' || sk.isPassive;
  }

  private rebuildSimulation(): void {
    if (!this.skill) return;
    this.resolved = resolveSkill(this.skill, this.level);
    // Keep dummy reachable at Lv1 (4,3 for strictly melee range-1 skills; 5,3 for range >= 2 so Abyss 6,3 shows Ring-Out!)
    const lv1 = this.skill.levels[0];
    this.dummyCoord = lv1.maxRange <= 1 ? { x: 4, y: 3 } : { x: 5, y: 3 };

    const elevMap: number[][] = [];
    for (let y = 0; y < GRID_SIZE; y++) {
      const row: number[] = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        row.push(this.getSimElev(x, y));
      }
      elevMap.push(row);
    }

    const stage: StageDef = {
      id: 'skill-preview-7x7',
      number: 0,
      name: 'Simulação 7×7',
      subtitle: 'Preview Tático',
      theme: 'morning',
      turnLimit: 10,
      gridSize: GRID_SIZE,
      elevMap,
      waterTiles: [],
      stairs: [],
      bridges: [],
      walls: [],
      vines: [],
      waterfallEdges: [],
      props: {
        [coordKey(PILLAR_COORD.x, PILLAR_COORD.y)]: 'pillar',
      },
      spawns: [],
    };

    const hero = this.makeSimUnit('sim-hero', 'Herói de Juno', 'hero', this.heroSpriteId, HERO_COORD, 'E', false);
    const dummy = this.makeSimUnit('sim-dummy', 'Harpia Alvo', 'enemy', 'harpy-wind', this.dummyCoord, 'W', true);

    this.simState = {
      stage,
      gridSize: GRID_SIZE,
      elevMap,
      props: { ...stage.props },
      units: [hero, dummy],
      turnOrder: [hero.id, dummy.id],
      activeIdx: 0,
      turnNumber: 1,
      fallKills: 0,
      collisionDamageTotal: 0,
      barrelExplosions: 0,
      fury: 100,
      ultimatesUsed: 0,
      backstabsCount: 0,
      xpEarnedThisBattle: {},
      levelsGainedThisBattle: {},
      undoStack: [],
      pendingLoot: { gold: 0, equipment: [], cards: [] },
      ended: false,
      winner: null,
    };

    if (this.resolved.isPassive) {
      this.validTiles = [{ x: HERO_COORD.x, y: HERO_COORD.y }];
    } else {
      this.validTiles = getSkillTiles(this.simState, hero, this.resolved);
    }
    this.validSet = new Set(this.validTiles.map((t) => coordKey(t.x, t.y)));
  }

  private makeSimUnit(
    id: string,
    name: string,
    team: 'hero' | 'enemy',
    sprite: SpriteId,
    at: Coord,
    facing: 'E' | 'W',
    flying: boolean
  ): Unit {
    return {
      id,
      name,
      lvl: 1,
      xp: 0,
      team,
      role: team === 'hero' ? 'Simulação' : 'Alvo',
      emblem: team === 'hero' ? '🛡' : '🪶',
      emblemBg: team === 'hero' ? '#0369a1' : '#7e22ce',
      sprite,
      x: at.x,
      y: at.y,
      facing,
      hp: 100,
      maxHp: 100,
      pa: 3,
      maxPa: 3,
      pm: 4,
      maxPm: 4,
      spd: 14,
      jump: 2,
      flying,
      skills: [],
      equippedPassives: [],
      skillLevels: {},
      atk: 16,
      matk: 16,
      rangedAtk: 16,
      def: 8,
      mdef: 8,
      alive: true,
      falling: false,
      statuses: { burn: 0, vulnerable: 0, shield: 0, bonusPm: 0 },
    };
  }

  private getDefaultPreviewTarget(): Coord {
    if (!this.resolved) return this.dummyCoord;
    if (this.resolved.isPassive || this.resolved.selfCastOnly) return HERO_COORD;
    if (this.resolved.kind === 'heal' || this.resolved.kind === 'buff') {
      if (this.validSet.has(coordKey(HERO_COORD.x, HERO_COORD.y))) return HERO_COORD;
    }
    if (this.resolved.kind === 'leap' || this.resolved.kind === 'summon') {
      if (this.validSet.has(coordKey(2, 3))) return { x: 2, y: 3 };
    }
    if (this.validSet.has(coordKey(this.dummyCoord.x, this.dummyCoord.y))) {
      return this.dummyCoord;
    }
    if (this.validTiles.length > 0) {
      let best = this.validTiles[0];
      let bestD = distM(best.x, best.y, this.dummyCoord.x, this.dummyCoord.y);
      for (const t of this.validTiles) {
        const d = distM(t.x, t.y, this.dummyCoord.x, this.dummyCoord.y);
        if (d < bestD) {
          best = t;
          bestD = d;
        }
      }
      return { x: best.x, y: best.y };
    }
    return HERO_COORD;
  }

  private getActivePreviewTarget(): Coord {
    if (this.hoverTile && this.validSet.has(coordKey(this.hoverTile.x, this.hoverTile.y))) {
      return this.hoverTile;
    }
    return this.getDefaultPreviewTarget();
  }

  private getPreviewAffectedTiles(target: Coord): TileRef[] {
    if (!this.resolved || !this.simState) return [];
    if (this.resolved.isPassive && this.skill) {
      const spec = this.skill.levels[this.level - 1];
      if (!this.skill.selfCastOnly && (spec.auraHeal || spec.auraShield)) {
        const out: TileRef[] = [];
        for (let y = 0; y < GRID_SIZE; y++) {
          for (let x = 0; x < GRID_SIZE; x++) {
            if (this.getSimElev(x, y) >= 0 && distM(HERO_COORD.x, HERO_COORD.y, x, y) <= 2) {
              out.push({ x, y });
            }
          }
        }
        return out;
      }
      return [{ x: HERO_COORD.x, y: HERO_COORD.y }];
    }
    return getAffectedTiles(this.simState, this.resolved, target);
  }

  private computePreviewKnockbacks(target: Coord, affected: TileRef[]): KnockbackPreview[] {
    if (!this.resolved || !this.simState || this.resolved.isPassive) return [];
    const hero = this.simState.units[0];
    const effectiveKb = getEffectiveKnockback(hero, this.resolved);
    const pullAmt = this.resolved.pull ?? 0;
    if (effectiveKb <= 0 && pullAmt <= 0) return [];

    const fromCoord: TileRef =
      this.resolved.kind === 'dash'
        ? {
            x: target.x - kbVec(HERO_COORD.x, HERO_COORD.y, target.x, target.y).x,
            y: target.y - kbVec(HERO_COORD.x, HERO_COORD.y, target.x, target.y).y,
          }
        : { x: HERO_COORD.x, y: HERO_COORD.y };

    const out: KnockbackPreview[] = [];
    const dummy = this.simState.units[1];
    const inAffected = affected.some((t) => t.x === dummy.x && t.y === dummy.y);
    const hitByGlobal =
      this.resolved.aoe === 'global' && distM(HERO_COORD.x, HERO_COORD.y, dummy.x, dummy.y) <= 2;

    if (inAffected || hitByGlobal) {
      if (effectiveKb > 0) {
        out.push(predictKnockback(this.simState, fromCoord, dummy, effectiveKb, hero));
      } else if (pullAmt > 0) {
        out.push(predictKnockback(this.simState, fromCoord, dummy, pullAmt, hero, true));
      }
    } else if (
      !this.isSupportSkill(this.resolved) &&
      this.resolved.kind !== 'leap' &&
      !(target.x === HERO_COORD.x && target.y === HERO_COORD.y) &&
      !(target.x === PILLAR_COORD.x && target.y === PILLAR_COORD.y)
    ) {
      // Simulate knocking back a hypothetical enemy standing on the hovered valid tile (e.g. (3,4) into Pillar (3,5)!)
      const phantom = this.makeSimUnit('sim-phantom', 'Alvo Simulado', 'enemy', 'harpy-wind', target, 'W', true);
      out.push(predictKnockback(this.simState, fromCoord, phantom, effectiveKb, hero));
    }

    return out;
  }

  private syncUi(): void {
    const sk = this.resolved;
    const def = this.skill;
    if (!sk || !def) return;

    this.headerIconEl.textContent = sk.icon;
    this.headerTitleEl.textContent = sk.name;
    this.headerIconEl.style.borderColor = sk.color;

    const badges: string[] = [];
    if (sk.isPassive) {
      badges.push(`<span class="jsp-badge passive">Passiva</span>`);
    } else if (sk.isUltimate) {
      badges.push(`<span class="jsp-badge ult">Suprema</span>`);
    } else {
      badges.push(`<span class="jsp-badge cost">${sk.pa} PA</span>`);
    }
    if (sk.kind === 'leap') badges.push(`<span class="jsp-badge">Salto (Δ≤2)</span>`);
    else if (sk.requiresLine) badges.push(`<span class="jsp-badge">Linha Reta</span>`);
    else if (sk.arcShot) badges.push(`<span class="jsp-badge">Tiro em Arco</span>`);
    else if (sk.requiresLoS) badges.push(`<span class="jsp-badge">Requer LoS</span>`);
    this.headerBadgesEl.innerHTML = badges.join('');

    this.levelBtns.forEach((btn) => {
      const lvl = Number(btn.dataset.level);
      const lockedUlt = Boolean(sk.isUltimate && lvl > 1);
      btn.disabled = lockedUlt;
      btn.setAttribute('aria-pressed', lvl === this.level ? 'true' : 'false');
    });

    const support = this.isSupportSkill(sk);
    this.legRangeDotEl.className = `jsp-dot ${support ? 'heal' : 'range'}`;
    this.legRangeLblEl.textContent = support ? 'Alcance / Aura' : 'Alcance';
    this.legAoeDotEl.className = `jsp-dot ${support ? 'heal' : 'aoe'}`;
    this.legAoeLblEl.textContent = support ? 'Cura / Buff' : 'Impacto / AoE';

    const metricParts: string[] = [];
    if (sk.isPassive) {
      const spec = def.levels[this.level - 1];
      const hasAura = !def.selfCastOnly && Boolean(spec?.auraHeal || spec?.auraShield);
      metricParts.push(`<span class="jsp-metric">Efeito: <strong>${hasAura ? 'Aura (2 tiles)' : 'Pessoal'}</strong></span>`);
    } else if (sk.selfCastOnly) {
      metricParts.push(`<span class="jsp-metric">Alvo: <strong>Próprio</strong></span>`);
      if (sk.aoe && sk.aoe !== 'single') {
        metricParts.push(`<span class="jsp-metric">AoE: <strong>${aoeLabel(sk)}</strong></span>`);
      }
    } else {
      metricParts.push(`<span class="jsp-metric">Alcance: <strong>${rangeLabel(sk)}</strong></span>`);
      metricParts.push(`<span class="jsp-metric">AoE: <strong>${aoeLabel(sk)}</strong></span>`);
    }
    if (sk.kb && sk.kb > 0 && !sk.summary.includes('KB')) {
      metricParts.push(`<span class="jsp-metric">Empurrão: <strong>KB ${sk.kb}</strong></span>`);
    }
    if (sk.pull && sk.pull > 0 && !sk.summary.includes('Pux')) {
      metricParts.push(`<span class="jsp-metric">Puxão: <strong>${sk.pull} tile${sk.pull > 1 ? 's' : ''}</strong></span>`);
    }
    this.metricsEl.innerHTML = metricParts.join('');
    this.metricsEl.style.display = metricParts.length > 0 ? '' : 'none';
    this.summaryEl.textContent = `Nvl ${this.level}: ${sk.summary}`;

    this.updateHoverHint();
  }

  private updateHoverHint(): void {
    if (!this.resolved) return;
    if (this.hoverBlockedLoS && this.hoverTile) {
      this.hintEl.textContent = `🧱 (${this.hoverTile.x},${this.hoverTile.y}) bloqueado pelo Pilar de Pedra (${PILLAR_COORD.x},${PILLAR_COORD.y}).`;
      return;
    }
    if (this.hoverTile && this.hoverTile.x === PILLAR_COORD.x && this.hoverTile.y === PILLAR_COORD.y) {
      this.hintEl.textContent = `🧱 Pilar de Pedra (${PILLAR_COORD.x},${PILLAR_COORD.y}) — bloqueia LoS e causa COLISÃO!`;
      return;
    }
    if (this.hoverOutOfRange && this.hoverTile) {
      this.hintEl.textContent = `✕ (${this.hoverTile.x},${this.hoverTile.y}) fora do alcance válido (${rangeLabel(this.resolved)}).`;
      return;
    }

    const target = this.getActivePreviewTarget();
    const affected = this.getPreviewAffectedTiles(target);
    const kbs = this.computePreviewKnockbacks(target, affected);
    const ro = kbs.find((k) => k.outcome === 'ringout');
    const col = kbs.find((k) => k.outcome === 'collision-prop' || k.outcome === 'collision-unit');
    const isHighStep = HIGH_STEP_COORDS.some((c) => c.x === target.x && c.y === target.y);

    if (ro) {
      this.hintEl.textContent = `💀 RING-OUT! Empurra até o Abismo (${ABYSS_COORD.x},${ABYSS_COORD.y}) — queda fatal imediata!`;
    } else if (col) {
      this.hintEl.textContent = `💥 COLISÃO! Alvo bate contra o obstáculo em (${col.to.x},${col.to.y}) e sofre dano extra!`;
    } else if (isHighStep && this.hoverTile) {
      this.hintEl.textContent = `▲ Degrau Elevado (${target.x},${target.y}) • Elev +2 garante bônus de terreno alto!`;
    } else if (this.hoverTile) {
      this.hintEl.textContent = isTouchMode()
        ? `Alvo em (${target.x},${target.y}) • Toque no tile ou em "▶ Simular" para animar o impacto.`
        : `Alvo em (${target.x},${target.y}) • Clique no tile ou em "▶ Simular" para animar o impacto.`;
    } else if (this.resolved && !this.resolved.kb && this.resolved.maxRange <= 1) {
      this.hintEl.textContent = isTouchMode()
        ? `Alvo adjacente em (${target.x},${target.y}) • Toque em "▶ Simular" para animar o golpe.`
        : `Alvo adjacente em (${target.x},${target.y}) • Clique em "▶ Simular" para animar o golpe.`;
    } else {
      this.hintEl.textContent = isTouchMode()
        ? `Alvo padrão: (${target.x},${target.y}) • Toque em (${PILLAR_COORD.x},${PILLAR_COORD.y - 1}) ou (${ABYSS_COORD.x - 1},${ABYSS_COORD.y}) para testar Colisão/Abismo.`
        : `Alvo padrão: (${target.x},${target.y}) • Passe o mouse em (${PILLAR_COORD.x},${PILLAR_COORD.y - 1}) ou (${ABYSS_COORD.x - 1},${ABYSS_COORD.y}) para testar Colisão/Abismo.`;
    }
  }

  private hasActiveEffects(): boolean {
    return this.pulseRemaining > 0 || this.sparks.length > 0;
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastTs = 0;
  }

  private ensureLoop(): void {
    if (this.destroyed || this.rafId !== null || !this.hasActiveEffects()) return;
    this.lastTs = 0;
    const step = (ts: number) => {
      if (this.destroyed) {
        this.rafId = null;
        return;
      }
      const rawDt = this.lastTs ? Math.min(0.05, (ts - this.lastTs) / 1000) : 0.016;
      this.lastTs = ts;

      this.simTime += rawDt;
      if (this.pulseRemaining > 0) {
        this.pulseRemaining = Math.max(0, this.pulseRemaining - rawDt);
      }
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const sp = this.sparks[i];
        sp.life -= rawDt;
        sp.x += sp.vx * rawDt;
        sp.y += sp.vy * rawDt;
        sp.vy += 68 * rawDt;
        if (sp.life <= 0) this.sparks.splice(i, 1);
      }

      if (this.width > 0 && this.height > 0 && this.canvas.offsetParent !== null) {
        this.drawFrame();
      }

      if (this.hasActiveEffects()) {
        this.rafId = requestAnimationFrame(step);
      } else {
        this.rafId = null;
        this.lastTs = 0;
      }
    };
    this.rafId = requestAnimationFrame(step);
  }

  private drawDiamond(sx: number, sy: number, tw: number, th: number, fill: string, stroke?: string, lw = 1.2): void {
    const ctx = this.ctx;
    const hw = tw / 2;
    const hh = th / 2;
    ctx.beginPath();
    ctx.moveTo(sx, sy - hh);
    ctx.lineTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx - hw, sy);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }

  private drawTerrainTile(x: number, y: number, elev: number): void {
    const ctx = this.ctx;
    const p = isoProject(x, y, Math.max(0, elev), GRID_SIZE, this.cam, this.width, this.height);
    const { sx, sy, tw, th, eh } = p;
    const hw = tw / 2;
    const hh = th / 2;

    if (elev < 0) {
      // Abyss chasm tile at (6,3) — gradient drawn beneath cliff walls, crisp outline & label rendered cleanly
      const abyssGrad = ctx.createRadialGradient(sx, sy + 4, 2, sx, sy + 4, tw * 0.62);
      abyssGrad.addColorStop(0, 'rgba(6, 12, 24, 0.94)');
      abyssGrad.addColorStop(0.75, 'rgba(15, 28, 52, 0.72)');
      abyssGrad.addColorStop(1, 'rgba(30, 58, 92, 0)');
      ctx.fillStyle = abyssGrad;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 4, tw * 0.56, th * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    const depth = (elev + 1.5) * eh;
    // Sunlit left face (warm top-left solar light)
    ctx.beginPath();
    ctx.moveTo(sx - hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + depth);
    ctx.lineTo(sx - hw, sy + depth);
    ctx.closePath();
    ctx.fillStyle = elev >= 2 ? '#cbb78d' : '#b7a47e';
    ctx.fill();
    ctx.strokeStyle = 'rgba(42, 34, 28, 0.42)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Cool blue-slate shadowed right face
    ctx.beginPath();
    ctx.moveTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + depth);
    ctx.lineTo(sx + hw, sy + depth);
    ctx.closePath();
    ctx.fillStyle = elev >= 2 ? '#606d86' : '#505c74';
    ctx.fill();
    ctx.stroke();

    // Top diamond
    const checker = (x + y) % 2 === 0;
    const topColor =
      elev >= 2
        ? checker ? '#ebe0c4' : '#dfd2b1'
        : checker ? '#cbd3a6' : '#bec796';
    this.drawDiamond(sx, sy, tw, th, topColor, 'rgba(62, 50, 38, 0.36)', 0.9);

    if (elev >= 2) {
      // Sunlit rim bevel & elevation badge
      ctx.strokeStyle = 'rgba(255, 248, 220, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sx - hw + 1, sy);
      ctx.lineTo(sx, sy - hh + 1);
      ctx.stroke();

      ctx.font = '800 8px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(54, 42, 24, 0.72)';
      ctx.fillText('▲+2', sx, sy + 3);
    }
  }

  private drawPillar(x: number, y: number): void {
    const ctx = this.ctx;
    const p = isoProject(x, y, Math.max(0, this.getSimElev(x, y)), GRID_SIZE, this.cam, this.width, this.height);
    const { sx, sy, tw, th } = p;

    // Contact shadow
    ctx.save();
    ctx.fillStyle = 'rgba(18, 24, 40, 0.42)';
    ctx.beginPath();
    ctx.ellipse(sx + 3, sy + 2, tw * 0.28, th * 0.24, 0.15, 0, Math.PI * 2);
    ctx.fill();

    if (this.pillarImg && this.pillarImg.complete && this.pillarImg.naturalWidth > 0) {
      const h = tw * 1.48;
      const w = h * 0.68;
      ctx.drawImage(this.pillarImg, sx - w / 2, sy - h * 0.9 + th * 0.15, w, h);
      ctx.restore();
      return;
    }

    // Crisp vector HD-2D marble pillar fallback
    const pw = tw * 0.38;
    const ph = tw * 0.92;
    const grad = ctx.createLinearGradient(sx - pw / 2, sy - ph, sx + pw / 2, sy);
    grad.addColorStop(0, '#f3ebd4');
    grad.addColorStop(0.55, '#cfc3a6');
    grad.addColorStop(1, '#798199');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#3b332b';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(sx - pw / 2, sy - ph, pw, ph, 3);
    ctx.fill();
    ctx.stroke();

    // Capital crown
    ctx.fillStyle = '#fae6b1';
    ctx.beginPath();
    ctx.roundRect(sx - pw * 0.65, sy - ph - 3, pw * 1.3, 6, 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawHero(x: number, y: number): void {
    const ctx = this.ctx;
    const elev = Math.max(0, this.getSimElev(x, y));
    const p = isoProject(x, y, elev, GRID_SIZE, this.cam, this.width, this.height);
    const { sx, sy, tw, th } = p;
    const pulse = 0.5 + Math.sin(this.simTime * 4.2) * 0.5;

    ctx.save();
    // Blue-gold aura ring under hero
    const spot = ctx.createRadialGradient(sx, sy, 2, sx, sy, tw * 0.58);
    spot.addColorStop(0, `rgba(56, 189, 248, ${0.38 + pulse * 0.16})`);
    spot.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.ellipse(sx, sy + 1, tw * 0.52, th * 0.46, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(sx, sy + 1, tw * 0.36, th * 0.32, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Facing East (+x => down-right iso vector) indicator dot/arrow
    const fx = sx + tw * 0.31;
    const fy = sy + th * 0.31;
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(fx + 5, fy + 2);
    ctx.lineTo(fx - 2, fy - 3);
    ctx.lineTo(fx - 3, fy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const bob = Math.sin(this.simTime * 3.1) * 1.4;
    if (this.heroImg && this.heroImg.complete && this.heroImg.naturalWidth > 0) {
      const sz = tw * 1.08;
      ctx.drawImage(this.heroImg, sx - sz / 2, sy - sz * 0.86 + th * 0.14 + bob, sz, sz);
    } else {
      // Crisp blue-gold vector hero token fallback
      const r = tw * 0.24;
      const gy = sy - r * 1.35 + bob;
      ctx.fillStyle = '#1d4ed8';
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(sx, gy - r * 1.25);
      ctx.lineTo(sx + r, gy + r * 0.75);
      ctx.lineTo(sx - r, gy + r * 0.75);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(sx, gy - r * 1.05, r * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawDummy(x: number, y: number, shakeOffset: number, flashAlpha: number): void {
    const ctx = this.ctx;
    const elev = Math.max(0, this.getSimElev(x, y));
    const p = isoProject(x, y, elev, GRID_SIZE, this.cam, this.width, this.height);
    const sx = p.sx + shakeOffset;
    const { sy, tw, th } = p;

    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(22, 26, 40, 0.30)';
    ctx.beginPath();
    ctx.ellipse(p.sx + 2, sy + 2, tw * 0.24, th * 0.22, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Target ring
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.78)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(p.sx, sy + 1, tw * 0.34, th * 0.3, 0, 0, Math.PI * 2);
    ctx.stroke();

    const hoverLift = 7;
    const bob = Math.sin(this.simTime * 5.2) * 3.2;
    if (this.harpyImg && this.harpyImg.complete && this.harpyImg.naturalWidth > 0) {
      const sz = tw * 1.1;
      ctx.save();
      ctx.translate(sx, sy - hoverLift + bob + th * 0.14);
      // Harpy faces West (left) toward Hero
      ctx.scale(-1, 1);
      ctx.drawImage(this.harpyImg, -sz / 2, -sz * 0.86, sz, sz);
      ctx.restore();
    } else {
      const r = tw * 0.24;
      const gy = sy - r * 1.5 - hoverLift + bob;
      ctx.fillStyle = '#9333ea';
      ctx.strokeStyle = '#fda4af';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(sx, gy, r * 0.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    if (flashAlpha > 0.02) {
      ctx.fillStyle = `rgba(255, 251, 235, ${flashAlpha})`;
      ctx.beginPath();
      ctx.arc(sx, sy - tw * 0.44, tw * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    // Small target label pill positioned clearly above/beside the dummy, away from Hero at (3,3)
    const heroP = isoProject(
      HERO_COORD.x,
      HERO_COORD.y,
      Math.max(0, this.getSimElev(HERO_COORD.x, HERO_COORD.y)),
      GRID_SIZE,
      this.cam,
      this.width,
      this.height
    );
    ctx.font = '800 8.5px Inter, sans-serif';
    ctx.textAlign = 'center';
    const lbl = 'Harpia Alvo';
    const lw = ctx.measureText(lbl).width + 10;
    const lh = 14;
    const minClearCenterX = heroP.sx + tw * 0.54 + lw / 2;
    const tagX = Math.min(this.width - lw / 2 - 6, Math.max(p.sx + tw * 0.24, minClearCenterX));
    const tagTop = Math.max(6, sy - tw * 1.16 - hoverLift + bob - lh);
    ctx.fillStyle = 'rgba(28, 16, 28, 0.90)';
    ctx.strokeStyle = 'rgba(253, 164, 175, 0.80)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(tagX - lw / 2, tagTop, lw, lh, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe4e6';
    ctx.fillText(lbl, tagX, tagTop + 10);
    ctx.restore();
  }

  private drawFrame(): void {
    if (this.destroyed) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle HD-2D warm top-left sun glow
    const sun = ctx.createRadialGradient(this.width * 0.16, this.height * 0.1, 4, this.width * 0.16, this.height * 0.1, this.width * 0.75);
    sun.addColorStop(0, 'rgba(255, 232, 168, 0.18)');
    sun.addColorStop(1, 'rgba(255, 232, 168, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, this.width, this.height);

    const sk = this.resolved;
    const support = sk ? this.isSupportSkill(sk) : false;
    const target = this.getActivePreviewTarget();
    const affected = sk ? this.getPreviewAffectedTiles(target) : [];
    const affectedSet = new Set(affected.map((t) => coordKey(t.x, t.y)));
    const kbs = sk ? this.computePreviewKnockbacks(target, affected) : [];
    const pulseWave = Math.sin(this.simTime * 5.2);

    // Pass 0: Abyss chasms drawn beneath cliff walls
    this.drawTerrainTile(ABYSS_COORD.x, ABYSS_COORD.y, -1);

    // Pass 1: 7x7 Isometric tiles + range & AoE highlights (back-to-front)
    for (let sum = 0; sum <= (GRID_SIZE - 1) * 2; sum++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const y = sum - x;
        if (y < 0 || y >= GRID_SIZE) continue;
        const elev = this.getSimElev(x, y);
        if (elev < 0) continue;
        this.drawTerrainTile(x, y, elev);
        if (!sk) continue;

        const p = isoProject(x, y, elev, GRID_SIZE, this.cam, this.width, this.height);
        const k = coordKey(x, y);
        const inValid = this.validSet.has(k);
        const inAffected = affectedSet.has(k);

        if (inValid) {
          this.drawDiamond(
            p.sx,
            p.sy,
            p.tw * 0.86,
            p.th * 0.86,
            support ? 'rgba(74, 222, 128, 0.30)' : 'rgba(56, 189, 248, 0.32)',
            support ? 'rgba(187, 247, 208, 0.92)' : 'rgba(186, 230, 253, 0.92)',
            1.4
          );
        }

        if (inAffected) {
          const sc = 0.88 + pulseWave * 0.03;
          this.drawDiamond(
            p.sx,
            p.sy,
            p.tw * sc,
            p.th * sc,
            support ? 'rgba(52, 211, 153, 0.44)' : 'rgba(249, 115, 22, 0.44)',
            support ? '#a7f3d0' : '#fef08a',
            2.0
          );
        }

        if (this.hoverTile && this.hoverTile.x === x && this.hoverTile.y === y) {
          this.drawDiamond(
            p.sx,
            p.sy,
            p.tw * 0.92,
            p.th * 0.92,
            inValid ? 'rgba(255, 251, 235, 0.34)' : 'rgba(248, 113, 113, 0.22)',
            inValid ? '#ffffff' : 'rgba(252, 165, 165, 0.88)',
            2.0
          );
        }
      }
    }

    // Pass 1b: Abyss rim outline + label drawn cleanly after blocks so adjacent walls never occlude it
    {
      const ap = isoProject(ABYSS_COORD.x, ABYSS_COORD.y, -1, GRID_SIZE, this.cam, this.width, this.height);
      const pulse = 0.5 + Math.sin(this.simTime * 4.5) * 0.5;
      ctx.save();
      ctx.setLineDash([4, 3]);
      this.drawDiamond(
        ap.sx,
        ap.sy,
        ap.tw * 0.84,
        ap.th * 0.84,
        'rgba(15, 23, 42, 0.32)',
        `rgba(248, 113, 113, ${0.65 + pulse * 0.3})`,
        1.5
      );
      ctx.setLineDash([]);
      ctx.font = '800 8.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(10, 14, 24, 0.9)';
      ctx.lineWidth = 2.5;
      ctx.strokeText('ABISMO', ap.sx, ap.sy + 4);
      ctx.fillStyle = '#fecaca';
      ctx.fillText('ABISMO', ap.sx, ap.sy + 4);
      ctx.restore();
    }

    // Impact pulse animation state from playPulse()
    const pulseProg = this.pulseRemaining > 0 ? 1 - this.pulseRemaining / this.pulseDuration : 0;
    const hitDummy = affectedSet.has(coordKey(this.dummyCoord.x, this.dummyCoord.y));
    const dummyShake =
      hitDummy && pulseProg > 0.25 && pulseProg < 0.72 ? Math.sin(pulseProg * 58) * 3.5 * (1 - pulseProg) : 0;
    const dummyFlash =
      hitDummy && pulseProg > 0.22 && pulseProg < 0.48 ? Math.sin(((pulseProg - 0.22) / 0.26) * Math.PI) * 0.72 : 0;

    // Pass 2: Pillar, Hero, Dummy in painter's back-to-front order
    for (let sum = 0; sum <= (GRID_SIZE - 1) * 2; sum++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const y = sum - x;
        if (y < 0 || y >= GRID_SIZE) continue;
        if (x === PILLAR_COORD.x && y === PILLAR_COORD.y) this.drawPillar(x, y);
        if (x === HERO_COORD.x && y === HERO_COORD.y) this.drawHero(x, y);
        if (x === this.dummyCoord.x && y === this.dummyCoord.y) {
          this.drawDummy(x, y, dummyShake, dummyFlash);
        }
      }
    }

    // Pass 3: Line-of-Sight blocked ray indicator when hovering behind the pillar
    if (this.hoverBlockedLoS && this.hoverTile) {
      const hp = isoProject(HERO_COORD.x, HERO_COORD.y, Math.max(0, this.getSimElev(HERO_COORD.x, HERO_COORD.y)), GRID_SIZE, this.cam, this.width, this.height);
      const pp = isoProject(PILLAR_COORD.x, PILLAR_COORD.y, 0, GRID_SIZE, this.cam, this.width, this.height);
      const tp = isoProject(this.hoverTile.x, this.hoverTile.y, Math.max(0, this.getSimElev(this.hoverTile.x, this.hoverTile.y)), GRID_SIZE, this.cam, this.width, this.height);
      ctx.save();
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(hp.sx, hp.sy - 8);
      ctx.lineTo(pp.sx, pp.sy - 14);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.beginPath();
      ctx.moveTo(pp.sx, pp.sy - 14);
      ctx.lineTo(tp.sx, tp.sy - 6);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '800 9.5px Inter, sans-serif';
      ctx.textAlign = 'center';
      const lbl = 'BLOQUEADO!';
      const lw = ctx.measureText(lbl).width + 10;
      ctx.fillStyle = 'rgba(36, 14, 18, 0.92)';
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(pp.sx - lw / 2, pp.sy - pp.tw * 1.15, lw, 16, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fecaca';
      ctx.fillText(lbl, pp.sx, pp.sy - pp.tw * 1.15 + 11.2);
      ctx.restore();
    }

    // Pass 4: Curved Knockback arrows (KB 1 / KB 2 / COLISÃO! / RING-OUT!)
    const zoomScale = Math.max(0.58, this.cam.tileW / 54);
    for (const kb of kbs) {
      const e1 = Math.max(0, this.getSimElev(kb.from.x, kb.from.y));
      const p1 = isoProject(kb.from.x, kb.from.y, e1, GRID_SIZE, this.cam, this.width, this.height);
      const p2 =
        kb.destElev < 0
          ? isoProject(kb.to.x, kb.to.y, Math.max(0, e1 - 1), GRID_SIZE, this.cam, this.width, this.height)
          : isoProject(kb.to.x, kb.to.y, Math.max(0, kb.destElev), GRID_SIZE, this.cam, this.width, this.height);

      const isPull = Boolean(sk?.pull && sk.pull > 0 && (!sk.kb || sk.kb <= 0));
      const effKb = sk ? getEffectiveKnockback(this.simState!.units[0], sk) : 1;
      const pullAmt = sk?.pull ?? 0;
      const lbl =
        kb.outcome === 'ringout'
          ? 'RING-OUT!'
          : kb.outcome === 'collision-prop' || kb.outcome === 'collision-unit'
          ? 'COLISÃO!'
          : isPull
          ? `PUXÃO ${pullAmt}`
          : kb.outcome === 'fall-drop'
          ? `KB ${effKb} • ↓`
          : `KB ${effKb}`;

      drawMarchingKnockback(
        ctx,
        { sx: p1.sx, sy: p1.sy - 6 },
        { sx: p2.sx, sy: p2.sy - 6 },
        kb.outcome,
        lbl,
        this.simTime,
        zoomScale
      );
    }

    // Pass 5: Animated simulation pulse waves & projectile/ray (playPulse)
    if (this.pulseRemaining > 0 && sk) {
      this.drawSimulationPulse(pulseProg, sk, target, affected, support);
    }

    // Pass 6: Spark particles
    if (this.sparks.length > 0) {
      ctx.save();
      for (const sp of this.sparks) {
        ctx.globalAlpha = Math.max(0, sp.life / sp.max);
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawSimulationPulse(
    prog: number,
    sk: ResolvedSkill,
    target: Coord,
    affected: TileRef[],
    support: boolean
  ): void {
    const ctx = this.ctx;
    const hp = isoProject(HERO_COORD.x, HERO_COORD.y, 0, GRID_SIZE, this.cam, this.width, this.height);
    const tp = isoProject(target.x, target.y, Math.max(0, this.getSimElev(target.x, target.y)), GRID_SIZE, this.cam, this.width, this.height);
    const color = support ? '#6ee7b7' : sk.color || '#fde047';

    ctx.save();
    // Phase 1: Traveling ray/arc from Hero (3,3) to target if target !== hero
    if ((target.x !== HERO_COORD.x || target.y !== HERO_COORD.y) && prog < 0.42) {
      const t = Math.min(1, prog / 0.32);
      const lift = sk.arcShot ? Math.sin(t * Math.PI) * 38 : 0;
      const px = hp.sx + (tp.sx - hp.sx) * t;
      const py = hp.sy - 10 + (tp.sy - hp.sy) * t - lift;

      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.85 * (1 - prog / 0.42);
      ctx.beginPath();
      ctx.moveTo(hp.sx, hp.sy - 10);
      if (sk.arcShot) {
        ctx.quadraticCurveTo((hp.sx + tp.sx) / 2, Math.min(hp.sy, tp.sy) - 44, px, py);
      } else {
        ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Phase 2: Expanding concentric shockwave ripples across all affected tiles
    const waveProg = Math.max(0, Math.min(1, (prog - 0.14) / 0.86));
    if (waveProg > 0) {
      const alpha = (1 - waveProg) * 0.9;
      for (const t of affected) {
        const elev = Math.max(0, this.getSimElev(t.x, t.y));
        const p = isoProject(t.x, t.y, elev, GRID_SIZE, this.cam, this.width, this.height);
        const rX = p.tw * (0.18 + waveProg * 0.44);
        const rY = p.th * (0.18 + waveProg * 0.44);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.4 * (1 - waveProg * 0.5);
        ctx.beginPath();
        ctx.ellipse(p.sx, p.sy, rX, rY, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}
