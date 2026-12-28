import type {
  BridgeDef,
  CombatEvent,
  Coord,
  Direction,
  PaintedBackdropConfig,
  PropType,
  ResolvedSkill,
  ResolvedTile,
  SkillPreview,
  StageDef,
  StageTheme,
  TileRef,
  Unit,
  WallDef,
} from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import {
  type ReachNode,
  calcSkillDamage,
  getBridgeAt,
  getElev,
  getFacingTag,
  getProp,
  getTerrain,
  getTileAt,
  getUnitAt,
  getUnitElev,
  getUnitTile,
  isCastTileBlocked,
  kbVec,
} from '../core/rules.ts';
import { getAllStageTiles, hasIndependentLayers, tileKey } from '../core/customStages.ts';
import type { AssetBank, TextureKey } from './assets.ts';
import { AtmosphereEngine } from './atmosphere.ts';
import {
  type ScreenPoint,
  UnitAnimator,
  drawMarchingKnockback,
  drawMoveBreadcrumbs,
} from './unitAnimator.ts';
import { VFXEngine } from './vfx.ts';
import { getMaxDpr, isLowQuality } from '../platform/quality.ts';
import {
  type CameraState,
  clampCameraToPaintedRect,
  facingIsScreenRight,
  facingToScreenOffset,
  getPaintedRect,
  isoProject,
  paintedProject,
  paintedScreenToLayerTile,
  paintedScreenToTile,
  paintedTileCorners,
  rotateGrid,
  screenToTile,
} from './iso.ts';

interface UnitVisual {
  x: number;
  y: number;
  z: number;
  offZ: number;
  pathQueue: TileRef[];
  hopT: number;
  lungeX: number;
  lungeY: number;
  flash: number;
  bobSeed: number;
  fallT: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  max: number;
  gravity: number;
  kind: 'spark' | 'feather' | 'smoke';
  rot: number;
  vrot: number;
}

interface FloatText {
  x: number;
  y: number;
  text: string;
  color: string;
  size: number;
  life: number;
  max: number;
  sub?: string;
}

interface SlashFX {
  x: number;
  y: number;
  r: number;
  color: string;
  life: number;
  max: number;
  kind: 'slash' | 'beam' | 'ring';
}

interface ProjectileFX {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  arc: number;
  color: string;
  life: number;
  max: number;
}

interface CloudPuff {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  a: number;
}

interface AmbientDust {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  isFeather: boolean;
  phase: number;
}

interface ThemePalette {
  skyOverlay: string;
  rayStart: string;
  rayMid: string;
  leftTint: [string, string];
  rightTint: [string, string];
  warmTop: string;
  mistTint: string;
  vigColor: string;
  dustColor: string;
}

const THEME_PALETTES: Record<StageTheme, ThemePalette> = {
  morning: {
    skyOverlay: 'rgba(255, 240, 206, 0.04)',
    rayStart: 'rgba(255, 238, 186, 0.16)',
    rayMid: 'rgba(255, 232, 168, 0.05)',
    leftTint: ['rgba(255, 240, 200, 0.16)', 'rgba(62, 52, 42, 0.24)'],
    rightTint: ['rgba(44, 54, 78, 0.34)', 'rgba(28, 34, 52, 0.56)'],
    warmTop: 'rgba(255, 244, 208, 0.04)',
    mistTint: 'rgba(248, 246, 238, 0.36)',
    vigColor: 'rgba(18, 24, 38, 0.30)',
    dustColor: '#fff0be',
  },
  breezy: {
    skyOverlay: 'rgba(84, 128, 178, 0.22)',
    rayStart: 'rgba(216, 238, 255, 0.13)',
    rayMid: 'rgba(180, 214, 245, 0.04)',
    leftTint: ['rgba(214, 236, 255, 0.12)', 'rgba(42, 58, 82, 0.28)'],
    rightTint: ['rgba(28, 46, 74, 0.42)', 'rgba(18, 28, 48, 0.62)'],
    warmTop: 'rgba(206, 230, 250, 0.03)',
    mistTint: 'rgba(224, 238, 248, 0.38)',
    vigColor: 'rgba(14, 24, 42, 0.38)',
    dustColor: '#dceeff',
  },
  sunset: {
    skyOverlay: 'rgba(226, 114, 78, 0.24)',
    rayStart: 'rgba(255, 196, 116, 0.24)',
    rayMid: 'rgba(246, 134, 96, 0.08)',
    leftTint: ['rgba(255, 198, 132, 0.22)', 'rgba(88, 46, 56, 0.28)'],
    rightTint: ['rgba(68, 42, 76, 0.42)', 'rgba(34, 22, 48, 0.64)'],
    warmTop: 'rgba(255, 192, 132, 0.06)',
    mistTint: 'rgba(255, 220, 196, 0.34)',
    vigColor: 'rgba(30, 16, 36, 0.42)',
    dustColor: '#ffd99e',
  },
  sewer: {
    skyOverlay: 'rgba(14, 34, 38, 0.32)',
    rayStart: 'rgba(142, 212, 216, 0.14)',
    rayMid: 'rgba(82, 148, 152, 0.04)',
    leftTint: ['rgba(164, 218, 206, 0.12)', 'rgba(24, 42, 46, 0.42)'],
    rightTint: ['rgba(16, 32, 38, 0.50)', 'rgba(8, 18, 24, 0.72)'],
    warmTop: 'rgba(255, 204, 128, 0.03)',
    mistTint: 'rgba(86, 134, 134, 0.32)',
    vigColor: 'rgba(6, 14, 18, 0.50)',
    dustColor: '#a7f3d0',
  },
};

export interface RenderInputState {
  started: boolean;
  busy: boolean;
  autoMode: boolean;
  mode: 'move' | 'skill';
  selectedSkillId: string | null;
  hoverTile: TileRef | null;
  deployMode?: boolean;
  deployTiles?: TileRef[];
  selectedDeployHeroId?: string | null;
  pendingTargetTile?: TileRef | null;
  showThreat?: boolean;
}

export class HD2DRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bank: AssetBank;
  private dpr = 1;
  public width = 1280;
  public height = 720;
  private gridSize = 14;
  private lastPaintedCfg: PaintedBackdropConfig | null = null;

  public cam: CameraState = {
    zoom: 1.0,
    panX: 0,
    panY: 18,
    rotation: 0,
    tileW: 64,
    tileH: 32,
    elevH: 18,
  };

  private visuals = new Map<string, UnitVisual>();
  private vfx = new VFXEngine();
  private animator = new UnitAnimator();
  private atmosphere = new AtmosphereEngine();
  private ambientSparkAcc = 0;
  private lastCasterId: string | null = null;
  private lastCasterSkillId: string | null = null;
  private camFxZoom = 0;
  private camFxX = 0;
  private camFxY = 0;
  private speedScale = 1;
  private shakeT = 0;
  private shakeMag = 0;
  private hitstopT = 0;
  private focusTarget: { panX: number; panY: number; zoomBump: number } | null = null;
  private unitEmotes = new Map<string, { kind: '!' | '?' | '...' | 'angry' | 'spark'; t: number; dur: number }>();

  private static readonly EMPTY_TILE_SET = new Set<string>();
  private cachedStageRef: StageDef | null = null;
  private cachedElevMapRef: number[][] | null = null;
  private cachedStageTiles: ResolvedTile[] = [];
  private cachedStageBuckets = new Map<number, ResolvedTile[]>();
  private cachedReachSig = '';
  private cachedReachNodes: ReachNode[] = [];
  private cachedMoveSet = new Set<string>();
  private cachedSkillTilesSig = '';
  private cachedAtkSet = new Set<string>();
  private cachedAtkExtSet = new Set<string>();
  private lastHoverPreviewKey = '';
  private cachedHoverPreview: SkillPreview | null = null;
  private cachedPreviewAffectedKeys = new Set<string>();
  private cachedThreatSig = '';
  private cachedThreatSet = new Set<string>();
  private activePreviewDmgByUnit = new Map<string, { totalDmg: number; lethal: boolean }>();

  setSpeedScale(scale: number): void {
    this.speedScale = Math.max(0.5, Math.min(3, scale));
  }

  triggerCameraPulse(sx: number, sy: number, zoomBump: number): void {
    this.camFxZoom = Math.max(this.camFxZoom, zoomBump);
    const maxShiftX = Math.min(48, this.camFxZoom * this.width * 0.40);
    const maxShiftY = Math.min(34, this.camFxZoom * this.height * 0.36);
    const dx = sx - this.width / 2;
    const dy = sy - this.height / 2;
    this.camFxX = Math.max(-maxShiftX, Math.min(maxShiftX, -dx * 0.14));
    this.camFxY = Math.max(-maxShiftY, Math.min(maxShiftY, -dy * 0.12));
  }

  playUltimateVFX(engine: TacticalEngine, casterId: string, skillId: string): void {
    const caster = engine.state.units.find((u) => u.id === casterId);
    const p = caster
      ? this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId })
      : { sx: this.width / 2, sy: this.height / 2, tw: 64, th: 32, eh: 18 };
    const kind =
      skillId === 'tempestade_plumas' || skillId === 'furia_fauna'
        ? 'feathers'
        : skillId === 'halito_sol'
        ? 'sunbreath'
        : 'aurora';
    this.vfx.playUltimateEffect(kind, p.sx, p.sy, this.width, this.height, this.cam.zoom);
    this.triggerCameraPulse(p.sx, p.sy, 0.055);
    this.shake(11, 0.42);
    this.hitstopT = Math.max(this.hitstopT, 0.07);
    if (caster) {
      this.animator.triggerCast(
        caster.id,
        skillId === 'furia_fauna' || skillId === 'tempestade_plumas' ? '#6ee7b7' : skillId === 'cem_sois' ? '#fb923c' : '#fde047'
      );
    }
  }

  constructor(canvas: HTMLCanvasElement, bank: AssetBank) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D unavailable');
    this.ctx = ctx;
    this.bank = bank;

    this.resize();
  }

  resize(): void {
    this.dpr = Math.min(getMaxDpr(), window.devicePixelRatio || 1);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = isLowQuality() ? 'low' : 'medium';
    this.atmosphere.resize(this.width, this.height);
    this.recomputeTileSize();
    if (this.lastPaintedCfg) {
      clampCameraToPaintedRect(this.lastPaintedCfg, this.cam, this.width, this.height);
    }
  }

  private recomputeTileSize(): void {
    // Auto-fit 14x14 (or any grid size) cleanly with generous cloud breathing room!
    const fitW = this.width / (this.gridSize * 1.12);
    const hFactor = this.height <= 500 ? 0.8 : 0.92;
    const fitH = (this.height * hFactor) / (this.gridSize * 0.62);
    this.cam.tileW = Math.max(30, Math.min(82, Math.floor(Math.min(fitW, fitH))));
    this.cam.tileH = Math.floor(this.cam.tileW / 2);
    this.cam.elevH = Math.floor(this.cam.tileH * 0.56);
  }

  public getDefaultPanX(isPainted: boolean): number {
    if (!isPainted) return 0;
    const aspect = this.width / Math.max(1, this.height);
    // Keep the far-right cliff edge & Harpy Queen cleanly framed on narrower viewports
    return aspect < 1.52 ? -Math.round((1.52 - aspect) * this.width * 0.24) : 0;
  }

  public getDefaultPanY(isPainted: boolean): number {
    return isPainted ? 0 : -Math.round(this.height * 0.04);
  }

  private getPaintedCfg(engine: TacticalEngine) {
    const cfg = engine.state.stage.paintedBackdrop;
    return cfg && cfg.imageUrl && cfg.imageUrl.trim() ? cfg : null;
  }

  resetVisuals(engine: TacticalEngine): void {
    this.gridSize = engine.state.gridSize;
    this.recomputeTileSize();
    this.visuals.clear();
    this.animator.clear();
    this.vfx.clear();
    this.camFxZoom = 0;
    this.camFxX = 0;
    this.camFxY = 0;
    this.shakeT = 0;
    this.hitstopT = 0;
    this.focusTarget = null;
    this.unitEmotes.clear();
    this.lastCasterId = null;
    this.lastCasterSkillId = null;
    this.invalidateCaches();
    const paintedCfg = this.getPaintedCfg(engine);
    this.lastPaintedCfg = paintedCfg;
    const isPainted = Boolean(paintedCfg);
    this.cam.panX = this.getDefaultPanX(isPainted);
    this.cam.panY = this.getDefaultPanY(isPainted);
    this.cam.zoom = 1.0;
    this.cam.rotation = 0;
    if (paintedCfg) {
      clampCameraToPaintedRect(paintedCfg, this.cam, this.width, this.height);
    }
    engine.state.units.forEach((u, i) => {
      this.ensureVisual(engine, u, i * 0.85);
    });
  }

  private ensureVisual(engine: TacticalEngine, u: Unit, seed = 0): UnitVisual {
    const tile = getUnitTile(engine.state, u);
    const tz = Math.max(0, tile?.elev ?? engine.getElev(u.x, u.y));
    const toff = tile?.offsetZ ?? 0;
    this.animator.ensure(u.id, u.x, u.y, tz, toff, seed || undefined);
    let v = this.visuals.get(u.id);
    if (!v) {
      v = {
        x: u.x,
        y: u.y,
        z: tz,
        offZ: toff,
        pathQueue: [],
        hopT: 0,
        lungeX: 0,
        lungeY: 0,
        flash: 0,
        bobSeed: seed || Math.random() * Math.PI * 2,
        fallT: 0,
      };
      this.visuals.set(u.id, v);
    }
    return v;
  }

  private invalidateCaches(): void {
    this.cachedStageRef = null;
    this.cachedElevMapRef = null;
    this.cachedStageTiles = [];
    this.cachedStageBuckets.clear();
    this.cachedReachSig = '';
    this.cachedReachNodes = [];
    this.cachedMoveSet = new Set();
    this.cachedSkillTilesSig = '';
    this.cachedAtkSet = new Set();
    this.cachedAtkExtSet = new Set();
    this.lastHoverPreviewKey = '';
    this.cachedHoverPreview = null;
    this.cachedPreviewAffectedKeys = new Set();
  }

  private getStageTilesCached(engine: TacticalEngine): {
    tiles: ResolvedTile[];
    buckets: Map<number, ResolvedTile[]>;
  } {
    const { stage, elevMap } = engine.state;
    if (this.cachedStageRef !== stage || this.cachedElevMapRef !== elevMap) {
      this.cachedStageRef = stage;
      this.cachedElevMapRef = elevMap;
      const tiles = getAllStageTiles(stage, elevMap);
      this.cachedStageTiles = tiles;
      const buckets = new Map<number, ResolvedTile[]>();
      for (const t of tiles) {
        const s = t.x + t.y;
        let slice = buckets.get(s);
        if (!slice) {
          slice = [];
          buckets.set(s, slice);
        }
        slice.push(t);
      }
      for (const slice of buckets.values()) {
        slice.sort((a, b) => a.score - b.score);
      }
      this.cachedStageBuckets = buckets;
      this.cachedReachSig = '';
      this.cachedSkillTilesSig = '';
      this.lastHoverPreviewKey = '';
      this.cachedThreatSig = '';
    }
    return { tiles: this.cachedStageTiles, buckets: this.cachedStageBuckets };
  }

  private buildBattleStateSig(engine: TacticalEngine, act: Unit): string {
    const st = engine.state;
    let propsCount = 0;
    for (const _ in st.props) propsCount++;
    let unitsSig = '';
    for (const u of st.units) {
      if (!u.alive || u.falling) {
        unitsSig += ';0';
      } else {
        unitsSig += `;${u.id}:${u.x},${u.y},${u.layerId ?? ''},${u.facing},${u.hp},${u.statuses.shield},${u.statuses.vulnerable},${u.druidForm ?? ''}`;
      }
    }
    return `${st.stage.id}|${st.turnNumber}|${st.ended ? 1 : 0}|${st.fury}|${act.id}:${act.x},${act.y},${act.layerId ?? ''}:${act.pa}:${act.pm}:${act.jump}:${act.flying ? 1 : 0}:${act.facing}:${act.druidForm ?? ''}|${propsCount}|${unitsSig}`;
  }

  pickTile(engine: TacticalEngine, mx: number, my: number): TileRef | null {
    const cfg = this.getPaintedCfg(engine);
    if (cfg) {
      const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
      if (hasIndependentLayers(engine.state.stage)) {
        const tiles = this.getStageTilesCached(engine).tiles;
        return paintedScreenToLayerTile(mx, my, engine.state.gridSize, cfg, rect, tiles);
      }
      return paintedScreenToTile(mx, my, engine.state.gridSize, cfg, rect, (x, y) => engine.getElev(x, y));
    }
    return screenToTile(
      mx,
      my,
      engine.state.gridSize,
      this.cam,
      this.width,
      this.height,
      (x, y) => engine.getElev(x, y)
    );
  }

  private project(engine: TacticalEngine, x: number, y: number, z: number, extraOffsetZ?: number) {
    const cfg = this.getPaintedCfg(engine);
    if (cfg) {
      const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
      return paintedProject(x, y, z, cfg, rect, extraOffsetZ === undefined, extraOffsetZ);
    }
    return isoProject(x, y, z, engine.state.gridSize, this.cam, this.width, this.height);
  }

  private projectRef(engine: TacticalEngine, ref: TileRef, fallbackElev = 0) {
    const tile = getTileAt(engine.state, ref.x, ref.y, ref.layerId);
    const z = tile ? tile.elev : Math.max(0, fallbackElev);
    const offZ = this.getPaintedCfg(engine) ? (tile?.offsetZ ?? 0) : undefined;
    return this.project(engine, ref.x, ref.y, z, offZ);
  }

  shake(mag = 6, dur = 0.2): void {
    this.shakeMag = Math.max(this.shakeMag, mag);
    this.shakeT = Math.max(this.shakeT, dur);
  }

  /** Smoothly pans & slightly zooms the camera toward a unit ID or tile coordinate during narrative scenes. */
  focusOnTarget(engine: TacticalEngine, target: string | { x: number; y: number }): void {
    const unit =
      typeof target === 'string'
        ? engine.state.units.find((u) => u.id === target && u.alive)
        : null;
    const coord = unit
      ? { x: unit.x, y: unit.y, layerId: unit.layerId }
      : typeof target === 'object'
      ? { x: target.x, y: target.y }
      : null;
    if (!coord) return;
    const p = this.projectRef(engine, coord);
    // Offset relative to current center so the target glides toward the upper-center viewport (above dialogue bar)
    const dx = this.width / 2 - p.sx;
    const dy = this.height * 0.44 - p.sy;
    const maxShiftX = Math.min(180, this.width * 0.22);
    const maxShiftY = Math.min(130, this.height * 0.18);
    this.focusTarget = {
      panX: Math.max(-maxShiftX, Math.min(maxShiftX, this.cam.panX + dx * 0.55)),
      panY: Math.max(-maxShiftY, Math.min(maxShiftY, this.cam.panY + dy * 0.55)),
      zoomBump: 0.045,
    };
  }

  clearFocus(engine?: TacticalEngine): void {
    const isPainted = engine ? Boolean(this.getPaintedCfg(engine)) : Boolean(this.lastPaintedCfg);
    this.focusTarget = {
      panX: this.getDefaultPanX(isPainted),
      panY: this.getDefaultPanY(isPainted),
      zoomBump: 0,
    };
  }

  setUnitEmote(unitId: string, kind: '!' | '?' | '...' | 'angry' | 'spark', dur = 1.8): void {
    this.unitEmotes.set(unitId, { kind, t: 0, dur });
  }

  clearEmotes(): void {
    this.unitEmotes.clear();
  }

  private pushFloat(x: number, y: number, text: string, color: string, size: number, life: number, sub?: string): void {
    this.vfx.pushFloat(x, y, text, color, size, life, sub);
  }

  handleEvents(engine: TacticalEngine, events: CombatEvent[], onFallDone: (unitId: string) => void): void {
    const z = this.cam.zoom;
    for (const ev of events) {
      switch (ev.type) {
        case 'ultimate': {
          this.playUltimateVFX(engine, ev.casterId, ev.skillId);
          break;
        }
        case 'move': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (!u) break;
          this.ensureVisual(engine, u);
          const isLeap =
            this.lastCasterId === u.id &&
            (this.lastCasterSkillId === 'salto_acrobatico' ||
              this.lastCasterSkillId === 'investida_solar' ||
              this.lastCasterSkillId === 'passo_relampago' ||
              this.lastCasterSkillId === 'bote_lobo');
          this.animator.queueMove(u.id, ev.path, isLeap);
          const first = ev.path[0];
          const last = ev.path[ev.path.length - 1];
          const pf = this.projectRef(engine, first);
          const pl = this.projectRef(engine, last);
          if (this.lastCasterId === u.id && (this.lastCasterSkillId === 'investida_solar' || this.lastCasterSkillId === 'bote_lobo')) {
            this.vfx.playSolarDash(pf.sx, pf.sy - pf.tw * 0.28, pl.sx, pl.sy - pl.tw * 0.28, z);
          } else if (this.lastCasterId === u.id && (this.lastCasterSkillId === 'salto_acrobatico' || this.lastCasterSkillId === 'passo_relampago')) {
            this.vfx.playWindVortex(pf.sx, pf.sy, z, 0.58);
          } else {
            this.spawnSparks(pl.sx, pl.sy, '#f6e7be', 5, 45);
          }
          break;
        }
        case 'undo': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (!u) break;
          const v = this.ensureVisual(engine, u);
          const tile = getTileAt(engine.state, ev.to.x, ev.to.y, ev.to.layerId);
          const tz = Math.max(0, tile?.elev ?? engine.getElev(ev.to.x, ev.to.y));
          const toff = tile?.offsetZ ?? 0;
          v.x = ev.to.x;
          v.y = ev.to.y;
          v.z = tz;
          v.offZ = toff;
          v.pathQueue = [];
          this.animator.snap(u.id, ev.to.x, ev.to.y, tz, toff);
          this.vfx.playWindVortex(this.projectRef(engine, ev.to).sx, this.projectRef(engine, ev.to).sy, z, 0.48);
          break;
        }
        case 'attack': {
          const caster = engine.state.units.find((x) => x.id === ev.casterId);
          if (!caster) break;
          this.lastCasterId = ev.casterId;
          this.lastCasterSkillId = ev.skillId;
          this.ensureVisual(engine, caster);
          const cp = this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId });
          const tp = this.projectRef(engine, ev.targetCoord);
          const dx = tp.sx - cp.sx;
          const dy = tp.sy - cp.sy;
          const d = Math.hypot(dx, dy) || 1;
          const nx = dx / d;
          const ny = dy / d;

          const sk = engine.getSkillDef(ev.skillId);
          const isHeavy = Boolean(sk && (sk.isUltimate || sk.id === 'impacto' || sk.id === 'rajada_real' || sk.id === 'julgamento_juno'));

          if (sk?.kind === 'heal' || sk?.kind === 'buff') {
            this.animator.triggerCast(caster.id, sk.color);
          } else {
            this.animator.triggerAttack(caster.id, nx, ny, isHeavy);
          }

          if (!sk) {
            this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.36, ev.color, z, false);
            break;
          }

          switch (sk.id) {
            case 'estocada':
              this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.38, '#e0f2fe', z, false);
              break;
            case 'impacto':
              this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.25, nx, ny, z);
              this.triggerCameraPulse(tp.sx, tp.sy, 0.025);
              break;
            case 'investida_solar':
              this.vfx.playSolarDash(cp.sx, cp.sy - cp.tw * 0.28, tp.sx, tp.sy - tp.tw * 0.28, z);
              this.vfx.playLightPillar(tp.sx, tp.sy, '#fde047', z, false);
              break;
            case 'bastiao':
              this.vfx.playBastion(cp.sx, cp.sy, z);
              break;
            case 'flecha_alta':
            case 'tiro_repulsor':
              this.vfx.playArrow(
                cp.sx, cp.sy - cp.tw * 0.42,
                tp.sx, tp.sy - tp.tw * 0.34,
                sk.arcShot ? 88 * z : 18 * z,
                sk.color,
                z,
                sk.id === 'tiro_repulsor'
              );
              break;
            case 'chuva_flechas': {
              const offsets = [
                { x: 0, y: 0 },
                { x: tp.tw * 0.5, y: -tp.th * 0.5 },
                { x: -tp.tw * 0.5, y: tp.th * 0.5 },
                { x: tp.tw * 0.5, y: tp.th * 0.5 },
                { x: -tp.tw * 0.5, y: -tp.th * 0.5 },
              ];
              this.vfx.playArrowRain(tp.sx, tp.sy, offsets, sk.color, z);
              break;
            }
            case 'salto_acrobatico':
              this.vfx.playWindVortex(cp.sx, cp.sy, z, 0.55);
              break;
            case 'onda_solar':
              this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.52, tp.sx, tp.sy - tp.tw * 0.34, z);
              break;
            case 'julgamento_juno':
              this.vfx.playLightPillar(tp.sx, tp.sy, '#fef08a', z, true);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.92, '#fde047', 1.1);
              this.triggerCameraPulse(tp.sx, tp.sy, 0.03);
              break;
            case 'luz_curativa':
              this.vfx.playHealSpiral(tp.sx, tp.sy, z);
              break;
            case 'bencao_celeste':
              this.vfx.playBastion(tp.sx, tp.sy, z);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.58, '#bae6fd', 0.9);
              break;
            case 'garras':
              this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.34, z);
              break;
            case 'rajada_vento':
              this.vfx.playWindVortex(tp.sx, tp.sy, z, 0.95);
              break;
            case 'rajada_real':
              this.vfx.playWindVortex(tp.sx, tp.sy, z, 1.45);
              this.triggerCameraPulse(tp.sx, tp.sy, 0.032);
              break;
            case 'raio_borrasca':
              this.vfx.playLightningBolt(tp.sx, tp.sy, z);
              this.shake(8, 0.25);
              break;
            case 'tempestade_plumas': {
              const offsets = [
                { x: 0, y: 0 },
                { x: tp.tw * 0.52, y: -tp.th * 0.52 },
                { x: -tp.tw * 0.52, y: tp.th * 0.52 },
                { x: tp.tw * 0.52, y: tp.th * 0.52 },
                { x: -tp.tw * 0.52, y: -tp.th * 0.52 },
              ];
              this.vfx.playArrowRain(tp.sx, tp.sy, offsets, '#fde68a', z * 1.15);
              this.vfx.playWindVortex(tp.sx, tp.sy, z, 1.5);
              break;
            }
            case 'egide_aurora':
              this.vfx.playLightPillar(cp.sx, cp.sy, '#fde047', z * 1.2, true);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.45, '#fef08a', 1.5);
              break;
            case 'halito_sol':
              this.vfx.playHealSpiral(cp.sx, cp.sy, z * 1.2);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.6, '#fde68a', 1.6);
              break;
            case 'lanca_celeste':
              this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.38, tp.sx, tp.sy - tp.tw * 0.32, z);
              break;
            case 'escudo_juizo':
              this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.26, nx, ny, z * 1.15);
              this.vfx.playBastion(cp.sx, cp.sy, z * 0.72);
              this.triggerCameraPulse(tp.sx, tp.sy, 0.028);
              break;
            case 'consagracao':
              this.vfx.playLightPillar(tp.sx, tp.sy, '#fef08a', z * 1.05, true);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.9, '#fbbf24', 1.1);
              break;
            case 'protecao_real':
            case 'rugido_protetor':
              this.vfx.playBastion(cp.sx, cp.sy, z * 1.18);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.05, ev.color, 1.0);
              break;
            case 'juizo_egide':
              this.vfx.playLightPillar(cp.sx, cp.sy, '#f59e0b', z * 1.25, true);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.55, '#fbbf24', 1.5);
              break;
            case 'mordida_voraz':
              this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.34, z * 1.05);
              break;
            case 'bote_lobo':
              this.vfx.playSolarDash(cp.sx, cp.sy - cp.tw * 0.26, tp.sx, tp.sy - tp.tw * 0.26, z);
              this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.32, z * 1.15);
              break;
            case 'patada_sismica':
              this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.2, nx, ny, z * 1.28);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.85, '#f59e0b', 0.9);
              this.triggerCameraPulse(tp.sx, tp.sy, 0.036);
              break;
            case 'espinhos_juno':
              this.vfx.playWindVortex(tp.sx, tp.sy, z * 1.15, 1.1);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.88, '#4ade80', 1.0);
              break;
            case 'vigor_selvagem':
            case 'meditacao_solar':
              this.vfx.playHealSpiral(tp.sx, tp.sy, z * 0.95);
              this.vfx.playBastion(tp.sx, tp.sy, z * 0.72);
              break;
            case 'furia_fauna':
              this.vfx.playWindVortex(cp.sx, cp.sy, z * 1.3, 1.65);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.5, '#34d399', 1.45);
              break;
            case 'punho_vendaval':
              this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.3, nx, ny, z * 0.95);
              break;
            case 'palma_espiritual':
              this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.34, tp.sx, tp.sy - tp.tw * 0.34, z * 1.1);
              this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.25, nx, ny, z * 1.08);
              break;
            case 'passo_relampago':
              this.vfx.playWindVortex(cp.sx, cp.sy, z, 0.7);
              break;
            case 'cem_sois':
              this.vfx.playLightPillar(cp.sx, cp.sy, '#fb923c', z * 1.3, true);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.6, '#fde047', 1.6);
              break;
            case 'ataque_duplo':
              this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.34, '#e879f9', z * 1.05, false);
              this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.38, z * 1.0);
              this.spawnSparks(tp.sx, tp.sy - tp.tw * 0.32, '#f0abfc', 12, 145);
              break;
            case 'corte_brasa':
              this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.34, '#fb923c', z * 1.05, false);
              this.spawnSparks(tp.sx, tp.sy - tp.tw * 0.32, '#fde047', 9, 120);
              break;
            case 'escama_runica':
              this.vfx.playBastion(cp.sx, cp.sy, z * 0.9);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 0.62, '#fbbf24', 0.9);
              break;
            case 'muralha_escama':
              this.vfx.playBastion(tp.sx, tp.sy, z * 1.15);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 1.15, '#f59e0b', 1.1);
              break;
            case 'invocar_draco_terra':
              this.vfx.playShieldSlam(tp.sx, tp.sy - tp.tw * 0.16, nx, ny, z * 1.1);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 0.95, '#f59e0b', 1.2);
              this.shake(6, 0.2);
              break;
            case 'rugido_guardiao':
              this.vfx.playShieldSlam(cp.sx, cp.sy - cp.tw * 0.22, nx, ny, z * 1.28);
              this.vfx.playWindVortex(cp.sx, cp.sy, z * 1.15, 1.35);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.25, '#fb923c', 1.1);
              this.triggerCameraPulse(cp.sx, cp.sy, 0.032);
              break;
            case 'bastiao_obsidiana':
              this.vfx.playLightPillar(cp.sx, cp.sy, '#f59e0b', z * 1.35, true);
              this.vfx.playBastion(cp.sx, cp.sy, z * 1.3);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 1.7, '#fde047', 1.6);
              break;
            case 'forma_draco':
              this.vfx.playWindVortex(cp.sx, cp.sy, z * 1.1, 1.2);
              this.vfx.addGroundRune(cp.sx, cp.sy, cp.tw * 0.95, '#ef4444', 1.0);
              this.spawnSparks(cp.sx, cp.sy - cp.tw * 0.36, '#fb923c', 14, 155);
              break;
            case 'sopro_celeste':
              this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.42, tp.sx, tp.sy - tp.tw * 0.28, z * 1.15);
              this.vfx.playBarrelExplosion(tp.sx, tp.sy, z * 0.72);
              this.spawnSparks(tp.sx, tp.sy - tp.tw * 0.28, '#fde047', 14, 165);
              break;
            case 'rasante_garras':
              this.vfx.playSolarDash(cp.sx, cp.sy - tp.tw * 0.3, tp.sx, tp.sy - tp.tw * 0.28, z * 1.15);
              this.vfx.playClawSlash(tp.sx, tp.sy - tp.tw * 0.34, z * 1.22);
              this.spawnSparks(tp.sx, tp.sy - tp.tw * 0.3, '#f97316', 12, 145);
              break;
            case 'chama_altos_ceus':
              this.vfx.playLightPillar(tp.sx, tp.sy, '#ef4444', z * 1.4, true);
              this.vfx.playBarrelExplosion(tp.sx, tp.sy, z * 1.1);
              this.vfx.addGroundRune(tp.sx, tp.sy, tp.tw * 1.8, '#fb923c', 1.7);
              this.triggerCameraPulse(tp.sx, tp.sy, 0.042);
              this.shake(10, 0.32);
              break;
            default:
              if (sk.levels.some((l) => l.aoe === 'line')) {
                this.vfx.playSolarBeam(cp.sx, cp.sy - cp.tw * 0.34, tp.sx, tp.sy - tp.tw * 0.34, z * 0.92);
                this.spawnSparks(tp.sx, tp.sy - tp.tw * 0.3, sk.color, 10, 120);
              } else {
                this.vfx.playSlash(tp.sx, tp.sy - tp.tw * 0.36, ev.color, z, isHeavy);
              }
              break;
          }
          break;
        }
        case 'damage': {
          const p = this.projectRef(engine, ev.at);
          if (ev.tag?.includes('ESQUIVA')) {
            this.pushFloat(p.sx, p.sy - p.tw * 0.86, 'ESQUIVA!', '#38bdf8', 18, 1.05);
            break;
          }
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          const isCrit = Boolean(ev.tag?.includes('CRÍTICO'));
          const isBig = isCrit || Boolean(ev.tag?.includes('COSTAS') || ev.tag?.includes('EXPLOSÃO') || ev.tag?.includes('QUEDA'));
          if (u) {
            const v = this.ensureVisual(engine, u);
            v.flash = 0.22;
            const caster = this.lastCasterId ? engine.state.units.find((c) => c.id === this.lastCasterId) : null;
            const cp = caster ? this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId }) : p;
            const d = Math.hypot(p.sx - cp.sx, p.sy - cp.sy) || 1;
            const rx = caster ? (p.sx - cp.sx) / d : (u.team === 'enemy' ? 1 : -1);
            const ry = caster ? (p.sy - cp.sy) / d : 0;
            this.animator.triggerHurt(u.id, rx, ry, isBig || ev.amount >= 32);
          }
          const hitMatch = ev.tag?.match(/(\d+)\/(\d+)/);
          const hitIdx = hitMatch ? Math.max(0, Number(hitMatch[1]) - 1) : 0;
          const isMultiHit = Boolean(hitMatch && Number(hitMatch[2]) > 1);
          const floatX = p.sx + (isMultiHit ? (hitIdx % 2 === 0 ? -16 : 20) * this.cam.zoom : 0);
          const floatY = p.sy - p.tw * 0.84 - (isMultiHit ? hitIdx * 18 * this.cam.zoom : 0);
          const spawnFloat = (): void => {
            this.pushFloat(
              floatX,
              floatY,
              ev.amount > 0 ? `-${ev.amount}` : `ESC ${ev.absorbed}`,
              ev.amount > 0 ? (isCrit || ev.tag?.includes('COSTAS') ? '#fde047' : ev.color) : '#7dd3fc',
              isCrit ? 27 : isBig ? 23 : isMultiHit ? 21 : 19,
              isCrit ? 1.38 : 1.18,
              ev.tag || (ev.absorbed > 0 && ev.amount > 0 ? `(-${ev.absorbed} esc)` : undefined)
            );
          };
          if (isMultiHit && hitIdx > 0) {
            window.setTimeout(() => {
              spawnFloat();
              this.spawnSparks(p.sx + 6, p.sy - p.tw * 0.42, isCrit ? '#fde047' : ev.color, 10, 130);
            }, hitIdx * 115);
          } else {
            spawnFloat();
          }
          if (isCrit) {
            this.vfx.addGroundRune(p.sx, p.sy, p.tw * 0.72, '#fde047', 0.48);
          }
          if (u?.flying) {
            this.spawnFeathers(
              p.sx,
              p.sy - p.tw * 0.42,
              u.sprite === 'harpy-wind' ? '#c49ef0' : u.sprite === 'harpy-claw' ? '#dfa26f' : u.sprite === 'harpy-storm' ? '#a6cde8' : '#e4c177',
              9
            );
          }
          this.spawnSparks(p.sx, p.sy - p.tw * 0.4, isCrit ? '#fde047' : ev.color, isCrit ? 18 : isBig ? 14 : 9, isCrit ? 165 : isBig ? 145 : 115);
          this.hitstopT = Math.max(this.hitstopT, isCrit ? 0.068 : isBig ? 0.058 : 0.04);
          this.shake(isCrit ? 10 : isBig ? 8 : 5, isCrit ? 0.26 : isBig ? 0.22 : 0.16);
          if (isBig) this.triggerCameraPulse(p.sx, p.sy, isCrit ? 0.036 : 0.025);
          break;
        }
        case 'heal': {
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(p.sx, p.sy - p.tw * 0.82, `+${ev.amount}`, '#6ee7b7', 20, 1.12);
          this.vfx.playHealSpiral(p.sx, p.sy, z * 0.85);
          break;
        }
        case 'shield': {
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(p.sx, p.sy - p.tw * 0.78, `+${ev.amount} ESC`, '#7dd3fc', 16, 1.0);
          this.vfx.playBastion(p.sx, p.sy, z * 0.82);
          break;
        }
        case 'status': {
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(
            p.sx,
            p.sy - p.tw * 0.98,
            ev.label,
            ev.status === 'burn' ? '#fb923c' : ev.status === 'vulnerable' ? '#f472b6' : ev.status === 'cleanse' ? '#a7f3d0' : '#7dd3fc',
            12,
            0.95
          );
          break;
        }
        case 'xp': {
          if (ev.leveledUp) {
            const p = this.projectRef(engine, ev.at);
            this.pushFloat(p.sx, p.sy - p.tw * 1.18, `LEVEL UP! Nvl ${ev.newLevel}`, '#fef08a', 18, 1.65, '+1 Ponto de Skill');
            this.vfx.playLevelUp(p.sx, p.sy, z);
          }
          break;
        }
        case 'push': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (!u) break;
          this.ensureVisual(engine, u);
          this.animator.queuePush(u.id, ev.to, ev.kind);
          const p = this.projectRef(engine, ev.to);
          this.pushFloat(p.sx, p.sy - p.tw * 0.92, ev.kind === 'drop' ? 'QUEDA!' : 'EMPURRADO!', '#fdba74', 14, 0.9);
          this.spawnSparks(p.sx, p.sy - 8, '#fde68a', 9, 95);
          break;
        }
        case 'collision': {
          const p = this.projectRef(engine, ev.at);
          this.vfx.playCollisionImpact(p.sx, p.sy - p.tw * 0.25, z);
          this.shake(9, 0.24);
          this.triggerCameraPulse(p.sx, p.sy, 0.024);
          break;
        }
        case 'barrel-explode': {
          const p = this.projectRef(engine, ev.at);
          this.vfx.playBarrelExplosion(p.sx, p.sy - 6, z);
          this.pushFloat(p.sx, p.sy - p.tw * 0.82, 'BOOM!', '#fde047', 26, 1.1, 'EXPLOSÃO');
          this.shake(15, 0.45);
          this.hitstopT = Math.max(this.hitstopT, 0.072);
          this.triggerCameraPulse(p.sx, p.sy, 0.05);
          break;
        }
        case 'prop-destroy': {
          if (ev.prop !== 'barrel-explosive') {
            const p = this.projectRef(engine, ev.at);
            this.vfx.playCrateBreak(p.sx, p.sy - 10, z);
          }
          break;
        }
        case 'banner': {
          const p = this.projectRef(engine, ev.at);
          if (ev.action === 'place') {
            this.pushFloat(p.sx, p.sy - p.tw * 0.9, `⚑ ${ev.name}`, '#fde047', 14, 1.2);
            this.spawnSparks(p.sx, p.sy - 14, '#fde047', 12, 95);
          } else if (ev.action === 'destroy') {
            this.pushFloat(p.sx, p.sy - p.tw * 0.85, ev.label ?? 'BANDEIRA DESTRUÍDA!', '#fb923c', 13, 1.15);
            this.spawnSparks(p.sx, p.sy - 10, '#f87171', 12, 110);
          } else if (ev.action === 'hit') {
            this.pushFloat(p.sx, p.sy - p.tw * 0.85, ev.label ?? `-${ev.amount ?? 0}`, '#fde68a', 14, 0.95);
          } else if (ev.action === 'buff') {
            this.pushFloat(p.sx, p.sy - p.tw * 0.95, `⚑ ${ev.label ?? ''}`, '#7dd3fc', 12, 0.9);
          }
          break;
        }
        case 'swap': {
          const u1 = engine.state.units.find((x) => x.id === ev.unitId);
          const u2 = engine.state.units.find((x) => x.id === ev.targetId);
          if (u1) this.ensureVisual(engine, u1);
          if (u2) this.ensureVisual(engine, u2);
          const p1 = this.projectRef(engine, ev.from);
          const p2 = this.projectRef(engine, ev.to);
          this.vfx.playSolarDash(p1.sx, p1.sy - p1.tw * 0.28, p2.sx, p2.sy - p2.tw * 0.28, z);
          this.vfx.playWindVortex(p1.sx, p1.sy, z, 0.52);
          this.vfx.playWindVortex(p2.sx, p2.sy, z, 0.52);
          this.pushFloat(p2.sx, p2.sy - p2.tw * 0.95, '⇄ TROCA!', '#d8b4fe', 14, 1.0);
          this.spawnSparks(p1.sx, p1.sy - 10, '#c084fc', 10, 90);
          this.spawnSparks(p2.sx, p2.sy - 10, '#c084fc', 10, 90);
          break;
        }
        case 'self-damage': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (u) {
            const v = this.ensureVisual(engine, u);
            v.flash = 0.2;
            this.animator.triggerHurt(u.id, 0, -1, false);
          }
          const p = this.projectRef(engine, ev.at);
          this.vfx.addGroundRune(p.sx, p.sy, p.tw * 0.62, '#ef4444', 0.55);
          this.triggerCameraPulse(p.sx, p.sy, 0.014);
          this.pushFloat(p.sx, p.sy - p.tw * 0.85, ev.label ?? `-${ev.amount} HP`, '#f87171', 14, 0.95);
          this.spawnSparks(p.sx, p.sy - 12, '#ef4444', 10, 90);
          break;
        }
        case 'death': {
          if (!ev.ringout) {
            const u = engine.state.units.find((x) => x.id === ev.unitId);
            const p = this.projectRef(engine, ev.at);
            this.animator.triggerDeath(ev.unitId);
            if (u?.flying) this.spawnFeathers(p.sx, p.sy - p.tw * 0.4, '#f8e9cb', 18);
            this.spawnSparks(p.sx, p.sy - p.tw * 0.35, '#fef08a', 14, 120);
          }
          break;
        }
        case 'ringout': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          const p = this.projectRef(engine, ev.at, 0);
          if (u) {
            const v = this.ensureVisual(engine, u);
            v.fallT = 0.001;
            v.pathQueue = [];
            const caster = this.lastCasterId ? engine.state.units.find((c) => c.id === this.lastCasterId) : null;
            const cp = caster ? this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId }) : { sx: p.sx - 1, sy: p.sy };
            const d = Math.hypot(p.sx - cp.sx, p.sy - cp.sy) || 1;
            this.animator.triggerRingOut(u.id, (p.sx - cp.sx) / d, (p.sy - cp.sy) / d);
          }
          this.pushFloat(p.sx, p.sy - 48, 'QUEDA NO ABISMO!', '#fb923c', 23, 1.55, 'RING-OUT!');
          this.vfx.playRingOutBurst(p.sx, p.sy - 16, z);
          this.shake(14, 0.5);
          this.hitstopT = Math.max(this.hitstopT, 0.075);
          this.triggerCameraPulse(p.sx, p.sy, 0.055);
          window.setTimeout(() => onFallDone(ev.unitId), 920);
          break;
        }
        case 'end': {
          if (ev.winner === 'hero') {
            const heroIds = engine.state.units.filter((u) => u.team === 'hero' && u.alive).map((u) => u.id);
            this.animator.setVictory(heroIds);
            this.vfx.triggerFlash('#fef3c7', 0.34, 0.55);
          }
          break;
        }
        case 'cast-start': {
          const p = this.projectRef(engine, ev.at);
          this.animator.triggerCast(ev.casterId, ev.color);
          this.vfx.addGroundRune(p.sx, p.sy, p.tw * 1.4, ev.color, 1.45);
          const sub = ev.splitDamage
            ? 'DIVIDA NO GRUPO!'
            : ev.blockedByObstacles
            ? 'PROTEJA-SE ATRÁS DE OBSTÁCULO!'
            : 'SAIA DA ÁREA!';
          this.pushFloat(p.sx, p.sy - 44, `⏳ ${ev.skillName.toUpperCase()}!`, ev.color, 19, 1.8, sub);
          this.shake(6, 0.25);
          break;
        }
        case 'cast-detonate': {
          const p = this.projectRef(engine, ev.at);
          this.shake(16, 0.58);
          this.hitstopT = Math.max(this.hitstopT, 0.08);
          this.triggerCameraPulse(p.sx, p.sy, 0.06);
          this.vfx.triggerFlash(ev.color, 0.34, 0.42);
          this.vfx.addGroundRune(p.sx, p.sy, p.tw * 2.1, ev.color, 0.95);
          const step = Math.max(1, Math.floor(ev.tiles.length / 8));
          for (let i = 0; i < ev.tiles.length; i += step) {
            const tp = this.projectRef(engine, ev.tiles[i]);
            this.vfx.playBarrelExplosion(tp.sx, tp.sy, z * 0.82);
          }
          const sub = ev.splitDamage && ev.targetCount > 1 ? `DIVIDIDO ÷${ev.targetCount}` : 'IMPACTO!';
          this.pushFloat(p.sx, p.sy - 52, `${ev.skillName.toUpperCase()}!`, '#fef08a', 22, 1.5, sub);
          break;
        }
        case 'cast-cancel': {
          const p = this.projectRef(engine, ev.at);
          this.vfx.addGroundRune(p.sx, p.sy, p.tw * 1.25, '#38bdf8', 0.8);
          this.spawnSparks(p.sx, p.sy - p.tw * 0.42, '#7dd3fc', 16, 155);
          this.shake(7, 0.24);
          this.triggerCameraPulse(p.sx, p.sy, 0.026);
          this.pushFloat(p.sx, p.sy - 44, '⚡ INTERROMPIDO!', '#7dd3fc', 20, 1.5, ev.skillName);
          break;
        }
        case 'transform': {
          const p = this.projectRef(engine, ev.at);
          const col =
            ev.form === 'wolf' ? '#34d399'
            : ev.form === 'bear' ? '#f59e0b'
            : ev.form === 'draco' ? '#ef4444'
            : '#a7f3d0';
          const lbl =
            ev.form === 'wolf' ? 'FORMA DE LOBO!'
            : ev.form === 'bear' ? 'FORMA DE URSO!'
            : ev.form === 'draco' ? 'DRACO VOADOR!'
            : 'FORMA HUMANA';
          this.animator.triggerCast(ev.unitId, col);
          this.vfx.playWindVortex(p.sx, p.sy, z * 1.25, 1.3);
          this.vfx.addGroundRune(p.sx, p.sy, p.tw * 1.05, col, 1.15);
          this.vfx.triggerFlash(col, 0.22, 0.28);
          this.triggerCameraPulse(p.sx, p.sy, 0.04);
          this.shake(6, 0.22);
          this.pushFloat(p.sx, p.sy - p.tw * 1.08, lbl, col, 18, 1.4, 'Metamorfose');
          break;
        }
        case 'passive-trigger': {
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(p.sx, p.sy - p.tw * 1.14, `✦ ${ev.label}`, '#fef3c7', 12, 1.05, ev.name);
          break;
        }
        case 'combo': {
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(p.sx, p.sy - p.tw * 1.28, ev.label, ev.color, 25, 1.75, ev.sub);
          this.triggerCameraPulse(p.sx, p.sy, 0.058);
          this.shake(12, 0.38);
          this.hitstopT = Math.max(this.hitstopT, 0.11);
          this.vfx.triggerFlash(ev.color, 0.20, 0.26);
          break;
        }
      }
    }
  }

  private spawnSparks(x: number, y: number, color: string, count: number, speed: number): void {
    // Kept as a thin adapter over VFXEngine for low-friction movement dust
    if (count <= 6 && color === '#f6e7be') {
      this.vfx.playCrateBreak(x, y, 0.38);
      return;
    }
    this.vfx.playSlash(x, y, color, Math.max(0.55, speed / 150), false);
  }

  private spawnFeathers(x: number, y: number, _color: string, count: number): void {
    if (count >= 12) this.vfx.playRingOutBurst(x, y, 0.72);
    else this.vfx.playWindVortex(x, y, 0.52, 0.65);
  }

  // Soft billowing atmospheric cloud bed directly under the floating island (zero hard grey triangles!)
  private drawIslandUnderbelly(engine: TacticalEngine, pal: ThemePalette): void {
    const ctx = this.ctx;
    const size = engine.state.gridSize;
    const center = this.project(engine, (size - 1) / 2, (size - 1) / 2, 0);
    const leftPt = this.project(engine, 0, size - 1, 0);
    const rightPt = this.project(engine, size - 1, 0, 0);
    const botPt = this.project(engine, size - 1, size - 1, 0);
    const spanW = Math.abs(rightPt.sx - leftPt.sx) * 0.54;
    const baseY = botPt.sy + center.eh * 0.9;

    ctx.save();
    // Subtle dark atmospheric drop shadow fading down into the cloud sea
    const sh = ctx.createRadialGradient(center.sx, baseY - center.eh * 1.6, 12, center.sx, baseY - center.eh * 1.6, spanW * 1.05);
    sh.addColorStop(0, 'rgba(32, 38, 56, 0.30)');
    sh.addColorStop(0.58, 'rgba(38, 44, 62, 0.10)');
    sh.addColorStop(1, 'rgba(38, 44, 62, 0)');
    ctx.save();
    ctx.translate(center.sx, baseY - center.eh * 1.6);
    ctx.scale(1.05, 0.36);
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 0, spanW * 1.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Soft bright mist puffs cushioning the bottom cliff faces
    const puffs = [
      { ox: -spanW * 0.42, oy: -center.eh * 0.6, r: spanW * 0.44 },
      { ox: spanW * 0.40, oy: -center.eh * 0.8, r: spanW * 0.42 },
      { ox: 0, oy: center.eh * 0.2, r: spanW * 0.52 },
    ];
    for (const p of puffs) {
      const mg = ctx.createRadialGradient(center.sx + p.ox, baseY + p.oy, 4, center.sx + p.ox, baseY + p.oy, p.r);
      mg.addColorStop(0, pal.mistTint.replace(/[\d.]+\)$/, '0.32)'));
      mg.addColorStop(0.6, pal.mistTint.replace(/[\d.]+\)$/, '0.10)'));
      mg.addColorStop(1, 'rgba(240, 240, 240, 0)');
      ctx.save();
      ctx.translate(center.sx + p.ox, baseY + p.oy);
      ctx.scale(1.18, 0.32);
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  private drawTexturedDiamond(
    sx: number,
    sy: number,
    tw: number,
    th: number,
    texKey: TextureKey,
    seedX: number,
    seedY: number
  ): void {
    const ctx = this.ctx;
    const img = this.bank.textures[texKey];
    const hw = tw / 2;
    const hh = th / 2;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sx, sy - hh);
    ctx.lineTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx - hw, sy);
    ctx.closePath();
    ctx.clip();

    if (img && img.complete && img.naturalWidth > 0) {
      const srcSize = 112;
      const maxOff = Math.max(1, img.naturalWidth - srcSize);
      const ox = ((seedX * 53 + seedY * 29) % maxOff + maxOff) % maxOff;
      const oy = ((seedX * 19 + seedY * 67) % maxOff + maxOff) % maxOff;
      const k = 1 / srcSize;
      ctx.transform(hw * k, hh * k, -hw * k, hh * k, sx, sy - hh);
      ctx.drawImage(img, ox, oy, srcSize, srcSize, 0, 0, srcSize, srcSize);
    } else {
      ctx.fillStyle = texKey === 'grass' ? '#92a452' : texKey === 'water' ? '#4b9fb5' : texKey === 'stone' ? '#dfd6be' : '#d8c59e';
      ctx.fill();
    }
    ctx.restore();
  }

  private drawTexturedFace(
    sx: number,
    sy: number,
    tw: number,
    th: number,
    depth: number,
    side: 'left' | 'right',
    seedX: number,
    seedY: number,
    pal: ThemePalette
  ): void {
    const ctx = this.ctx;
    const hw = tw / 2;
    const hh = th / 2;
    const img = this.bank.textures.cliff;

    ctx.save();
    ctx.beginPath();
    if (side === 'left') {
      ctx.moveTo(sx - hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + depth);
      ctx.lineTo(sx - hw, sy + depth);
    } else {
      ctx.moveTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + depth);
      ctx.lineTo(sx + hw, sy + depth);
    }
    ctx.closePath();
    ctx.clip();

    if (img && img.complete && img.naturalWidth > 0) {
      const iw = 128;
      const ih = Math.min(img.naturalHeight, Math.max(64, Math.floor((depth / Math.max(1, hw)) * 128)));
      const maxOx = Math.max(1, img.naturalWidth - iw);
      const maxOy = Math.max(1, img.naturalHeight - ih);
      const ox = ((seedX * 41 + seedY * 73) % maxOx + maxOx) % maxOx;
      const oy = ((seedX * 17 + seedY * 37) % maxOy + maxOy) % maxOy;
      if (side === 'left') {
        ctx.transform(hw / iw, hh / iw, 0, depth / ih, sx - hw, sy);
      } else {
        ctx.transform(-hw / iw, hh / iw, 0, depth / ih, sx + hw, sy);
      }
      ctx.drawImage(img, ox, oy, iw, ih, 0, 0, iw, ih);
    } else {
      ctx.fillStyle = side === 'left' ? '#b5a486' : '#736c63';
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    if (side === 'left') {
      ctx.moveTo(sx - hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + depth);
      ctx.lineTo(sx - hw, sy + depth);
      ctx.closePath();
      const g = ctx.createLinearGradient(sx - hw, sy, sx, sy + depth);
      g.addColorStop(0, pal.leftTint[0]);
      g.addColorStop(1, pal.leftTint[1]);
      ctx.fillStyle = g;
      ctx.fill();
    } else {
      ctx.moveTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + depth);
      ctx.lineTo(sx + hw, sy + depth);
      ctx.closePath();
      const g = ctx.createLinearGradient(sx, sy, sx + hw, sy + depth);
      g.addColorStop(0, pal.rightTint[0]);
      g.addColorStop(1, pal.rightTint[1]);
      ctx.fillStyle = g;
      ctx.fill();
    }
    ctx.restore();
  }

  private drawBridgeDeck(
    engine: TacticalEngine,
    bx: number,
    by: number,
    sx: number,
    sy: number,
    tw: number,
    th: number,
    bridge: BridgeDef
  ): void {
    const ctx = this.ctx;
    const hw = tw / 2;
    const hh = th / 2;
    const isWood = bridge.style === 'wood';
    const deckColor = isWood ? '#9e6b3f' : '#dcd2bb';
    const edgeColor = isWood ? '#5b391e' : '#857b6c';
    const railColor = isWood ? '#6e4524' : '#e8dfc9';

    const visualAxisY = this.cam.rotation % 2 === 0 ? bridge.axis === 'y' : bridge.axis === 'x';

    ctx.save();
    // Raised underside deck thickness
    ctx.fillStyle = isWood ? 'rgba(66, 40, 22, 0.78)' : 'rgba(98, 92, 84, 0.85)';
    ctx.beginPath();
    ctx.moveTo(sx - hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + 10 * this.cam.zoom);
    ctx.lineTo(sx - hw, sy + 10 * this.cam.zoom);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx, sy + hh + 10 * this.cam.zoom);
    ctx.lineTo(sx + hw, sy + 10 * this.cam.zoom);
    ctx.closePath();
    ctx.fill();

    // Raised deck top
    ctx.beginPath();
    ctx.moveTo(sx, sy - hh * 0.96);
    ctx.lineTo(sx + hw * 0.96, sy);
    ctx.lineTo(sx, sy + hh * 0.96);
    ctx.lineTo(sx - hw * 0.96, sy);
    ctx.closePath();
    ctx.fillStyle = deckColor;
    ctx.fill();
    ctx.strokeStyle = edgeColor;
    ctx.lineWidth = 1.4 * this.cam.zoom;
    ctx.stroke();

    // Subtle plank/flagstone seams
    ctx.strokeStyle = isWood ? 'rgba(54, 30, 14, 0.45)' : 'rgba(84, 76, 66, 0.28)';
    ctx.lineWidth = 1.0 * this.cam.zoom;
    for (let i = -2; i <= 2; i++) {
      const f = i * 0.28;
      if (visualAxisY) {
        ctx.beginPath();
        ctx.moveTo(sx - hw * 0.46 + f * hw * 0.46, sy - hh * 0.46 + f * hh * 0.46);
        ctx.lineTo(sx + hw * 0.46 + f * hw * 0.46, sy + hh * 0.46 - f * hh * 0.46);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(sx - hw * 0.46 - f * hw * 0.46, sy + hh * 0.46 + f * hh * 0.46);
        ctx.lineTo(sx + hw * 0.46 - f * hw * 0.46, sy - hh * 0.46 + f * hh * 0.46);
        ctx.stroke();
      }
    }

    // Continuous sleek parapet curbs ONLY on outer edges (no interior posts!)
    const drawEdgeRail = (side: 'NW' | 'NE' | 'SW' | 'SE') => {
      const sides: Array<'NW' | 'NE' | 'SE' | 'SW'> = ['NW', 'NE', 'SE', 'SW'];
      const s = sides[(sides.indexOf(side) + this.cam.rotation) % 4];
      let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
      if (s === 'NW') { x1 = sx - hw; y1 = sy; x2 = sx; y2 = sy - hh; }
      else if (s === 'NE') { x1 = sx; y1 = sy - hh; x2 = sx + hw; y2 = sy; }
      else if (s === 'SE') { x1 = sx + hw; y1 = sy; x2 = sx; y2 = sy + hh; }
      else { x1 = sx - hw; y1 = sy; x2 = sx; y2 = sy + hh; }
      ctx.strokeStyle = railColor;
      ctx.lineWidth = (isWood ? 3.2 : 4.2) * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(x1, y1 - 3 * this.cam.zoom);
      ctx.lineTo(x2, y2 - 3 * this.cam.zoom);
      ctx.stroke();
      ctx.strokeStyle = edgeColor;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x1, y1 - 4.5 * this.cam.zoom);
      ctx.lineTo(x2, y2 - 4.5 * this.cam.zoom);
      ctx.stroke();
    };

    if (bridge.axis === 'y') {
      if (!getBridgeAt(engine.state, bx - 1, by)) drawEdgeRail('NW');
      if (!getBridgeAt(engine.state, bx + 1, by)) drawEdgeRail('SE');
    } else {
      if (!getBridgeAt(engine.state, bx, by - 1)) drawEdgeRail('NE');
      if (!getBridgeAt(engine.state, bx, by + 1)) drawEdgeRail('SW');
    }
    ctx.restore();
  }

  private drawStaircase(sx: number, sy: number, tw: number, th: number, eh: number, dir: Direction): void {
    const ctx = this.ctx;
    const hw = tw / 2;
    const hh = th / 2;
    const dirs: Direction[] = ['N', 'E', 'S', 'W'];
    const sDir = dirs[(dirs.indexOf(dir) + this.cam.rotation) % 4];
    const steps = 4;

    ctx.save();
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const lift = (t + 1 / steps) * eh * 0.92;
      const stepW = hw * 0.72;
      const stepH = hh * 0.72;
      let ox = 0;
      let oy = 0;
      const off = (t - 0.38);
      switch (sDir) {
        case 'N': ox = off * hw * 0.65; oy = -off * hh * 0.65; break;
        case 'E': ox = off * hw * 0.65; oy = off * hh * 0.65; break;
        case 'S': ox = -off * hw * 0.65; oy = off * hh * 0.65; break;
        case 'W': ox = -off * hw * 0.65; oy = -off * hh * 0.65; break;
      }
      const cx = sx + ox;
      const cy = sy + oy - lift * 0.45;
      ctx.beginPath();
      ctx.moveTo(cx, cy - stepH * 0.36);
      ctx.lineTo(cx + stepW * 0.48, cy);
      ctx.lineTo(cx, cy + stepH * 0.36);
      ctx.lineTo(cx - stepW * 0.48, cy);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? '#e5dbc2' : '#d5c7a8';
      ctx.fill();
      ctx.strokeStyle = 'rgba(58, 46, 36, 0.42)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Tiny vertical stone riser shadow
      ctx.fillStyle = '#8b8070';
      ctx.fillRect(cx - stepW * 0.32, cy + stepH * 0.12, stepW * 0.64, 3.2 * this.cam.zoom);
    }
    ctx.restore();
  }

  private drawLowWall(sx: number, sy: number, tw: number, th: number, wall: WallDef): void {
    const ctx = this.ctx;
    const hw = tw / 2;
    const hh = th / 2;
    const h = 11 * this.cam.zoom;
    const sides: Array<WallDef['side']> = ['NW', 'NE', 'SE', 'SW'];
    const s = sides[(sides.indexOf(wall.side) + this.cam.rotation) % 4];

    let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
    switch (s) {
      case 'NW': x1 = sx - hw; y1 = sy; x2 = sx; y2 = sy - hh; break;
      case 'NE': x1 = sx; y1 = sy - hh; x2 = sx + hw; y2 = sy; break;
      case 'SE': x1 = sx + hw; y1 = sy; x2 = sx; y2 = sy + hh; break;
      case 'SW': x1 = sx - hw; y1 = sy; x2 = sx; y2 = sy + hh; break;
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x2, y2 - h);
    ctx.lineTo(x1, y1 - h);
    ctx.closePath();
    ctx.fillStyle = s === 'NW' || s === 'SW' ? '#cfc2a6' : '#968c7c';
    ctx.fill();
    ctx.strokeStyle = 'rgba(46, 36, 32, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Sunlit stone cap bevel
    ctx.strokeStyle = '#efe5ca';
    ctx.lineWidth = 2.6 * this.cam.zoom;
    ctx.beginPath();
    ctx.moveTo(x1, y1 - h);
    ctx.lineTo(x2, y2 - h);
    ctx.stroke();
    ctx.restore();
  }

  private drawCliffVines(sx: number, sy: number, tw: number, th: number, depth: number, time: number, seed: number): void {
    const ctx = this.ctx;
    const hw = tw / 2;
    const hh = th / 2;
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const f = 0.2 + i * 0.28;
      const side = i % 2 === 0 ? -1 : 1;
      const vx = sx + side * hw * f;
      const vy = sy + hh * (1 - f);
      const len = Math.min(depth * 0.78, (18 + ((seed * 13 + i * 19) % 24)) * this.cam.zoom);
      const sway = Math.sin(time * 1.9 + seed + i) * 2.4 * this.cam.zoom;
      ctx.strokeStyle = '#4e6331';
      ctx.lineWidth = 2 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(vx, vy + 1);
      ctx.quadraticCurveTo(vx + sway, vy + len * 0.5, vx + sway * 1.4, vy + len);
      ctx.stroke();

      ctx.fillStyle = i === 1 ? '#8fa14e' : '#6f873c';
      for (let d = 5; d < len; d += 7 * this.cam.zoom) {
        const lx = vx + sway * (d / len) + (d % 2 === 0 ? -2.5 : 2.5) * this.cam.zoom;
        ctx.beginPath();
        ctx.ellipse(lx, vy + d, 3.2 * this.cam.zoom, 2 * this.cam.zoom, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawBlock(engine: TacticalEngine, x: number, y: number, elev: number, time: number, pal: ThemePalette): void {
    const ctx = this.ctx;
    const { sx, sy, tw, th, eh } = this.project(engine, x, y, elev);
    const hw = tw / 2;
    const hh = th / 2;
    const terrain = engine.getTerrain(x, y);
    const bridge = getBridgeAt(engine.state, x, y);
    const isOpenBridge = bridge && engine.state.stage.waterTiles.every((w) => w.x !== x || w.y !== y);

    if (isOpenBridge && bridge) {
      this.drawBridgeDeck(engine, x, y, sx, sy, tw, th, bridge);
      return;
    }

    const depth = (elev + 2.6) * eh;
    this.drawTexturedFace(sx, sy, tw, th, depth, 'left', x, y, pal);
    this.drawTexturedFace(sx, sy, tw, th, depth, 'right', x + 3, y + 7, pal);

    // Grass moss overhang rim
    if (terrain === 'grass') {
      ctx.fillStyle = 'rgba(104, 126, 56, 0.86)';
      ctx.beginPath();
      ctx.moveTo(sx - hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + 5 * this.cam.zoom);
      ctx.lineTo(sx - hw, sy + 5 * this.cam.zoom);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(64, 82, 36, 0.84)';
      ctx.beginPath();
      ctx.moveTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx, sy + hh + 4.5 * this.cam.zoom);
      ctx.lineTo(sx + hw, sy + 4.5 * this.cam.zoom);
      ctx.closePath();
      ctx.fill();
    }

    // Hanging vines on curated cliff rims
    if (engine.state.stage.vines.some((v) => v.x === x && v.y === y)) {
      this.drawCliffVines(sx, sy, tw, th, depth, time, x * 7 + y * 13);
    }

    // Top surface
    const texKey: TextureKey = bridge
      ? 'water'
      : terrain === 'abyss' || terrain === 'bridge'
      ? 'stone'
      : terrain;
    this.drawTexturedDiamond(sx, sy, tw + 0.6, th + 0.6, texKey, x, y);

    if (texKey === 'water') {
      this.atmosphere.drawWaterShimmer(ctx, sx, sy, tw, th, time, x, y);
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, sy - hh);
      ctx.lineTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx - hw, sy);
      ctx.closePath();
      ctx.fillStyle = pal.warmTop;
      ctx.fill();
      if ((x + y) % 2 === 1) {
        ctx.fillStyle = 'rgba(40, 34, 28, 0.05)';
        ctx.fill();
      }
      ctx.restore();
    }

    // Step AO shadow from higher neighbor
    if (getElev(engine.state, x - 1, y) > elev || getElev(engine.state, x, y - 1) > elev) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, sy - hh);
      ctx.lineTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx - hw, sy);
      ctx.closePath();
      const ao = ctx.createLinearGradient(sx - hw * 0.5, sy - hh * 0.5, sx + hw * 0.4, sy + hh * 0.4);
      ao.addColorStop(0, 'rgba(22, 28, 46, 0.24)');
      ao.addColorStop(1, 'rgba(22, 28, 46, 0.02)');
      ctx.fillStyle = ao;
      ctx.fill();
      ctx.restore();
    }

    // Subtle rounded inner tile bevel (Sword of Convallaria feel!)
    ctx.strokeStyle = 'rgba(62, 50, 38, 0.24)';
    ctx.lineWidth = 0.95;
    this.traceRoundedPoly(
      [
        { x: sx, y: sy - hh * 0.94 },
        { x: sx + hw * 0.94, y: sy },
        { x: sx, y: sy + hh * 0.94 },
        { x: sx - hw * 0.94, y: sy },
      ],
      0.14
    );
    ctx.stroke();

    if (elev >= 1) {
      ctx.strokeStyle = 'rgba(255, 245, 206, 0.34)';
      ctx.lineWidth = 1.2 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(sx - hw + 1, sy);
      ctx.lineTo(sx, sy - hh + 1);
      ctx.stroke();
    }

    // Bridge deck spanning over stream!
    if (bridge) {
      this.drawBridgeDeck(engine, x, y, sx, sy - 2 * this.cam.zoom, tw, th, bridge);
    }

    // Stone staircases connecting Δ = 1 steps
    const stair = engine.state.stage.stairs.find((st) => st.x === x && st.y === y);
    if (stair) {
      this.drawStaircase(sx, sy, tw, th, eh, stair.dir);
    }

    // Low ruined stone parapet walls
    const wallsHere = engine.state.stage.walls.filter((w) => w.x === x && w.y === y);
    for (const w of wallsHere) {
      this.drawLowWall(sx, sy, tw, th, w);
    }

    // Animated waterfall ONLY on exposed abyss edge in current view!
    const wf = engine.state.stage.waterfallEdges.find((w) => w.x === x && w.y === y);
    if (wf && texKey === 'water' && this.cam.rotation === 0) {
      const next = wf.side === 'right' ? { x: x + 1, y } : { x, y: y + 1 };
      if (getElev(engine.state, next.x, next.y) < 0) {
        this.drawWaterfall(sx, sy, tw, th, depth + 150 * this.cam.zoom, wf.side, time, pal);
      }
    }
  }

  private drawWaterfall(
    sx: number,
    sy: number,
    tw: number,
    th: number,
    dropLen: number,
    side: 'left' | 'right',
    time: number,
    pal: ThemePalette
  ): void {
    const ctx = this.ctx;
    const hw = tw / 2;
    const hh = th / 2;
    ctx.save();
    ctx.beginPath();
    if (side === 'left') {
      ctx.moveTo(sx - hw * 0.92, sy + 1);
      ctx.lineTo(sx - hw * 0.06, sy + hh - 1);
      ctx.lineTo(sx - hw * 0.06, sy + hh + dropLen);
      ctx.lineTo(sx - hw * 0.92, sy + dropLen);
    } else {
      ctx.moveTo(sx + hw * 0.92, sy + 1);
      ctx.lineTo(sx + hw * 0.06, sy + hh - 1);
      ctx.lineTo(sx + hw * 0.06, sy + hh + dropLen);
      ctx.lineTo(sx + hw * 0.92, sy + dropLen);
    }
    ctx.closePath();

    const g = ctx.createLinearGradient(0, sy, 0, sy + hh + dropLen);
    g.addColorStop(0, 'rgba(132, 224, 236, 0.92)');
    g.addColorStop(0.28, 'rgba(66, 158, 182, 0.78)');
    g.addColorStop(0.58, 'rgba(164, 226, 238, 0.36)');
    g.addColorStop(0.84, 'rgba(244, 242, 234, 0.08)');
    g.addColorStop(1, 'rgba(244, 242, 234, 0)');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.clip();

    ctx.strokeStyle = 'rgba(246, 252, 255, 0.56)';
    ctx.lineWidth = 2 * this.cam.zoom;
    const dir = side === 'left' ? -1 : 1;
    for (let i = 0; i < 6; i++) {
      const f = (i + 0.5) / 6;
      const ox = sx + dir * hw * f * 0.86;
      const oyBase = sy + hh * (1 - f);
      const scroll = (time * 90 + i * 37) % (dropLen * 0.9);
      ctx.globalAlpha = Math.max(0, 1 - scroll / (dropLen * 0.85));
      ctx.beginPath();
      ctx.moveTo(ox, oyBase + scroll - 22);
      ctx.lineTo(ox, oyBase + scroll + 14);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Billowing mist clouds fading waterfall base cleanly into abyss
    const mistX = sx + (side === 'left' ? -hw * 0.46 : hw * 0.46);
    const mistY = sy + hh + dropLen * 0.55;
    for (let i = 0; i < 3; i++) {
      const drift = Math.sin(time * 1.4 + i * 2.1) * 9 * this.cam.zoom;
      const r = (32 + i * 15) * this.cam.zoom;
      const mg = ctx.createRadialGradient(
        mistX + drift + (i - 1) * 12 * this.cam.zoom,
        mistY + i * 12 * this.cam.zoom,
        2,
        mistX + drift + (i - 1) * 12 * this.cam.zoom,
        mistY + i * 12 * this.cam.zoom,
        r
      );
      mg.addColorStop(0, pal.mistTint);
      mg.addColorStop(0.55, pal.mistTint.replace(/[\d.]+\)$/, '0.14)'));
      mg.addColorStop(1, 'rgba(232, 238, 242, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mistX + drift + (i - 1) * 12 * this.cam.zoom, mistY + i * 12 * this.cam.zoom, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const x1 = side === 'left' ? sx - hw * 0.9 : sx + hw * 0.9;
    const x2 = side === 'left' ? sx - hw * 0.08 : sx + hw * 0.08;
    ctx.strokeStyle = 'rgba(245, 253, 255, 0.85)';
    ctx.lineWidth = 3.2 * this.cam.zoom;
    ctx.beginPath();
    ctx.moveTo(x1, sy + 2);
    ctx.lineTo(x2, sy + hh);
    ctx.stroke();
  }

  private traceRoundedPoly(pts: Coord[], radiusRatio = 0.14): void {
    const ctx = this.ctx;
    const n = pts.length;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const prev = pts[(i + n - 1) % n];
      const curr = pts[i];
      const next = pts[(i + 1) % n];
      const sx = curr.x + (prev.x - curr.x) * radiusRatio;
      const sy = curr.y + (prev.y - curr.y) * radiusRatio;
      const ex = curr.x + (next.x - curr.x) * radiusRatio;
      const ey = curr.y + (next.y - curr.y) * radiusRatio;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
      ctx.quadraticCurveTo(curr.x, curr.y, ex, ey);
    }
    ctx.closePath();
  }

  private drawPaintedTileQuad(
    engine: TacticalEngine,
    x: number,
    y: number,
    elev: number,
    fill: string | null,
    stroke: string | null,
    lw = 1.4,
    inset = 1.0,
    extrude3D = false,
    extraOffsetZ?: number,
    skirtColor?: [number, number, number],
    hasNeighborAtOrAbove?: (nx: number, ny: number, elev: number) => boolean
  ): void {
    const cfg = this.getPaintedCfg(engine);
    if (!cfg) return;
    const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
    const raw = paintedTileCorners(x, y, elev, cfg, rect, extraOffsetZ);
    const center = paintedProject(x, y, elev, cfg, rect, extraOffsetZ === undefined, extraOffsetZ);
    const q = inset === 1.0
      ? raw
      : (raw.map((pt) => ({
          x: center.sx + (pt.x - center.sx) * inset,
          y: center.sy + (pt.y - center.sy) * inset,
        })) as [Coord, Coord, Coord, Coord]);

    const ctx = this.ctx;
    ctx.save();
    // Subtle 3D extruded translucent side-skirt on elevated tiles (makes elevation pop in 3D over the painting!)
    if (extrude3D && elev > 0) {
      const skirtH = Math.min(18, 8 * this.cam.zoom);
      const drawSkirt = (a: Coord, b: Coord, col: string) => {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(b.x, b.y + skirtH);
        ctx.lineTo(a.x, a.y + skirtH);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
      };
      const checkNeighbor = hasNeighborAtOrAbove ?? ((nx, ny, e) => engine.getElev(nx, ny) >= e);
      const leftCol = skirtColor
        ? `rgba(${Math.round(skirtColor[0] * 0.62)}, ${Math.round(skirtColor[1] * 0.62)}, ${Math.round(skirtColor[2] * 0.62)}, 0.28)`
        : 'rgba(220, 195, 130, 0.24)';
      const rightCol = skirtColor
        ? `rgba(${Math.round(skirtColor[0] * 0.36)}, ${Math.round(skirtColor[1] * 0.36)}, ${Math.round(skirtColor[2] * 0.36)}, 0.34)`
        : 'rgba(54, 62, 82, 0.34)';
      // Front-left edge (q[3] -> q[2]) & front-right edge (q[2] -> q[1])
      if (!checkNeighbor(x, y + 1, elev)) drawSkirt(q[3], q[2], leftCol);
      if (!checkNeighbor(x + 1, y, elev)) drawSkirt(q[2], q[1], rightCol);
    }

    // Subtle rounded border-radius on tiles (Sword of Convallaria style!)
    this.traceRoundedPoly(q, 0.15);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawTileHighlight(sx: number, sy: number, tw: number, th: number, fill: string, stroke: string, pulse = 0): void {
    const ctx = this.ctx;
    const sc = 0.85 + pulse * 0.025;
    const hw = (tw / 2) * sc;
    const hh = (th / 2) * sc;
    ctx.save();
    this.traceRoundedPoly(
      [
        { x: sx, y: sy - hh },
        { x: sx + hw, y: sy },
        { x: sx, y: sy + hh },
        { x: sx - hw, y: sy },
      ],
      0.16
    );
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.1 * this.cam.zoom;
    ctx.stroke();
    ctx.restore();
  }

  private drawTelegraphedCasts(engine: TacticalEngine, time: number): void {
    const casts = engine.state.pendingCasts;
    if (!casts || casts.length === 0) return;
    const ctx = this.ctx;
    const pulse = 0.5 + 0.5 * Math.sin(time * 7.2);
    const paintedCfg = this.getPaintedCfg(engine);

    for (const cast of casts) {
      const owner = engine.state.units.find((u) => u.id === cast.casterId && u.alive && !u.falling);
      if (!owner) continue;

      let heroesInside = 0;
      const seenHeroes = new Set<string>();

      for (const t of cast.tiles) {
        const tile = getTileAt(engine.state, t.x, t.y, t.layerId);
        if (!tile) continue;
        const blocked = isCastTileBlocked(engine.state, cast, t);
        if (!blocked) {
          const occ = getUnitAt(engine.state, t.x, t.y, tile.layerId || undefined);
          if (occ && occ.alive && !occ.falling && occ.team !== cast.team && !seenHeroes.has(occ.id)) {
            seenHeroes.add(occ.id);
            heroesInside++;
          }
        }

        const fill = blocked
          ? 'rgba(56, 189, 248, 0.22)'
          : cast.splitDamage
          ? `rgba(245, 158, 11, ${(0.28 + pulse * 0.22).toFixed(3)})`
          : `rgba(239, 68, 68, ${(0.28 + pulse * 0.24).toFixed(3)})`;
        const stroke = blocked
          ? 'rgba(125, 211, 252, 0.92)'
          : cast.splitDamage
          ? `rgba(254, 240, 138, ${(0.72 + pulse * 0.26).toFixed(3)})`
          : `rgba(254, 202, 202, ${(0.72 + pulse * 0.28).toFixed(3)})`;

        if (paintedCfg) {
          this.drawPaintedTileQuad(
            engine,
            t.x,
            t.y,
            tile.elev,
            fill,
            stroke,
            (blocked ? 1.8 : 2.3) * this.cam.zoom,
            0.94,
            false,
            tile.offsetZ
          );
        } else {
          const p = this.project(engine, t.x, t.y, tile.elev);
          ctx.save();
          ctx.fillStyle = fill;
          ctx.strokeStyle = stroke;
          ctx.lineWidth = (blocked ? 1.6 : 2.1) * this.cam.zoom;
          ctx.beginPath();
          ctx.moveTo(p.sx, p.sy - p.th * 0.5);
          ctx.lineTo(p.sx + p.tw * 0.5, p.sy);
          ctx.lineTo(p.sx, p.sy + p.th * 0.5);
          ctx.lineTo(p.sx - p.tw * 0.5, p.sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        if (blocked) {
          const bp = this.project(engine, t.x, t.y, tile.elev, paintedCfg ? tile.offsetZ : undefined);
          ctx.save();
          ctx.font = `bold ${Math.round(11 * this.cam.zoom)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#e0f2fe';
          ctx.fillText('🛡', bp.sx, bp.sy);
          ctx.restore();
        }
      }

      // Epicenter pulsing ring + split damage counter
      const ep = this.projectRef(engine, cast.target);
      if (owner.x !== cast.target.x || owner.y !== cast.target.y) {
        const op = this.projectRef(engine, { x: owner.x, y: owner.y, layerId: owner.layerId });
        const startY = op.sy - op.tw * 0.56;
        const midX = (op.sx + ep.sx) * 0.5;
        const arcLift = Math.max(28, Math.hypot(ep.sx - op.sx, ep.sy - startY) * 0.28) * this.cam.zoom;
        const midY = Math.min(startY, ep.sy) - arcLift;
        ctx.save();
        ctx.strokeStyle = cast.splitDamage ? 'rgba(253, 224, 71, 0.72)' : 'rgba(248, 113, 113, 0.72)';
        ctx.lineWidth = 2.0 * this.cam.zoom;
        ctx.setLineDash([7 * this.cam.zoom, 6 * this.cam.zoom]);
        ctx.lineDashOffset = -time * 38 * this.cam.zoom;
        ctx.beginPath();
        ctx.moveTo(op.sx, startY);
        ctx.quadraticCurveTo(midX, midY, ep.sx, ep.sy);
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      const ringR = (0.35 + ((time * 1.15) % 1) * 0.65) * ep.tw * 0.9;
      ctx.globalAlpha = Math.max(0.08, 0.85 * (1 - ((time * 1.15) % 1)));
      ctx.strokeStyle = cast.splitDamage ? '#fde047' : '#fca5a5';
      ctx.lineWidth = 2.4 * this.cam.zoom;
      ctx.beginPath();
      ctx.ellipse(ep.sx, ep.sy, ringR, ringR * 0.52, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const badgeText = cast.splitDamage
        ? `÷${Math.max(1, heroesInside)} DIVIDIR`
        : cast.blockedByObstacles
        ? `🛡 ${cast.castLabel ?? 'COBRIR'}`
        : `⚠ ${cast.castLabel ?? 'PERIGO'}`;
      const badgeColor = cast.splitDamage
        ? heroesInside >= 2
          ? '#86efac'
          : '#fde047'
        : cast.blockedByObstacles
        ? '#7dd3fc'
        : '#fca5a5';

      ctx.save();
      const bob = Math.sin(time * 5.2) * 3 * this.cam.zoom;
      const by = ep.sy - 26 * this.cam.zoom + bob;
      ctx.font = `900 ${Math.round(10.5 * this.cam.zoom)}px Inter, sans-serif`;
      const tw = ctx.measureText(badgeText).width + 14 * this.cam.zoom;
      const bh = 18 * this.cam.zoom;
      ctx.fillStyle = 'rgba(10, 14, 24, 0.9)';
      ctx.strokeStyle = badgeColor;
      ctx.lineWidth = 1.6 * this.cam.zoom;
      ctx.beginPath();
      ctx.roundRect(ep.sx - tw / 2, by - bh / 2, tw, bh, 9 * this.cam.zoom);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = badgeColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, ep.sx, by + 0.5 * this.cam.zoom);
      ctx.restore();

      // Small countdown badge above channeling caster
      const cp = this.projectRef(engine, { x: owner.x, y: owner.y, layerId: owner.layerId });
      ctx.save();
      const cText = `⏳ ${cast.turnsLeft}t`;
      const cy = cp.sy - 74 * this.cam.zoom + bob * 0.6;
      ctx.font = `900 ${Math.round(10 * this.cam.zoom)}px Inter, sans-serif`;
      const ctw = ctx.measureText(cText).width + 10 * this.cam.zoom;
      ctx.fillStyle = 'rgba(127, 29, 29, 0.92)';
      ctx.strokeStyle = cast.color;
      ctx.lineWidth = 1.3 * this.cam.zoom;
      ctx.beginPath();
      ctx.roundRect(cp.sx - ctw / 2, cy - 8 * this.cam.zoom, ctw, 16 * this.cam.zoom, 8 * this.cam.zoom);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cText, cp.sx, cy + 0.5 * this.cam.zoom);
      ctx.restore();
    }
  }

  private drawFieldBanners(engine: TacticalEngine, time: number): void {
    const banners = engine.state.banners;
    if (!banners || banners.length === 0) return;
    const ctx = this.ctx;
    const z = this.cam.zoom;

    for (const b of banners) {
      if (b.hp <= 0) continue;
      const bp = this.projectRef(engine, { x: b.x, y: b.y, layerId: b.layerId });
      const isAlly = b.team === 'hero';
      const primary = isAlly ? '#38bdf8' : '#f87171';
      const accent = isAlly ? '#fde047' : '#fca5a5';
      const pulse = 0.5 + Math.sin(time * 3.8) * 0.5;

      // Soft buff aura diamond overlay across affected Manhattan radius
      ctx.save();
      for (const tile of this.getStageTilesCached(engine).tiles) {
        const d = Math.abs(tile.x - b.x) + Math.abs(tile.y - b.y);
        if (d > b.radius) continue;
        const tp = this.project(engine, tile.x, tile.y, tile.elev, tile.offsetZ);
        const hw = tp.tw * 0.48;
        const hh = tp.th * 0.48;
        ctx.beginPath();
        ctx.moveTo(tp.sx, tp.sy - hh);
        ctx.lineTo(tp.sx + hw, tp.sy);
        ctx.lineTo(tp.sx, tp.sy + hh);
        ctx.lineTo(tp.sx - hw, tp.sy);
        ctx.closePath();
        ctx.fillStyle = isAlly
          ? `rgba(56, 189, 248, ${0.08 + pulse * 0.05})`
          : `rgba(248, 113, 113, ${0.08 + pulse * 0.05})`;
        ctx.fill();
        if (d === b.radius) {
          ctx.strokeStyle = isAlly ? 'rgba(253, 224, 71, 0.35)' : 'rgba(252, 165, 165, 0.35)';
          ctx.lineWidth = Math.max(1, 1.1 * z);
          ctx.stroke();
        }
      }

      // Ground pedestal shadow
      ctx.fillStyle = 'rgba(10, 14, 24, 0.48)';
      ctx.beginPath();
      ctx.ellipse(bp.sx, bp.sy + 2 * z, 11 * z, 5.5 * z, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pole
      const poleH = 44 * z;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.8 * z;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bp.sx, bp.sy);
      ctx.lineTo(bp.sx, bp.sy - poleH);
      ctx.stroke();

      // Waving cloth pennant
      const wave = Math.sin(time * 5.6 + b.x) * 3.5 * z;
      const topY = bp.sy - poleH + 2 * z;
      ctx.beginPath();
      ctx.moveTo(bp.sx, topY);
      ctx.quadraticCurveTo(bp.sx + 13 * z, topY + wave * 0.6, bp.sx + 24 * z, topY + 6 * z + wave);
      ctx.lineTo(bp.sx + 18 * z, topY + 12 * z + wave * 0.8);
      ctx.lineTo(bp.sx + 24 * z, topY + 18 * z + wave);
      ctx.quadraticCurveTo(bp.sx + 12 * z, topY + 18 * z + wave * 0.4, bp.sx, topY + 20 * z);
      ctx.closePath();
      ctx.fillStyle = primary;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5 * z;
      ctx.fill();
      ctx.stroke();

      // Gold finial orb
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(bp.sx, bp.sy - poleH, 3.2 * z, 0, Math.PI * 2);
      ctx.fill();

      // Compact HP bar above banner
      const barW = 30 * z;
      const barH = 4.5 * z;
      const bx = bp.sx - barW * 0.5;
      const by = bp.sy - poleH - 11 * z;
      const ratio = Math.max(0, Math.min(1, b.hp / Math.max(1, b.maxHp)));
      ctx.fillStyle = 'rgba(10, 14, 24, 0.85)';
      ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      ctx.fillStyle = ratio > 0.45 ? accent : '#ef4444';
      ctx.fillRect(bx, by, barW * ratio, barH);
      ctx.restore();
    }
  }

  private drawProp(
    engine: TacticalEngine,
    x: number,
    y: number,
    elev: number,
    prop: PropType,
    time: number,
    extraOffsetZ?: number
  ): void {
    const ctx = this.ctx;
    const { sx, sy, tw, th } = this.project(engine, x, y, elev, extraOffsetZ);
    const img = this.bank.props[prop];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    ctx.save();
    if (prop === 'grass-tuft') {
      const w = tw * 0.72;
      const h = w * 0.66;
      const sway = Math.sin(time * 2.1 + x * 1.3 + y * 0.7) * 0.06;
      ctx.translate(sx, sy + th * 0.14);
      ctx.transform(1, 0, sway, 1, 0, 0);
      ctx.drawImage(img, -w / 2, -h * 0.92, w, h);
      ctx.restore();
      return;
    }

    ctx.fillStyle = 'rgba(26, 30, 44, 0.30)';
    ctx.beginPath();
    ctx.ellipse(sx + 5 * this.cam.zoom, sy + 2 * this.cam.zoom, tw * 0.3, th * 0.27, 0.18, 0, Math.PI * 2);
    ctx.fill();

    if (prop === 'pillar' || prop === 'pillar-broken') {
      const h = tw * (prop === 'pillar' ? 1.56 : 1.24);
      const w = h * 0.68;
      ctx.drawImage(img, sx - w / 2, sy - h * 0.92 + th * 0.16, w, h);
    } else if (prop === 'shrine') {
      const h = tw * 1.24;
      const w = h;
      const pulse = 0.5 + Math.sin(time * 3.1 + x) * 0.5;
      const sg = ctx.createRadialGradient(sx, sy - tw * 0.42, 4, sx, sy - tw * 0.42, tw * 0.72);
      sg.addColorStop(0, `rgba(140, 232, 255, ${0.30 + pulse * 0.18})`);
      sg.addColorStop(0.55, `rgba(250, 224, 130, ${0.14 + pulse * 0.1})`);
      sg.addColorStop(1, 'rgba(140, 232, 255, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy - tw * 0.42, tw * 0.72, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(125, 224, 248, ${0.34 + pulse * 0.28})`;
      ctx.lineWidth = 2 * this.cam.zoom;
      ctx.beginPath();
      ctx.ellipse(sx, sy, tw * (0.50 + pulse * 0.05), th * (0.46 + pulse * 0.04), 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.drawImage(img, sx - w / 2, sy - h * 0.90 + th * 0.18 + Math.sin(time * 2.4 + x) * 1.8 * this.cam.zoom, w, h);
    } else if (prop === 'barrel-explosive') {
      const pulse = 0.5 + Math.sin(time * 4.5 + x) * 0.5;
      const glow = ctx.createRadialGradient(sx, sy - tw * 0.28, 3, sx, sy - tw * 0.28, tw * 0.58);
      glow.addColorStop(0, `rgba(255, 148, 48, ${0.30 + pulse * 0.20})`);
      glow.addColorStop(1, 'rgba(255, 100, 30, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy - tw * 0.28, tw * 0.58, 0, Math.PI * 2);
      ctx.fill();
      const s = tw * 0.82;
      ctx.drawImage(img, sx - s / 2, sy - s * 0.88 + th * 0.18, s, s);
    } else if (prop === 'barrel' || prop === 'crate') {
      const s = tw * 0.76;
      ctx.drawImage(img, sx - s / 2, sy - s * 0.9 + th * 0.16, s, s);
    } else if (prop === 'boulder') {
      const w = tw * 0.94;
      const h = w * 0.92;
      ctx.drawImage(img, sx - w / 2, sy - h * 0.84 + th * 0.2, w, h);
    }
    ctx.restore();
  }

  private matchesTileRef(ref: TileRef | null | undefined, x: number, y: number, layerId?: string): boolean {
    if (!ref || ref.x !== x || ref.y !== y) return false;
    return !ref.layerId || ref.layerId === layerId;
  }

  private drawDeployTileOverlay(
    sx: number,
    sy: number,
    tw: number,
    th: number,
    occupant: Unit | null,
    isSelectedHero: boolean,
    isHovered: boolean,
    time: number
  ): void {
    const ctx = this.ctx;
    const z = this.cam.zoom;
    const pulse = 0.5 + Math.sin(time * 5.2) * 0.5;

    ctx.save();
    if (isHovered) {
      // Extra crisp golden-white outer border on hovered deploy tile
      const hw = (tw / 2) * 0.94;
      const hh = (th / 2) * 0.94;
      this.traceRoundedPoly(
        [
          { x: sx, y: sy - hh },
          { x: sx + hw, y: sy },
          { x: sx, y: sy + hh },
          { x: sx - hw, y: sy },
        ],
        0.16
      );
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.95)';
      ctx.lineWidth = 1.8 * z;
      ctx.stroke();
    }

    if (occupant && occupant.team === 'hero') {
      // Highlight ring beneath positioned hero
      const glowRgb = isSelectedHero ? '253, 224, 71' : '125, 211, 252';
      const spot = ctx.createRadialGradient(sx, sy, 2, sx, sy, tw * (isSelectedHero ? 0.58 : 0.46));
      spot.addColorStop(0, `rgba(${glowRgb}, ${isSelectedHero ? 0.44 + pulse * 0.18 : 0.28 + pulse * 0.1})`);
      spot.addColorStop(1, `rgba(${glowRgb}, 0)`);
      ctx.fillStyle = spot;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 1, tw * 0.52, th * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isSelectedHero
        ? `rgba(255, 251, 235, ${0.85 + pulse * 0.15})`
        : `rgba(186, 230, 253, ${0.72 + pulse * 0.22})`;
      ctx.lineWidth = (isSelectedHero ? 2.8 : 2.0) * z;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 1, tw * (0.37 + pulse * 0.03), th * (0.33 + pulse * 0.03), 0, 0, Math.PI * 2);
      ctx.stroke();

      if (isSelectedHero) {
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.62 + pulse * 0.32})`;
        ctx.lineWidth = 1.8 * z;
        ctx.beginPath();
        ctx.ellipse(sx, sy + 1, tw * (0.47 + pulse * 0.05), th * (0.42 + pulse * 0.05), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      // Empty deploy tile: small pulsing isometric respawn diamond marker at center
      const dScale = (isHovered ? 1.18 : 1.0) + pulse * 0.1;
      const dw = tw * 0.17 * dScale;
      const dh = th * 0.17 * dScale;
      ctx.fillStyle = isHovered ? 'rgba(255, 251, 235, 0.92)' : 'rgba(56, 189, 248, 0.45)';
      ctx.strokeStyle = isHovered ? '#ffffff' : '#fef08a';
      ctx.lineWidth = 1.6 * z;
      ctx.beginPath();
      ctx.moveTo(sx, sy - dh);
      ctx.lineTo(sx + dw, sy);
      ctx.lineTo(sx, sy + dh);
      ctx.lineTo(sx - dw, sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fffdf2';
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2 * z, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawPendingTargetReticle(engine: TacticalEngine, target: TileRef, time: number): void {
    const tile = getTileAt(engine.state, target.x, target.y, target.layerId);
    const elev = Math.max(0, tile?.elev ?? engine.getElev(target.x, target.y, target.layerId));
    const offZ = this.getPaintedCfg(engine) ? (tile?.offsetZ ?? 0) : undefined;
    const p = this.project(engine, target.x, target.y, elev, offZ);
    const ctx = this.ctx;
    const z = this.cam.zoom;
    const pulse = 0.5 + Math.sin(time * 6.8) * 0.5;

    ctx.save();
    // Warm golden radial aura over locked target tile
    const aura = ctx.createRadialGradient(p.sx, p.sy, 2, p.sx, p.sy, p.tw * 0.65);
    aura.addColorStop(0, `rgba(253, 224, 71, ${0.30 + pulse * 0.18})`);
    aura.addColorStop(0.65, `rgba(251, 191, 36, ${0.14 + pulse * 0.08})`);
    aura.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.ellipse(p.sx, p.sy, p.tw * 0.62, p.th * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();

    // Outer & inner pulsing golden isometric target rings
    ctx.strokeStyle = `rgba(254, 240, 138, ${0.72 + pulse * 0.28})`;
    ctx.lineWidth = 2.6 * z;
    ctx.beginPath();
    ctx.ellipse(p.sx, p.sy, p.tw * (0.48 + pulse * 0.05), p.th * (0.44 + pulse * 0.05), 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#fffbeb';
    ctx.lineWidth = 1.6 * z;
    ctx.setLineDash([5 * z, 4 * z]);
    ctx.lineDashOffset = -time * 24 * z;
    ctx.beginPath();
    ctx.ellipse(p.sx, p.sy, p.tw * 0.36, p.th * 0.32, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4 pulsing cardinal crosshair ticks pointing inward
    const tickIn = (3.5 + pulse * 2.5) * z;
    const rx = p.tw * 0.50;
    const ry = p.th * 0.46;
    const ticks: Array<[number, number, number, number]> = [
      [p.sx, p.sy - ry - 5 * z, p.sx, p.sy - ry + tickIn],
      [p.sx, p.sy + ry + 5 * z, p.sx, p.sy + ry - tickIn],
      [p.sx - rx - 6 * z, p.sy, p.sx - rx + tickIn, p.sy],
      [p.sx + rx + 6 * z, p.sy, p.sx + rx - tickIn, p.sy],
    ];
    ctx.lineCap = 'round';
    for (const [x1, y1, x2, y2] of ticks) {
      ctx.strokeStyle = 'rgba(20, 16, 12, 0.75)';
      ctx.lineWidth = 4.2 * z;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.2 * z;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Floating locked-target diamond beacon above tile
    const by = p.sy - p.tw * 0.92 + Math.sin(time * 5.6) * 3 * z;
    const dr = 5.6 * z;
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#1f1610';
    ctx.lineWidth = 1.4 * z;
    ctx.beginPath();
    ctx.moveTo(p.sx, by - dr * 1.25);
    ctx.lineTo(p.sx + dr, by);
    ctx.lineTo(p.sx, by + dr * 1.25);
    ctx.lineTo(p.sx - dr, by);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawUnit(engine: TacticalEngine, u: Unit, time: number, dt: number, showOverlays = true, deploySelected = false): void {
    const ctx = this.ctx;
    const v = this.ensureVisual(engine, u);
    const unitTile = getUnitTile(engine.state, u);
    const tz = Math.max(0, unitTile?.elev ?? engine.getElev(u.x, u.y));
    const tOffZ = unitTile?.offsetZ ?? 0;

    const wantRight = facingIsScreenRight(u.facing, this.cam.rotation);
    const baseFacesRight = u.team === 'hero';
    const flipX = wantRight !== baseFacesRight;

    const res = this.animator.step(
      u.id,
      u.x,
      u.y,
      tz,
      tOffZ,
      dt,
      time,
      u.flying,
      (mx, my, mz, moff, isLeaping, isPushed) => {
        if ((isLeaping || isPushed) && Math.random() < dt * 24) {
          const mp = this.project(engine, mx, my, mz, this.getPaintedCfg(engine) ? moff : undefined);
          const mSize = mp.tw * (u.isBoss ? 1.24 : u.flying ? 1.12 : 1.02);
          this.animator.pushAfterimage(
            u.id,
            mp.sx,
            mp.sy - mSize * 0.38,
            mSize,
            flipX,
            isPushed ? '#fb923c' : '#fde68a'
          );
        }
      }
    );

    v.x = res.x;
    v.y = res.y;
    v.z = res.z;
    v.offZ = res.offZ;

    const p = this.project(
      engine,
      res.x,
      res.y,
      res.z,
      this.getPaintedCfg(engine) ? res.offZ : undefined
    );

    if (res.landingImpact) {
      this.spawnSparks(p.sx, p.sy, '#f6e7be', 5, 42);
    }

    const bobSpeed = u.flying ? 5.4 : 3.0;
    const bobAmp = u.flying ? 5.6 : 1.5;
    const bob = Math.sin(time * bobSpeed + v.bobSeed) * bobAmp * this.cam.zoom;
    const hoverLift = u.flying ? 12 * this.cam.zoom : 0;
    const size = p.tw * (u.isBoss ? 1.28 : u.flying ? 1.14 : 1.06);

    const spr = this.bank.sprites[u.sprite];
    if (!spr || !spr.complete || spr.naturalWidth === 0) return;

    const flCanvas = this.bank.spriteFlashes[u.sprite];
    this.animator.drawAfterimages(ctx, u.id, spr, flCanvas, dt);

    if (res.alpha <= 0.01) return;

    const animState = this.animator.get(u.id);
    const isFallingOut = u.falling || Boolean(animState && animState.fallT > 0);
    const sx = p.sx + res.offsetX * this.cam.zoom;
    const sy = p.sy + res.offsetY * this.cam.zoom;

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, res.alpha));

    if (!isFallingOut) {
      const shScale = u.flying ? 0.24 : 0.32;
      const shShrink = Math.max(0.45, 1 - res.hopArc / 90);
      ctx.fillStyle = u.flying ? 'rgba(22, 26, 40, 0.24)' : 'rgba(22, 26, 40, 0.40)';
      ctx.beginPath();
      ctx.ellipse(p.sx + 4 * this.cam.zoom, p.sy + 3 * this.cam.zoom, p.tw * shScale * shShrink, p.th * 0.27 * shShrink, 0.16, 0, Math.PI * 2);
      ctx.fill();
    }

    const act = engine.getActive();
    const isActiveUnit = Boolean(showOverlays && act && act.id === u.id && u.alive && !u.falling);
    if (isActiveUnit && !isFallingOut) {
      const rp = 0.5 + Math.sin(time * 4.8) * 0.5;
      const isHeroAct = u.team === 'hero';
      const glowRgb = isHeroAct ? '254, 224, 102' : '251, 130, 102';

      const spot = ctx.createRadialGradient(p.sx, p.sy, 2, p.sx, p.sy, p.tw * 0.62);
      spot.addColorStop(0, `rgba(${glowRgb}, ${0.40 + rp * 0.16})`);
      spot.addColorStop(1, `rgba(${glowRgb}, 0)`);
      ctx.fillStyle = spot;
      ctx.beginPath();
      ctx.ellipse(p.sx, p.sy + 1, p.tw * 0.58, p.th * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();

      const beam = ctx.createLinearGradient(p.sx, p.sy - size * 1.18, p.sx, p.sy + 6);
      beam.addColorStop(0, `rgba(${glowRgb}, 0)`);
      beam.addColorStop(0.65, `rgba(${glowRgb}, ${0.15 + rp * 0.08})`);
      beam.addColorStop(1, `rgba(${glowRgb}, 0.26)`);
      ctx.fillStyle = beam;
      ctx.fillRect(p.sx - p.tw * 0.30, p.sy - size * 1.18, p.tw * 0.60, size * 1.18 + 6);

      ctx.strokeStyle = `rgba(${glowRgb}, ${0.42 + rp * 0.30})`;
      ctx.lineWidth = 1.6 * this.cam.zoom;
      ctx.beginPath();
      ctx.ellipse(p.sx, p.sy + 1, p.tw * (0.48 + rp * 0.06), p.th * (0.43 + rp * 0.05), 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(${glowRgb}, ${0.88 + rp * 0.12})`;
      ctx.lineWidth = 3.0 * this.cam.zoom;
      ctx.beginPath();
      ctx.ellipse(p.sx, p.sy + 1, p.tw * (0.37 + rp * 0.025), p.th * (0.33 + rp * 0.025), 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (!isFallingOut && showOverlays) {
      const fOff = facingToScreenOffset(u.facing, this.cam.rotation);
      const ax = p.sx + fOff.dx * p.tw * 0.44;
      const ay = p.sy + fOff.dy * p.tw * 0.44;
      const ang = Math.atan2(fOff.dy, fOff.dx);
      const aLen = Math.max(5.5, 7.5 * this.cam.zoom);
      const aWid = Math.max(3.8, 5.0 * this.cam.zoom);
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(ang);
      ctx.fillStyle = u.team === 'hero' ? '#fef08a' : '#fda4af';
      ctx.strokeStyle = 'rgba(10, 14, 24, 0.92)';
      ctx.lineWidth = Math.max(1.2, 1.5 * this.cam.zoom);
      ctx.beginPath();
      ctx.moveTo(aLen * 0.72, 0);
      ctx.lineTo(-aLen * 0.52, -aWid);
      ctx.lineTo(-aLen * 0.24, 0);
      ctx.lineTo(-aLen * 0.52, aWid);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Status auras (ground + shield/burn)
    if (!isFallingOut) {
      this.animator.drawStatusAuras(ctx, u, sx, sy, p.tw, p.th, size, time, this.cam.zoom);
    }

    const drawY = sy - size * 0.88 + bob - res.hopArc * this.cam.zoom - hoverLift + p.th * 0.14;
    const pivotY = drawY + size * 0.88;
    const wingTilt = u.flying && !isFallingOut ? Math.sin(time * 5.4 + v.bobSeed) * 0.045 : 0;

    ctx.save();
    ctx.translate(sx, pivotY);
    ctx.rotate(res.tilt + wingTilt);
    ctx.scale((flipX ? -1 : 1) * res.scaleX, res.scaleY);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = isLowQuality() ? 'low' : 'medium';
    ctx.drawImage(spr, -size / 2, -size * 0.88, size, size);
    if (res.flash > 0 && flCanvas) {
      ctx.globalAlpha = Math.min(0.92, res.flash * 4.2) * res.alpha;
      ctx.drawImage(flCanvas, -size / 2, -size * 0.88, size, size);
    }
    ctx.restore();

    if (deploySelected && !isFallingOut && u.alive) {
      const chevBob = Math.sin(time * 5.8) * 3.5 * this.cam.zoom;
      const cy = drawY - 10 * this.cam.zoom + chevBob;
      const cw = 7.5 * this.cam.zoom;
      const ch = 8.5 * this.cam.zoom;
      ctx.save();
      ctx.fillStyle = '#fef08a';
      ctx.strokeStyle = '#1e1b24';
      ctx.lineWidth = 1.6 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(sx, cy + ch);
      ctx.lineTo(sx - cw, cy);
      ctx.lineTo(sx + cw, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (isFallingOut || !u.alive || !showOverlays) {
      ctx.restore();
      return;
    }

    // Overhead HP bar & status pips
    const bw = p.tw * (u.isBoss ? 0.80 : 0.66);
    const bh = 4.8 * this.cam.zoom;
    const bx = sx - bw / 2;
    const by = drawY - 4 * this.cam.zoom;

    ctx.fillStyle = 'rgba(16, 22, 36, 0.92)';
    ctx.fillRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);
    ctx.strokeStyle = 'rgba(224, 198, 130, 0.60)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);

    const hpPct = Math.max(0, u.hp / u.maxHp);
    ctx.fillStyle = u.team === 'hero' ? '#63c5ea' : u.isBoss ? '#d94848' : '#e0635a';
    ctx.fillRect(bx, by, bw * hpPct, bh);
    const pvDmg = this.activePreviewDmgByUnit.get(u.id);
    if (pvDmg && pvDmg.totalDmg > 0 && u.hp > 0) {
      const hpDmg = Math.max(0, pvDmg.totalDmg - u.statuses.shield);
      const afterPct = pvDmg.lethal ? 0 : Math.max(0, (u.hp - hpDmg) / u.maxHp);
      const cutPct = Math.max(0, hpPct - afterPct);
      if (cutPct > 0.005 || pvDmg.lethal) {
        const pulseAlpha = 0.52 + 0.36 * Math.sin(time * 11);
        ctx.fillStyle = pvDmg.lethal
          ? `rgba(254, 240, 138, ${pulseAlpha})`
          : `rgba(255, 255, 255, ${pulseAlpha})`;
        ctx.fillRect(bx + bw * afterPct, by, bw * (pvDmg.lethal ? hpPct : cutPct), bh);
      }
      if (pvDmg.lethal) {
        ctx.strokeStyle = `rgba(254, 226, 226, ${0.65 + 0.35 * Math.sin(time * 12)})`;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(bx - 1.5, by - 1.5, bw + 3, bh + 3);
      }
    }
    if (u.statuses.shield > 0) {
      ctx.fillStyle = 'rgba(224, 248, 255, 0.94)';
      ctx.fillRect(bx, by, bw * Math.min(1, u.statuses.shield / u.maxHp), bh * 0.48);
    }

    ctx.save();
    ctx.translate(bx - 5 * this.cam.zoom, by + bh / 2);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = u.emblemBg;
    ctx.fillRect(-4.6 * this.cam.zoom, -4.6 * this.cam.zoom, 9.2 * this.cam.zoom, 9.2 * this.cam.zoom);
    ctx.strokeStyle = '#f3d98c';
    ctx.lineWidth = 1;
    ctx.strokeRect(-4.6 * this.cam.zoom, -4.6 * this.cam.zoom, 9.2 * this.cam.zoom, 9.2 * this.cam.zoom);
    ctx.restore();

    let sxBadge = bx;
    if (u.statuses.burn > 0) {
      ctx.font = `bold ${Math.round(10 * this.cam.zoom)}px sans-serif`;
      ctx.fillText('🔥', sxBadge, by - 3 * this.cam.zoom);
      sxBadge += 13 * this.cam.zoom;
    }
    if (u.statuses.vulnerable > 0) {
      ctx.font = `bold ${Math.round(10 * this.cam.zoom)}px sans-serif`;
      ctx.fillText('⚠', sxBadge, by - 3 * this.cam.zoom);
    }

    if (isActiveUnit) {
      const chevBob = Math.sin(time * 5.8) * 3.5 * this.cam.zoom;
      const cy = by - 12 * this.cam.zoom + chevBob;
      const cw = 7.5 * this.cam.zoom;
      const ch = 8.5 * this.cam.zoom;
      ctx.save();
      ctx.fillStyle = u.team === 'hero' ? '#fef08a' : '#fca5a5';
      ctx.strokeStyle = '#1e1b24';
      ctx.lineWidth = 1.6 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(sx, cy + ch);
      ctx.lineTo(sx - cw, cy);
      ctx.lineTo(sx + cw, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    const emote = this.unitEmotes.get(u.id);
    if (emote) {
      emote.t += dt;
      if (emote.t >= emote.dur) {
        this.unitEmotes.delete(u.id);
      } else {
        const pop = emote.t < 0.16 ? 0.5 + (emote.t / 0.16) * 0.65 : emote.t < 0.24 ? 1.15 - ((emote.t - 0.16) / 0.08) * 0.15 : 1;
        const fade = emote.t > emote.dur - 0.35 ? Math.max(0, (emote.dur - emote.t) / 0.35) : 1;
        const floatY = by - 28 * this.cam.zoom + Math.sin(time * 7) * 2.5 * this.cam.zoom;
        const label =
          emote.kind === 'angry'
            ? '💢'
            : emote.kind === 'spark'
            ? '✦'
            : emote.kind;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(sx, floatY);
        ctx.scale(pop, pop);
        const bw = (label === '...' ? 28 : 22) * this.cam.zoom;
        const bh = 20 * this.cam.zoom;
        ctx.fillStyle = emote.kind === 'angry' ? '#991b1b' : '#fffdf4';
        ctx.strokeStyle = emote.kind === 'angry' ? '#fca5a5' : '#1e293b';
        ctx.lineWidth = 1.6 * this.cam.zoom;
        ctx.beginPath();
        ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 7 * this.cam.zoom);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-4 * this.cam.zoom, bh / 2 - 1);
        ctx.lineTo(0, bh / 2 + 5 * this.cam.zoom);
        ctx.lineTo(4 * this.cam.zoom, bh / 2 - 1);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = emote.kind === 'angry' ? '#fef08a' : emote.kind === '!' ? '#dc2626' : emote.kind === 'spark' ? '#d97706' : '#0f172a';
        ctx.font = `900 ${Math.round(12.5 * this.cam.zoom)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, 0.5 * this.cam.zoom);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  private drawKnockbackAndPreview(
    engine: TacticalEngine,
    act: Unit,
    sk: ResolvedSkill,
    pv: SkillPreview,
    time: number
  ): void {
    const ctx = this.ctx;

    for (const c of pv.affectedTiles) {
      const tile = getTileAt(engine.state, c.x, c.y, c.layerId);
      if (!tile) continue;
      const e = tile.elev;
      const offZ = this.getPaintedCfg(engine) ? tile.offsetZ : undefined;
      const p = this.project(engine, c.x, c.y, e, offZ);
      const isHeal = sk.kind === 'heal' || sk.kind === 'buff' || sk.kind === 'transform';
      if (this.getPaintedCfg(engine)) {
        this.drawPaintedTileQuad(
          engine,
          c.x,
          c.y,
          e,
          isHeal ? 'rgba(74, 222, 128, 0.34)' : 'rgba(249, 115, 22, 0.36)',
          isHeal ? 'rgba(187, 247, 208, 0.96)' : 'rgba(254, 215, 170, 0.96)',
          2.2 * this.cam.zoom,
          0.9 + Math.sin(time * 8) * 0.025,
          false,
          offZ
        );
      } else {
        this.drawTileHighlight(
          p.sx,
          p.sy,
          p.tw,
          p.th,
          isHeal ? 'rgba(74, 222, 128, 0.34)' : 'rgba(249, 115, 22, 0.34)',
          isHeal ? 'rgba(187, 247, 208, 0.95)' : 'rgba(254, 215, 170, 0.95)',
          Math.sin(time * 8)
        );
      }
      if (getProp(engine.state, c.x, c.y, c.layerId) === 'barrel-explosive') {
        ctx.save();
        ctx.font = `800 ${Math.round(11 * this.cam.zoom)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#1c120d';
        ctx.lineWidth = 3;
        ctx.strokeText('BOOM!', p.sx, p.sy - 24 * this.cam.zoom);
        ctx.fillStyle = '#fde047';
        ctx.fillText('BOOM!', p.sx, p.sy - 24 * this.cam.zoom);
        ctx.restore();
      }
    }

    // Chain explosive barrel danger blast preview!
    if (pv.chainBlastTiles && pv.chainBlastTiles.length > 0) {
      const affectedKeys = new Set(pv.affectedTiles.map((t) => tileKey(t.x, t.y, t.layerId)));
      const barrelKeys = new Set((pv.chainBarrelTiles ?? []).map((t) => tileKey(t.x, t.y, t.layerId)));
      for (const ct of pv.chainBlastTiles) {
        const ck = tileKey(ct.x, ct.y, ct.layerId);
        if (affectedKeys.has(ck) && !barrelKeys.has(ck)) continue;
        const tile = getTileAt(engine.state, ct.x, ct.y, ct.layerId);
        if (!tile) continue;
        const offZ = this.getPaintedCfg(engine) ? tile.offsetZ : undefined;
        const cp = this.project(engine, ct.x, ct.y, tile.elev, offZ);
        if (this.getPaintedCfg(engine)) {
          this.drawPaintedTileQuad(
            engine,
            ct.x,
            ct.y,
            tile.elev,
            'rgba(251, 146, 60, 0.24)',
            'rgba(254, 240, 138, 0.92)',
            1.8 * this.cam.zoom,
            0.84 + Math.sin(time * 10) * 0.04,
            false,
            offZ
          );
        } else {
          this.drawTileHighlight(
            cp.sx,
            cp.sy,
            cp.tw,
            cp.th,
            'rgba(251, 146, 60, 0.24)',
            'rgba(254, 240, 138, 0.92)',
            Math.sin(time * 10)
          );
        }
        if (barrelKeys.has(ck) && !affectedKeys.has(ck)) {
          ctx.save();
          ctx.font = `800 ${Math.round(10 * this.cam.zoom)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.strokeStyle = '#1c120d';
          ctx.lineWidth = 3;
          ctx.strokeText('CADEIA!', cp.sx, cp.sy - 26 * this.cam.zoom);
          ctx.fillStyle = '#fb923c';
          ctx.fillText('CADEIA!', cp.sx, cp.sy - 26 * this.cam.zoom);
          ctx.restore();
        }
      }
    }

    for (const kb of pv.knockbacks) {
      const fromTile = getTileAt(engine.state, kb.from.x, kb.from.y, kb.from.layerId);
      const e1 = Math.max(0, fromTile?.elev ?? engine.getElev(kb.from.x, kb.from.y));
      const p1 = this.project(engine, kb.from.x, kb.from.y, e1, this.getPaintedCfg(engine) ? (fromTile?.offsetZ ?? 0) : undefined);
      const p2 = kb.destElev < 0
        ? this.project(engine, kb.to.x, kb.to.y, Math.max(0, e1 - 1), this.getPaintedCfg(engine) ? 0 : undefined)
        : this.projectRef(engine, kb.to, kb.destElev);

      const label =
        kb.outcome === 'ringout'
          ? 'QUEDA!'
          : kb.outcome === 'barrel-boom'
          ? 'BOOM!'
          : kb.outcome === 'collision-unit' || kb.outcome === 'collision-prop'
          ? `-${kb.collisionDmg}`
          : kb.outcome === 'fall-drop'
          ? `↓ -${kb.fallDmg}`
          : null;

      drawMarchingKnockback(
        ctx,
        { sx: p1.sx, sy: p1.sy - 10 * this.cam.zoom },
        { sx: p2.sx, sy: p2.sy - 10 * this.cam.zoom },
        kb.outcome,
        label,
        time,
        this.cam.zoom
      );
    }

    const chainDmgByUnit = new Map<string, { dmg: number; at: TileRef }>();
    if (pv.chainHitTargets) {
      for (const ht of pv.chainHitTargets) {
        chainDmgByUnit.set(ht.unitId, { dmg: ht.dmg, at: ht.at });
      }
    }

    const targetRef = pv.affectedTiles[0];
    const targetUnit = targetRef ? getUnitAt(engine.state, targetRef.x, targetRef.y, targetRef.layerId) : null;
    const pillRenderedUnits = new Set<string>();

    // Single consolidated preview pill per affected unit (damage/heal/shield + positional modifiers)
    if (pv.valid) {
      for (const c of pv.affectedTiles) {
        const u = getUnitAt(engine.state, c.x, c.y, c.layerId);
        if (!u || pillRenderedUnits.has(u.id)) continue;
        const up = this.projectRef(engine, { x: u.x, y: u.y, layerId: u.layerId });
        const pillLift = up.tw * (u.isBoss ? 1.62 : u.flying ? 1.48 : 1.24);
        const py = up.sy - pillLift;

        if (u.team !== act.team && (sk.kind === 'damage' || sk.kind === 'dash') && sk.dmg) {
          pillRenderedUnits.add(u.id);
          const isPrimary = Boolean(targetUnit && u.id === targetUnit.id && pv.dmg !== undefined);
          const calc = isPrimary ? null : calcSkillDamage(engine.state, act, u, sk);
          const dmgVal = isPrimary ? pv.dmg! : calc!.dmg;
          const hitCount = Math.max(1, sk.hits ?? 1);
          const totalSkillDmg = dmgVal * hitCount;
          const facingTag = isPrimary ? pv.facingTag : calc!.facingTag;
          const elevModPct = isPrimary ? pv.elevModPct : calc!.elevModPct;
          const lightBonus = isPrimary ? pv.lightBonus : calc!.lightBonus;

          const kbInfo = pv.knockbacks.find((k) => k.targetId === u.id);
          const kbBonusDmg = kbInfo ? (kbInfo.collisionDmg ?? 0) + (kbInfo.fallDmg ?? 0) : 0;
          const chainHit = chainDmgByUnit.get(u.id);
          const totalIncoming = totalSkillDmg + (chainHit?.dmg ?? 0) + kbBonusDmg;
          const isLethal = kbInfo?.outcome === 'ringout' || totalIncoming >= u.hp + u.statuses.shield;
          const isCasting = Boolean(engine.state.pendingCasts?.some((c) => c.casterId === u.id));

          const modTags: string[] = [];
          if (isLethal) modTags.push('💀ABATE!');
          if (sk.cancelsCasts && isCasting) modTags.push('⚡CANCELA');
          if (facingTag === 'backstab') modTags.push('★COSTAS');
          else if (facingTag === 'flank') modTags.push('FLANCO');
          if (elevModPct > 0) modTags.push('↑ALT');
          if (lightBonus) modTags.push('✦VOA');
          if (pv.missChancePct && pv.missChancePct > 0) modTags.push(`ERR ${pv.missChancePct}%`);
          if (pv.swapTarget) modTags.push('⇄TROCA');

          const hitLabel = hitCount > 1 ? `-${dmgVal}×${hitCount}` : `-${dmgVal}`;
          const dmgText = chainHit ? `${hitLabel} 🔥-${chainHit.dmg}` : hitLabel;
          const modText = modTags.join(' ');
          this.drawConsolidatedDamagePill(up.sx, py, dmgText, modText, isLethal);
        } else if (
          u.team === act.team &&
          (pv.heal || pv.shield) &&
          (sk.kind === 'heal' || sk.kind === 'buff' || sk.kind === 'transform' || (sk.isUltimate && pv.shield))
        ) {
          const parts: string[] = [];
          if (pv.heal) parts.push(`+${pv.heal} ❤`);
          if (pv.shield) parts.push(`+${pv.shield} 🛡`);
          if (parts.length > 0) {
            pillRenderedUnits.add(u.id);
            this.drawSinglePreviewPill(
              up.sx,
              py,
              parts.join(' '),
              'rgba(12, 26, 32, 0.90)',
              pv.heal ? 'rgba(110, 231, 183, 0.92)' : 'rgba(125, 211, 252, 0.92)',
              pv.heal ? '#a7f3d0' : '#bae6fd',
              18
            );
          }
        }
      }
      if (pv.bannerHits && pv.bannerHits.length > 0) {
        for (const bh of pv.bannerHits) {
          const bp = this.projectRef(engine, bh.at);
          this.drawSinglePreviewPill(
            bp.sx,
            bp.sy - bp.tw * 1.12,
            bh.lethal ? `⚑ DESTRUIR!` : `⚑ -${bh.dmg}`,
            'rgba(30, 14, 14, 0.92)',
            'rgba(251, 191, 36, 0.95)',
            '#fde68a',
            16
          );
        }
      }
    }

    // Chain barrel hit pill only for units not already badged above
    for (const [unitId, ht] of chainDmgByUnit) {
      if (pillRenderedUnits.has(unitId)) continue;
      const u = getUnitAt(engine.state, ht.at.x, ht.at.y, ht.at.layerId);
      const hp = this.projectRef(engine, ht.at);
      const lift = hp.tw * (u?.isBoss ? 1.62 : u?.flying ? 1.48 : 1.24);
      this.drawSinglePreviewPill(
        hp.sx,
        hp.sy - lift,
        `🔥 -${ht.dmg}`,
        'rgba(28, 14, 10, 0.90)',
        'rgba(251, 146, 60, 0.92)',
        '#fed7aa',
        17
      );
    }
    void kbVec;
  }

  private drawSinglePreviewPill(
    cx: number,
    py: number,
    label: string,
    fill: string,
    stroke: string,
    textColor: string,
    baseHeight: number
  ): void {
    const ctx = this.ctx;
    const z = this.cam.zoom;
    const pillH = Math.round(baseHeight * z);
    const padX = 7 * z;
    const r = Math.round(6 * z);
    ctx.save();
    ctx.font = `800 ${Math.round(10.5 * z)}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const tw = ctx.measureText(label).width + padX * 2;
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(cx - tw / 2, py, tw, pillH, r);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.fillText(label, cx, py + pillH / 2 + 0.5);
    ctx.restore();
  }

  private drawConsolidatedDamagePill(cx: number, py: number, dmgText: string, modText: string, isLethal = false): void {
    if (!modText) {
      this.drawSinglePreviewPill(
        cx,
        py,
        `⚔ ${dmgText}`,
        'rgba(26, 14, 18, 0.90)',
        'rgba(252, 165, 165, 0.92)',
        '#fecaca',
        18
      );
      return;
    }
    const ctx = this.ctx;
    const z = this.cam.zoom;
    const pillH = Math.round(18 * z);
    const padX = 7 * z;
    const r = Math.round(6 * z);
    ctx.save();
    ctx.font = `800 ${Math.round(10.5 * z)}px Inter, sans-serif`;
    ctx.textBaseline = 'middle';
    const leftPart = `${dmgText} `;
    const w1 = ctx.measureText(leftPart).width;
    const w2 = ctx.measureText(modText).width;
    const totalTextW = w1 + w2;
    const tw = totalTextW + padX * 2;
    const startX = cx - totalTextW / 2;
    ctx.fillStyle = isLethal ? 'rgba(69, 10, 10, 0.94)' : 'rgba(20, 16, 26, 0.92)';
    ctx.strokeStyle = isLethal ? 'rgba(248, 113, 113, 0.98)' : 'rgba(250, 204, 21, 0.90)';
    ctx.lineWidth = isLethal ? 1.6 : 1.2;
    ctx.beginPath();
    ctx.roundRect(cx - tw / 2, py, tw, pillH, r);
    ctx.fill();
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = isLethal ? '#fff1f2' : '#fecaca';
    ctx.fillText(leftPart, startX, py + pillH / 2 + 0.5);
    ctx.fillStyle = isLethal ? '#fde047' : '#fde047';
    ctx.fillText(modText, startX + w1, py + pillH / 2 + 0.5);
    ctx.restore();
  }

  render(engine: TacticalEngine, input: RenderInputState, rawDt: number, time: number): void {
    const dtScaled = rawDt * this.speedScale;
    let dt = dtScaled;
    if (this.hitstopT > 0) {
      this.hitstopT -= dtScaled;
      dt = dtScaled * 0.14;
    }

    const theme = engine.state.stage.theme;
    const ctx = this.ctx;
    const pal = THEME_PALETTES[theme] ?? THEME_PALETTES.morning;
    const paintedCfg = this.getPaintedCfg(engine);
    this.lastPaintedCfg = paintedCfg;
    if (paintedCfg) {
      clampCameraToPaintedRect(paintedCfg, this.cam, this.width, this.height);
    }
    ctx.clearRect(0, 0, this.width, this.height);

    // Update living engines
    this.atmosphere.update(dtScaled, time, theme);
    this.vfx.update(dt);
    if (this.focusTarget) {
      const k = 1 - Math.pow(0.015, dtScaled);
      this.cam.panX += (this.focusTarget.panX - this.cam.panX) * k;
      this.cam.panY += (this.focusTarget.panY - this.cam.panY) * k;
      if (this.focusTarget.zoomBump > 0) {
        this.camFxZoom += (this.focusTarget.zoomBump - this.camFxZoom) * k;
      } else {
        this.camFxZoom *= Math.pow(0.03, dtScaled);
      }
      if (
        Math.abs(this.focusTarget.panX - this.cam.panX) < 0.8 &&
        Math.abs(this.focusTarget.panY - this.cam.panY) < 0.8 &&
        this.focusTarget.zoomBump === 0
      ) {
        this.focusTarget = null;
      }
    } else {
      this.camFxZoom *= Math.pow(0.03, dtScaled);
    }
    this.camFxX *= Math.pow(0.04, dtScaled);
    this.camFxY *= Math.pow(0.04, dtScaled);
    if (this.camFxZoom < 0.0005) this.camFxZoom = 0;

    // 1. LAYER 1: Full-screen Sky / Parallax Background
    const skyUrl = engine.state.stage.skyBackgroundUrl;
    const skyImg = (skyUrl && this.bank.stageBgs[skyUrl]) || this.bank.bg;
    if (skyImg && skyImg.complete && skyImg.naturalWidth > 0) {
      const iw = skyImg.naturalWidth;
      const ih = skyImg.naturalHeight;
      const scale = Math.max(this.width / iw, this.height / ih) * 1.08;
      const dw = iw * scale;
      const dh = ih * scale;
      const px = (this.width - dw) / 2 + this.cam.panX * 0.08;
      const py = (this.height - dh) / 2 + this.cam.panY * 0.06;
      ctx.drawImage(skyImg, px, py, dw, dh);
    }

    // Atmosphere clouds / birds / distant sheet-lightning behind board
    this.atmosphere.drawBehindBoard(
      ctx,
      this.width,
      this.height,
      time,
      theme,
      this.cam.panX,
      this.cam.panY,
      Boolean(paintedCfg)
    );

    // Apply micro-camera juice transform for the battlefield layer
    ctx.save();
    if (this.camFxZoom > 0.0005) {
      ctx.translate(this.width / 2 + this.camFxX, this.height / 2 + this.camFxY);
      ctx.scale(1 + this.camFxZoom, 1 + this.camFxZoom);
      ctx.translate(-this.width / 2, -this.height / 2);
    }
    if (this.shakeT > 0) {
      this.shakeT -= dtScaled;
      ctx.translate(
        (Math.random() - 0.5) * this.shakeMag * 2,
        (Math.random() - 0.5) * this.shakeMag * 2
      );
    }

    // 1b. LAYER 2: Optional Painted Floor / Cutout Transparent Island Image
    if (paintedCfg) {
      const stageImg = paintedCfg.imageUrl ? this.bank.stageBgs[paintedCfg.imageUrl] : null;
      const rect = getPaintedRect(paintedCfg, this.cam, this.width, this.height);
      if (stageImg && stageImg.complete && stageImg.naturalWidth > 0) {
        ctx.save();
        ctx.globalAlpha = paintedCfg.floorOpacity ?? 1;
        ctx.drawImage(stageImg, rect.x, rect.y, rect.w, rect.h);
        ctx.restore();
      }
      if (paintedCfg.waterfallSpot) {
        const wx = rect.x + paintedCfg.waterfallSpot.u * rect.w;
        const wy = rect.y + paintedCfg.waterfallSpot.v * rect.h;
        const ww = paintedCfg.waterfallSpot.widthU * rect.w;
        this.atmosphere.drawPaintedWaterfallFX(ctx, wx, wy, ww, time);
      }
    }

    // Ambient live fuse sparks on explosive barrels & shimmering motes on shrines
    const lowQ = isLowQuality();
    this.ambientSparkAcc += dtScaled;
    if (this.ambientSparkAcc >= (lowQ ? 0.6 : 0.22)) {
      this.ambientSparkAcc = 0;
      const allT = this.getStageTilesCached(engine).tiles;
      for (const tile of allT) {
        const prop = getProp(engine.state, tile.x, tile.y, tile.layerId || undefined);
        if (prop === 'barrel-explosive' && Math.random() < 0.45) {
          const pp = this.project(engine, tile.x, tile.y, tile.elev, paintedCfg ? tile.offsetZ : undefined);
          this.vfx.playAmbientBarrelSpark(pp.sx + pp.tw * 0.14, pp.sy - pp.tw * 0.56, this.cam.zoom);
        } else if (prop === 'shrine' && Math.random() < 0.55) {
          const pp = this.project(engine, tile.x, tile.y, tile.elev, paintedCfg ? tile.offsetZ : undefined);
          this.vfx.playShrineSpark(pp.sx, pp.sy - pp.tw * 0.52, this.cam.zoom);
        }
      }
    }

    // Floating mist beneath procedural diorama only
    if (!paintedCfg) {
      this.drawIslandUnderbelly(engine, pal);
    }

    const act = engine.getActive();
    let moveSet: Set<string> = HD2DRenderer.EMPTY_TILE_SET;
    let atkSet: Set<string> = HD2DRenderer.EMPTY_TILE_SET;
    const deploySet = new Set<string>();
    const activeSkill = input.selectedSkillId ? engine.getActiveSkill(input.selectedSkillId) : null;

    if (input.deployMode && input.deployTiles) {
      for (const dtTile of input.deployTiles) {
        const resolved = getTileAt(engine.state, dtTile.x, dtTile.y, dtTile.layerId);
        const lid = (resolved?.layerId ?? dtTile.layerId) || undefined;
        deploySet.add(tileKey(dtTile.x, dtTile.y, lid));
      }
    }

    const canControlBattle =
      !input.deployMode &&
      input.started &&
      !engine.state.ended &&
      act &&
      act.team === 'hero' &&
      !input.busy &&
      !input.autoMode;

    let stateSig = '';
    if (canControlBattle && act) {
      stateSig = this.buildBattleStateSig(engine, act);
      if (input.mode === 'move' && act.pm > 0) {
        if (stateSig !== this.cachedReachSig) {
          this.cachedReachSig = stateSig;
          const nodes = engine.getReachableForActive();
          this.cachedReachNodes = nodes;
          const nextMove = new Set<string>();
          for (const t of nodes) nextMove.add(tileKey(t.x, t.y, t.layerId));
          this.cachedMoveSet = nextMove;
        }
        moveSet = this.cachedMoveSet;
      } else if (input.mode === 'skill' && activeSkill) {
        const skillSig = `${stateSig}|${activeSkill.id}:${activeSkill.level}`;
        if (skillSig !== this.cachedSkillTilesSig) {
          this.cachedSkillTilesSig = skillSig;
          const nextAtk = new Set<string>();
          for (const t of engine.getSkillTilesForActive(activeSkill.id)) {
            nextAtk.add(tileKey(t.x, t.y, t.layerId));
          }
          const nextExt = new Set<string>();
          for (const t of engine.getSkillExtendedTilesForActive(activeSkill.id)) {
            nextExt.add(tileKey(t.x, t.y, t.layerId));
          }
          this.cachedAtkSet = nextAtk;
          this.cachedAtkExtSet = nextExt;
        }
        atkSet = this.cachedAtkSet;
      }
    }

    const previewCoord =
      canControlBattle && input.mode === 'skill' && activeSkill
        ? (input.pendingTargetTile ?? input.hoverTile)
        : null;
    let hoverPreview: SkillPreview | null = null;
    if (canControlBattle && input.mode === 'skill' && activeSkill && previewCoord) {
      const previewKey = `${stateSig}|${activeSkill.id}:${activeSkill.level}|${previewCoord.x},${previewCoord.y},${previewCoord.layerId ?? ''}`;
      if (previewKey !== this.lastHoverPreviewKey) {
        this.lastHoverPreviewKey = previewKey;
        const pv = engine.preview(activeSkill.id, previewCoord);
        this.cachedHoverPreview = pv;
        const affKeys = new Set<string>();
        if (pv?.valid) {
          for (const t of pv.affectedTiles) affKeys.add(tileKey(t.x, t.y, t.layerId));
        }
        this.cachedPreviewAffectedKeys = affKeys;
      }
      hoverPreview = this.cachedHoverPreview;
    }

    this.activePreviewDmgByUnit.clear();
    if (hoverPreview?.valid && activeSkill && act && (activeSkill.kind === 'damage' || activeSkill.kind === 'dash') && activeSkill.dmg) {
      const targetRef0 = hoverPreview.affectedTiles[0];
      const primaryUnit0 = targetRef0 ? getUnitAt(engine.state, targetRef0.x, targetRef0.y, targetRef0.layerId) : null;
      const chainById = new Map<string, number>();
      if (hoverPreview.chainHitTargets) {
        for (const ht of hoverPreview.chainHitTargets) chainById.set(ht.unitId, ht.dmg);
      }
      const hits = Math.max(1, activeSkill.hits ?? 1);
      for (const c of hoverPreview.affectedTiles) {
        const u = getUnitAt(engine.state, c.x, c.y, c.layerId);
        if (!u || u.team === act.team || this.activePreviewDmgByUnit.has(u.id)) continue;
        const isPrimary = Boolean(primaryUnit0 && u.id === primaryUnit0.id && hoverPreview.dmg !== undefined);
        const dmgVal = isPrimary ? hoverPreview.dmg! : calcSkillDamage(engine.state, act, u, activeSkill).dmg;
        const kbInfo = hoverPreview.knockbacks.find((k) => k.targetId === u.id);
        const kbBonus = kbInfo ? (kbInfo.collisionDmg ?? 0) + (kbInfo.fallDmg ?? 0) : 0;
        const totalDmg = dmgVal * hits + (chainById.get(u.id) ?? 0) + kbBonus;
        const lethal = kbInfo?.outcome === 'ringout' || totalDmg >= u.hp + u.statuses.shield;
        this.activePreviewDmgByUnit.set(u.id, { totalDmg, lethal });
      }
      for (const [uid, cDmg] of chainById) {
        if (this.activePreviewDmgByUnit.has(uid)) continue;
        const u = engine.state.units.find((x) => x.id === uid);
        if (!u || !u.alive) continue;
        this.activePreviewDmgByUnit.set(uid, {
          totalDmg: cDmg,
          lethal: cDmg >= u.hp + u.statuses.shield,
        });
      }
    }

    let threatSet: Set<string> = HD2DRenderer.EMPTY_TILE_SET;
    if (input.started && input.showThreat && !engine.state.ended) {
      const threatSig = act ? stateSig : `${engine.state.stage.id}|${engine.state.turnNumber}|${engine.state.units.length}`;
      if (threatSig !== this.cachedThreatSig) {
        this.cachedThreatSig = threatSig;
        const nextThreat = new Set<string>();
        for (const t of engine.getEnemyThreatTiles()) {
          nextThreat.add(tileKey(t.x, t.y, t.layerId));
        }
        this.cachedThreatSet = nextThreat;
      }
      threatSet = this.cachedThreatSet;
    }

    const size = engine.state.gridSize;
    const pulse = Math.sin(time * 4.2);
    const deployPulse = 0.5 + Math.sin(time * 4.6) * 0.5;

    // Persistent scorch decals & spinning runes drawn beneath units (above painted floor)
    if (paintedCfg) {
      this.vfx.drawDecals(ctx);
      this.vfx.drawBack(ctx);
    }

    // 2. Back-to-Front Isometric Diorama (or full multi-layer 3D overlay grid on painted stage!)
    if (paintedCfg) {
      const { buckets } = this.getStageTilesCached(engine);

      for (let sum = 0; sum <= (size - 1) * 2; sum++) {
        const slice = buckets.get(sum);
        if (slice) {
          for (const tile of slice) {
            const { x: wx, y: wy, elev, offsetZ } = tile;
            const lid = tile.layerId || undefined;
            const tk = tileKey(wx, wy, lid);

            if (threatSet.has(tk) && !moveSet.has(tk) && !atkSet.has(tk)) {
              this.drawPaintedTileQuad(
                engine,
                wx,
                wy,
                elev,
                'rgba(220, 38, 38, 0.20)',
                'rgba(248, 113, 113, 0.62)',
                1.4 * this.cam.zoom,
                0.86 + pulse * 0.03,
                false,
                offsetZ
              );
            }
            if (moveSet.has(tk)) {
              this.drawPaintedTileQuad(
                engine,
                wx,
                wy,
                elev,
                'rgba(56, 152, 248, 0.34)',
                'rgba(186, 230, 253, 0.96)',
                2.2 * this.cam.zoom,
                0.88 + pulse * 0.025,
                false,
                offsetZ
              );
            }
            if (atkSet.has(tk) && activeSkill) {
              const isHeal = activeSkill.kind === 'heal' || activeSkill.kind === 'buff' || activeSkill.kind === 'transform';
              const isLeap = activeSkill.kind === 'leap';
              const isExtBow = this.cachedAtkExtSet.has(tk);
              this.drawPaintedTileQuad(
                engine,
                wx,
                wy,
                elev,
                isExtBow
                  ? 'rgba(245, 158, 11, 0.36)'
                  : isHeal
                    ? 'rgba(74, 222, 128, 0.32)'
                    : isLeap
                      ? 'rgba(56, 189, 248, 0.32)'
                      : 'rgba(220, 74, 68, 0.36)',
                isExtBow
                  ? 'rgba(253, 224, 71, 0.96)'
                  : isHeal
                    ? 'rgba(187, 247, 208, 0.96)'
                    : isLeap
                      ? 'rgba(186, 230, 253, 0.96)'
                      : 'rgba(254, 202, 202, 0.96)',
                2.2 * this.cam.zoom,
                0.88 + pulse * 0.025,
                false,
                offsetZ
              );
              // Positioning bonus floor badges (Costas★ / Altura↑) on un-previewed targets
              if (
                act &&
                (activeSkill.kind === 'damage' || activeSkill.kind === 'dash') &&
                !(hoverPreview?.valid && this.cachedPreviewAffectedKeys.has(tk))
              ) {
                const foe = getUnitAt(engine.state, wx, wy, lid);
                if (foe && foe.team !== act.team) {
                  const fac = getFacingTag({ x: act.x, y: act.y }, { x: foe.x, y: foe.y }, foe.facing);
                  const high = getUnitElev(engine.state, act) > getUnitElev(engine.state, foe);
                  if (fac.tag === 'backstab' || high) {
                    const bp = this.project(engine, wx, wy, elev, offsetZ);
                    const badge = fac.tag === 'backstab' ? '★ COSTAS' : '↑ ALT+';
                    ctx.save();
                    ctx.font = `800 ${Math.round(9.5 * this.cam.zoom)}px Inter, sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.strokeStyle = 'rgba(16, 20, 32, 0.92)';
                    ctx.lineWidth = 3;
                    ctx.strokeText(badge, bp.sx, bp.sy + bp.th * 0.34);
                    ctx.fillStyle = fac.tag === 'backstab' ? '#fde047' : '#86efac';
                    ctx.fillText(badge, bp.sx, bp.sy + bp.th * 0.34);
                    ctx.restore();
                  }
                }
              }
            }
            const isHoverTile = this.matchesTileRef(input.hoverTile, wx, wy, lid);
            const isDeployTile = input.deployMode && deploySet.has(tk);
            if (isDeployTile) {
              const occ = getUnitAt(engine.state, wx, wy, lid);
              const isSelHero = Boolean(occ && occ.team === 'hero' && input.selectedDeployHeroId === occ.id);
              this.drawPaintedTileQuad(
                engine,
                wx,
                wy,
                elev,
                isHoverTile ? 'rgba(254, 243, 199, 0.50)' : 'rgba(56, 189, 248, 0.34)',
                isHoverTile ? '#ffffff' : `rgba(254, 240, 138, ${0.80 + deployPulse * 0.20})`,
                (isHoverTile ? 2.8 : 2.2) * this.cam.zoom,
                0.9 + pulse * 0.02,
                false,
                offsetZ
              );
              const dp = this.project(engine, wx, wy, elev, offsetZ);
              this.drawDeployTileOverlay(dp.sx, dp.sy, dp.tw, dp.th, occ, isSelHero, isHoverTile, time);
            }
            if (isHoverTile && !isDeployTile) {
              this.drawPaintedTileQuad(
                engine,
                wx,
                wy,
                elev,
                'rgba(255, 252, 224, 0.36)',
                '#ffffff',
                2.4 * this.cam.zoom,
                0.92,
                false,
                offsetZ
              );
            }
          }

          // Props render strictly on their owning layer tile in painter's order
          for (const tile of slice) {
            const lid = tile.layerId || undefined;
            const prop = getProp(engine.state, tile.x, tile.y, lid);
            if (prop) this.drawProp(engine, tile.x, tile.y, tile.elev, prop, time, tile.offsetZ);
          }
        }

        // Sort units within the same diagonal slice by screen Y ascending so closer/lower units render in front
        const sliceUnits: Array<{ u: Unit; sy: number }> = [];
        for (const u of engine.state.units) {
          if (!u.alive && !u.falling) continue;
          const v = this.ensureVisual(engine, u);
          if (v.fallT > 0) {
            if (sum === (size - 1) * 2) sliceUnits.push({ u, sy: Infinity });
            continue;
          }
          if (Math.round(v.x) + Math.round(v.y) === sum) {
            const p = this.project(engine, v.x, v.y, v.z, v.offZ);
            sliceUnits.push({ u, sy: p.sy });
          }
        }
        sliceUnits.sort((a, b) => a.sy - b.sy);
        for (const entry of sliceUnits) {
          const isDepSel = Boolean(input.deployMode && input.selectedDeployHeroId === entry.u.id);
          this.drawUnit(engine, entry.u, time, dt, input.started, isDepSel);
        }
      }
    } else {
      // Pass 1: Isometric terrain blocks & tactical tile highlights
      for (let sum = 0; sum <= (size - 1) * 2; sum++) {
        for (let rx = 0; rx < size; rx++) {
          const ry = sum - rx;
          if (ry < 0 || ry >= size) continue;
          let wx = rx;
          let wy = ry;
          const m = size - 1;
          switch (this.cam.rotation) {
            case 0: wx = rx; wy = ry; break;
            case 1: wx = ry; wy = m - rx; break;
            case 2: wx = m - rx; wy = m - ry; break;
            case 3: wx = m - ry; wy = rx; break;
          }
          const elev = engine.getElev(wx, wy);
          if (elev < 0) continue;

          const k = `${wx},${wy}`;
          this.drawBlock(engine, wx, wy, elev, time, pal);
          const p = this.project(engine, wx, wy, elev);
          if (threatSet.has(k) && !moveSet.has(k) && !atkSet.has(k)) {
            this.drawTileHighlight(
              p.sx,
              p.sy,
              p.tw,
              p.th,
              'rgba(220, 38, 38, 0.20)',
              'rgba(248, 113, 113, 0.62)',
              pulse
            );
          }
          if (moveSet.has(k)) {
            this.drawTileHighlight(p.sx, p.sy, p.tw, p.th, 'rgba(56, 152, 248, 0.34)', 'rgba(186, 230, 253, 0.96)', pulse);
          }
          if (atkSet.has(k) && activeSkill) {
            const isHeal = activeSkill.kind === 'heal' || activeSkill.kind === 'buff' || activeSkill.kind === 'transform';
            const isLeap = activeSkill.kind === 'leap';
            const isExtBow = this.cachedAtkExtSet.has(k);
            this.drawTileHighlight(
              p.sx,
              p.sy,
              p.tw,
              p.th,
              isExtBow
                ? 'rgba(245, 158, 11, 0.34)'
                : isHeal
                  ? 'rgba(74, 222, 128, 0.30)'
                  : isLeap
                    ? 'rgba(56, 189, 248, 0.30)'
                    : 'rgba(220, 74, 68, 0.32)',
              isExtBow
                ? 'rgba(253, 224, 71, 0.96)'
                : isHeal
                  ? 'rgba(187, 247, 208, 0.92)'
                  : isLeap
                    ? 'rgba(186, 230, 253, 0.92)'
                    : 'rgba(254, 202, 202, 0.94)',
              pulse
            );
          }
          const isHoverTile = Boolean(input.hoverTile && input.hoverTile.x === wx && input.hoverTile.y === wy);
          const isDeployTile = Boolean(input.deployMode && deploySet.has(k));
          if (isDeployTile) {
            const occ = getUnitAt(engine.state, wx, wy);
            const isSelHero = Boolean(occ && occ.team === 'hero' && input.selectedDeployHeroId === occ.id);
            this.drawTileHighlight(
              p.sx,
              p.sy,
              p.tw,
              p.th,
              isHoverTile ? 'rgba(254, 243, 199, 0.50)' : 'rgba(56, 189, 248, 0.34)',
              isHoverTile ? '#ffffff' : `rgba(254, 240, 138, ${0.80 + deployPulse * 0.20})`,
              pulse
            );
            this.drawDeployTileOverlay(p.sx, p.sy, p.tw, p.th, occ, isSelHero, isHoverTile, time);
          }
          if (isHoverTile && !isDeployTile) {
            this.drawTileHighlight(p.sx, p.sy, p.tw, p.th, 'rgba(255, 250, 214, 0.38)', '#ffffff', 0.4);
          }
        }
      }

      // Ground decals (scorch marks, spinning runes, shockwaves) right on top of procedural blocks!
      this.vfx.drawDecals(ctx);
      this.vfx.drawBack(ctx);

      // Pass 2: Back-to-Front props & units
      for (let sum = 0; sum <= (size - 1) * 2; sum++) {
        for (let rx = 0; rx < size; rx++) {
          const ry = sum - rx;
          if (ry < 0 || ry >= size) continue;
          let wx = rx;
          let wy = ry;
          const m = size - 1;
          switch (this.cam.rotation) {
            case 0: wx = rx; wy = ry; break;
            case 1: wx = ry; wy = m - rx; break;
            case 2: wx = m - rx; wy = m - ry; break;
            case 3: wx = m - ry; wy = rx; break;
          }
          const elev = engine.getElev(wx, wy);
          if (elev < 0) continue;
          const prop = getProp(engine.state, wx, wy);
          if (prop) this.drawProp(engine, wx, wy, elev, prop, time);
        }

        for (const u of engine.state.units) {
          if (!u.alive && !u.falling) continue;
          const v = this.ensureVisual(engine, u);
          const isDepSel = Boolean(input.deployMode && input.selectedDeployHeroId === u.id);
          if (v.fallT > 0) {
            if (sum === (size - 1) * 2) this.drawUnit(engine, u, time, dt, input.started, isDepSel);
            continue;
          }
          const r = rotateGrid(Math.round(v.x), Math.round(v.y), size, this.cam.rotation);
          if (r.x + r.y === sum) this.drawUnit(engine, u, time, dt, input.started, isDepSel);
        }
      }
    }

    // 2a. Telegraphed enemy AoE casts (Ragnarok Earthquake, LOS cover, Stack split)
    this.drawTelegraphedCasts(engine, time);

    // 2b. Destructible war banners (Lancer) with buff aura & HP bar
    this.drawFieldBanners(engine, time);

    // 3. Movement path breadcrumbs on hover (using cached BFS reachability)
    if (canControlBattle && input.mode === 'move' && act.pm > 0 && input.hoverTile) {
      const node = this.cachedReachNodes.find(
        (n) =>
          n.x === input.hoverTile!.x &&
          n.y === input.hoverTile!.y &&
          (!input.hoverTile!.layerId || n.layerId === input.hoverTile!.layerId)
      );
      if (node && node.path.length > 1) {
        const pts: ScreenPoint[] = node.path.map((step) => {
          const sp = this.projectRef(engine, step);
          return { sx: sp.sx, sy: sp.sy };
        });
        drawMoveBreadcrumbs(ctx, pts, time, this.cam.zoom);
      }
      if (input.pendingTargetTile) {
        this.drawPendingTargetReticle(engine, input.pendingTargetTile, time);
      }
    }

    // 3b. Skill preview (supports locked pendingTargetTile for Ultimate confirmation!)
    if (canControlBattle && input.mode === 'skill' && activeSkill && act && previewCoord) {
      if (hoverPreview) this.drawKnockbackAndPreview(engine, act, activeSkill, hoverPreview, time);
      if (input.pendingTargetTile) {
        this.drawPendingTargetReticle(engine, input.pendingTargetTile, time);
      }
    }

    if ((input.started || input.deployMode) && input.hoverTile && engine.getElev(input.hoverTile.x, input.hoverTile.y, input.hoverTile.layerId) >= 0 && !input.busy) {
      const p = this.projectRef(engine, input.hoverTile);
      const cy = p.sy - 12 * this.cam.zoom + Math.sin(time * 6) * 2.5;
      ctx.fillStyle = '#fffdf2';
      ctx.strokeStyle = '#3b2e26';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.sx, cy);
      ctx.lineTo(p.sx - 6 * this.cam.zoom, cy - 7.5 * this.cam.zoom);
      ctx.lineTo(p.sx + 6 * this.cam.zoom, cy - 7.5 * this.cam.zoom);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 4. All VFX (projectiles, beams, lightning, slashes, explosions, particles, floating numbers)
    this.vfx.drawFront(ctx);

    ctx.restore();

    // 5. Atmosphere foreground (volumetric god rays, DOF feathers/petals, embers, vignette)
    if (!lowQ) {
      this.atmosphere.drawInFrontOfBoard(ctx, this.width, this.height, time, theme);
    }

    // 6. Screen-space flash & radial speedlines (Ultimates, Explosions, Ring-Outs!)
    this.vfx.drawScreenOverlay(ctx, this.width, this.height);
  }
}

export { getTerrain };
