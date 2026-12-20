import type {
  BridgeDef,
  CombatEvent,
  Coord,
  Direction,
  PropType,
  ResolvedSkill,
  ResolvedTile,
  SkillPreview,
  StageTheme,
  TileRef,
  Unit,
  WallDef,
} from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import {
  getBridgeAt,
  getElev,
  getProp,
  getTerrain,
  getTileAt,
  getUnitAt,
  getUnitTile,
  kbVec,
} from '../core/rules.ts';
import { getAllStageTiles, hasIndependentLayers, tileKey } from '../core/customStages.ts';
import type { AssetBank, TextureKey } from './assets.ts';
import {
  type CameraState,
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
};

export interface RenderInputState {
  started: boolean;
  busy: boolean;
  autoMode: boolean;
  mode: 'move' | 'skill';
  selectedSkillId: string | null;
  hoverTile: TileRef | null;
}

export class HD2DRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bank: AssetBank;
  private dpr = 1;
  public width = 1280;
  public height = 720;
  private gridSize = 14;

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
  private particles: Particle[] = [];
  private floats: FloatText[] = [];
  private slashes: SlashFX[] = [];
  private projectiles: ProjectileFX[] = [];
  private clouds: CloudPuff[] = [];
  private dust: AmbientDust[] = [];
  private shakeT = 0;
  private shakeMag = 0;
  private hitstopT = 0;

  constructor(canvas: HTMLCanvasElement, bank: AssetBank) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D unavailable');
    this.ctx = ctx;
    this.bank = bank;

    for (let i = 0; i < 10; i++) {
      this.clouds.push({
        x: Math.random() * 1900,
        y: 80 + Math.random() * 880,
        w: 220 + Math.random() * 320,
        h: 70 + Math.random() * 80,
        speed: 6 + Math.random() * 11,
        a: 0.08 + Math.random() * 0.12,
      });
    }
    for (let i = 0; i < 36; i++) {
      const isFeather = i < 7;
      this.dust.push({
        x: Math.random() * 1800,
        y: Math.random() * 1000,
        r: isFeather ? 4 + Math.random() * 3 : 1.1 + Math.random() * 2.2,
        vx: isFeather ? 16 + Math.random() * 22 : 8 + Math.random() * 14,
        vy: isFeather ? 10 + Math.random() * 14 : -4 - Math.random() * 8,
        a: isFeather ? 0.56 : 0.22 + Math.random() * 0.44,
        isFeather,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.resize();
  }

  resize(): void {
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.recomputeTileSize();
  }

  private recomputeTileSize(): void {
    // Auto-fit 14x14 (or any grid size) cleanly with generous cloud breathing room!
    const fitW = this.width / (this.gridSize * 1.12);
    const fitH = (this.height * 0.92) / (this.gridSize * 0.62);
    this.cam.tileW = Math.max(38, Math.min(82, Math.floor(Math.min(fitW, fitH))));
    this.cam.tileH = Math.floor(this.cam.tileW / 2);
    this.cam.elevH = Math.floor(this.cam.tileH * 0.56);
  }

  resetVisuals(engine: TacticalEngine): void {
    this.gridSize = engine.state.gridSize;
    this.recomputeTileSize();
    this.visuals.clear();
    this.particles = [];
    this.floats = [];
    this.slashes = [];
    this.projectiles = [];
    this.cam.panX = 0;
    this.cam.panY = engine.state.stage.paintedBackdrop ? 0 : -Math.round(this.height * 0.04);
    this.cam.zoom = 1.0;
    this.cam.rotation = 0;
    engine.state.units.forEach((u, i) => this.ensureVisual(engine, u, i * 0.85));
  }

  private ensureVisual(engine: TacticalEngine, u: Unit, seed = 0): UnitVisual {
    let v = this.visuals.get(u.id);
    if (!v) {
      const tile = getUnitTile(engine.state, u);
      v = {
        x: u.x,
        y: u.y,
        z: Math.max(0, tile?.elev ?? engine.getElev(u.x, u.y)),
        offZ: tile?.offsetZ ?? 0,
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

  pickTile(engine: TacticalEngine, mx: number, my: number): TileRef | null {
    const cfg = engine.state.stage.paintedBackdrop;
    if (cfg) {
      const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
      if (hasIndependentLayers(engine.state.stage)) {
        const tiles = getAllStageTiles(engine.state.stage, engine.state.elevMap);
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
    const cfg = engine.state.stage.paintedBackdrop;
    if (cfg) {
      const rect = getPaintedRect(cfg, this.cam, this.width, this.height);
      return paintedProject(x, y, z, cfg, rect, extraOffsetZ === undefined, extraOffsetZ);
    }
    return isoProject(x, y, z, engine.state.gridSize, this.cam, this.width, this.height);
  }

  private projectRef(engine: TacticalEngine, ref: TileRef, fallbackElev = 0) {
    const tile = getTileAt(engine.state, ref.x, ref.y, ref.layerId);
    const z = tile ? tile.elev : Math.max(0, fallbackElev);
    const offZ = engine.state.stage.paintedBackdrop ? (tile?.offsetZ ?? 0) : undefined;
    return this.project(engine, ref.x, ref.y, z, offZ);
  }

  shake(mag = 6, dur = 0.2): void {
    this.shakeMag = Math.max(this.shakeMag, mag);
    this.shakeT = Math.max(this.shakeT, dur);
  }

  private pushFloat(x: number, y: number, text: string, color: string, size: number, life: number, sub?: string): void {
    let fy = y;
    let fx = x;
    for (const existing of this.floats) {
      if (Math.abs(existing.x - fx) < 110 && Math.abs(existing.y - fy) < 44) {
        fy -= 40;
      }
    }
    this.floats.push({ x: fx, y: fy, text, color, size, life, max: life, sub });
  }

  handleEvents(engine: TacticalEngine, events: CombatEvent[], onFallDone: (unitId: string) => void): void {
    for (const ev of events) {
      switch (ev.type) {
        case 'move': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (!u) break;
          const v = this.ensureVisual(engine, u);
          v.pathQueue = ev.path.slice(1);
          v.hopT = 0;
          const last = ev.path[ev.path.length - 1];
          const p = this.projectRef(engine, last);
          this.spawnSparks(p.sx, p.sy, '#f6e7be', 5, 45);
          break;
        }
        case 'undo': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (!u) break;
          const v = this.ensureVisual(engine, u);
          const tile = getTileAt(engine.state, ev.to.x, ev.to.y, ev.to.layerId);
          v.x = ev.to.x;
          v.y = ev.to.y;
          v.z = Math.max(0, tile?.elev ?? engine.getElev(ev.to.x, ev.to.y));
          v.offZ = tile?.offsetZ ?? 0;
          v.pathQueue = [];
          break;
        }
        case 'attack': {
          const caster = engine.state.units.find((x) => x.id === ev.casterId);
          if (!caster) break;
          const cv = this.ensureVisual(engine, caster);
          const cp = this.projectRef(engine, { x: caster.x, y: caster.y, layerId: caster.layerId });
          const tp = this.projectRef(engine, ev.targetCoord);
          const d = Math.hypot(tp.sx - cp.sx, tp.sy - cp.sy) || 1;
          cv.lungeX = ((tp.sx - cp.sx) / d) * 14 * this.cam.zoom;
          cv.lungeY = ((tp.sy - cp.sy) / d) * 10 * this.cam.zoom;

          const sk = engine.getSkillDef(ev.skillId);
          if (sk && (sk.id.includes('flecha') || sk.id.includes('tiro') || sk.id.includes('chuva'))) {
            this.projectiles.push({
              x1: cp.sx,
              y1: cp.sy - cp.tw * 0.42,
              x2: tp.sx,
              y2: tp.sy - tp.tw * 0.35,
              arc: sk.arcShot ? 85 * this.cam.zoom : 16 * this.cam.zoom,
              color: sk.color,
              life: 0.24,
              max: 0.24,
            });
          } else if (sk && (sk.element === 'light' || sk.element === 'storm')) {
            this.slashes.push({
              x: tp.sx,
              y: tp.sy - tp.tw * 0.36,
              r: tp.tw * 0.56,
              color: sk.color,
              life: 0.34,
              max: 0.34,
              kind: 'beam',
            });
          } else {
            this.slashes.push({
              x: tp.sx,
              y: tp.sy - tp.tw * 0.38,
              r: tp.tw * 0.48,
              color: ev.color,
              life: 0.26,
              max: 0.26,
              kind: 'slash',
            });
          }
          break;
        }
        case 'damage': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (u) {
            const v = this.ensureVisual(engine, u);
            v.flash = 0.22;
          }
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(
            p.sx,
            p.sy - p.tw * 0.82,
            ev.amount > 0 ? `-${ev.amount}` : `ESC ${ev.absorbed}`,
            ev.amount > 0 ? (ev.tag?.includes('COSTAS') ? '#fde047' : ev.color) : '#7dd3fc',
            ev.tag?.includes('COSTAS') || ev.tag?.includes('EXPLOSÃO') ? 22 : 19,
            1.15,
            ev.tag || (ev.absorbed > 0 && ev.amount > 0 ? `(-${ev.absorbed} esc)` : undefined)
          );
          if (u?.flying) {
            this.spawnFeathers(
              p.sx,
              p.sy - p.tw * 0.42,
              u.sprite === 'harpy-wind' ? '#c49ef0' : u.sprite === 'harpy-claw' ? '#dfa26f' : u.sprite === 'harpy-storm' ? '#a6cde8' : '#e4c177',
              7
            );
          }
          this.spawnSparks(p.sx, p.sy - p.tw * 0.4, ev.color, 9, 115);
          this.hitstopT = Math.max(this.hitstopT, 0.042);
          this.shake(5, 0.16);
          break;
        }
        case 'heal': {
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(p.sx, p.sy - p.tw * 0.82, `+${ev.amount}`, '#6ee7b7', 20, 1.1);
          this.spawnSparks(p.sx, p.sy - p.tw * 0.4, '#a7f3d0', 11, 72);
          this.slashes.push({ x: p.sx, y: p.sy, r: p.tw * 0.5, color: '#6ee7b7', life: 0.38, max: 0.38, kind: 'ring' });
          break;
        }
        case 'shield': {
          const p = this.projectRef(engine, ev.at);
          this.pushFloat(p.sx, p.sy - p.tw * 0.78, `+${ev.amount} ESC`, '#7dd3fc', 16, 1.0);
          this.slashes.push({ x: p.sx, y: p.sy - p.tw * 0.2, r: p.tw * 0.48, color: '#7dd3fc', life: 0.34, max: 0.34, kind: 'ring' });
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
            this.pushFloat(p.sx, p.sy - p.tw * 1.18, `LEVEL UP! Nvl ${ev.newLevel}`, '#fef08a', 17, 1.55, '+1 Ponto de Skill');
            this.spawnSparks(p.sx, p.sy - p.tw * 0.45, '#fef08a', 18, 125);
          }
          break;
        }
        case 'push': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (!u) break;
          const v = this.ensureVisual(engine, u);
          v.pathQueue = [ev.to];
          v.hopT = 0;
          const p = this.projectRef(engine, ev.to);
          this.pushFloat(p.sx, p.sy - p.tw * 0.92, ev.kind === 'drop' ? 'QUEDA!' : 'EMPURRADO!', '#fdba74', 14, 0.9);
          this.spawnSparks(p.sx, p.sy - 8, '#fde68a', 9, 95);
          break;
        }
        case 'collision': {
          const p = this.projectRef(engine, ev.at);
          this.spawnSparks(p.sx, p.sy - p.tw * 0.3, '#fde047', 16, 150);
          this.shake(8, 0.24);
          break;
        }
        case 'barrel-explode': {
          const p = this.projectRef(engine, ev.at);
          this.slashes.push({ x: p.sx, y: p.sy - 8, r: p.tw * 1.2, color: '#fb923c', life: 0.45, max: 0.45, kind: 'ring' });
          this.spawnSparks(p.sx, p.sy - 14, '#fef08a', 18, 185);
          this.spawnSparks(p.sx, p.sy - 14, '#f97316', 22, 150);
          this.spawnSmoke(p.sx, p.sy - 18, 14);
          this.pushFloat(p.sx, p.sy - p.tw * 0.78, 'BOOM!', '#fde047', 24, 1.05);
          this.shake(14, 0.42);
          this.hitstopT = 0.065;
          break;
        }
        case 'prop-destroy': {
          const p = this.projectRef(engine, ev.at);
          this.spawnSparks(p.sx, p.sy - 14, '#c29258', 11, 105);
          break;
        }
        case 'ringout': {
          const u = engine.state.units.find((x) => x.id === ev.unitId);
          if (u) {
            const v = this.ensureVisual(engine, u);
            v.fallT = 0.001;
            v.pathQueue = [];
          }
          const p = this.projectRef(engine, ev.at, 0);
          this.pushFloat(p.sx, p.sy - 46, 'QUEDA NO ABISMO!', '#fb923c', 22, 1.45);
          this.spawnFeathers(p.sx, p.sy - 18, '#f8f2e4', 18);
          this.shake(13, 0.48);
          this.hitstopT = 0.06;
          window.setTimeout(() => onFallDone(ev.unitId), 920);
          break;
        }
      }
    }
  }

  private spawnSparks(x: number, y: number, color: string, count: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.4 + Math.random() * 0.75);
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 40,
        size: 2.5 + Math.random() * 4,
        color,
        life: 0.35 + Math.random() * 0.35,
        max: 0.7,
        gravity: 190,
        kind: 'spark',
        rot: 0,
        vrot: 0,
      });
    }
  }

  private spawnFeathers(x: number, y: number, color: string, count: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 35 + Math.random() * 90;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 52,
        size: 6 + Math.random() * 6,
        color,
        life: 0.9 + Math.random() * 0.6,
        max: 1.5,
        gravity: 48,
        kind: 'feather',
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 6,
      });
    }
  }

  private spawnSmoke(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 25 + Math.random() * 65;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 48,
        size: 11 + Math.random() * 14,
        color: i % 2 === 0 ? 'rgba(66,54,48,0.65)' : 'rgba(130,96,72,0.48)',
        life: 0.55 + Math.random() * 0.45,
        max: 1.0,
        gravity: -24,
        kind: 'smoke',
        rot: 0,
        vrot: 0,
      });
    }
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
      const sh = 0.16 + Math.sin(time * 2.8 + x * 1.1 + y * 0.9) * 0.08;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(sx, sy - hh);
      ctx.lineTo(sx + hw, sy);
      ctx.lineTo(sx, sy + hh);
      ctx.lineTo(sx - hw, sy);
      ctx.closePath();
      ctx.fillStyle = `rgba(176, 240, 248, ${sh})`;
      ctx.fill();
      ctx.restore();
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
    const cfg = engine.state.stage.paintedBackdrop;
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
      const h = tw * 1.28;
      const w = h * 0.8;
      const pulse = 0.5 + Math.sin(time * 3.1) * 0.5;
      ctx.strokeStyle = `rgba(125, 224, 248, ${0.28 + pulse * 0.24})`;
      ctx.lineWidth = 2 * this.cam.zoom;
      ctx.beginPath();
      ctx.ellipse(sx, sy, tw * 0.54, th * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.drawImage(img, sx - w / 2, sy - h * 0.92 + th * 0.16 + Math.sin(time * 2.5) * 2.2, w, h);
    } else if (prop === 'barrel-explosive') {
      const pulse = 0.5 + Math.sin(time * 4.5 + x) * 0.5;
      const glow = ctx.createRadialGradient(sx, sy - tw * 0.25, 3, sx, sy - tw * 0.25, tw * 0.54);
      glow.addColorStop(0, `rgba(255, 130, 42, ${0.28 + pulse * 0.18})`);
      glow.addColorStop(1, 'rgba(255, 100, 30, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy - tw * 0.25, tw * 0.54, 0, Math.PI * 2);
      ctx.fill();
      const s = tw * 0.72;
      ctx.drawImage(img, sx - s / 2, sy - s * 0.9 + th * 0.16, s, s);
    } else if (prop === 'barrel' || prop === 'crate') {
      const s = tw * 0.74;
      ctx.drawImage(img, sx - s / 2, sy - s * 0.9 + th * 0.16, s, s);
    } else if (prop === 'boulder') {
      const w = tw * 0.86;
      const h = w * 0.82;
      ctx.drawImage(img, sx - w / 2, sy - h * 0.84 + th * 0.16, w, h);
    }
    ctx.restore();
  }

  private drawUnit(engine: TacticalEngine, u: Unit, time: number, dt: number): void {
    const ctx = this.ctx;
    const v = this.ensureVisual(engine, u);

    if (v.pathQueue.length > 0) {
      const next = v.pathQueue[0];
      const nextTile = getTileAt(engine.state, next.x, next.y, next.layerId);
      const targetZ = Math.max(0, nextTile?.elev ?? engine.getElev(next.x, next.y));
      const targetOffZ = nextTile?.offsetZ ?? 0;
      v.hopT += dt * 6.0;
      if (v.hopT >= 1) {
        v.x = next.x;
        v.y = next.y;
        v.z = targetZ;
        v.offZ = targetOffZ;
        v.hopT = 0;
        v.pathQueue.shift();
      } else {
        v.x += (next.x - v.x) * Math.min(1, dt * 15);
        v.y += (next.y - v.y) * Math.min(1, dt * 15);
        v.z += (targetZ - v.z) * Math.min(1, dt * 15);
        v.offZ += (targetOffZ - v.offZ) * Math.min(1, dt * 15);
      }
    } else if (!u.falling) {
      const unitTile = getUnitTile(engine.state, u);
      const tz = Math.max(0, unitTile?.elev ?? engine.getElev(u.x, u.y));
      const tOffZ = unitTile?.offsetZ ?? 0;
      v.x += (u.x - v.x) * Math.min(1, dt * 15);
      v.y += (u.y - v.y) * Math.min(1, dt * 15);
      v.z += (tz - v.z) * Math.min(1, dt * 15);
      v.offZ += (tOffZ - v.offZ) * Math.min(1, dt * 15);
    }

    v.lungeX *= Math.pow(0.01, dt);
    v.lungeY *= Math.pow(0.01, dt);
    if (v.flash > 0) v.flash = Math.max(0, v.flash - dt);

    const hopArc = v.pathQueue.length > 0 ? Math.sin(v.hopT * Math.PI) * 14 * this.cam.zoom : 0;
    const p = this.project(
      engine,
      v.x,
      v.y,
      v.z,
      engine.state.stage.paintedBackdrop ? v.offZ : undefined
    );
    const bobSpeed = u.flying ? 5.2 : 3.0;
    const bobAmp = u.flying ? 5.2 : 1.6;
    const bob = Math.sin(time * bobSpeed + v.bobSeed) * bobAmp * this.cam.zoom;
    const hoverLift = u.flying ? 11 * this.cam.zoom : 0;
    const size = p.tw * (u.isBoss ? 1.24 : u.flying ? 1.12 : 1.02);

    const spr = this.bank.sprites[u.sprite];
    if (!spr || !spr.complete || spr.naturalWidth === 0) return;

    if (u.falling || v.fallT > 0) {
      v.fallT += dt;
      ctx.save();
      const fallY = p.sy + v.fallT * v.fallT * 560 * this.cam.zoom;
      ctx.translate(p.sx, fallY - size * 0.35);
      ctx.rotate(v.fallT * 8.5);
      const sc = Math.max(0.08, 1 - v.fallT * 0.95);
      ctx.scale(sc, sc);
      ctx.globalAlpha = Math.max(0, 1 - v.fallT * 1.05);
      ctx.drawImage(spr, -size / 2, -size / 2, size, size);
      ctx.restore();
      return;
    }

    const sx = p.sx + v.lungeX;
    const sy = p.sy + v.lungeY;

    ctx.save();
    ctx.fillStyle = u.flying ? 'rgba(22, 26, 40, 0.24)' : 'rgba(22, 26, 40, 0.38)';
    const shScale = u.flying ? 0.25 : 0.31;
    ctx.beginPath();
    ctx.ellipse(p.sx + 4 * this.cam.zoom, p.sy + 3 * this.cam.zoom, p.tw * shScale, p.th * 0.27, 0.16, 0, Math.PI * 2);
    ctx.fill();

    const act = engine.getActive();
    const isActiveUnit = Boolean(act && act.id === u.id);
    if (isActiveUnit) {
      const rp = 0.5 + Math.sin(time * 4.8) * 0.5;
      const isHeroAct = u.team === 'hero';
      const glowRgb = isHeroAct ? '254, 224, 102' : '251, 130, 102';

      // Soft warm floor spotlight + vertical aura behind the active unit
      const spot = ctx.createRadialGradient(p.sx, p.sy, 2, p.sx, p.sy, p.tw * 0.58);
      spot.addColorStop(0, `rgba(${glowRgb}, ${0.38 + rp * 0.16})`);
      spot.addColorStop(1, `rgba(${glowRgb}, 0)`);
      ctx.fillStyle = spot;
      ctx.beginPath();
      ctx.ellipse(p.sx, p.sy + 1, p.tw * 0.56, p.th * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const beam = ctx.createLinearGradient(p.sx, p.sy - size * 1.15, p.sx, p.sy + 6);
      beam.addColorStop(0, `rgba(${glowRgb}, 0)`);
      beam.addColorStop(0.65, `rgba(${glowRgb}, ${0.14 + rp * 0.08})`);
      beam.addColorStop(1, `rgba(${glowRgb}, 0.24)`);
      ctx.fillStyle = beam;
      ctx.fillRect(p.sx - p.tw * 0.30, p.sy - size * 1.15, p.tw * 0.60, size * 1.15 + 6);

      // Outer pulsing ring + crisp inner ring
      ctx.strokeStyle = `rgba(${glowRgb}, ${0.42 + rp * 0.28})`;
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

    const fOff = facingToScreenOffset(u.facing, this.cam.rotation);
    ctx.fillStyle = u.team === 'hero' ? 'rgba(254, 240, 138, 0.92)' : 'rgba(251, 146, 146, 0.85)';
    ctx.beginPath();
    ctx.arc(p.sx + fOff.dx * p.tw * 0.4, p.sy + fOff.dy * p.tw * 0.4, 2.8 * this.cam.zoom, 0, Math.PI * 2);
    ctx.fill();

    const wantRight = facingIsScreenRight(u.facing, this.cam.rotation);
    const baseFacesRight = u.team === 'hero';
    const flipX = wantRight !== baseFacesRight;

    const drawY = sy - size * 0.88 + bob - hopArc - hoverLift + p.th * 0.14;
    ctx.save();
    ctx.translate(sx, drawY + size / 2);
    if (flipX) ctx.scale(-1, 1);
    ctx.drawImage(spr, -size / 2, -size / 2, size, size);
    if (v.flash > 0) {
      const fl = this.bank.spriteFlashes[u.sprite];
      if (fl) {
        ctx.globalAlpha = Math.min(0.88, (v.flash / 0.22) * 0.9);
        ctx.drawImage(fl, -size / 2, -size / 2, size, size);
      }
    }
    ctx.restore();

    const bw = p.tw * (u.isBoss ? 0.78 : 0.64);
    const bh = 4.8 * this.cam.zoom;
    const bx = sx - bw / 2;
    const by = drawY - 4 * this.cam.zoom;

    ctx.fillStyle = 'rgba(16, 22, 36, 0.92)';
    ctx.fillRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);
    ctx.strokeStyle = 'rgba(224, 198, 130, 0.55)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(bx - 1.1, by - 1.1, bw + 2.2, bh + 2.2);

    const hpPct = Math.max(0, u.hp / u.maxHp);
    ctx.fillStyle = u.team === 'hero' ? '#63c5ea' : u.isBoss ? '#d94848' : '#e0635a';
    ctx.fillRect(bx, by, bw * hpPct, bh);
    if (u.statuses.shield > 0) {
      ctx.fillStyle = 'rgba(224, 248, 255, 0.92)';
      ctx.fillRect(bx, by, bw * Math.min(1, u.statuses.shield / u.maxHp), bh * 0.45);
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

    // Animated floating turn pointer (▼) right above the active unit's HP bar!
    if (isActiveUnit) {
      const chevBob = Math.sin(time * 5.8) * 3.5 * this.cam.zoom;
      const cy = by - 12 * this.cam.zoom + chevBob;
      const cw = 7.5 * this.cam.zoom;
      const ch = 8.5 * this.cam.zoom;
      ctx.save();
      ctx.shadowColor = u.team === 'hero' ? '#facc15' : '#f87171';
      ctx.shadowBlur = 10 * this.cam.zoom;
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
      const offZ = engine.state.stage.paintedBackdrop ? tile.offsetZ : undefined;
      const p = this.project(engine, c.x, c.y, e, offZ);
      const isHeal = sk.kind === 'heal' || sk.kind === 'buff';
      if (engine.state.stage.paintedBackdrop) {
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

    for (const kb of pv.knockbacks) {
      const fromTile = getTileAt(engine.state, kb.from.x, kb.from.y, kb.from.layerId);
      const e1 = Math.max(0, fromTile?.elev ?? engine.getElev(kb.from.x, kb.from.y));
      const p1 = this.project(engine, kb.from.x, kb.from.y, e1, engine.state.stage.paintedBackdrop ? (fromTile?.offsetZ ?? 0) : undefined);
      const p2 = kb.destElev < 0
        ? this.project(engine, kb.to.x, kb.to.y, Math.max(0, e1 - 1), engine.state.stage.paintedBackdrop ? 0 : undefined)
        : this.projectRef(engine, kb.to, kb.destElev);

      const mx = (p1.sx + p2.sx) / 2;
      const my = Math.min(p1.sy, p2.sy) - 34 * this.cam.zoom;

      ctx.save();
      ctx.strokeStyle = kb.outcome === 'ringout' ? '#ef4444' : kb.outcome === 'barrel-boom' ? '#facc15' : '#fb923c';
      ctx.lineWidth = 3.2 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy - 12 * this.cam.zoom);
      ctx.quadraticCurveTo(mx, my, p2.sx, p2.sy - 12 * this.cam.zoom);
      ctx.stroke();

      const ang = Math.atan2(p2.sy - 12 * this.cam.zoom - my, p2.sx - mx);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(p2.sx, p2.sy - 12 * this.cam.zoom);
      ctx.lineTo(p2.sx - Math.cos(ang - 0.5) * 10 * this.cam.zoom, p2.sy - 12 * this.cam.zoom - Math.sin(ang - 0.5) * 10 * this.cam.zoom);
      ctx.lineTo(p2.sx - Math.cos(ang + 0.5) * 10 * this.cam.zoom, p2.sy - 12 * this.cam.zoom - Math.sin(ang + 0.5) * 10 * this.cam.zoom);
      ctx.closePath();
      ctx.fill();

      if (kb.outcome === 'ringout') {
        const sc = 1 + Math.sin(time * 11) * 0.14;
        ctx.translate(p2.sx, p2.sy - 24 * this.cam.zoom);
        ctx.scale(sc, sc);
        ctx.fillStyle = 'rgba(185, 28, 28, 0.94)';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -15 * this.cam.zoom);
        ctx.lineTo(14 * this.cam.zoom, 9 * this.cam.zoom);
        ctx.lineTo(-14 * this.cam.zoom, 9 * this.cam.zoom);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.font = `bold ${Math.round(12 * this.cam.zoom)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        ctx.fillText('!', 0, 5 * this.cam.zoom);
      } else if (kb.outcome === 'collision-unit' || kb.outcome === 'collision-prop') {
        ctx.font = `800 ${Math.round(11 * this.cam.zoom)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#18141c';
        ctx.lineWidth = 3;
        ctx.strokeText(`💥 -${kb.collisionDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
        ctx.fillStyle = '#fde047';
        ctx.fillText(`💥 -${kb.collisionDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
      } else if (kb.outcome === 'fall-drop') {
        ctx.font = `800 ${Math.round(11 * this.cam.zoom)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = '#18141c';
        ctx.lineWidth = 3;
        ctx.strokeText(`↓ -${kb.fallDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
        ctx.fillStyle = '#fdba74';
        ctx.fillText(`↓ -${kb.fallDmg}`, p2.sx, p2.sy - 22 * this.cam.zoom);
      }
      ctx.restore();
    }

    const targetRef = pv.affectedTiles[0];
    const targetUnit = targetRef ? getUnitAt(engine.state, targetRef.x, targetRef.y, targetRef.layerId) : null;
    if (targetUnit && targetUnit.team !== act.team && (pv.facingTag !== 'frontal' || pv.elevModPct > 0 || pv.lightBonus)) {
      const tp = this.projectRef(engine, { x: targetUnit.x, y: targetUnit.y, layerId: targetUnit.layerId });
      const parts: string[] = [];
      if (pv.facingTag === 'backstab') parts.push('COSTAS +30%');
      else if (pv.facingTag === 'flank') parts.push('FLANCO +15%');
      if (pv.elevModPct > 0) parts.push(`ALTURA +${pv.elevModPct}%`);
      if (pv.lightBonus) parts.push('VANTAGEM');

      ctx.save();
      ctx.font = `700 ${Math.round(10.5 * this.cam.zoom)}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      const label = parts.join(' • ');
      const lw = ctx.measureText(label).width + 14;
      ctx.fillStyle = 'rgba(20, 26, 40, 0.9)';
      ctx.strokeStyle = 'rgba(245, 208, 108, 0.85)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(tp.sx - lw / 2, tp.sy - tp.tw * 1.18, lw, 18, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.fillText(label, tp.sx, tp.sy - tp.tw * 1.18 + 12.5);
      ctx.restore();
    }
    void kbVec;
  }

  render(engine: TacticalEngine, input: RenderInputState, dt: number, time: number): void {
    if (this.hitstopT > 0) {
      this.hitstopT -= dt;
      dt = dt * 0.15;
    }

    const ctx = this.ctx;
    const pal = THEME_PALETTES[engine.state.stage.theme] ?? THEME_PALETTES.morning;
    const paintedCfg = engine.state.stage.paintedBackdrop;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. LAYER 1: Full-screen Sky / Parallax Background (always covers 100% of viewport!)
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
      // Subtle animated waterfall shimmer & rising mist on the painted waterfall lip!
      if (paintedCfg.waterfallSpot) {
        const wx = rect.x + paintedCfg.waterfallSpot.u * rect.w;
        const wy = rect.y + paintedCfg.waterfallSpot.v * rect.h;
        const ww = paintedCfg.waterfallSpot.widthU * rect.w;
        for (let i = 0; i < 4; i++) {
          const drift = Math.sin(time * 1.9 + i * 1.7) * 6;
          const r = ww * (0.45 + (i % 2) * 0.25);
          const my = wy + ((time * 18 + i * 12) % 34);
          const mg = ctx.createRadialGradient(wx + (i - 1.5) * ww * 0.22 + drift, my, 2, wx + (i - 1.5) * ww * 0.22 + drift, my, r);
          mg.addColorStop(0, 'rgba(240, 252, 255, 0.28)');
          mg.addColorStop(1, 'rgba(240, 252, 255, 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(wx + (i - 1.5) * ww * 0.22 + drift, my, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      ctx.fillStyle = pal.skyOverlay;
      ctx.fillRect(0, 0, this.width, this.height);

      // Feathered mist wisps behind diorama (zero pill edges!)
      for (const c of this.clouds) {
        c.x += c.speed * dt;
        if (c.x - c.w > this.width) c.x = -c.w;
        const cx = c.x + c.w * 0.5;
        const cy = c.y + c.h * 0.5;
        const rx = c.w * 0.5;
        const cg = ctx.createRadialGradient(cx, cy, rx * 0.08, cx, cy, rx);
        cg.addColorStop(0, pal.mistTint.replace(/[\d.]+\)$/, `${c.a * 0.55})`));
        cg.addColorStop(0.55, pal.mistTint.replace(/[\d.]+\)$/, `${c.a * 0.2})`));
        cg.addColorStop(1, 'rgba(244, 242, 236, 0)');
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, 0.34);
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.save();
    if (this.shakeT > 0) {
      this.shakeT -= dt;
      ctx.translate(
        (Math.random() - 0.5) * this.shakeMag * 2,
        (Math.random() - 0.5) * this.shakeMag * 2
      );
    }

    // Floating mist beneath procedural diorama only
    if (!paintedCfg) {
      this.drawIslandUnderbelly(engine, pal);
    }

    const act = engine.getActive();
    const moveSet = new Set<string>();
    const atkSet = new Set<string>();
    const activeSkill = input.selectedSkillId ? engine.getActiveSkill(input.selectedSkillId) : null;

    if (input.started && !engine.state.ended && act && act.team === 'hero' && !input.busy && !input.autoMode) {
      if (input.mode === 'move' && act.pm > 0) {
        engine.getReachableForActive().forEach((t) => moveSet.add(tileKey(t.x, t.y, t.layerId)));
      } else if (input.mode === 'skill' && activeSkill) {
        engine.getSkillTilesForActive(activeSkill.id).forEach((t) => atkSet.add(tileKey(t.x, t.y, t.layerId)));
      }
    }

    const size = engine.state.gridSize;
    const pulse = Math.sin(time * 4.2);

    // 2. Back-to-Front Isometric Diorama (or full multi-layer 3D overlay grid on painted stage!)
    if (paintedCfg) {
      const allTiles = getAllStageTiles(engine.state.stage, engine.state.elevMap);
      const buckets = new Map<number, ResolvedTile[]>();
      for (const t of allTiles) {
        const s = t.x + t.y;
        let slice = buckets.get(s);
        if (!slice) {
          slice = [];
          buckets.set(s, slice);
        }
        slice.push(t);
      }

      for (let sum = 0; sum <= (size - 1) * 2; sum++) {
        const slice = buckets.get(sum);
        if (slice) {
          slice.sort((a, b) => a.score - b.score);
          for (const tile of slice) {
            const { x: wx, y: wy, elev, offsetZ } = tile;
            const lid = tile.layerId || undefined;
            const tk = tileKey(wx, wy, lid);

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
              const isHeal = activeSkill.kind === 'heal' || activeSkill.kind === 'buff';
              const isLeap = activeSkill.kind === 'leap';
              this.drawPaintedTileQuad(
                engine,
                wx,
                wy,
                elev,
                isHeal ? 'rgba(74, 222, 128, 0.32)' : isLeap ? 'rgba(56, 189, 248, 0.32)' : 'rgba(220, 74, 68, 0.36)',
                isHeal ? 'rgba(187, 247, 208, 0.96)' : isLeap ? 'rgba(186, 230, 253, 0.96)' : 'rgba(254, 202, 202, 0.96)',
                2.2 * this.cam.zoom,
                0.88 + pulse * 0.025,
                false,
                offsetZ
              );
            }
            if (
              input.hoverTile &&
              input.hoverTile.x === wx &&
              input.hoverTile.y === wy &&
              (!input.hoverTile.layerId || input.hoverTile.layerId === lid)
            ) {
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
          this.drawUnit(engine, entry.u, time, dt);
        }
      }
    } else {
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
          if (moveSet.has(k)) {
            this.drawTileHighlight(p.sx, p.sy, p.tw, p.th, 'rgba(56, 152, 248, 0.34)', 'rgba(186, 230, 253, 0.96)', pulse);
          }
          if (atkSet.has(k) && activeSkill) {
            const isHeal = activeSkill.kind === 'heal' || activeSkill.kind === 'buff';
            const isLeap = activeSkill.kind === 'leap';
            this.drawTileHighlight(
              p.sx,
              p.sy,
              p.tw,
              p.th,
              isHeal ? 'rgba(74, 222, 128, 0.30)' : isLeap ? 'rgba(56, 189, 248, 0.30)' : 'rgba(220, 74, 68, 0.32)',
              isHeal ? 'rgba(187, 247, 208, 0.92)' : isLeap ? 'rgba(186, 230, 253, 0.92)' : 'rgba(254, 202, 202, 0.94)',
              pulse
            );
          }
          if (input.hoverTile && input.hoverTile.x === wx && input.hoverTile.y === wy) {
            this.drawTileHighlight(p.sx, p.sy, p.tw, p.th, 'rgba(255, 250, 214, 0.38)', '#ffffff', 0.4);
          }

          const prop = getProp(engine.state, wx, wy);
          if (prop) this.drawProp(engine, wx, wy, elev, prop, time);
        }

        for (const u of engine.state.units) {
          if (!u.alive && !u.falling) continue;
          const v = this.ensureVisual(engine, u);
          if (v.fallT > 0) {
            if (sum === (size - 1) * 2) this.drawUnit(engine, u, time, dt);
            continue;
          }
          const r = rotateGrid(Math.round(v.x), Math.round(v.y), size, this.cam.rotation);
          if (r.x + r.y === sum) this.drawUnit(engine, u, time, dt);
        }
      }
    }

    // 3. Skill preview
    if (
      input.started &&
      !engine.state.ended &&
      act &&
      act.team === 'hero' &&
      !input.busy &&
      !input.autoMode &&
      input.mode === 'skill' &&
      activeSkill &&
      input.hoverTile
    ) {
      const pv = engine.preview(activeSkill.id, input.hoverTile);
      if (pv) this.drawKnockbackAndPreview(engine, act, activeSkill, pv, time);
    }

    if (input.started && input.hoverTile && engine.getElev(input.hoverTile.x, input.hoverTile.y, input.hoverTile.layerId) >= 0 && !input.busy) {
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

    // 4. Projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;
      if (pr.life <= 0) {
        this.projectiles.splice(i, 1);
        continue;
      }
      const t = 1 - pr.life / pr.max;
      const x = pr.x1 + (pr.x2 - pr.x1) * t;
      const y = pr.y1 + (pr.y2 - pr.y1) * t - Math.sin(t * Math.PI) * pr.arc;
      ctx.save();
      ctx.strokeStyle = pr.color;
      ctx.lineWidth = 3 * this.cam.zoom;
      ctx.beginPath();
      ctx.moveTo(x - (pr.x2 - pr.x1) * 0.08, y - (pr.y2 - pr.y1) * 0.08);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Slashes / Beams / Rings
    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.slashes.splice(i, 1);
        continue;
      }
      const a = s.life / s.max;
      ctx.save();
      ctx.globalAlpha = a;
      if (s.kind === 'slash') {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 6 * a * this.cam.zoom;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, -Math.PI * 0.85, Math.PI * 0.25);
        ctx.stroke();
      } else if (s.kind === 'beam') {
        const bw = 26 * a * this.cam.zoom;
        const g = ctx.createLinearGradient(s.x - bw, s.y - 240, s.x + bw, s.y + 35);
        g.addColorStop(0, 'rgba(255,255,240,0)');
        g.addColorStop(0.5, s.color);
        g.addColorStop(1, 'rgba(255,255,240,0)');
        ctx.fillStyle = g;
        ctx.fillRect(s.x - bw / 2, s.y - 260, bw, 290);
      } else {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 4 * a;
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.r * (1.2 - a * 0.7), s.r * 0.55 * (1.2 - a * 0.7), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 6. Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += pt.gravity * dt;
      pt.rot += pt.vrot * dt;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (pt.life / pt.max) * 1.4);
      if (pt.kind === 'feather') {
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = '#3b2e2e';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size, pt.size * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (pt.kind === 'smoke') {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * (1.4 - pt.life / pt.max), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
      }
      ctx.restore();
    }

    // 7. World-anchored floating texts
    for (let i = this.floats.length - 1; i >= 0; i--) {
      const f = this.floats[i];
      f.life -= dt;
      f.y -= 32 * dt;
      if (f.life <= 0) {
        this.floats.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.min(1, (f.life / f.max) * 1.7);
      ctx.font = `800 ${f.size}px Inter, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4.2;
      ctx.strokeStyle = '#141724';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      if (f.sub) {
        ctx.font = '700 10.5px Inter, system-ui, sans-serif';
        ctx.lineWidth = 3;
        ctx.strokeText(f.sub, f.x, f.y - f.size + 2);
        ctx.fillStyle = '#fef08a';
        ctx.fillText(f.sub, f.x, f.y - f.size + 2);
      }
      ctx.restore();
    }

    ctx.restore();

    // 8. Theme sunlight shafts (god rays!)
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const rays = ctx.createLinearGradient(0, 0, this.width * 0.65, this.height * 0.65);
    rays.addColorStop(0, pal.rayStart);
    rays.addColorStop(0.45, pal.rayMid);
    rays.addColorStop(1, 'rgba(255, 232, 168, 0)');
    ctx.fillStyle = rays;
    ctx.fillRect(0, 0, this.width, this.height);
    ctx.restore();

    // 9. Ambient dust & feathers
    for (const d of this.dust) {
      d.x += (d.vx + (d.isFeather ? Math.sin(time * 1.8 + d.phase) * 10 : 0)) * dt;
      d.y += d.vy * dt;
      if (d.x > this.width + 20) d.x = -20;
      if (d.y > this.height + 20) d.y = -20;
      if (d.y < -20) d.y = this.height + 20;
      ctx.save();
      ctx.globalAlpha = d.a;
      if (d.isFeather) {
        ctx.translate(d.x, d.y);
        ctx.rotate(Math.sin(time * 1.6 + d.phase) * 0.7 + 0.35);
        ctx.fillStyle = '#f8f2e4';
        ctx.beginPath();
        ctx.ellipse(0, 0, d.r * 1.4, d.r * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = pal.dustColor;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 10. Theme edge vignette
    const vig = ctx.createRadialGradient(
      this.width / 2,
      this.height / 2,
      this.width * 0.32,
      this.width / 2,
      this.height / 2,
      this.width * 0.76
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, pal.vigColor);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, this.width, this.height);
  }
}

export { getTerrain };
