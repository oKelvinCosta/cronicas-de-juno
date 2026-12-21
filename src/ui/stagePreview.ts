import type { DeploymentEntry, HeroProgress, StageDef, TileRef } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import { resolveStageTile, tileKey } from '../core/customStages.ts';
import { PORTRAIT_URLS, SPRITE_URLS } from '../render/assets.ts';

export interface StagePreviewCallbacks {
  onBackToMap: () => void;
  onPlayBattle: (deployment: DeploymentEntry[]) => void;
  onDeploymentChanged?: (deployment: DeploymentEntry[]) => void;
  onSelectHeroChanged?: (heroId: string | null) => void;
  onToast?: (msg: string) => void;
  onPlaySfx?: (kind: 'click' | 'equip' | 'undo') => void;
}

const STYLE_ID = 'juno-stage-preview-css';
const OVERLAY_ID = 'stagePreviewOverlay';

function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getHeroRosterIds(heroes: Record<string, HeroProgress>): string[] {
  const keys = Object.keys(heroes);
  const preferred = ['h1', 'h2', 'h3'];
  return [
    ...preferred.filter((k) => keys.includes(k)),
    ...keys.filter((k) => !preferred.includes(k)),
  ];
}

function sameTileRef(a: TileRef, b: TileRef): boolean {
  if (a.x !== b.x || a.y !== b.y) return false;
  if (a.layerId && b.layerId) return a.layerId === b.layerId;
  return true;
}

const STAGE_PREVIEW_CSS = `
/* ── Crônicas de Juno: Tela 5 — Preview da Fase & Respawn ────────────── */
#${OVERLAY_ID} {
  position: fixed;
  inset: 0;
  z-index: 44;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px 16px 14px;
  color: #f8f5ec;
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
}
#${OVERLAY_ID}.hidden {
  display: none !important;
}
#${OVERLAY_ID} * {
  box-sizing: border-box;
}
#${OVERLAY_ID} :where(button):focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}

/* Top Bar */
.jsp-top {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 9px 14px;
  border-radius: 14px;
  background: linear-gradient(145deg, rgba(22, 33, 54, 0.92), rgba(11, 17, 30, 0.95));
  border: 1.5px solid rgba(229, 201, 132, 0.76);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.jsp-top-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  min-width: 0;
}
.jsp-back-btn {
  height: 36px;
  padding: 0 13px;
  border-radius: 10px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(16, 24, 42, 0.92);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.12s, border-color 0.12s, transform 0.12s;
}
.jsp-back-btn:hover {
  border-color: #fef08a;
  filter: brightness(1.14);
  transform: translateX(-2px);
}
.jsp-stage-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.jsp-stage-kicker {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #bae6fd;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.jsp-stage-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 19px;
  font-weight: 700;
  color: #fae3a2;
  line-height: 1.15;
}
.jsp-top-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.jsp-counter {
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  background: rgba(14, 22, 38, 0.9);
  border: 1px solid rgba(125, 211, 252, 0.55);
  color: #e0f2fe;
}
.jsp-counter.full {
  border-color: rgba(52, 211, 153, 0.75);
  color: #a7f3d0;
  background: rgba(6, 78, 59, 0.35);
}
.jsp-counter.empty {
  border-color: rgba(251, 191, 36, 0.65);
  color: #fde68a;
}
.jsp-tool-btn {
  height: 34px;
  padding: 0 13px;
  border-radius: 9px;
  border: 1px solid rgba(223, 195, 125, 0.56);
  background: rgba(20, 30, 50, 0.92);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: filter 0.12s, border-color 0.12s, transform 0.1s;
}
.jsp-tool-btn:hover:not(:disabled) {
  border-color: #fef08a;
  filter: brightness(1.14);
  transform: translateY(-1px);
}
.jsp-tool-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.jsp-tool-btn.auto {
  border-color: rgba(56, 189, 248, 0.68);
  background: linear-gradient(145deg, rgba(14, 72, 112, 0.88), rgba(14, 34, 58, 0.95));
  color: #e0f2fe;
}

/* Bottom Dock */
.jsp-dock-wrap {
  pointer-events: none;
  display: flex;
  justify-content: center;
}
.jsp-dock {
  pointer-events: auto;
  max-width: 1180px;
  width: 100%;
  padding: 10px 14px;
  border-radius: 16px;
  background: linear-gradient(145deg, rgba(22, 33, 54, 0.93), rgba(11, 17, 30, 0.96));
  border: 1.5px solid rgba(229, 201, 132, 0.78);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.64), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.jsp-dock-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 11px;
  color: #cbd5e1;
}
.jsp-dock-head strong {
  color: #fde68a;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 10.5px;
}
.jsp-dock-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.jsp-heroes {
  display: flex;
  align-items: stretch;
  gap: 10px;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: thin;
  scrollbar-color: rgba(223, 195, 125, 0.5) rgba(11, 17, 30, 0.6);
}
.jsp-hero-card {
  position: relative;
  min-width: 240px;
  max-width: 290px;
  flex: 1 0 240px;
  padding: 8px 10px;
  border-radius: 12px;
  background: linear-gradient(155deg, rgba(28, 41, 64, 0.9), rgba(14, 21, 36, 0.96));
  border: 1.5px solid rgba(223, 195, 125, 0.44);
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: grab;
  transition: transform 0.14s, border-color 0.14s, box-shadow 0.14s, opacity 0.14s;
}
.jsp-hero-card:hover {
  border-color: rgba(250, 227, 162, 0.85);
  transform: translateY(-2px);
}
.jsp-hero-card.placed {
  border-color: rgba(56, 189, 248, 0.72);
  background: linear-gradient(155deg, rgba(22, 48, 72, 0.92), rgba(12, 22, 38, 0.96));
}
.jsp-hero-card.selected {
  border-color: #fde047;
  background: linear-gradient(155deg, rgba(96, 68, 22, 0.58), rgba(20, 30, 48, 0.96));
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.36);
}
.jsp-hero-card.dragging {
  opacity: 0.58;
  cursor: grabbing;
}
.jsp-card-visual {
  position: relative;
  width: 56px;
  height: 56px;
  flex-shrink: 0;
}
.jsp-portrait {
  width: 52px;
  height: 52px;
  border-radius: 9px;
  object-fit: cover;
  border: 1.5px solid var(--cls-accent, #dfc37d);
  background: #141e30;
  display: block;
}
.jsp-sprite {
  position: absolute;
  right: -5px;
  bottom: -4px;
  width: 30px;
  height: 30px;
  object-fit: contain;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.85));
  pointer-events: none;
}
.jsp-card-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  text-align: left;
}
.jsp-card-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.jsp-card-name {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 13.5px;
  font-weight: 700;
  color: #fae3a2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsp-card-lvl {
  font-size: 10px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(12, 18, 32, 0.92);
  border: 1px solid rgba(223, 195, 125, 0.48);
  color: #fde68a;
  flex-shrink: 0;
}
.jsp-role-badge {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(16, 24, 42, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.35);
  color: var(--cls-accent, #bae6fd);
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsp-status-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-top: 1px;
}
.jsp-status-pill {
  font-size: 10px;
  font-weight: 800;
  color: #9eb0c9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.jsp-hero-card.placed .jsp-status-pill {
  color: #7dd3fc;
}
.jsp-hero-card.selected .jsp-status-pill {
  color: #fef08a;
}
.jsp-remove-btn {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  border: 1px solid rgba(248, 113, 113, 0.65);
  background: rgba(127, 29, 29, 0.72);
  color: #fee2e2;
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: filter 0.12s, transform 0.1s;
}
.jsp-remove-btn:hover {
  filter: brightness(1.2);
  transform: scale(1.08);
}

.jsp-play-btn {
  height: 54px;
  min-width: 172px;
  padding: 0 22px;
  border-radius: 12px;
  border: 1px solid #fef3c7;
  background: linear-gradient(110deg, #fae094 0%, #e2a732 45%, #fff5c8 55%, #bd7d14 100%);
  background-size: 220% 100%;
  color: #17141d;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: 0 8px 24px rgba(245, 158, 11, 0.44);
  transition: filter 0.12s, transform 0.12s;
}
.jsp-play-btn:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}
.jsp-play-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
  filter: grayscale(0.75);
  box-shadow: none;
  background: rgba(51, 65, 85, 0.85);
  border-color: rgba(148, 163, 184, 0.45);
  color: #cbd5e1;
}

@media (max-width: 820px) {
  #${OVERLAY_ID} { padding: 8px 10px 10px; }
  .jsp-dock-body { flex-direction: column; align-items: stretch; }
  .jsp-play-btn { width: 100%; height: 44px; }
}
`;

export class StagePreviewUI {
  private cb: StagePreviewCallbacks;
  private overlay: HTMLElement;
  private visible = false;
  private engine: TacticalEngine | null = null;
  private stage: StageDef | null = null;
  private maxDeploy = 3;
  private deployTiles: TileRef[] = [];
  private deployment: DeploymentEntry[] = [];
  private lastDeployment: DeploymentEntry[] = [];
  private selectedHeroId: string | null = null;
  private draggedHeroId: string | null = null;
  private keyBound = false;

  private readonly onWindowKeyDown = (e: KeyboardEvent): void => {
    if (!this.visible) return;
    if (document.querySelector('.jc-help-backdrop, dialog[open]')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.cb.onPlaySfx?.('click');
      this.cb.onBackToMap();
    }
  };

  constructor(cb: StagePreviewCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.overlay = this.buildOverlay();
    document.body.appendChild(this.overlay);
  }

  private ensureStyles(): void {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = STAGE_PREVIEW_CSS;
    document.head.appendChild(style);
  }

  private buildOverlay(): HTMLElement {
    const existing = document.getElementById(OVERLAY_ID);
    if (existing) existing.remove();
    const root = document.createElement('div');
    root.id = OVERLAY_ID;
    root.className = 'hidden';
    return root;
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

  private resolveStageDeployTiles(engine: TacticalEngine, stage: StageDef): TileRef[] {
    const source: TileRef[] =
      Array.isArray(stage.deployTiles) && stage.deployTiles.length > 0
        ? stage.deployTiles
        : stage.spawns
            .filter((s) => s.team === 'hero')
            .map((s) => ({ x: s.x, y: s.y, layerId: s.layerId }));

    const out: TileRef[] = [];
    const seen = new Set<string>();
    for (const dt of source) {
      const resolved = resolveStageTile(stage, dt.x, dt.y, dt.layerId, engine.state.elevMap);
      if (!resolved || resolved.blocked) continue;
      const lid = resolved.layerId || undefined;
      const k = tileKey(resolved.x, resolved.y, lid);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(lid ? { x: resolved.x, y: resolved.y, layerId: lid } : { x: resolved.x, y: resolved.y });
    }
    return out;
  }

  private findDeployTile(tile: TileRef): TileRef | null {
    return this.deployTiles.find((dt) => sameTileRef(dt, tile)) ?? null;
  }

  private filterValidLastDeployment(raw: DeploymentEntry[] | undefined): DeploymentEntry[] {
    if (!this.engine || !Array.isArray(raw) || raw.length === 0) return [];
    const heroes = this.engine.save.heroes;
    const usedHeroes = new Set<string>();
    const usedTiles = new Set<string>();
    const out: DeploymentEntry[] = [];

    for (const entry of raw) {
      if (!entry || !heroes[entry.heroId] || usedHeroes.has(entry.heroId)) continue;
      const validTile = this.findDeployTile({ x: entry.x, y: entry.y, layerId: entry.layerId });
      if (!validTile) continue;
      const tk = tileKey(validTile.x, validTile.y, validTile.layerId);
      if (usedTiles.has(tk)) continue;
      usedHeroes.add(entry.heroId);
      usedTiles.add(tk);
      out.push({
        heroId: entry.heroId,
        x: validTile.x,
        y: validTile.y,
        ...(validTile.layerId ? { layerId: validTile.layerId } : {}),
      });
      if (out.length >= this.maxDeploy) break;
    }
    return out;
  }

  private pickFirstUnplacedHeroId(): string | null {
    if (!this.engine) return null;
    const roster = getHeroRosterIds(this.engine.save.heroes);
    return roster.find((hid) => !this.deployment.some((d) => d.heroId === hid)) ?? null;
  }

  private notifySelectionChanged(): void {
    this.cb.onSelectHeroChanged?.(this.selectedHeroId);
  }

  private notifyDeploymentChanged(): void {
    this.cb.onDeploymentChanged?.(this.getDeployment());
  }

  private syncCardSelectionClasses(): void {
    this.overlay.querySelectorAll<HTMLElement>('.jsp-hero-card').forEach((card) => {
      const hid = card.dataset.heroId ?? null;
      const isSelected = Boolean(hid && this.selectedHeroId === hid);
      card.classList.toggle('selected', isSelected);
      card.classList.toggle('dragging', Boolean(hid && this.draggedHeroId === hid));
    });
  }

  show(
    engine: TacticalEngine,
    stage: StageDef,
    initialLastDeployment?: DeploymentEntry[]
  ): void {
    this.engine = engine;
    this.stage = stage;
    this.maxDeploy = Math.max(1, stage.maxDeploy ?? 3);
    this.deployTiles = this.resolveStageDeployTiles(engine, stage);
    this.lastDeployment = (initialLastDeployment ?? engine.save.lastDeployment ?? []).map((d) => ({ ...d }));

    const validLast = this.filterValidLastDeployment(this.lastDeployment);
    this.deployment = validLast;
    this.draggedHeroId = null;
    this.selectedHeroId =
      this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;

    this.visible = true;
    this.overlay.classList.remove('hidden');
    this.bindKeys(true);
    this.render();
  }

  hide(): void {
    this.visible = false;
    this.draggedHeroId = null;
    this.overlay.classList.add('hidden');
    this.bindKeys(false);
  }

  isVisible(): boolean {
    return this.visible;
  }

  getDeployment(): DeploymentEntry[] {
    return this.deployment.map((d) => ({ ...d }));
  }

  getDeployTiles(): TileRef[] {
    return this.deployTiles.map((t) => ({ ...t }));
  }

  getSelectedHeroId(): string | null {
    return this.selectedHeroId;
  }

  private removeHero(heroId: string): boolean {
    const idx = this.deployment.findIndex((d) => d.heroId === heroId);
    if (idx === -1) return false;
    this.deployment.splice(idx, 1);
    this.selectedHeroId = heroId;
    this.cb.onPlaySfx?.('undo');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
    return true;
  }

  private applyAutoDeployment(): void {
    if (!this.engine || !this.stage) return;
    const validLast = this.filterValidLastDeployment(this.lastDeployment);

    if (this.deployment.length === 0 && validLast.length > 0) {
      this.deployment = validLast;
    } else {
      const usedHeroes = new Set(this.deployment.map((d) => d.heroId));
      const usedTiles = new Set(
        this.deployment.map((d) => tileKey(d.x, d.y, d.layerId))
      );
      const roster = getHeroRosterIds(this.engine.save.heroes);

      // First try matching stage default hero spawns onto valid deployTiles when empty
      if (this.deployment.length === 0) {
        for (const hid of roster) {
          if (this.deployment.length >= this.maxDeploy) break;
          const sp = this.stage.spawns.find((s) => s.team === 'hero' && s.id === hid);
          if (!sp) continue;
          const dt = this.findDeployTile({ x: sp.x, y: sp.y, layerId: sp.layerId });
          if (!dt) continue;
          const tk = tileKey(dt.x, dt.y, dt.layerId);
          if (usedTiles.has(tk)) continue;
          usedHeroes.add(hid);
          usedTiles.add(tk);
          this.deployment.push({
            heroId: hid,
            x: dt.x,
            y: dt.y,
            ...(dt.layerId ? { layerId: dt.layerId } : {}),
          });
        }
      }

      // Fill any remaining slots with first available heroes & deployTiles
      for (const hid of roster) {
        if (this.deployment.length >= this.maxDeploy) break;
        if (usedHeroes.has(hid)) continue;
        const freeTile = this.deployTiles.find(
          (dt) => !usedTiles.has(tileKey(dt.x, dt.y, dt.layerId))
        );
        if (!freeTile) break;
        usedHeroes.add(hid);
        usedTiles.add(tileKey(freeTile.x, freeTile.y, freeTile.layerId));
        this.deployment.push({
          heroId: hid,
          x: freeTile.x,
          y: freeTile.y,
          ...(freeTile.layerId ? { layerId: freeTile.layerId } : {}),
        });
      }
    }

    this.selectedHeroId =
      this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;
    this.cb.onPlaySfx?.('equip');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
  }

  private clearDeployment(): void {
    if (!this.engine || this.deployment.length === 0) return;
    this.deployment = [];
    this.selectedHeroId = this.pickFirstUnplacedHeroId();
    this.cb.onPlaySfx?.('undo');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
  }

  private placeOrSwapHeroOnTile(heroId: string, validTile: TileRef): boolean {
    if (!this.engine || !this.engine.save.heroes[heroId]) return false;

    const srcEntry = this.deployment.find((d) => d.heroId === heroId) ?? null;
    const occEntry =
      this.deployment.find((d) =>
        sameTileRef({ x: d.x, y: d.y, layerId: d.layerId }, validTile)
      ) ?? null;

    if (occEntry && srcEntry && occEntry.heroId === srcEntry.heroId) {
      // Clicked same tile where selected hero already stands -> deselect
      this.selectedHeroId = null;
      this.cb.onPlaySfx?.('click');
      this.notifySelectionChanged();
      this.render();
      return true;
    }

    if (occEntry && srcEntry) {
      // Swap two already-placed heroes
      const oldX = srcEntry.x;
      const oldY = srcEntry.y;
      const oldLayer = srcEntry.layerId;
      srcEntry.x = occEntry.x;
      srcEntry.y = occEntry.y;
      srcEntry.layerId = occEntry.layerId;
      occEntry.x = oldX;
      occEntry.y = oldY;
      occEntry.layerId = oldLayer;
      this.selectedHeroId = null;
    } else if (occEntry && !srcEntry) {
      // Replace occupant on tile with unplaced hero
      occEntry.heroId = heroId;
      this.selectedHeroId =
        this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;
    } else if (!occEntry && srcEntry) {
      // Move already-placed hero to empty deployTile
      srcEntry.x = validTile.x;
      srcEntry.y = validTile.y;
      srcEntry.layerId = validTile.layerId;
      this.selectedHeroId = null;
    } else {
      // Place unplaced hero onto empty deployTile
      if (this.deployment.length >= this.maxDeploy) {
        this.cb.onToast?.(
          `Limite de ${this.maxDeploy} heróis atingido! Clique num herói em campo para trocar ou remova com botão direito.`
        );
        return false;
      }
      this.deployment.push({
        heroId,
        x: validTile.x,
        y: validTile.y,
        ...(validTile.layerId ? { layerId: validTile.layerId } : {}),
      });
      this.selectedHeroId =
        this.deployment.length < this.maxDeploy ? this.pickFirstUnplacedHeroId() : null;
    }

    this.cb.onPlaySfx?.('equip');
    this.notifyDeploymentChanged();
    this.notifySelectionChanged();
    this.render();
    return true;
  }

  handleCanvasClick(tile: TileRef | null): boolean {
    if (!this.visible || !tile || !this.engine) return false;

    const clickedPlaced =
      this.deployment.find((d) =>
        sameTileRef({ x: d.x, y: d.y, layerId: d.layerId }, tile)
      ) ?? null;

    if (clickedPlaced && !this.selectedHeroId) {
      // Select placed hero so player can move or swap them
      this.selectedHeroId = clickedPlaced.heroId;
      this.cb.onPlaySfx?.('click');
      this.notifySelectionChanged();
      this.render();
      return true;
    }

    const validTile = this.findDeployTile(tile);
    if (!validTile) {
      if (this.selectedHeroId) {
        this.cb.onToast?.('Posicione nos tiles azuis de respawn.');
      }
      return false;
    }

    if (!this.selectedHeroId) {
      this.cb.onToast?.('Selecione um herói na barra inferior (ou arraste até um tile azul).');
      return false;
    }

    return this.placeOrSwapHeroOnTile(this.selectedHeroId, validTile);
  }

  handleCanvasRightClick(tile: TileRef | null): boolean {
    if (!this.visible || !tile) return false;
    const placed = this.deployment.find((d) =>
      sameTileRef({ x: d.x, y: d.y, layerId: d.layerId }, tile)
    );
    if (!placed) return false;
    return this.removeHero(placed.heroId);
  }

  handleCanvasDrop(tile: TileRef | null, heroIdFromTransfer?: string): boolean {
    const hid = heroIdFromTransfer || this.draggedHeroId || this.selectedHeroId;
    this.draggedHeroId = null;
    if (!this.visible || !tile || !hid) {
      this.syncCardSelectionClasses();
      return false;
    }
    const validTile = this.findDeployTile(tile);
    if (!validTile) {
      this.cb.onToast?.('Solte o herói em um tile azul de respawn.');
      this.syncCardSelectionClasses();
      return false;
    }
    return this.placeOrSwapHeroOnTile(hid, validTile);
  }

  private render(): void {
    if (!this.engine || !this.stage) return;
    const engine = this.engine;
    const stage = this.stage;
    const save = engine.save;

    const placedCount = this.deployment.length;
    const isCustom = stage.number === 99;
    const chapterText = isCustom
      ? 'Fase Customizada • Prévia'
      : `Capítulo ${stage.number} • Prévia & Respawn`;
    const enemyCount = stage.spawns.filter((s) => s.team === 'enemy').length;
    const roster = getHeroRosterIds(save.heroes);

    const counterCls =
      placedCount === 0 ? 'empty' : placedCount >= this.maxDeploy ? 'full' : '';

    const cardsHtml = roster
      .map((hid) => {
        const prog = save.heroes[hid];
        const cls = engine.getHeroClass(hid);
        const isPlaced = this.deployment.some((d) => d.heroId === hid);
        const isSelected = this.selectedHeroId === hid;
        const statusText = isPlaced
          ? isSelected
            ? 'Em campo ✓ • Clique num tile'
            : 'Em campo ✓'
          : isSelected
          ? 'Selecionado — clique num tile azul'
          : placedCount >= this.maxDeploy
          ? 'Clique p/ trocar ou arraste'
          : 'Clique ou arraste ao mapa';

        return `
          <div
            class="jsp-hero-card ${isPlaced ? 'placed' : ''} ${isSelected ? 'selected' : ''}"
            data-hero-id="${esc(hid)}"
            draggable="true"
            role="button"
            tabindex="0"
            aria-pressed="${isSelected ? 'true' : 'false'}"
            aria-label="${esc(`${cls.name} Nível ${prog.level} — ${statusText}`)}"
            style="--cls-accent:${esc(cls.accent)}"
          >
            <div class="jsp-card-visual">
              <img class="jsp-portrait" src="${esc(PORTRAIT_URLS[cls.portrait])}" alt="${esc(cls.name)}" draggable="false" />
              <img class="jsp-sprite" src="${esc(SPRITE_URLS[cls.sprite])}" alt="" aria-hidden="true" draggable="false" />
            </div>
            <div class="jsp-card-meta">
              <div class="jsp-card-name-row">
                <span class="jsp-card-name">${esc(cls.emblem)} ${esc(cls.name)}</span>
                <span class="jsp-card-lvl">Nvl ${prog.level}</span>
              </div>
              <span class="jsp-role-badge">${esc(cls.role)}</span>
              <div class="jsp-status-line">
                <span class="jsp-status-pill">${esc(statusText)}</span>
                ${
                  isPlaced
                    ? `<button type="button" class="jsp-remove-btn" data-remove-hero="${esc(hid)}" aria-label="Remover ${esc(cls.name)} do campo" title="Remover do campo">×</button>`
                    : ''
                }
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    this.overlay.innerHTML = `
      <header class="jsp-top">
        <div class="jsp-top-left">
          <button id="jspBackBtn" type="button" class="jsp-back-btn">
            <span>←</span>
            <span>Mapa</span>
          </button>
          <div class="jsp-stage-info">
            <div class="jsp-stage-kicker">
              <span>${esc(chapterText)}</span>
              <span>• Limite ${stage.turnLimit} turnos</span>
              <span>• ${enemyCount} Inimigos</span>
            </div>
            <h1 class="jsp-stage-title">${esc(stage.name)}</h1>
          </div>
        </div>

        <div class="jsp-top-right">
          <div class="jsp-counter ${counterCls}" aria-live="polite">
            <span>Posicionados:</span>
            <strong>${placedCount} / ${this.maxDeploy}</strong>
          </div>
          <button id="jspClearBtn" type="button" class="jsp-tool-btn" ${placedCount === 0 ? 'disabled' : ''}>
            <span>✕</span>
            <span>Limpar</span>
          </button>
          <button id="jspAutoBtn" type="button" class="jsp-tool-btn auto" title="Preencher posições automaticamente">
            <span>✦</span>
            <span>Auto</span>
          </button>
        </div>
      </header>

      <div class="jsp-dock-wrap">
        <section class="jsp-dock" aria-label="Posicionamento de Heróis">
          <div class="jsp-dock-head">
            <strong>Posicionar Heróis (Tiles Azuis)</strong>
            <span>Clique num herói → clique no tile azul (ou arraste até o mapa) • Botão direito remove</span>
          </div>
          <div class="jsp-dock-body">
            <div class="jsp-heroes">
              ${cardsHtml}
            </div>
            <button
              id="jspPlayBtn"
              type="button"
              class="jsp-play-btn"
              ${placedCount === 0 ? 'disabled' : ''}
            >
              ⚔ JOGAR (${placedCount}/${this.maxDeploy})
            </button>
          </div>
        </section>
      </div>
    `;

    this.overlay.querySelector<HTMLButtonElement>('#jspBackBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onBackToMap();
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspClearBtn')?.addEventListener('click', () => {
      this.clearDeployment();
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspAutoBtn')?.addEventListener('click', () => {
      this.applyAutoDeployment();
    });

    this.overlay.querySelector<HTMLButtonElement>('#jspPlayBtn')?.addEventListener('click', () => {
      if (this.deployment.length === 0) return;
      this.cb.onPlaySfx?.('click');
      this.cb.onPlayBattle(this.getDeployment());
    });

    this.overlay.querySelectorAll<HTMLButtonElement>('[data-remove-hero]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const hid = btn.dataset.removeHero;
        if (hid) this.removeHero(hid);
      });
    });

    this.overlay.querySelectorAll<HTMLElement>('.jsp-hero-card').forEach((card) => {
      const hid = card.dataset.heroId;
      if (!hid) return;

      const selectCard = () => {
        this.selectedHeroId = this.selectedHeroId === hid ? null : hid;
        this.cb.onPlaySfx?.('click');
        this.notifySelectionChanged();
        this.render();
      };

      card.addEventListener('click', () => {
        selectCard();
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target !== card) return;
          e.preventDefault();
          selectCard();
        }
      });

      card.addEventListener('dragstart', (e) => {
        this.draggedHeroId = hid;
        this.selectedHeroId = hid;
        if (e.dataTransfer) {
          e.dataTransfer.setData('text/plain', hid);
          e.dataTransfer.effectAllowed = 'move';
        }
        // IMPORTANT: mutate only classes (do not rebuild DOM during dragstart!)
        this.syncCardSelectionClasses();
        this.notifySelectionChanged();
      });

      card.addEventListener('dragend', () => {
        this.draggedHeroId = null;
        this.syncCardSelectionClasses();
      });
    });
  }
}
