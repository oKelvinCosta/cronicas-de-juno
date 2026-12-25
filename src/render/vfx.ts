/**
 * HD-2D Combat VFX & Lighting Engine for Crônicas de Juno.
 *
 * Uses pre-rendered offscreen radial glow, star flare, and soft smoke sprites
 * combined with additive blending (`globalCompositeOperation = 'lighter'`)
 * for crisp 60 FPS bloom with zero external dependencies.
 */

import { isLowQuality } from '../platform/quality.ts';

export type ParticleKind =
  | 'spark'
  | 'feather'
  | 'smoke'
  | 'ember'
  | 'petal'
  | 'ring_spark'
  | 'wood_splinter'
  | 'lightning_mote'
  | 'cross_plus';

export type UltimateKind = 'aurora' | 'feathers' | 'sunbreath';

export interface VFXOffset {
  x: number;
  y: number;
}

type RGB = readonly [number, number, number];

const MAX_PARTICLES = 450;
const MAX_SHOCKWAVES = 40;
const MAX_DECALS = 24;
const MAX_RUNES = 18;
const MAX_SLASHES = 28;
const MAX_CONES = 14;
const MAX_DASHES = 12;
const MAX_DOMES = 10;
const MAX_ARROWS = 56;
const MAX_BEAMS = 12;
const MAX_PILLARS = 18;
const MAX_HEAL_HELIXES = 12;
const MAX_VORTEXES = 18;
const MAX_BOLTS = 14;
const MAX_FIREBALLS = 36;
const MAX_STARBURSTS = 22;
const MAX_AURORAS = 12;
const MAX_SUNRAYS = 6;
const MAX_FLASHES = 8;
const MAX_SPEEDLINES = 4;
const MAX_FLOATS = 48;
const MAX_CACHED_COLORS = 56;

const TWO_PI = Math.PI * 2;
const HALF_PI = Math.PI * 0.5;

const DEFAULT_RGB: RGB = [255, 232, 168];

const NAMED_COLORS: Record<string, RGB> = {
  white: [255, 255, 255],
  gold: [253, 224, 71],
  orange: [251, 146, 60],
  red: [248, 113, 113],
  crimson: [220, 38, 38],
  cyan: [103, 232, 249],
  emerald: [110, 231, 183],
  violet: [192, 132, 252],
  yellow: [254, 240, 138],
};

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const k = 1 - t;
  return 1 - k * k * k;
}

function easeOutQuart(t: number): number {
  const k = 1 - t;
  return 1 - k * k * k * k;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInQuad(t: number): number {
  return t * t;
}

function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const k = t - 1;
  return 1 + c3 * k * k * k + c1 * k * k;
}

function rgba(rgb: RGB, alpha: number): string {
  const a = alpha < 0 ? 0 : alpha > 1 ? 1 : alpha;
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;
}

function mixRgb(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function pushCapped<T>(arr: T[], item: T, cap: number): void {
  if (arr.length >= cap) arr.shift();
  arr.push(item);
}

// ---------------------------------------------------------------------------
// Internal Effect Interfaces
// ---------------------------------------------------------------------------

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  scaleEnd: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
  gravity: number;
  drag: number;
  kind: ParticleKind;
  rot: number;
  vrot: number;
  additive: boolean;
  glowScale: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  floorY: number;
  bounced: boolean;
}

interface ShockwaveRing {
  x: number;
  y: number;
  rx0: number;
  rx1: number;
  ratio: number;
  color: string;
  rgb: RGB;
  width: number;
  life: number;
  max: number;
  delay: number;
  innerGlow: number;
  angle: number;
  frontOnly: boolean;
}

interface ScorchDecal {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  seed: number;
  tendrils: Array<{ angle: number; len: number; w: number }>;
  cracks: Array<Array<{ x: number; y: number }>>;
  emberLife: number;
  emberMax: number;
  alpha: number;
}

interface GroundRune {
  x: number;
  y: number;
  r: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
  rot: number;
  spin: number;
  sides: number;
  ratio: number;
}

interface SlashArc {
  x: number;
  y: number;
  r: number;
  angle: number;
  sweep: number;
  width: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
  double: boolean;
  claw: boolean;
  curve: number;
}

interface ShieldCone {
  x: number;
  y: number;
  dirX: number;
  dirY: number;
  r0: number;
  r1: number;
  spread: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
}

interface DashTrail {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  rgb: RGB;
  zoom: number;
  life: number;
  max: number;
  orbs: Array<{ t: number; off: number; r: number; phase: number }>;
}

interface BastionDome {
  x: number;
  y: number;
  r: number;
  h: number;
  zoom: number;
  life: number;
  max: number;
  rot: number;
}

interface ArrowProjectile {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  arc: number;
  color: string;
  rgb: RGB;
  zoom: number;
  heavy: boolean;
  rain: boolean;
  life: number;
  max: number;
  delay: number;
  impacted: boolean;
}

interface SolarBeam {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  rgb: RGB;
  zoom: number;
  width: number;
  life: number;
  max: number;
  phase: number;
}

interface LightPillar {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
  big: boolean;
  soft: boolean;
  rise: boolean;
}

interface HealHelix {
  x: number;
  y: number;
  r: number;
  h: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  zoom: number;
  phase: number;
}

interface WindVortex {
  x: number;
  y: number;
  rBottom: number;
  rTop: number;
  h: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
  rot: number;
  spin: number;
  ribbons: number;
  zoom: number;
}

interface BoltBranch {
  pts: Array<{ x: number; y: number }>;
  width: number;
  alpha: number;
}

interface LightningBolt {
  x: number;
  y: number;
  zoom: number;
  color: string;
  rgb: RGB;
  coreRgb: RGB;
  life: number;
  max: number;
  delay: number;
  branches: BoltBranch[];
  flickerSeed: number;
}

interface FireballBloom {
  x: number;
  y: number;
  r0: number;
  r1: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
  hotCore: boolean;
  driftY: number;
}

interface StarBurst {
  x: number;
  y: number;
  r0: number;
  r1: number;
  points: number;
  rot: number;
  spin: number;
  color: string;
  rgb: RGB;
  life: number;
  max: number;
  delay: number;
  jagged: boolean;
}

interface AuroraRibbon {
  cx: number;
  cy: number;
  w: number;
  h: number;
  yOffset: number;
  rgbA: RGB;
  rgbB: RGB;
  phase: number;
  speed: number;
  life: number;
  max: number;
  delay: number;
}

interface SunRayBurst {
  cx: number;
  cy: number;
  r: number;
  rays: number;
  rot: number;
  spin: number;
  rgb: RGB;
  life: number;
  max: number;
}

interface ScreenFlash {
  color: string;
  rgb: RGB;
  alpha: number;
  life: number;
  max: number;
  additive: boolean;
  vignette: boolean;
}

interface SpeedlineBurst {
  color: string;
  rgb: RGB;
  intensity: number;
  life: number;
  max: number;
  seed: number;
  chromatic: boolean;
}

interface FloatText {
  x: number;
  y: number;
  text: string;
  color: string;
  rgb: RGB;
  size: number;
  life: number;
  max: number;
  sub?: string;
  glow: boolean;
}

// ---------------------------------------------------------------------------
// Sprite Cache for 60 FPS Additive Bloom
// ---------------------------------------------------------------------------

class SpriteCache {
  private colorCache = new Map<string, RGB>();
  private softGlows = new Map<string, HTMLCanvasElement>();
  private hotGlows = new Map<string, HTMLCanvasElement>();
  private starFlares = new Map<string, HTMLCanvasElement>();
  private smokeDark: HTMLCanvasElement;
  private smokeWarm: HTMLCanvasElement;
  private smokeDust: HTMLCanvasElement;

  constructor() {
    this.smokeDark = this.createSmokeSprite([38, 32, 34], [20, 18, 22]);
    this.smokeWarm = this.createSmokeSprite([86, 58, 42], [44, 30, 26]);
    this.smokeDust = this.createSmokeSprite([198, 174, 134], [134, 112, 84]);

    // Pre-warm common HD-2D palette sprites so first casts never stutter.
    const warmList = [
      '#ffffff',
      '#fef08a',
      '#fde047',
      '#fbbf24',
      '#fb923c',
      '#f97316',
      '#ef4444',
      '#dc2626',
      '#6ee7b7',
      '#a7f3d0',
      '#7dd3fc',
      '#38bdf8',
      '#818cf8',
      '#c084fc',
      '#e9d5ff',
      '#f472b6',
    ];
    for (const c of warmList) {
      this.getSoftGlow(c);
      this.getHotGlow(c);
    }
    this.getStarFlare('#ffffff');
    this.getStarFlare('#fef08a');
    this.getStarFlare('#7dd3fc');
    this.getStarFlare('#6ee7b7');
    this.getStarFlare('#c084fc');
    this.getStarFlare('#fb923c');
  }

  parseRgb(color: string): RGB {
    const cached = this.colorCache.get(color);
    if (cached) return cached;

    let rgb: RGB = DEFAULT_RGB;
    const raw = color.trim().toLowerCase();

    if (raw in NAMED_COLORS) {
      rgb = NAMED_COLORS[raw];
    } else if (raw.startsWith('#')) {
      const hex = raw.slice(1);
      if (hex.length === 3) {
        const r = parseInt(hex[0] + hex[0], 16);
        const g = parseInt(hex[1] + hex[1], 16);
        const b = parseInt(hex[2] + hex[2], 16);
        if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
          rgb = [r, g, b];
        }
      } else if (hex.length >= 6) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
          rgb = [r, g, b];
        }
      }
    } else if (raw.startsWith('rgb')) {
      const parts = raw.match(/[\d.]+/g);
      if (parts && parts.length >= 3) {
        rgb = [
          clamp(Math.round(Number(parts[0])), 0, 255),
          clamp(Math.round(Number(parts[1])), 0, 255),
          clamp(Math.round(Number(parts[2])), 0, 255),
        ];
      }
    }

    if (this.colorCache.size < 256) {
      this.colorCache.set(color, rgb);
    }
    return rgb;
  }

  private evictIfFull(map: Map<string, HTMLCanvasElement>): void {
    if (map.size >= MAX_CACHED_COLORS) {
      const firstKey = map.keys().next().value;
      if (firstKey !== undefined) map.delete(firstKey);
    }
  }

  getSoftGlow(color: string): HTMLCanvasElement {
    const rgb = this.parseRgb(color);
    const key = `${rgb[0]},${rgb[1]},${rgb[2]}`;
    const hit = this.softGlows.get(key);
    if (hit) return hit;

    this.evictIfFull(this.softGlows);
    const size = 96;
    const half = size * 0.5;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const g = canvas.getContext('2d');
    if (g) {
      const grad = g.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0.0, rgba(rgb, 1.0));
      grad.addColorStop(0.22, rgba(rgb, 0.72));
      grad.addColorStop(0.5, rgba(rgb, 0.24));
      grad.addColorStop(0.8, rgba(rgb, 0.05));
      grad.addColorStop(1.0, rgba(rgb, 0.0));
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
    }
    this.softGlows.set(key, canvas);
    return canvas;
  }

  getHotGlow(color: string): HTMLCanvasElement {
    const rgb = this.parseRgb(color);
    const key = `${rgb[0]},${rgb[1]},${rgb[2]}`;
    const hit = this.hotGlows.get(key);
    if (hit) return hit;

    this.evictIfFull(this.hotGlows);
    const size = 96;
    const half = size * 0.5;
    const core = mixRgb(rgb, [255, 255, 255], 0.88);
    const mid = mixRgb(rgb, [255, 255, 255], 0.35);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const g = canvas.getContext('2d');
    if (g) {
      const grad = g.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0.0, rgba(core, 1.0));
      grad.addColorStop(0.16, rgba(mid, 0.92));
      grad.addColorStop(0.38, rgba(rgb, 0.5));
      grad.addColorStop(0.7, rgba(rgb, 0.12));
      grad.addColorStop(1.0, rgba(rgb, 0.0));
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
    }
    this.hotGlows.set(key, canvas);
    return canvas;
  }

  getStarFlare(color: string): HTMLCanvasElement {
    const rgb = this.parseRgb(color);
    const key = `${rgb[0]},${rgb[1]},${rgb[2]}`;
    const hit = this.starFlares.get(key);
    if (hit) return hit;

    this.evictIfFull(this.starFlares);
    const size = 128;
    const half = size * 0.5;
    const core = mixRgb(rgb, [255, 255, 255], 0.85);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const g = canvas.getContext('2d');
    if (g) {
      // Halo
      const halo = g.createRadialGradient(half, half, 0, half, half, half * 0.72);
      halo.addColorStop(0, rgba(core, 1));
      halo.addColorStop(0.22, rgba(rgb, 0.55));
      halo.addColorStop(0.6, rgba(rgb, 0.1));
      halo.addColorStop(1, rgba(rgb, 0));
      g.fillStyle = halo;
      g.fillRect(0, 0, size, size);

      // 4 razor rays
      g.save();
      g.translate(half, half);
      g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const longR = i % 2 === 0 ? half * 0.96 : half * 0.76;
        const thick = i % 2 === 0 ? 5.2 : 3.6;
        const grad = g.createLinearGradient(-longR, 0, longR, 0);
        grad.addColorStop(0, rgba(rgb, 0));
        grad.addColorStop(0.35, rgba(rgb, 0.45));
        grad.addColorStop(0.5, rgba(core, 1));
        grad.addColorStop(0.65, rgba(rgb, 0.45));
        grad.addColorStop(1, rgba(rgb, 0));
        g.fillStyle = grad;
        g.beginPath();
        g.moveTo(-longR, 0);
        g.quadraticCurveTo(0, -thick, longR, 0);
        g.quadraticCurveTo(0, thick, -longR, 0);
        g.closePath();
        g.fill();
        g.rotate(Math.PI * 0.5);
      }

      // Subtle diagonal micro-rays
      g.rotate(Math.PI * 0.25);
      for (let i = 0; i < 2; i++) {
        const r = half * 0.46;
        const grad = g.createLinearGradient(-r, 0, r, 0);
        grad.addColorStop(0, rgba(rgb, 0));
        grad.addColorStop(0.5, rgba(core, 0.72));
        grad.addColorStop(1, rgba(rgb, 0));
        g.fillStyle = grad;
        g.beginPath();
        g.moveTo(-r, 0);
        g.quadraticCurveTo(0, -2.2, r, 0);
        g.quadraticCurveTo(0, 2.2, -r, 0);
        g.closePath();
        g.fill();
        g.rotate(Math.PI * 0.5);
      }
      g.restore();
    }

    this.starFlares.set(key, canvas);
    return canvas;
  }

  getSmokeSprite(variant: 'dark' | 'warm' | 'dust'): HTMLCanvasElement {
    if (variant === 'dust') return this.smokeDust;
    if (variant === 'warm') return this.smokeWarm;
    return this.smokeDark;
  }

  private createSmokeSprite(inner: RGB, outer: RGB): HTMLCanvasElement {
    const size = 96;
    const half = size * 0.5;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const g = canvas.getContext('2d');
    if (g) {
      const lobes = [
        { x: 0, y: 0, r: 0.76 },
        { x: -0.22, y: -0.1, r: 0.52 },
        { x: 0.22, y: -0.06, r: 0.5 },
        { x: -0.1, y: 0.2, r: 0.48 },
        { x: 0.16, y: 0.18, r: 0.46 },
      ];
      for (const l of lobes) {
        const lx = half + l.x * half;
        const ly = half + l.y * half;
        const lr = l.r * half;
        const grad = g.createRadialGradient(lx, ly, lr * 0.08, lx, ly, lr);
        grad.addColorStop(0.0, rgba(inner, 0.56));
        grad.addColorStop(0.5, rgba(outer, 0.34));
        grad.addColorStop(1.0, rgba(outer, 0.0));
        g.fillStyle = grad;
        g.beginPath();
        g.arc(lx, ly, lr, 0, TWO_PI);
        g.fill();
      }
    }
    return canvas;
  }
}

// ---------------------------------------------------------------------------
// VFXEngine
// ---------------------------------------------------------------------------

export class VFXEngine {
  private sprites: SpriteCache;
  private time = 0;

  private particles: Particle[] = [];
  private particleCursor = 0;

  private shockwaves: ShockwaveRing[] = [];
  private decals: ScorchDecal[] = [];
  private runes: GroundRune[] = [];
  private slashes: SlashArc[] = [];
  private cones: ShieldCone[] = [];
  private dashes: DashTrail[] = [];
  private domes: BastionDome[] = [];
  private arrows: ArrowProjectile[] = [];
  private beams: SolarBeam[] = [];
  private pillars: LightPillar[] = [];
  private helixes: HealHelix[] = [];
  private vortexes: WindVortex[] = [];
  private bolts: LightningBolt[] = [];
  private fireballs: FireballBloom[] = [];
  private starbursts: StarBurst[] = [];
  private auroras: AuroraRibbon[] = [];
  private sunrays: SunRayBurst[] = [];
  private flashes: ScreenFlash[] = [];
  private speedlines: SpeedlineBurst[] = [];
  private floats: FloatText[] = [];

  constructor() {
    this.sprites = new SpriteCache();
    // Pre-allocate pooled particle slots to avoid runtime GC churn.
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 1,
        scaleEnd: 0,
        color: '#ffffff',
        rgb: [255, 255, 255],
        life: 0,
        max: 1,
        delay: 0,
        gravity: 0,
        drag: 1,
        kind: 'spark',
        rot: 0,
        vrot: 0,
        additive: true,
        glowScale: 2,
        swayAmp: 0,
        swayFreq: 0,
        phase: 0,
        floorY: Number.POSITIVE_INFINITY,
        bounced: false,
      });
    }
  }

  // -------------------------------------------------------------------------
  // Low-level Helpers
  // -------------------------------------------------------------------------

  private allocParticle(): Particle {
    const n = isLowQuality() ? Math.min(160, this.particles.length) : this.particles.length;
    // Prefer an inactive slot within a short window starting at cursor.
    const scan = Math.min(48, n);
    for (let i = 0; i < scan; i++) {
      const idx = (this.particleCursor + i) % n;
      const p = this.particles[idx];
      if (!p.active) {
        this.particleCursor = (idx + 1) % n;
        return p;
      }
    }
    // Otherwise recycle the slot with the lowest remaining life ratio in a small probe.
    let bestIdx = this.particleCursor;
    let bestRatio = 2;
    for (let i = 0; i < 24; i++) {
      const idx = (this.particleCursor + i) % n;
      const p = this.particles[idx];
      const ratio = p.max > 0 ? p.life / p.max : 0;
      if (ratio < bestRatio) {
        bestRatio = ratio;
        bestIdx = idx;
      }
    }
    this.particleCursor = (bestIdx + 1) % n;
    return this.particles[bestIdx];
  }

  private emitParticle(opts: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    life: number;
    kind: ParticleKind;
    scaleEnd?: number;
    delay?: number;
    gravity?: number;
    drag?: number;
    rot?: number;
    vrot?: number;
    additive?: boolean;
    glowScale?: number;
    swayAmp?: number;
    swayFreq?: number;
    phase?: number;
    floorY?: number;
  }): void {
    const p = this.allocParticle();
    p.active = true;
    p.x = opts.x;
    p.y = opts.y;
    p.vx = opts.vx;
    p.vy = opts.vy;
    p.size = opts.size;
    p.scaleEnd = opts.scaleEnd ?? (opts.kind === 'smoke' ? 2.1 : 0.15);
    p.color = opts.color;
    p.rgb = this.sprites.parseRgb(opts.color);
    p.life = opts.life;
    p.max = Math.max(0.01, opts.life);
    p.delay = opts.delay ?? 0;
    p.gravity = opts.gravity ?? 0;
    p.drag = opts.drag ?? 0.96;
    p.kind = opts.kind;
    p.rot = opts.rot ?? Math.random() * TWO_PI;
    p.vrot = opts.vrot ?? 0;
    p.additive = opts.additive ?? (opts.kind !== 'smoke' && opts.kind !== 'wood_splinter');
    p.glowScale = opts.glowScale ?? 2.6;
    p.swayAmp = opts.swayAmp ?? 0;
    p.swayFreq = opts.swayFreq ?? 0;
    p.phase = opts.phase ?? Math.random() * TWO_PI;
    p.floorY = opts.floorY ?? Number.POSITIVE_INFINITY;
    p.bounced = false;
  }

  private addShockwave(opts: {
    x: number;
    y: number;
    rx0: number;
    rx1: number;
    color: string;
    width: number;
    life: number;
    ratio?: number;
    delay?: number;
    innerGlow?: number;
    angle?: number;
    frontOnly?: boolean;
  }): void {
    pushCapped(
      this.shockwaves,
      {
        x: opts.x,
        y: opts.y,
        rx0: opts.rx0,
        rx1: opts.rx1,
        ratio: opts.ratio ?? 0.5,
        color: opts.color,
        rgb: this.sprites.parseRgb(opts.color),
        width: opts.width,
        life: opts.life,
        max: Math.max(0.01, opts.life),
        delay: opts.delay ?? 0,
        innerGlow: opts.innerGlow ?? 0.45,
        angle: opts.angle ?? 0,
        frontOnly: opts.frontOnly ?? false,
      },
      MAX_SHOCKWAVES
    );
  }

  private addFireball(opts: {
    x: number;
    y: number;
    r0: number;
    r1: number;
    color: string;
    life: number;
    delay?: number;
    hotCore?: boolean;
    driftY?: number;
  }): void {
    pushCapped(
      this.fireballs,
      {
        x: opts.x,
        y: opts.y,
        r0: opts.r0,
        r1: opts.r1,
        color: opts.color,
        rgb: this.sprites.parseRgb(opts.color),
        life: opts.life,
        max: Math.max(0.01, opts.life),
        delay: opts.delay ?? 0,
        hotCore: opts.hotCore ?? true,
        driftY: opts.driftY ?? -14,
      },
      MAX_FIREBALLS
    );
  }

  private addStarBurst(opts: {
    x: number;
    y: number;
    r0: number;
    r1: number;
    points: number;
    color: string;
    life: number;
    delay?: number;
    spin?: number;
    jagged?: boolean;
  }): void {
    pushCapped(
      this.starbursts,
      {
        x: opts.x,
        y: opts.y,
        r0: opts.r0,
        r1: opts.r1,
        points: opts.points,
        rot: Math.random() * TWO_PI,
        spin: opts.spin ?? 0,
        color: opts.color,
        rgb: this.sprites.parseRgb(opts.color),
        life: opts.life,
        max: Math.max(0.01, opts.life),
        delay: opts.delay ?? 0,
        jagged: opts.jagged ?? true,
      },
      MAX_STARBURSTS
    );
  }

  private drawGlow(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    color: string,
    alpha: number,
    hot = false
  ): void {
    if (alpha <= 0.005 || radius <= 0.5) return;
    const sprite = hot ? this.sprites.getHotGlow(color) : this.sprites.getSoftGlow(color);
    const prevAlpha = ctx.globalAlpha;
    ctx.globalAlpha = prevAlpha * Math.min(1, alpha);
    ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
    ctx.globalAlpha = prevAlpha;
  }

  private drawStarFlare(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    color: string,
    alpha: number,
    rot = 0
  ): void {
    if (alpha <= 0.005 || radius <= 1) return;
    const sprite = this.sprites.getStarFlare(color);
    ctx.save();
    ctx.translate(x, y);
    if (rot !== 0) ctx.rotate(rot);
    ctx.globalAlpha *= Math.min(1, alpha);
    ctx.drawImage(sprite, -radius, -radius, radius * 2, radius * 2);
    ctx.restore();
  }

  private spawnSparkBurst(
    x: number,
    y: number,
    color: string,
    count: number,
    speed: number,
    zoom: number,
    options?: {
      angleCenter?: number;
      spread?: number;
      gravity?: number;
      sizeMin?: number;
      sizeMax?: number;
      lifeMin?: number;
      lifeMax?: number;
      delayMax?: number;
      kind?: ParticleKind;
    }
  ): void {
    const center = options?.angleCenter ?? 0;
    const spread = options?.spread ?? TWO_PI;
    const kind = options?.kind ?? 'spark';
    for (let i = 0; i < count; i++) {
      const a = center + (Math.random() - 0.5) * spread;
      const spd = speed * (0.4 + Math.random() * 0.8) * zoom;
      const life = lerp(options?.lifeMin ?? 0.24, options?.lifeMax ?? 0.52, Math.random());
      const size = lerp(options?.sizeMin ?? 2.2, options?.sizeMax ?? 4.8, Math.random()) * zoom;
      this.emitParticle({
        x: x + (Math.random() - 0.5) * 6 * zoom,
        y: y + (Math.random() - 0.5) * 6 * zoom,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size,
        color: i % 4 === 0 && kind === 'spark' ? '#ffffff' : color,
        life,
        delay: options?.delayMax ? Math.random() * options.delayMax : 0,
        gravity: (options?.gravity ?? 120) * zoom,
        drag: kind === 'spark' ? 0.92 : 0.95,
        kind,
        rot: a,
        vrot: kind === 'spark' ? 0 : (Math.random() - 0.5) * 8,
        glowScale: kind === 'spark' ? 2.4 : 2.8,
      });
    }
  }

  private spawnFeatherBurst(
    x: number,
    y: number,
    colors: string[],
    count: number,
    speed: number,
    zoom: number,
    upwardBias = -70
  ): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TWO_PI;
      const spd = speed * (0.35 + Math.random() * 0.95) * zoom;
      const color = colors[i % colors.length];
      this.emitParticle({
        x: x + (Math.random() - 0.5) * 14 * zoom,
        y: y + (Math.random() - 0.5) * 10 * zoom,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd * 0.72 + upwardBias * zoom,
        size: (5.2 + Math.random() * 5.2) * zoom,
        scaleEnd: 0.75,
        color,
        life: 0.85 + Math.random() * 0.85,
        gravity: 56 * zoom,
        drag: 0.94,
        kind: 'feather',
        rot: Math.random() * TWO_PI,
        vrot: (Math.random() - 0.5) * 5.5,
        additive: false,
        glowScale: 1.5,
        swayAmp: (24 + Math.random() * 28) * zoom,
        swayFreq: 3.4 + Math.random() * 2.8,
      });
    }
  }

  private spawnSmokePuffs(
    x: number,
    y: number,
    count: number,
    speed: number,
    zoom: number,
    variant: 'dark' | 'warm' | 'dust',
    sizeMin = 14,
    sizeMax = 28,
    delayMax = 0.14
  ): void {
    const color = variant === 'dust' ? '#d4be96' : variant === 'warm' ? '#6b4736' : '#2c2528';
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TWO_PI;
      const spd = speed * (0.25 + Math.random() * 0.85) * zoom;
      this.emitParticle({
        x: x + (Math.random() - 0.5) * 14 * zoom,
        y: y + (Math.random() - 0.5) * 8 * zoom,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd * 0.48 - (18 + Math.random() * 34) * zoom,
        size: lerp(sizeMin, sizeMax, Math.random()) * zoom,
        scaleEnd: variant === 'dust' ? 1.85 : 2.35,
        color,
        life: 0.65 + Math.random() * 0.75,
        delay: Math.random() * delayMax,
        gravity: -24 * zoom,
        drag: 0.93,
        kind: 'smoke',
        rot: Math.random() * TWO_PI,
        vrot: (Math.random() - 0.5) * 0.85,
        additive: false,
      });
    }
  }

  private spawnWoodSplinters(
    x: number,
    y: number,
    count: number,
    speed: number,
    zoom: number,
    floorY: number
  ): void {
    const palette = ['#b8834a', '#9c6838', '#cfa064', '#6f4824'];
    for (let i = 0; i < count; i++) {
      const a = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
      const spreadSide = Math.random() < 0.5 ? -1 : 1;
      const spd = speed * (0.45 + Math.random() * 0.85) * zoom;
      this.emitParticle({
        x: x + (Math.random() - 0.5) * 12 * zoom,
        y: y + (Math.random() - 0.5) * 10 * zoom,
        vx: Math.cos(a) * spd * 0.85 + spreadSide * (24 + Math.random() * 48) * zoom,
        vy: Math.sin(a) * spd - (38 + Math.random() * 55) * zoom,
        size: (5 + Math.random() * 7) * zoom,
        scaleEnd: 0.85,
        color: palette[i % palette.length],
        life: 0.62 + Math.random() * 0.52,
        gravity: 430 * zoom,
        drag: 0.98,
        kind: 'wood_splinter',
        rot: Math.random() * TWO_PI,
        vrot: (Math.random() - 0.5) * 18,
        additive: false,
        floorY,
      });
    }
  }

  // -------------------------------------------------------------------------
  // Public Decals / Runes / Screen Overlays
  // -------------------------------------------------------------------------

  addScorchDecal(x: number, y: number, rx: number, ry: number): void {
    const seed = Math.random() * 1000;
    const tendrils: Array<{ angle: number; len: number; w: number }> = [];
    const tendrilCount = 9;
    for (let i = 0; i < tendrilCount; i++) {
      tendrils.push({
        angle: (i / tendrilCount) * TWO_PI + (Math.random() - 0.5) * 0.42,
        len: 0.72 + Math.random() * 0.62,
        w: 0.14 + Math.random() * 0.16,
      });
    }
    const cracks: Array<Array<{ x: number; y: number }>> = [];
    const crackCount = 6;
    for (let c = 0; c < crackCount; c++) {
      const a = (c / crackCount) * TWO_PI + (Math.random() - 0.5) * 0.5;
      const segs: Array<{ x: number; y: number }> = [{ x: 0, y: 0 }];
      let rFrac = 0;
      for (let s = 0; s < 3; s++) {
        rFrac += 0.22 + Math.random() * 0.16;
        const ja = a + (Math.random() - 0.5) * 0.48;
        segs.push({
          x: Math.cos(ja) * rx * rFrac,
          y: Math.sin(ja) * ry * rFrac,
        });
      }
      cracks.push(segs);
    }

    pushCapped(
      this.decals,
      {
        x,
        y,
        rx,
        ry,
        rot: (Math.random() - 0.5) * 0.28,
        seed,
        tendrils,
        cracks,
        emberLife: 5.5,
        emberMax: 5.5,
        alpha: 0.92,
      },
      MAX_DECALS
    );
  }

  addGroundRune(x: number, y: number, r: number, color: string, life: number): void {
    pushCapped(
      this.runes,
      {
        x,
        y,
        r,
        color,
        rgb: this.sprites.parseRgb(color),
        life,
        max: Math.max(0.1, life),
        delay: 0,
        rot: Math.random() * TWO_PI,
        spin: 0.75 + Math.random() * 0.45,
        sides: 6,
        ratio: 0.5,
      },
      MAX_RUNES
    );
  }

  triggerFlash(color: string, alpha: number, dur: number): void {
    const safeDur = Math.max(0.05, dur);
    pushCapped(
      this.flashes,
      {
        color,
        rgb: this.sprites.parseRgb(color),
        alpha: clamp(alpha, 0, 1),
        life: safeDur,
        max: safeDur,
        additive: true,
        vignette: alpha >= 0.22,
      },
      MAX_FLASHES
    );
  }

  triggerSpeedlines(color: string, dur: number, intensity: number): void {
    const safeDur = Math.max(0.06, dur);
    pushCapped(
      this.speedlines,
      {
        color,
        rgb: this.sprites.parseRgb(color),
        intensity: clamp(intensity, 0.1, 1.5),
        life: safeDur,
        max: safeDur,
        seed: Math.random() * 1000,
        chromatic: intensity >= 0.55,
      },
      MAX_SPEEDLINES
    );
  }

  // -------------------------------------------------------------------------
  // Floating Combat Texts
  // -------------------------------------------------------------------------

  pushFloat(
    x: number,
    y: number,
    text: string,
    color: string,
    size: number,
    life: number,
    sub?: string
  ): void {
    let fx = x;
    let fy = y;
    for (let pass = 0; pass < 3; pass++) {
      let moved = false;
      for (const existing of this.floats) {
        if (Math.abs(existing.x - fx) < 108 && Math.abs(existing.y - fy) < 42) {
          fy -= 38;
          moved = true;
        }
      }
      if (!moved) break;
    }

    const upperSub = sub ? sub.toUpperCase() : '';
    const upperTxt = text.toUpperCase();
    const glow =
      size >= 20 ||
      upperSub.includes('COSTAS') ||
      upperSub.includes('CRÍT') ||
      upperSub.includes('CRIT') ||
      upperSub.includes('EXPLOS') ||
      upperSub.includes('ALTURA') ||
      upperSub.includes('RING') ||
      upperTxt.includes('BOOM') ||
      upperTxt.includes('LEVEL') ||
      upperTxt.includes('ABISMO');

    pushCapped(
      this.floats,
      {
        x: fx,
        y: fy,
        text,
        color,
        rgb: this.sprites.parseRgb(color),
        size,
        life,
        max: Math.max(0.1, life),
        sub,
        glow,
      },
      MAX_FLOATS
    );
  }

  // -------------------------------------------------------------------------
  // Rich Skill FX Methods
  // -------------------------------------------------------------------------

  playSlash(x: number, y: number, color: string, zoom: number, heavy = false): void {
    const baseAngle = (Math.random() - 0.5) * 0.8 - 0.45;
    const r = (heavy ? 54 : 40) * zoom;

    pushCapped(
      this.slashes,
      {
        x,
        y,
        r,
        angle: baseAngle,
        sweep: heavy ? 2.55 : 2.15,
        width: (heavy ? 18 : 12) * zoom,
        color,
        rgb: this.sprites.parseRgb(color),
        life: heavy ? 0.34 : 0.25,
        max: heavy ? 0.34 : 0.25,
        delay: 0,
        double: true,
        claw: false,
        curve: 0.72,
      },
      MAX_SLASHES
    );

    if (heavy) {
      pushCapped(
        this.slashes,
        {
          x,
          y,
          r: r * 1.12,
          angle: baseAngle + Math.PI * 0.58,
          sweep: 2.35,
          width: 14 * zoom,
          color: '#fef08a',
          rgb: this.sprites.parseRgb('#fef08a'),
          life: 0.32,
          max: 0.32,
          delay: 0.055,
          double: true,
          claw: false,
          curve: 0.68,
        },
        MAX_SLASHES
      );
      this.addShockwave({
        x,
        y: y + 18 * zoom,
        rx0: 10 * zoom,
        rx1: 58 * zoom,
        color,
        width: 4.5 * zoom,
        life: 0.34,
        innerGlow: 0.35,
      });
      this.addStarBurst({
        x,
        y,
        r0: 8 * zoom,
        r1: 42 * zoom,
        points: 4,
        color: '#ffffff',
        life: 0.18,
        spin: 2.2,
        jagged: false,
      });
      this.triggerFlash(color, 0.12, 0.12);
    }

    // Directional sparks sweeping out along slash tangent
    this.spawnSparkBurst(x, y, color, heavy ? 20 : 12, heavy ? 235 : 175, zoom, {
      angleCenter: baseAngle + 0.6,
      spread: 1.5,
      gravity: 140,
      sizeMin: 2.4,
      sizeMax: heavy ? 5.2 : 4.0,
      lifeMin: 0.18,
      lifeMax: 0.42,
    });
  }

  playShieldSlam(x: number, y: number, dirX: number, dirY: number, zoom: number): void {
    const len = Math.hypot(dirX, dirY);
    const nx = len > 0.001 ? dirX / len : 1;
    const ny = len > 0.001 ? dirY / len : 0;

    for (let i = 0; i < 3; i++) {
      pushCapped(
        this.cones,
        {
          x: x + nx * (i * 12) * zoom,
          y: y + ny * (i * 8) * zoom,
          dirX: nx,
          dirY: ny,
          r0: (14 + i * 6) * zoom,
          r1: (62 + i * 24) * zoom,
          spread: 1.32 - i * 0.12,
          color: i === 0 ? '#fef08a' : '#7dd3fc',
          rgb: this.sprites.parseRgb(i === 0 ? '#fef08a' : '#7dd3fc'),
          life: 0.34,
          max: 0.34,
          delay: i * 0.045,
        },
        MAX_CONES
      );
    }

    this.addShockwave({
      x: x + nx * 12 * zoom,
      y: y + 18 * zoom + ny * 6 * zoom,
      rx0: 10 * zoom,
      rx1: 68 * zoom,
      color: '#f6e7be',
      width: 5.5 * zoom,
      life: 0.38,
      innerGlow: 0.42,
    });

    this.addStarBurst({
      x: x + nx * 8 * zoom,
      y,
      r0: 10 * zoom,
      r1: 48 * zoom,
      points: 8,
      color: '#fef08a',
      life: 0.22,
      spin: 1.6,
      jagged: true,
    });

    this.spawnSmokePuffs(
      x + nx * 14 * zoom,
      y + 18 * zoom,
      7,
      75,
      zoom,
      'dust',
      11,
      20,
      0.06
    );
    this.spawnSparkBurst(x, y, '#fef08a', 16, 220, zoom, {
      angleCenter: Math.atan2(ny, nx),
      spread: 1.35,
      gravity: 160,
      sizeMin: 2.6,
      sizeMax: 5.0,
      lifeMin: 0.22,
      lifeMax: 0.46,
    });
  }

  playSolarDash(x1: number, y1: number, x2: number, y2: number, zoom: number): void {
    const orbs: Array<{ t: number; off: number; r: number; phase: number }> = [];
    for (let i = 0; i < 8; i++) {
      orbs.push({
        t: (i + 0.5) / 8,
        off: (Math.random() - 0.5) * 18 * zoom,
        r: (5 + Math.random() * 6) * zoom,
        phase: Math.random() * TWO_PI,
      });
    }

    pushCapped(
      this.dashes,
      {
        x1,
        y1,
        x2,
        y2,
        color: '#fde047',
        rgb: this.sprites.parseRgb('#fde047'),
        zoom,
        life: 0.48,
        max: 0.48,
        orbs,
      },
      MAX_DASHES
    );

    const dx = x2 - x1;
    const dy = y2 - y1;
    const angle = Math.atan2(dy, dx);

    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const px = lerp(x1, x2, t);
      const py = lerp(y1, y2, t);
      this.emitParticle({
        x: px + (Math.random() - 0.5) * 10 * zoom,
        y: py + (Math.random() - 0.5) * 10 * zoom,
        vx: -Math.cos(angle) * (40 + Math.random() * 90) * zoom,
        vy: -Math.sin(angle) * (40 + Math.random() * 90) * zoom - 15 * zoom,
        size: (3 + Math.random() * 3.5) * zoom,
        color: i % 3 === 0 ? '#ffffff' : '#fde047',
        life: 0.34 + Math.random() * 0.28,
        delay: t * 0.08,
        gravity: -25 * zoom,
        drag: 0.92,
        kind: 'ember',
        glowScale: 3.0,
      });
    }

    this.addStarBurst({
      x: x2,
      y: y2,
      r0: 10 * zoom,
      r1: 52 * zoom,
      points: 6,
      color: '#fef08a',
      life: 0.26,
      delay: 0.05,
      spin: 2.0,
      jagged: false,
    });
    this.addShockwave({
      x: x2,
      y: y2 + 16 * zoom,
      rx0: 10 * zoom,
      rx1: 52 * zoom,
      color: '#fde047',
      width: 4 * zoom,
      life: 0.36,
      delay: 0.04,
      innerGlow: 0.4,
    });
  }

  playBastion(x: number, y: number, zoom: number): void {
    pushCapped(
      this.domes,
      {
        x,
        y,
        r: 42 * zoom,
        h: 64 * zoom,
        zoom,
        life: 0.92,
        max: 0.92,
        rot: 0,
      },
      MAX_DOMES
    );

    this.addGroundRune(x, y + 6 * zoom, 44 * zoom, '#7dd3fc', 0.95);
    this.addShockwave({
      x,
      y: y + 6 * zoom,
      rx0: 12 * zoom,
      rx1: 58 * zoom,
      color: '#fde047',
      width: 4 * zoom,
      life: 0.45,
      innerGlow: 0.38,
    });

    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TWO_PI;
      this.emitParticle({
        x: x + Math.cos(a) * 32 * zoom,
        y: y + 6 * zoom + Math.sin(a) * 14 * zoom,
        vx: Math.cos(a) * 12 * zoom,
        vy: -(52 + Math.random() * 68) * zoom,
        size: (3 + Math.random() * 2.5) * zoom,
        color: i % 2 === 0 ? '#7dd3fc' : '#fef08a',
        life: 0.55 + Math.random() * 0.35,
        delay: Math.random() * 0.16,
        gravity: -18 * zoom,
        drag: 0.95,
        kind: i % 4 === 0 ? 'ring_spark' : 'spark',
        glowScale: 2.8,
      });
    }
  }

  playArrow(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    arc: number,
    color: string,
    zoom: number,
    heavy = false
  ): void {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const dur = clamp(0.18 + dist / (1600 * Math.max(0.5, zoom)), 0.18, 0.42);
    pushCapped(
      this.arrows,
      {
        x1,
        y1,
        x2,
        y2,
        arc,
        color,
        rgb: this.sprites.parseRgb(color),
        zoom,
        heavy,
        rain: false,
        life: dur,
        max: dur,
        delay: 0,
        impacted: false,
      },
      MAX_ARROWS
    );
  }

  playArrowRain(
    centerX: number,
    centerY: number,
    offsets: ReadonlyArray<VFXOffset>,
    color: string,
    zoom: number
  ): void {
    const pts = offsets.length > 0 ? offsets : [{ x: 0, y: 0 }];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const off = pts[i % pts.length];
      const scatterX = (Math.random() - 0.5) * 24 * zoom;
      const scatterY = (Math.random() - 0.5) * 12 * zoom;
      const tx = centerX + off.x + scatterX;
      const ty = centerY + off.y + scatterY;
      const driftX = (110 + (Math.random() - 0.5) * 34) * zoom;
      const dropH = (430 + Math.random() * 90) * zoom;
      const delay = i * 0.038 + Math.random() * 0.025;
      pushCapped(
        this.arrows,
        {
          x1: tx - driftX,
          y1: ty - dropH,
          x2: tx,
          y2: ty,
          arc: 22 * zoom,
          color,
          rgb: this.sprites.parseRgb(color),
          zoom,
          heavy: i % 5 === 0,
          rain: true,
          life: 0.24,
          max: 0.24,
          delay,
          impacted: false,
        },
        MAX_ARROWS
      );
    }

    this.addGroundRune(centerX, centerY + 4 * zoom, 62 * zoom, color, 0.85);
    this.addShockwave({
      x: centerX,
      y: centerY + 4 * zoom,
      rx0: 18 * zoom,
      rx1: 86 * zoom,
      color,
      width: 3.5 * zoom,
      life: 0.52,
      delay: 0.2,
      innerGlow: 0.3,
    });
  }

  playSolarBeam(x1: number, y1: number, x2: number, y2: number, zoom: number): void {
    pushCapped(
      this.beams,
      {
        x1,
        y1,
        x2,
        y2,
        color: '#fde047',
        rgb: this.sprites.parseRgb('#fde047'),
        zoom,
        width: 18 * zoom,
        life: 0.52,
        max: 0.52,
        phase: Math.random() * TWO_PI,
      },
      MAX_BEAMS
    );

    this.addShockwave({
      x: x2,
      y: y2 + 16 * zoom,
      rx0: 10 * zoom,
      rx1: 64 * zoom,
      color: '#fef08a',
      width: 5 * zoom,
      life: 0.42,
      innerGlow: 0.5,
    });
    this.addStarBurst({
      x: x2,
      y: y2,
      r0: 12 * zoom,
      r1: 54 * zoom,
      points: 6,
      color: '#fef08a',
      life: 0.34,
      spin: 1.8,
      jagged: false,
    });
    this.triggerFlash('#fef08a', 0.14, 0.16);

    for (let i = 0; i < 18; i++) {
      const t = Math.random();
      const bx = lerp(x1, x2, t);
      const by = lerp(y1, y2, t);
      this.emitParticle({
        x: bx,
        y: by,
        vx: (Math.random() - 0.5) * 90 * zoom,
        vy: (Math.random() - 0.5) * 90 * zoom - 25 * zoom,
        size: (2.6 + Math.random() * 3.4) * zoom,
        color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#fde047' : '#fb923c',
        life: 0.28 + Math.random() * 0.34,
        gravity: -20 * zoom,
        drag: 0.94,
        kind: i % 2 === 0 ? 'ember' : 'spark',
        glowScale: 2.8,
      });
    }
  }

  playLightPillar(x: number, y: number, color: string, zoom: number, big = false): void {
    const w = (big ? 86 : 48) * zoom;
    const h = (big ? 580 : 440) * zoom;
    pushCapped(
      this.pillars,
      {
        x,
        y,
        w,
        h,
        color,
        rgb: this.sprites.parseRgb(color),
        life: big ? 0.85 : 0.62,
        max: big ? 0.85 : 0.62,
        delay: 0,
        big,
        soft: false,
        rise: false,
      },
      MAX_PILLARS
    );

    this.addGroundRune(x, y + 6 * zoom, (big ? 74 : 44) * zoom, color, big ? 1.15 : 0.82);
    this.addShockwave({
      x,
      y: y + 6 * zoom,
      rx0: 10 * zoom,
      rx1: (big ? 112 : 66) * zoom,
      color,
      width: (big ? 7 : 4.5) * zoom,
      life: big ? 0.58 : 0.42,
      innerGlow: 0.55,
    });

    if (big) {
      this.addShockwave({
        x,
        y: y + 6 * zoom,
        rx0: 18 * zoom,
        rx1: 148 * zoom,
        color: '#fef08a',
        width: 3.5 * zoom,
        life: 0.66,
        delay: 0.09,
        innerGlow: 0.28,
      });
      this.triggerFlash(color, 0.2, 0.22);
    }

    const moteCount = big ? 28 : 16;
    for (let i = 0; i < moteCount; i++) {
      const a = Math.random() * TWO_PI;
      const rr = Math.random() * (big ? 48 : 26) * zoom;
      this.emitParticle({
        x: x + Math.cos(a) * rr,
        y: y + Math.sin(a) * rr * 0.42,
        vx: (Math.random() - 0.5) * 28 * zoom,
        vy: -(85 + Math.random() * (big ? 150 : 95)) * zoom,
        size: (2.8 + Math.random() * 3.8) * zoom,
        color: i % 3 === 0 ? '#ffffff' : color,
        life: 0.55 + Math.random() * 0.55,
        delay: Math.random() * 0.16,
        gravity: -35 * zoom,
        drag: 0.96,
        kind: i % 4 === 0 ? 'ring_spark' : 'ember',
        glowScale: 3.0,
        swayAmp: 12 * zoom,
        swayFreq: 4 + Math.random() * 2,
      });
    }
  }

  playHealSpiral(x: number, y: number, zoom: number): void {
    pushCapped(
      this.pillars,
      {
        x,
        y,
        w: 44 * zoom,
        h: 195 * zoom,
        color: '#6ee7b7',
        rgb: this.sprites.parseRgb('#6ee7b7'),
        life: 0.78,
        max: 0.78,
        delay: 0,
        big: false,
        soft: true,
        rise: true,
      },
      MAX_PILLARS
    );

    pushCapped(
      this.helixes,
      {
        x,
        y,
        r: 30 * zoom,
        h: 88 * zoom,
        color: '#6ee7b7',
        rgb: this.sprites.parseRgb('#6ee7b7'),
        life: 0.88,
        max: 0.88,
        zoom,
        phase: Math.random() * TWO_PI,
      },
      MAX_HEAL_HELIXES
    );

    this.addGroundRune(x, y + 6 * zoom, 38 * zoom, '#6ee7b7', 1.05);
    this.addShockwave({
      x,
      y: y + 6 * zoom,
      rx0: 10 * zoom,
      rx1: 54 * zoom,
      color: '#a7f3d0',
      width: 3.5 * zoom,
      life: 0.52,
      innerGlow: 0.35,
    });

    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TWO_PI;
      const rr = (12 + Math.random() * 22) * zoom;
      this.emitParticle({
        x: x + Math.cos(a) * rr,
        y: y + Math.sin(a) * rr * 0.45 - Math.random() * 14 * zoom,
        vx: Math.cos(a) * 14 * zoom,
        vy: -(52 + Math.random() * 58) * zoom,
        size: (4.6 + Math.random() * 3.8) * zoom,
        scaleEnd: 0.35,
        color: i % 3 === 0 ? '#fef08a' : '#a7f3d0',
        life: 0.7 + Math.random() * 0.48,
        delay: Math.random() * 0.24,
        gravity: -16 * zoom,
        drag: 0.96,
        kind: i % 3 === 2 ? 'petal' : 'cross_plus',
        glowScale: 2.4,
        swayAmp: 12 * zoom,
        swayFreq: 3.5 + Math.random() * 2,
      });
    }
  }

  playClawSlash(x: number, y: number, zoom: number): void {
    const clawAngle = -0.68;
    const spacing = 11.5 * zoom;
    const nx = -Math.sin(clawAngle);
    const ny = Math.cos(clawAngle);

    for (let i = -1; i <= 1; i++) {
      pushCapped(
        this.slashes,
        {
          x: x + nx * i * spacing,
          y: y + ny * i * spacing,
          r: (42 - Math.abs(i) * 4) * zoom,
          angle: clawAngle + i * 0.04,
          sweep: 1.72,
          width: (8.5 - Math.abs(i) * 1.1) * zoom,
          color: '#dc2626',
          rgb: this.sprites.parseRgb('#dc2626'),
          life: 0.29,
          max: 0.29,
          delay: (i + 1) * 0.042,
          double: false,
          claw: true,
          curve: 0.42,
        },
        MAX_SLASHES
      );
    }

    this.spawnFeatherBurst(x, y, ['#dc2626', '#7f1d1d', '#fca5a5', '#f5e6d3'], 10, 125, zoom, -48);
    this.spawnSparkBurst(x, y, '#f87171', 12, 195, zoom, {
      angleCenter: clawAngle + Math.PI * 0.45,
      spread: 1.25,
      gravity: 160,
      sizeMin: 2.2,
      sizeMax: 4.2,
    });
  }

  playWindVortex(x: number, y: number, zoom: number, scale = 1): void {
    pushCapped(
      this.vortexes,
      {
        x,
        y,
        rBottom: 22 * zoom * scale,
        rTop: 62 * zoom * scale,
        h: 96 * zoom * scale,
        color: '#c4b5fd',
        rgb: this.sprites.parseRgb('#c4b5fd'),
        life: 0.72,
        max: 0.72,
        delay: 0,
        rot: Math.random() * TWO_PI,
        spin: 9.2,
        ribbons: 4,
        zoom: zoom * scale,
      },
      MAX_VORTEXES
    );

    this.addShockwave({
      x,
      y: y + 8 * zoom,
      rx0: 14 * zoom * scale,
      rx1: 76 * zoom * scale,
      color: '#e0f2fe',
      width: 3.6 * zoom,
      life: 0.48,
      innerGlow: 0.28,
    });

    this.spawnFeatherBurst(
      x,
      y - 12 * zoom,
      ['#f8fafc', '#e9d5ff', '#bae6fd', '#fde68a'],
      Math.round(14 * clamp(scale, 0.7, 1.8)),
      155 * scale,
      zoom,
      -88 * scale
    );

    this.spawnSparkBurst(x, y - 10 * zoom, '#bae6fd', 12, 150 * scale, zoom, {
      gravity: -40,
      sizeMin: 2.0,
      sizeMax: 3.8,
      lifeMin: 0.3,
      lifeMax: 0.58,
    });
  }

  playLightningBolt(x: number, y: number, zoom: number): void {
    const startX = x + (Math.random() - 0.5) * 90 * zoom;
    const startY = y - 470 * zoom;

    const mainPts = this.buildFractalBolt(startX, startY, x, y, 5, 48 * zoom);
    const branches: BoltBranch[] = [{ pts: mainPts, width: 1.0, alpha: 1.0 }];

    // Spawn 5 organic secondary forked branches from upper/mid spine points.
    const forkCount = 5;
    for (let f = 0; f < forkCount; f++) {
      const idx = clamp(
        Math.floor(mainPts.length * (0.14 + (f / forkCount) * 0.62)),
        1,
        mainPts.length - 2
      );
      const origin = mainPts[idx];
      const side = f % 2 === 0 ? -1 : 1;
      const bx = origin.x + side * (36 + Math.random() * 88) * zoom;
      const by = origin.y + (55 + Math.random() * 115) * zoom;
      const forkPts = this.buildFractalBolt(origin.x, origin.y, bx, by, 3, 22 * zoom);
      branches.push({
        pts: forkPts,
        width: 0.42 + Math.random() * 0.25,
        alpha: 0.78,
      });
    }

    pushCapped(
      this.bolts,
      {
        x,
        y,
        zoom,
        color: '#818cf8',
        rgb: this.sprites.parseRgb('#818cf8'),
        coreRgb: [224, 242, 254],
        life: 0.44,
        max: 0.44,
        delay: 0,
        branches,
        flickerSeed: Math.random() * 100,
      },
      MAX_BOLTS
    );

    this.addFireball({
      x,
      y: y - 4 * zoom,
      r0: 14 * zoom,
      r1: 72 * zoom,
      color: '#93c5fd',
      life: 0.24,
      hotCore: true,
      driftY: -4,
    });
    this.addShockwave({
      x,
      y: y + 4 * zoom,
      rx0: 10 * zoom,
      rx1: 82 * zoom,
      color: '#bae6fd',
      width: 5 * zoom,
      life: 0.42,
      innerGlow: 0.55,
    });
    this.addGroundRune(x, y + 4 * zoom, 42 * zoom, '#a5b4fc', 0.65);
    this.triggerFlash('#e0e7ff', 0.22, 0.16);

    this.spawnSparkBurst(x, y - 6 * zoom, '#bae6fd', 22, 245, zoom, {
      gravity: 110,
      sizeMin: 2.5,
      sizeMax: 5.5,
      lifeMin: 0.22,
      lifeMax: 0.52,
      kind: 'lightning_mote',
    });
  }

  private buildFractalBolt(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    depth: number,
    jitter: number
  ): Array<{ x: number; y: number }> {
    let pts: Array<{ x: number; y: number }> = [
      { x: x1, y: y1 },
      { x: x2, y: y2 },
    ];
    let curJitter = jitter;
    for (let d = 0; d < depth; d++) {
      const next: Array<{ x: number; y: number }> = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const mx = (a.x + b.x) * 0.5;
        const my = (a.y + b.y) * 0.5;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const off = (Math.random() - 0.5) * 2 * curJitter;
        next.push({ x: mx + nx * off, y: my + ny * off });
        next.push(b);
      }
      pts = next;
      curJitter *= 0.54;
    }
    return pts;
  }

  playBarrelExplosion(x: number, y: number, zoom: number): void {
    // Persistent darkening burn decal + smoldering cracks on the floor
    this.addScorchDecal(x, y + 6 * zoom, 52 * zoom, 26 * zoom);

    // Core blinding white-gold flash & layered billowing fireball blooms
    this.addFireball({
      x,
      y: y - 10 * zoom,
      r0: 18 * zoom,
      r1: 96 * zoom,
      color: '#fef08a',
      life: 0.28,
      hotCore: true,
      driftY: -10 * zoom,
    });
    const layers: Array<{ ox: number; oy: number; r0: number; r1: number; c: string; delay: number; life: number }> = [
      { ox: -18, oy: -6, r0: 14, r1: 68, c: '#fb923c', delay: 0.03, life: 0.42 },
      { ox: 20, oy: -8, r0: 14, r1: 66, c: '#f97316', delay: 0.04, life: 0.44 },
      { ox: 0, oy: -26, r0: 16, r1: 76, c: '#fbbf24', delay: 0.05, life: 0.46 },
      { ox: -10, oy: -34, r0: 14, r1: 64, c: '#ef4444', delay: 0.09, life: 0.5 },
      { ox: 14, oy: -22, r0: 12, r1: 58, c: '#ea580c', delay: 0.11, life: 0.48 },
    ];
    for (const l of layers) {
      this.addFireball({
        x: x + l.ox * zoom,
        y: y + l.oy * zoom,
        r0: l.r0 * zoom,
        r1: l.r1 * zoom,
        color: l.c,
        life: l.life,
        delay: l.delay,
        hotCore: l.delay < 0.06,
        driftY: -28 * zoom,
      });
    }

    // Double expanding isometric shockwave rings
    this.addShockwave({
      x,
      y: y + 6 * zoom,
      rx0: 12 * zoom,
      rx1: 124 * zoom,
      color: '#fef08a',
      width: 9 * zoom,
      life: 0.42,
      innerGlow: 0.65,
    });
    this.addShockwave({
      x,
      y: y + 6 * zoom,
      rx0: 20 * zoom,
      rx1: 158 * zoom,
      color: '#fb923c',
      width: 5 * zoom,
      life: 0.58,
      delay: 0.08,
      innerGlow: 0.34,
    });

    // Screen punch
    this.triggerFlash('#ffedd5', 0.34, 0.24);
    this.triggerSpeedlines('#fbbf24', 0.28, 0.62);

    // Hot flying sparks
    this.spawnSparkBurst(x, y - 10 * zoom, '#fef08a', 26, 290, zoom, {
      gravity: 190,
      sizeMin: 2.6,
      sizeMax: 5.8,
      lifeMin: 0.28,
      lifeMax: 0.58,
    });

    // Delayed rising embers
    for (let i = 0; i < 24; i++) {
      const a = -Math.PI * (0.12 + Math.random() * 0.76);
      const spd = (45 + Math.random() * 145) * zoom;
      this.emitParticle({
        x: x + (Math.random() - 0.5) * 44 * zoom,
        y: y + (Math.random() - 0.5) * 18 * zoom,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 30 * zoom,
        size: (2.4 + Math.random() * 3.4) * zoom,
        color: i % 3 === 0 ? '#fde047' : i % 2 === 0 ? '#fb923c' : '#ef4444',
        life: 0.85 + Math.random() * 0.85,
        delay: 0.06 + Math.random() * 0.24,
        gravity: -42 * zoom,
        drag: 0.96,
        kind: 'ember',
        glowScale: 3.2,
        swayAmp: 18 * zoom,
        swayFreq: 3.2 + Math.random() * 2.5,
      });
    }

    // Billowing soot smoke & warm lit under-smoke
    this.spawnSmokePuffs(x, y - 12 * zoom, 11, 95, zoom, 'dark', 18, 36, 0.2);
    this.spawnSmokePuffs(x, y - 6 * zoom, 7, 75, zoom, 'warm', 16, 28, 0.14);

    // Tumbling wooden barrel splinters
    this.spawnWoodSplinters(x, y - 8 * zoom, 14, 240, zoom, y + 10 * zoom);
  }

  playCrateBreak(x: number, y: number, zoom: number): void {
    this.spawnWoodSplinters(x, y - 8 * zoom, 16, 175, zoom, y + 8 * zoom);
    this.spawnSmokePuffs(x, y - 4 * zoom, 9, 68, zoom, 'dust', 12, 22, 0.06);
    this.addStarBurst({
      x,
      y: y - 8 * zoom,
      r0: 8 * zoom,
      r1: 34 * zoom,
      points: 6,
      color: '#fde68a',
      life: 0.18,
      spin: 1.5,
      jagged: true,
    });
    this.spawnSparkBurst(x, y - 6 * zoom, '#fde68a', 8, 130, zoom, {
      gravity: 210,
      sizeMin: 2.0,
      sizeMax: 3.4,
      lifeMin: 0.2,
      lifeMax: 0.36,
    });
  }

  playCollisionImpact(x: number, y: number, zoom: number): void {
    this.addStarBurst({
      x,
      y,
      r0: 14 * zoom,
      r1: 68 * zoom,
      points: 10,
      color: '#fef08a',
      life: 0.26,
      spin: 0.8,
      jagged: true,
    });
    this.addStarBurst({
      x,
      y,
      r0: 8 * zoom,
      r1: 42 * zoom,
      points: 6,
      color: '#fb923c',
      life: 0.22,
      delay: 0.03,
      spin: -1.6,
      jagged: true,
    });
    this.addShockwave({
      x,
      y: y + 10 * zoom,
      rx0: 10 * zoom,
      rx1: 62 * zoom,
      color: '#fde047',
      width: 5 * zoom,
      life: 0.34,
      innerGlow: 0.45,
    });
    this.spawnSparkBurst(x, y, '#fde047', 18, 250, zoom, {
      gravity: 190,
      sizeMin: 2.4,
      sizeMax: 5.0,
    });
    this.spawnWoodSplinters(x, y, 6, 155, zoom, y + 20 * zoom);
    this.spawnSmokePuffs(x, y + 6 * zoom, 5, 65, zoom, 'dust', 10, 18, 0.04);
    this.triggerFlash('#fef3c7', 0.14, 0.12);
  }

  playRingOutBurst(x: number, y: number, zoom: number): void {
    this.addFireball({
      x,
      y,
      r0: 16 * zoom,
      r1: 86 * zoom,
      color: '#fb923c',
      life: 0.36,
      hotCore: true,
      driftY: -22 * zoom,
    });
    this.addShockwave({
      x,
      y: y + 6 * zoom,
      rx0: 12 * zoom,
      rx1: 112 * zoom,
      color: '#ef4444',
      width: 6.5 * zoom,
      life: 0.54,
      innerGlow: 0.5,
    });
    this.addShockwave({
      x,
      y: y + 6 * zoom,
      rx0: 8 * zoom,
      rx1: 82 * zoom,
      color: '#fde047',
      width: 4 * zoom,
      life: 0.42,
      delay: 0.06,
      innerGlow: 0.38,
    });

    this.playWindVortex(x, y, zoom * 0.9, 1.0);
    this.spawnFeatherBurst(x, y, ['#ffffff', '#fef08a', '#fca5a5', '#fdba74'], 24, 195, zoom, -130);
    this.spawnSparkBurst(x, y, '#fb923c', 18, 220, zoom, {
      angleCenter: -HALF_PI,
      spread: 1.65,
      gravity: 95,
      sizeMin: 2.5,
      sizeMax: 5.0,
    });
    this.triggerFlash('#ef4444', 0.22, 0.24);
    this.triggerSpeedlines('#fdba74', 0.34, 0.65);
  }

  playLevelUp(x: number, y: number, zoom: number): void {
    pushCapped(
      this.pillars,
      {
        x,
        y,
        w: 62 * zoom,
        h: 480 * zoom,
        color: '#fef08a',
        rgb: this.sprites.parseRgb('#fef08a'),
        life: 1.15,
        max: 1.15,
        delay: 0,
        big: true,
        soft: false,
        rise: true,
      },
      MAX_PILLARS
    );

    this.addGroundRune(x, y + 6 * zoom, 56 * zoom, '#fde047', 1.45);
    this.addGroundRune(x, y + 6 * zoom, 36 * zoom, '#ffffff', 1.25);

    for (let i = 0; i < 3; i++) {
      this.addShockwave({
        x,
        y: y + 6 * zoom - i * 16 * zoom,
        rx0: 12 * zoom,
        rx1: (76 + i * 24) * zoom,
        color: i === 0 ? '#ffffff' : '#fde047',
        width: (5 - i) * zoom,
        life: 0.65,
        delay: i * 0.12,
        innerGlow: 0.45,
      });
    }

    this.addStarBurst({
      x,
      y: y - 24 * zoom,
      r0: 14 * zoom,
      r1: 88 * zoom,
      points: 8,
      color: '#fef08a',
      life: 0.56,
      spin: 1.4,
      jagged: false,
    });

    for (let i = 0; i < 30; i++) {
      const a = Math.random() * TWO_PI;
      const rr = Math.random() * 34 * zoom;
      this.emitParticle({
        x: x + Math.cos(a) * rr,
        y: y + Math.sin(a) * rr * 0.4,
        vx: Math.cos(a) * 32 * zoom,
        vy: -(80 + Math.random() * 145) * zoom,
        size: (3.4 + Math.random() * 4.2) * zoom,
        scaleEnd: 0.25,
        color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#fef08a' : '#fbbf24',
        life: 0.78 + Math.random() * 0.72,
        delay: Math.random() * 0.28,
        gravity: -28 * zoom,
        drag: 0.96,
        kind: i % 5 === 0 ? 'cross_plus' : i % 3 === 0 ? 'ring_spark' : 'ember',
        glowScale: 3.0,
        swayAmp: 14 * zoom,
        swayFreq: 3.4 + Math.random() * 2,
      });
    }

    this.triggerFlash('#fef08a', 0.24, 0.28);
  }

  playUltimateEffect(
    kind: UltimateKind,
    cx: number,
    cy: number,
    w: number,
    h: number,
    zoom: number
  ): void {
    const safeZoom = Math.max(0.6, zoom);
    if (kind === 'aurora') {
      // Shimmering sky aurora curtains + celestial emerald/cyan/gold cascade
      const bands: Array<[RGB, RGB, number, number]> = [
        [[110, 231, 183], [125, 211, 252], -h * 0.24, 0.0],
        [[125, 211, 252], [192, 132, 252], -h * 0.14, 0.12],
        [[254, 240, 138], [110, 231, 183], -h * 0.05, 0.22],
        [[167, 243, 208], [244, 114, 182], h * 0.06, 0.3],
      ];
      for (const [a, b, yOff, delay] of bands) {
        pushCapped(
          this.auroras,
          {
            cx,
            cy,
            w: w * 1.18,
            h: Math.max(120, h * 0.24),
            yOffset: yOff,
            rgbA: a,
            rgbB: b,
            phase: Math.random() * TWO_PI,
            speed: 2.2 + Math.random() * 1.1,
            life: 1.55,
            max: 1.55,
            delay,
          },
          MAX_AURORAS
        );
      }

      pushCapped(
        this.pillars,
        {
          x: cx,
          y: cy,
          w: 112 * safeZoom,
          h: Math.max(h * 0.95, 580 * safeZoom),
          color: '#6ee7b7',
          rgb: this.sprites.parseRgb('#6ee7b7'),
          life: 1.3,
          max: 1.3,
          delay: 0,
          big: true,
          soft: true,
          rise: true,
        },
        MAX_PILLARS
      );

      this.addGroundRune(cx, cy + 12 * safeZoom, 128 * safeZoom, '#6ee7b7', 1.65);
      this.addGroundRune(cx, cy + 12 * safeZoom, 86 * safeZoom, '#fef08a', 1.45);
      this.addShockwave({
        x: cx,
        y: cy + 12 * safeZoom,
        rx0: 24 * safeZoom,
        rx1: Math.min(w * 0.45, 290 * safeZoom),
        color: '#a7f3d0',
        width: 7 * safeZoom,
        life: 0.95,
        innerGlow: 0.5,
      });
      this.addShockwave({
        x: cx,
        y: cy + 12 * safeZoom,
        rx0: 18 * safeZoom,
        rx1: Math.min(w * 0.36, 220 * safeZoom),
        color: '#fef08a',
        width: 5 * safeZoom,
        life: 0.85,
        delay: 0.14,
        innerGlow: 0.38,
      });

      const auroraColors = ['#6ee7b7', '#7dd3fc', '#fef08a', '#e9d5ff', '#f9a8d4'];
      for (let i = 0; i < 64; i++) {
        const px = Math.random() * w;
        const py = Math.random() * h * 0.85;
        this.emitParticle({
          x: px,
          y: py,
          vx: (Math.random() - 0.5) * 48,
          vy: -(35 + Math.random() * 88),
          size: (4.4 + Math.random() * 5.2) * Math.min(1.3, safeZoom),
          scaleEnd: 0.3,
          color: auroraColors[i % auroraColors.length],
          life: 0.95 + Math.random() * 0.9,
          delay: Math.random() * 0.55,
          gravity: -18,
          drag: 0.96,
          kind: i % 3 === 0 ? 'cross_plus' : i % 3 === 1 ? 'petal' : 'ember',
          glowScale: 2.8,
          swayAmp: 26,
          swayFreq: 2.8 + Math.random() * 2.2,
        });
      }

      this.triggerFlash('#a7f3d0', 0.34, 0.42);
      this.triggerSpeedlines('#7dd3fc', 0.52, 0.55);
      return;
    }

    if (kind === 'feathers') {
      // Storm of luminous feathers, violet-gold wind vortexes, razor speedlines!
      this.playWindVortex(cx, cy, safeZoom, 1.85);
      pushCapped(
        this.vortexes,
        {
          x: cx,
          y: cy,
          rBottom: 56 * safeZoom,
          rTop: 158 * safeZoom,
          h: 210 * safeZoom,
          color: '#fde047',
          rgb: this.sprites.parseRgb('#fde047'),
          life: 1.05,
          max: 1.05,
          delay: 0.12,
          rot: 1.4,
          spin: -11.5,
          ribbons: 5,
          zoom: safeZoom * 1.4,
        },
        MAX_VORTEXES
      );

      this.addGroundRune(cx, cy + 12 * safeZoom, 120 * safeZoom, '#c084fc', 1.35);
      for (let i = 0; i < 3; i++) {
        this.addShockwave({
          x: cx,
          y: cy + 10 * safeZoom,
          rx0: 22 * safeZoom,
          rx1: Math.min(w * 0.46, (210 + i * 75) * safeZoom),
          color: i === 1 ? '#fde047' : '#c084fc',
          width: (8 - i * 1.6) * safeZoom,
          life: 0.68,
          delay: i * 0.1,
          innerGlow: 0.42,
        });
      }

      this.spawnFeatherBurst(
        cx,
        cy,
        ['#ffffff', '#e9d5ff', '#c084fc', '#fde68a', '#bae6fd'],
        82,
        360,
        safeZoom,
        -120
      );
      this.spawnSparkBurst(cx, cy, '#fde047', 28, 340, safeZoom, {
        gravity: 65,
        sizeMin: 2.6,
        sizeMax: 5.5,
        lifeMin: 0.36,
        lifeMax: 0.72,
      });

      this.triggerFlash('#e9d5ff', 0.38, 0.36);
      this.triggerSpeedlines('#c084fc', 0.72, 1.05);
      return;
    }

    // 'sunbreath' — Blinding solar judgement filling the entire arena!
    pushCapped(
      this.sunrays,
      {
        cx,
        cy,
        r: Math.hypot(w, h) * 0.78,
        rays: 16,
        rot: Math.random() * TWO_PI,
        spin: 0.42,
        rgb: [254, 240, 138],
        life: 1.55,
        max: 1.55,
      },
      MAX_SUNRAYS
    );

    this.playLightPillar(cx, cy, '#fef08a', safeZoom * 1.45, true);
    this.addFireball({
      x: cx,
      y: cy - 14 * safeZoom,
      r0: 28 * safeZoom,
      r1: Math.min(w * 0.34, 240 * safeZoom),
      color: '#fde047',
      life: 0.65,
      hotCore: true,
      driftY: -12 * safeZoom,
    });
    this.addGroundRune(cx, cy + 12 * safeZoom, 146 * safeZoom, '#fb923c', 1.6);
    this.addGroundRune(cx, cy + 12 * safeZoom, 96 * safeZoom, '#fef08a', 1.4);

    for (let i = 0; i < 3; i++) {
      this.addShockwave({
        x: cx,
        y: cy + 12 * safeZoom,
        rx0: 20 * safeZoom,
        rx1: Math.min(w * 0.5, (220 + i * 95) * safeZoom),
        color: i === 0 ? '#ffffff' : i === 1 ? '#fde047' : '#fb923c',
        width: (10 - i * 2) * safeZoom,
        life: 0.85,
        delay: i * 0.12,
        innerGlow: 0.58,
      });
    }

    for (let i = 0; i < 72; i++) {
      const a = Math.random() * TWO_PI;
      const rr = Math.random() * Math.min(w * 0.38, 280);
      const spd = 80 + Math.random() * 280;
      this.emitParticle({
        x: cx + Math.cos(a) * rr * 0.32,
        y: cy + Math.sin(a) * rr * 0.22,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd * 0.62 - 65,
        size: (3.2 + Math.random() * 5.0) * Math.min(1.25, safeZoom),
        color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#fef08a' : '#fb923c',
        life: 0.68 + Math.random() * 0.82,
        delay: Math.random() * 0.32,
        gravity: -32,
        drag: 0.95,
        kind: i % 3 === 0 ? 'spark' : 'ember',
        glowScale: 3.1,
        swayAmp: 16,
        swayFreq: 3.6 + Math.random() * 2,
      });
    }

    this.triggerFlash('#fff7ed', 0.48, 0.44);
    this.triggerSpeedlines('#fde047', 0.72, 1.15);
  }

  playAmbientBarrelSpark(x: number, y: number, zoom: number): void {
    this.emitParticle({
      x: x + (Math.random() - 0.5) * 6 * zoom,
      y: y + (Math.random() - 0.5) * 4 * zoom,
      vx: (Math.random() - 0.5) * 28 * zoom,
      vy: -(28 + Math.random() * 38) * zoom,
      size: (1.9 + Math.random() * 2.0) * zoom,
      color: Math.random() < 0.4 ? '#fef08a' : '#fb923c',
      life: 0.34 + Math.random() * 0.26,
      gravity: 40 * zoom,
      drag: 0.95,
      kind: 'ember',
      glowScale: 2.8,
      swayAmp: 6 * zoom,
      swayFreq: 5,
    });
    if (Math.random() < 0.35) {
      this.emitParticle({
        x,
        y: y - 2 * zoom,
        vx: (Math.random() - 0.5) * 10 * zoom,
        vy: -(16 + Math.random() * 14) * zoom,
        size: (5 + Math.random() * 4) * zoom,
        scaleEnd: 2.0,
        color: '#3c3234',
        life: 0.65,
        gravity: -8 * zoom,
        drag: 0.96,
        kind: 'smoke',
        additive: false,
      });
    }
  }

  playShrineSpark(x: number, y: number, zoom: number): void {
    const isPlus = Math.random() < 0.35;
    this.emitParticle({
      x: x + (Math.random() - 0.5) * 26 * zoom,
      y: y + (Math.random() - 0.5) * 10 * zoom,
      vx: (Math.random() - 0.5) * 12 * zoom,
      vy: -(22 + Math.random() * 28) * zoom,
      size: (isPlus ? 4.0 + Math.random() * 2.2 : 2.2 + Math.random() * 2.2) * zoom,
      scaleEnd: 0.25,
      color: Math.random() < 0.5 ? '#6ee7b7' : '#fef08a',
      life: 0.9 + Math.random() * 0.75,
      gravity: -8 * zoom,
      drag: 0.98,
      kind: isPlus ? 'cross_plus' : 'ember',
      glowScale: 2.7,
      swayAmp: 10 * zoom,
      swayFreq: 2.4 + Math.random() * 1.4,
    });
  }

  // -------------------------------------------------------------------------
  // Update & Clear
  // -------------------------------------------------------------------------

  clear(): void {
    for (let i = 0; i < this.particles.length; i++) {
      this.particles[i].active = false;
    }
    this.particleCursor = 0;
    this.shockwaves.length = 0;
    this.decals.length = 0;
    this.runes.length = 0;
    this.slashes.length = 0;
    this.cones.length = 0;
    this.dashes.length = 0;
    this.domes.length = 0;
    this.arrows.length = 0;
    this.beams.length = 0;
    this.pillars.length = 0;
    this.helixes.length = 0;
    this.vortexes.length = 0;
    this.bolts.length = 0;
    this.fireballs.length = 0;
    this.starbursts.length = 0;
    this.auroras.length = 0;
    this.sunrays.length = 0;
    this.flashes.length = 0;
    this.speedlines.length = 0;
    this.floats.length = 0;
  }

  update(rawDt: number): void {
    const dt = clamp(rawDt, 0, 0.05);
    this.time += dt;

    // Particles
    const dragPow = dt * 60;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      if (p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      const d = Math.pow(p.drag, dragPow);
      p.vx *= d;
      p.vy *= d;
      p.vy += p.gravity * dt;
      if (p.swayAmp > 0) {
        p.x += Math.sin(this.time * p.swayFreq + p.phase) * p.swayAmp * dt;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;

      if (p.kind === 'spark') {
        p.rot = Math.atan2(p.vy, p.vx);
      } else if (p.y > p.floorY && p.vy > 0 && !p.bounced) {
        p.y = p.floorY;
        p.vy = -p.vy * 0.36;
        p.vx *= 0.62;
        p.vrot *= 0.55;
        p.bounced = true;
      }
    }

    // Helper for simple life/delay arrays
    this.stepTimed(this.shockwaves, dt);
    this.stepTimed(this.slashes, dt);
    this.stepTimed(this.cones, dt);
    this.stepTimed(this.fireballs, dt);
    this.stepTimed(this.starbursts, dt);
    this.stepTimed(this.pillars, dt);
    this.stepTimed(this.bolts, dt);
    this.stepTimed(this.auroras, dt);

    for (let i = this.decals.length - 1; i >= 0; i--) {
      if (this.decals[i].emberLife > 0) {
        this.decals[i].emberLife = Math.max(0, this.decals[i].emberLife - dt);
      }
    }

    for (let i = this.runes.length - 1; i >= 0; i--) {
      const r = this.runes[i];
      if (r.delay > 0) {
        r.delay -= dt;
        continue;
      }
      r.life -= dt;
      r.rot += r.spin * dt;
      if (r.life <= 0) this.runes.splice(i, 1);
    }

    for (let i = this.dashes.length - 1; i >= 0; i--) {
      this.dashes[i].life -= dt;
      if (this.dashes[i].life <= 0) this.dashes.splice(i, 1);
    }

    for (let i = this.domes.length - 1; i >= 0; i--) {
      const d = this.domes[i];
      d.life -= dt;
      d.rot += 1.45 * dt;
      if (d.life <= 0) this.domes.splice(i, 1);
    }

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      b.life -= dt;
      b.phase += 14 * dt;
      if (b.life <= 0) this.beams.splice(i, 1);
    }

    for (let i = this.helixes.length - 1; i >= 0; i--) {
      const hx = this.helixes[i];
      hx.life -= dt;
      hx.phase += 7.2 * dt;
      if (hx.life <= 0) this.helixes.splice(i, 1);
    }

    for (let i = this.vortexes.length - 1; i >= 0; i--) {
      const v = this.vortexes[i];
      if (v.delay > 0) {
        v.delay -= dt;
        continue;
      }
      v.life -= dt;
      v.rot += v.spin * dt;
      if (v.life <= 0) this.vortexes.splice(i, 1);
    }

    for (let i = this.sunrays.length - 1; i >= 0; i--) {
      const s = this.sunrays[i];
      s.life -= dt;
      s.rot += s.spin * dt;
      if (s.life <= 0) this.sunrays.splice(i, 1);
    }

    for (let i = this.flashes.length - 1; i >= 0; i--) {
      this.flashes[i].life -= dt;
      if (this.flashes[i].life <= 0) this.flashes.splice(i, 1);
    }

    for (let i = this.speedlines.length - 1; i >= 0; i--) {
      this.speedlines[i].life -= dt;
      if (this.speedlines[i].life <= 0) this.speedlines.splice(i, 1);
    }

    // Arrows with impact bursts
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const ar = this.arrows[i];
      if (ar.delay > 0) {
        ar.delay -= dt;
        continue;
      }
      ar.life -= dt;
      if (ar.life <= 0) {
        if (!ar.impacted) {
          ar.impacted = true;
          this.onArrowImpact(ar);
        }
        this.arrows.splice(i, 1);
      }
    }

    // Floating combat texts
    for (let i = this.floats.length - 1; i >= 0; i--) {
      const f = this.floats[i];
      f.life -= dt;
      const p = clamp(1 - f.life / f.max, 0, 1);
      const vy = (1 - easeOutCubic(p)) * 48 + 8;
      f.y -= vy * dt;
      if (f.life <= 0) this.floats.splice(i, 1);
    }
  }

  private stepTimed<T extends { life: number; delay: number }>(arr: T[], dt: number): void {
    for (let i = arr.length - 1; i >= 0; i--) {
      const item = arr[i];
      if (item.delay > 0) {
        item.delay -= dt;
        continue;
      }
      item.life -= dt;
      if (item.life <= 0) arr.splice(i, 1);
    }
  }

  private onArrowImpact(ar: ArrowProjectile): void {
    const z = ar.zoom;
    const tx = ar.x2;
    const ty = ar.y2;
    if (ar.rain) {
      this.addShockwave({
        x: tx,
        y: ty + 3 * z,
        rx0: 4 * z,
        rx1: (ar.heavy ? 36 : 24) * z,
        color: ar.color,
        width: (ar.heavy ? 3.4 : 2.2) * z,
        life: 0.28,
        innerGlow: 0.35,
      });
      this.spawnSparkBurst(tx, ty, ar.color, ar.heavy ? 7 : 4, 110, z, {
        angleCenter: -HALF_PI,
        spread: 1.5,
        gravity: 220,
        sizeMin: 1.8,
        sizeMax: 3.2,
        lifeMin: 0.16,
        lifeMax: 0.3,
      });
      if (Math.random() < 0.65) {
        this.spawnSmokePuffs(tx, ty + 2 * z, 1, 24, z, 'dust', 7, 12, 0.02);
      }
      return;
    }

    this.addStarBurst({
      x: tx,
      y: ty,
      r0: 5 * z,
      r1: (ar.heavy ? 38 : 24) * z,
      points: 6,
      color: ar.heavy ? '#fef08a' : ar.color,
      life: 0.16,
      spin: 2.0,
      jagged: false,
    });
    this.spawnSmokePuffs(tx, ty + 2 * z, ar.heavy ? 4 : 2, 42, z, 'dust', 8, 15, 0.03);
    this.spawnSparkBurst(tx, ty, ar.color, ar.heavy ? 12 : 7, ar.heavy ? 185 : 135, z, {
      gravity: 160,
      sizeMin: 2.0,
      sizeMax: ar.heavy ? 4.4 : 3.2,
      lifeMin: 0.16,
      lifeMax: 0.36,
    });
  }

  // -------------------------------------------------------------------------
  // Layered Draw Passes
  // -------------------------------------------------------------------------

  /** Draw ground scorch decals and spinning runes beneath units. */
  drawDecals(ctx: CanvasRenderingContext2D): void {
    if (this.decals.length === 0 && this.runes.length === 0) return;

    // Persistent scorch burn marks
    for (const d of this.decals) {
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rot);

      // Soft outer soot halo
      ctx.scale(1, d.ry / Math.max(1, d.rx));
      const outer = ctx.createRadialGradient(0, 0, d.rx * 0.08, 0, 0, d.rx * 1.32);
      outer.addColorStop(0, `rgba(12, 9, 10, ${(0.78 * d.alpha).toFixed(3)})`);
      outer.addColorStop(0.45, `rgba(24, 18, 16, ${(0.62 * d.alpha).toFixed(3)})`);
      outer.addColorStop(0.76, `rgba(38, 28, 22, ${(0.28 * d.alpha).toFixed(3)})`);
      outer.addColorStop(1, 'rgba(20, 14, 12, 0)');
      ctx.fillStyle = outer;
      ctx.beginPath();
      ctx.arc(0, 0, d.rx * 1.32, 0, TWO_PI);
      ctx.fill();

      // Irregular radial soot tendrils
      ctx.fillStyle = `rgba(16, 12, 12, ${(0.52 * d.alpha).toFixed(3)})`;
      for (const td of d.tendrils) {
        ctx.save();
        ctx.rotate(td.angle);
        ctx.beginPath();
        ctx.moveTo(0, -d.rx * td.w * 0.5);
        ctx.quadraticCurveTo(d.rx * td.len * 0.6, -d.rx * td.w * 0.35, d.rx * td.len, 0);
        ctx.quadraticCurveTo(d.rx * td.len * 0.6, d.rx * td.w * 0.35, 0, d.rx * td.w * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Fractured cracks + cooling orange embers
      if (d.emberLife > 0) {
        const cool = easeOutCubic(d.emberLife / d.emberMax);
        const pulse = 0.8 + 0.2 * Math.sin(this.time * 7 + d.seed);
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const segs of d.cracks) {
          ctx.beginPath();
          for (let i = 0; i < segs.length; i++) {
            if (i === 0) ctx.moveTo(segs[i].x, segs[i].y);
            else ctx.lineTo(segs[i].x, segs[i].y);
          }
          ctx.strokeStyle = rgba([251, 146, 60], cool * 0.55 * pulse);
          ctx.lineWidth = 3.2;
          ctx.stroke();
          ctx.strokeStyle = rgba([254, 240, 138], cool * 0.42 * pulse);
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.scale(1, d.ry / Math.max(1, d.rx));
        this.drawGlow(ctx, 0, 0, d.rx * 0.72, '#fb923c', cool * 0.3 * pulse, false);
        ctx.restore();
      }
    }

    // Spinning celestial/solar isometric ground runes
    for (const r of this.runes) {
      if (r.delay > 0) continue;
      const p = clamp(1 - r.life / r.max, 0, 1);
      const fadeIn = clamp(p / 0.16, 0, 1);
      const fadeOut = clamp((1 - p) / 0.28, 0, 1);
      const a = fadeIn * fadeOut;
      if (a <= 0.01) continue;
      const rad = r.r * (0.72 + 0.28 * easeOutCubic(fadeIn)) * (1 + (1 - fadeOut) * 0.08);

      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.globalCompositeOperation = 'lighter';
      ctx.scale(1, r.ratio);

      this.drawGlow(ctx, 0, 0, rad * 1.38, r.color, a * 0.34, false);

      // Outer ring + ticks
      ctx.save();
      ctx.rotate(r.rot);
      ctx.strokeStyle = rgba(r.rgb, a * 0.85);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, TWO_PI);
      ctx.stroke();

      ctx.strokeStyle = rgba([255, 255, 255], a * 0.65);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.88, 0, TWO_PI);
      ctx.stroke();

      // Rune tick dashes
      ctx.strokeStyle = rgba(r.rgb, a * 0.72);
      ctx.lineWidth = 2;
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * TWO_PI;
        const rIn = i % 2 === 0 ? rad * 0.79 : rad * 0.86;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
        ctx.lineTo(Math.cos(ang) * rad * 0.99, Math.sin(ang) * rad * 0.99);
        ctx.stroke();
      }
      ctx.restore();

      // Counter-rotating inscribed star/polygon sigil
      ctx.save();
      ctx.rotate(-r.rot * 1.35);
      const starPts = r.sides;
      ctx.strokeStyle = rgba(r.rgb, a * 0.78);
      ctx.lineWidth = 1.8;
      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        for (let i = 0; i <= 3; i++) {
          const ang = pass * (Math.PI / 3) + (i / 3) * TWO_PI;
          const px = Math.cos(ang) * rad * 0.76;
          const py = Math.sin(ang) * rad * 0.76;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      // Corner jewels
      ctx.fillStyle = rgba([255, 255, 255], a * 0.85);
      for (let i = 0; i < starPts; i++) {
        const ang = (i / starPts) * TWO_PI;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * rad * 0.76, Math.sin(ang) * rad * 0.76, 2.4, 0, TWO_PI);
        ctx.fill();
      }
      ctx.restore();

      ctx.restore();
    }
  }

  /** Draw rear VFX layers (ground shockwaves, aurora curtains, back halves of domes/helixes/vortexes, soft columns). */
  drawBack(ctx: CanvasRenderingContext2D): void {
    this.drawSunRays(ctx);
    this.drawAuroras(ctx);
    this.drawShockwaves(ctx, false);
    this.drawPillars(ctx, true);
    this.drawDomes(ctx, false);
    this.drawHelixes(ctx, false);
    this.drawVortexes(ctx, false);
  }

  /** Draw foreground VFX layers (pillars core, front domes/helixes/vortexes, beams, slashes, arrows, bolts, blooms, particles, combat text). */
  drawFront(ctx: CanvasRenderingContext2D): void {
    this.drawShockwaves(ctx, true);
    this.drawPillars(ctx, false);
    this.drawDomes(ctx, true);
    this.drawHelixes(ctx, true);
    this.drawVortexes(ctx, true);
    this.drawDashes(ctx);
    this.drawCones(ctx);
    this.drawBeams(ctx);
    this.drawSlashes(ctx);
    this.drawArrows(ctx);
    this.drawBolts(ctx);
    this.drawFireballs(ctx);
    this.drawStarBursts(ctx);
    this.drawParticles(ctx);
    this.drawFloats(ctx);
  }

  /** Draw full-screen flashes and chromatic radial speedlines in screen space. */
  drawScreenOverlay(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    // Full-screen flashes
    for (const f of this.flashes) {
      const p = clamp(1 - f.life / f.max, 0, 1);
      const a = f.alpha * (1 - easeOutQuart(p));
      if (a <= 0.004) continue;
      ctx.save();
      if (f.additive) ctx.globalCompositeOperation = 'lighter';
      if (f.vignette) {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = Math.hypot(w, h) * 0.62;
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.14, cx, cy, rad);
        grad.addColorStop(0, rgba(f.rgb, a * 0.42));
        grad.addColorStop(0.6, rgba(f.rgb, a * 0.72));
        grad.addColorStop(1, rgba(f.rgb, a));
        ctx.fillStyle = grad;
      } else {
        ctx.fillStyle = rgba(f.rgb, a);
      }
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Radial chromatic speedlines
    for (const sl of this.speedlines) {
      const p = clamp(1 - sl.life / sl.max, 0, 1);
      const fade = (p < 0.12 ? p / 0.12 : 1) * (1 - easeInQuad(p));
      const a = fade * clamp(sl.intensity, 0.1, 1.4);
      if (a <= 0.01) continue;

      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.hypot(cx, cy) * 1.15;
      const lowQ = isLowQuality();
      const count = lowQ
        ? Math.round(16 + sl.intensity * 8)
        : Math.round(30 + sl.intensity * 18);
      const tick = Math.floor(this.time * 24);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      // Reuse a SINGLE gradient across every line in the burst (avoids 40-78 allocations/frame).
      const sharedGrad = ctx.createLinearGradient(maxR * 0.30, 0, maxR, 0);
      sharedGrad.addColorStop(0, rgba(sl.rgb, 0));
      sharedGrad.addColorStop(0.32, rgba(sl.rgb, 0.58));
      sharedGrad.addColorStop(1, rgba([255, 255, 255], 1));

      for (let i = 0; i < count; i++) {
        const hash = Math.sin(i * 127.1 + sl.seed + tick * 19.7) * 43758.5453;
        const frac = hash - Math.floor(hash);
        const hash2 = Math.sin(i * 269.5 + sl.seed * 0.7 + tick * 7.3) * 19191.234;
        const frac2 = hash2 - Math.floor(hash2);

        const ang = (i / count) * TWO_PI + (frac - 0.5) * 0.14;
        const innerR = maxR * (0.28 + frac2 * 0.24);
        const outerR = maxR;
        const halfW = (1.6 + frac * 4.8) * (0.75 + sl.intensity * 0.35);

        ctx.save();
        ctx.rotate(ang);

        const lineA = a * (0.18 + frac * 0.34);
        if (!lowQ && sl.chromatic && i % 4 === 0) {
          // Subtle cyan/magenta edge separation for cinematic ultimate energy
          ctx.globalAlpha = 1;
          ctx.fillStyle = rgba([103, 232, 249], lineA * 0.65);
          ctx.beginPath();
          ctx.moveTo(innerR, -halfW * 0.6);
          ctx.lineTo(outerR, -halfW * 1.85);
          ctx.lineTo(outerR, halfW * 0.3);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = rgba([244, 114, 182], lineA * 0.5);
          ctx.beginPath();
          ctx.moveTo(innerR, halfW * 0.6);
          ctx.lineTo(outerR, -halfW * 0.3);
          ctx.lineTo(outerR, halfW * 1.85);
          ctx.closePath();
          ctx.fill();
        }

        ctx.globalAlpha = lineA;
        ctx.fillStyle = sharedGrad;
        ctx.beginPath();
        ctx.moveTo(innerR, 0);
        ctx.lineTo(outerR, -halfW);
        ctx.lineTo(outerR, halfW);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }
      ctx.restore();
    }
  }

  // -------------------------------------------------------------------------
  // Internal Sub-Pass Renderers
  // -------------------------------------------------------------------------

  private drawShockwaves(ctx: CanvasRenderingContext2D, frontPass: boolean): void {
    for (const sw of this.shockwaves) {
      if (sw.delay > 0 || sw.frontOnly !== frontPass) continue;
      const p = clamp(1 - sw.life / sw.max, 0, 1);
      const e = easeOutCubic(p);
      const rx = lerp(sw.rx0, sw.rx1, e);
      const ry = rx * sw.ratio;
      const a = 1 - easeInQuad(p);
      const lw = Math.max(0.8, sw.width * (1 - p * 0.72));

      ctx.save();
      ctx.translate(sw.x, sw.y);
      if (sw.angle !== 0) ctx.rotate(sw.angle);
      ctx.globalCompositeOperation = 'lighter';
      ctx.scale(1, sw.ratio);

      // Soft inner glow band
      if (sw.innerGlow > 0.01) {
        const innerR = Math.max(0.5, rx - lw * 3.8);
        const grad = ctx.createRadialGradient(0, 0, innerR, 0, 0, rx + lw * 1.4);
        grad.addColorStop(0, rgba(sw.rgb, 0));
        grad.addColorStop(0.68, rgba(sw.rgb, a * sw.innerGlow * 0.42));
        grad.addColorStop(0.92, rgba([255, 255, 255], a * sw.innerGlow * 0.55));
        grad.addColorStop(1, rgba(sw.rgb, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, rx + lw * 1.4, 0, TWO_PI);
        ctx.fill();
      }

      // Colored outer additive lip
      ctx.strokeStyle = rgba(sw.rgb, a * 0.9);
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TWO_PI);
      ctx.stroke();

      // Razor bright white inner rim
      ctx.strokeStyle = rgba([255, 255, 255], a * 0.75);
      ctx.lineWidth = Math.max(0.8, lw * 0.36);
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1, rx - lw * 0.12), 0, TWO_PI);
      ctx.stroke();

      ctx.restore();
    }
  }

  private drawSunRays(ctx: CanvasRenderingContext2D): void {
    for (const s of this.sunrays) {
      const p = clamp(1 - s.life / s.max, 0, 1);
      const fade = (p < 0.1 ? p / 0.1 : 1) * (1 - easeInQuad(p));
      if (fade <= 0.01) continue;

      ctx.save();
      ctx.translate(s.cx, s.cy);
      ctx.rotate(s.rot);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < s.rays; i++) {
        const ang = (i / s.rays) * TWO_PI;
        const spread = i % 2 === 0 ? 0.095 : 0.048;
        const rayA = fade * (i % 2 === 0 ? 0.24 : 0.14);
        ctx.save();
        ctx.rotate(ang);
        const grad = ctx.createLinearGradient(0, 0, s.r, 0);
        grad.addColorStop(0, rgba([255, 255, 255], rayA * 1.4));
        grad.addColorStop(0.28, rgba(s.rgb, rayA));
        grad.addColorStop(0.8, rgba([251, 146, 60], rayA * 0.28));
        grad.addColorStop(1, rgba(s.rgb, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(s.r, -Math.sin(spread) * s.r);
        ctx.lineTo(s.r, Math.sin(spread) * s.r);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      this.drawGlow(ctx, 0, 0, Math.min(280, s.r * 0.28), '#fef08a', fade * 0.52, true);
      ctx.restore();
    }
  }

  private drawAuroras(ctx: CanvasRenderingContext2D): void {
    for (const au of this.auroras) {
      if (au.delay > 0) continue;
      const p = clamp(1 - au.life / au.max, 0, 1);
      const fade = clamp(p / 0.16, 0, 1) * clamp((1 - p) / 0.34, 0, 1);
      if (fade <= 0.01) continue;

      const x0 = au.cx - au.w * 0.5;
      const yBase = au.cy + au.yOffset;
      const steps = 18;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = x0 + u * au.w;
        const wave = Math.sin(u * 5.2 + this.time * au.speed + au.phase) * 24;
        const py = yBase + wave - au.h * 0.45;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = steps; i >= 0; i--) {
        const u = i / steps;
        const px = x0 + u * au.w;
        const wave = Math.sin(u * 5.2 + this.time * au.speed + au.phase + 0.6) * 20;
        const py = yBase + wave + au.h * 0.55;
        ctx.lineTo(px, py);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(x0, yBase - au.h * 0.5, x0 + au.w, yBase + au.h * 0.5);
      grad.addColorStop(0, rgba(au.rgbA, 0));
      grad.addColorStop(0.22, rgba(au.rgbA, fade * 0.24));
      grad.addColorStop(0.5, rgba(au.rgbB, fade * 0.32));
      grad.addColorStop(0.78, rgba(au.rgbA, fade * 0.22));
      grad.addColorStop(1, rgba(au.rgbB, 0));
      ctx.fillStyle = grad;
      ctx.fill();

      // Bright luminous ribbon lower crest
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = x0 + u * au.w;
        const wave = Math.sin(u * 5.2 + this.time * au.speed + au.phase + 0.6) * 20;
        const py = yBase + wave + au.h * 0.36;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      const lineGrad = ctx.createLinearGradient(x0, 0, x0 + au.w, 0);
      lineGrad.addColorStop(0, rgba(au.rgbA, 0));
      lineGrad.addColorStop(0.5, rgba([255, 255, 255], fade * 0.36));
      lineGrad.addColorStop(1, rgba(au.rgbB, 0));
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 3.2;
      ctx.stroke();

      ctx.restore();
    }
  }

  private drawPillars(ctx: CanvasRenderingContext2D, softOnly: boolean): void {
    for (const pl of this.pillars) {
      if (pl.delay > 0 || pl.soft !== softOnly) continue;
      const p = clamp(1 - pl.life / pl.max, 0, 1);
      const fadeIn = clamp(p / 0.12, 0, 1);
      const fadeOut = clamp((1 - p) / 0.42, 0, 1);
      const a = fadeIn * fadeOut;
      if (a <= 0.01) continue;

      const curW = pl.w * (0.45 + 0.55 * easeOutCubic(fadeIn)) * (0.55 + 0.45 * fadeOut);
      const topY = pl.y - pl.h * (pl.rise ? easeOutCubic(Math.min(1, p * 2.2)) : 1);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Soft wide outer column (uses vertical fade layers for soft-top columns)
      if (pl.soft) {
        const layers: Array<{ wMul: number; rgb: RGB; alpha: number }> = [
          { wMul: 1.5, rgb: pl.rgb, alpha: 0.16 },
          { wMul: 0.95, rgb: pl.rgb, alpha: 0.28 },
          { wMul: 0.44, rgb: [255, 255, 255], alpha: 0.34 },
        ];
        for (const l of layers) {
          const halfW = curW * l.wMul * 0.5;
          const vGrad = ctx.createLinearGradient(0, topY, 0, pl.y + 8);
          vGrad.addColorStop(0.0, rgba(l.rgb, 0));
          vGrad.addColorStop(0.35, rgba(l.rgb, a * l.alpha * 0.62));
          vGrad.addColorStop(0.84, rgba(l.rgb, a * l.alpha));
          vGrad.addColorStop(1.0, rgba(l.rgb, 0));
          ctx.fillStyle = vGrad;
          ctx.fillRect(pl.x - halfW, topY, halfW * 2, pl.y + 8 - topY);
        }
      } else {
        const outer = ctx.createLinearGradient(pl.x - curW * 0.9, 0, pl.x + curW * 0.9, 0);
        outer.addColorStop(0, rgba(pl.rgb, 0));
        outer.addColorStop(0.28, rgba(pl.rgb, a * 0.34));
        outer.addColorStop(0.5, rgba([255, 255, 255], a * 0.72));
        outer.addColorStop(0.72, rgba(pl.rgb, a * 0.34));
        outer.addColorStop(1, rgba(pl.rgb, 0));
        ctx.fillStyle = outer;
        ctx.fillRect(pl.x - curW * 0.9, topY, curW * 1.8, pl.y + 8 - topY);

        // Rising shimmer bands
        for (let b = 0; b < 3; b++) {
          const bp = (p * 1.8 + b * 0.33) % 1;
          const by = lerp(pl.y, topY + pl.h * 0.1, bp);
          ctx.fillStyle = rgba([255, 255, 255], a * (1 - bp) * 0.42);
          ctx.fillRect(pl.x - curW * 0.42, by, curW * 0.84, 8);
        }

        // Inner razor white core
        const coreW = curW * (pl.big ? 0.36 : 0.26);
        const vGrad = ctx.createLinearGradient(0, topY, 0, pl.y + 10);
        vGrad.addColorStop(0, rgba([255, 255, 255], 0));
        vGrad.addColorStop(0.18, rgba([255, 255, 255], a * 0.85));
        vGrad.addColorStop(0.9, rgba([255, 255, 255], a * 0.9));
        vGrad.addColorStop(1, rgba(pl.rgb, 0));
        ctx.fillStyle = vGrad;
        ctx.fillRect(pl.x - coreW * 0.5, topY, coreW, pl.y + 10 - topY);
      }

      // Ground impact glow flare
      this.drawGlow(ctx, pl.x, pl.y + 4, curW * 1.35, pl.color, a * (pl.soft ? 0.46 : 0.88), !pl.soft);
      if (!pl.soft) {
        this.drawStarFlare(ctx, pl.x, pl.y + 2, curW * 1.15, pl.color, a * 0.82, p * 0.8);
      }

      ctx.restore();
    }
  }

  private drawDomes(ctx: CanvasRenderingContext2D, frontPass: boolean): void {
    for (const d of this.domes) {
      const p = clamp(1 - d.life / d.max, 0, 1);
      const rise = easeOutBack(clamp(p / 0.26, 0, 1));
      const fade = clamp((1 - p) / 0.3, 0, 1);
      const a = fade * clamp(p / 0.08, 0, 1);
      if (a <= 0.01) continue;

      const curH = d.h * Math.max(0.15, rise);
      const scanT = clamp((p * 1.7) % 1, 0, 1);
      const scanY = d.y + 4 * d.zoom - scanT * curH;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      if (!frontPass) {
        // Translucent back dome glow wash
        const wash = ctx.createRadialGradient(
          d.x,
          d.y - curH * 0.35,
          d.r * 0.1,
          d.x,
          d.y - curH * 0.35,
          d.r * 1.15
        );
        wash.addColorStop(0, rgba([125, 211, 252], a * 0.18));
        wash.addColorStop(0.65, rgba([253, 224, 71], a * 0.12));
        wash.addColorStop(1, rgba([125, 211, 252], 0));
        ctx.fillStyle = wash;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y + 4 * d.zoom, d.r, curH, 0, Math.PI, TWO_PI);
        ctx.closePath();
        ctx.fill();
      }

      // Draw 3 concentric hexagonal/diamond barrier tiers
      const startAngle = frontPass ? 0 : Math.PI;
      const endAngle = frontPass ? Math.PI : TWO_PI;
      const sides = 6;

      for (let tier = 0; tier < 3; tier++) {
        const tf = tier / 2;
        const ty = d.y + 4 * d.zoom - tf * curH * 0.88;
        const tr = d.r * (1 - tf * 0.28);
        const ry = tr * 0.42;
        const isGold = tier === 1;
        ctx.strokeStyle = rgba(isGold ? [254, 240, 138] : [125, 211, 252], a * (frontPass ? 0.88 : 0.45));
        ctx.lineWidth = (frontPass ? 2.4 : 1.5) * d.zoom;

        ctx.beginPath();
        for (let s = 0; s <= sides; s++) {
          const ang = d.rot + (s / sides) * TWO_PI;
          const sinA = Math.sin(ang);
          const inPass = frontPass ? sinA >= -0.08 : sinA <= 0.08;
          const px = d.x + Math.cos(ang) * tr;
          const py = ty + sinA * ry;
          if (s === 0) ctx.moveTo(px, py);
          else if (inPass) ctx.lineTo(px, py);
          else ctx.moveTo(px, py);
        }
        ctx.stroke();

        // Crisp vertical diamond facet struts connecting tiers
        if (tier < 2) {
          const tfNext = (tier + 1) / 2;
          const tyNext = d.y + 4 * d.zoom - tfNext * curH * 0.88;
          const trNext = d.r * (1 - tfNext * 0.28);
          const ryNext = trNext * 0.42;
          ctx.strokeStyle = rgba([125, 211, 252], a * (frontPass ? 0.56 : 0.24));
          ctx.lineWidth = 1.4 * d.zoom;
          for (let s = 0; s < sides; s++) {
            const ang1 = d.rot + (s / sides) * TWO_PI;
            const ang2 = d.rot + ((s + 0.5) / sides) * TWO_PI;
            const front = Math.sin(ang1) >= 0;
            if (front !== frontPass) continue;
            ctx.beginPath();
            ctx.moveTo(d.x + Math.cos(ang1) * tr, ty + Math.sin(ang1) * ry);
            ctx.lineTo(d.x + Math.cos(ang2) * trNext, tyNext + Math.sin(ang2) * ryNext);
            ctx.stroke();
          }
        }
      }

      // Rising bright scan band
      const scanR = d.r * (1 - scanT * 0.28);
      ctx.strokeStyle = rgba([254, 240, 138], a * (1 - scanT) * (frontPass ? 0.92 : 0.45));
      ctx.lineWidth = (frontPass ? 3.2 : 1.8) * d.zoom;
      ctx.beginPath();
      ctx.ellipse(d.x, scanY, scanR, scanR * 0.42, 0, startAngle, endAngle);
      ctx.stroke();

      if (frontPass) {
        // Crown star glint
        this.drawStarFlare(ctx, d.x, d.y - curH * 0.86, 22 * d.zoom, '#fef08a', a * 0.72, d.rot);
      }
      ctx.restore();
    }
  }

  private drawHelixes(ctx: CanvasRenderingContext2D, frontPass: boolean): void {
    for (const hx of this.helixes) {
      const p = clamp(1 - hx.life / hx.max, 0, 1);
      const fade = clamp(p / 0.14, 0, 1) * clamp((1 - p) / 0.3, 0, 1);
      if (fade <= 0.01) continue;

      const steps = 28;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      for (let strand = 0; strand < 2; strand++) {
        const sOff = strand * Math.PI;
        const rgb: RGB = strand === 0 ? hx.rgb : [254, 240, 138];
        for (let i = 0; i < steps; i++) {
          const t0 = i / steps;
          const t1 = (i + 1) / steps;
          const ang0 = hx.phase + sOff + t0 * TWO_PI * 2.1;
          const ang1 = hx.phase + sOff + t1 * TWO_PI * 2.1;
          const isFront = Math.sin((ang0 + ang1) * 0.5) >= 0;
          if (isFront !== frontPass) continue;

          const head = clamp(p * 1.45, 0, 1);
          if (t0 > head) continue;
          const uMid = clamp((t0 + t1) * 0.5 / Math.max(0.01, head), 0, 1);
          const taper = Math.sin(uMid * Math.PI);
          if (taper <= 0.02) continue;
          const x0 = hx.x + Math.cos(ang0) * hx.r * (1 - t0 * 0.2);
          const y0 = hx.y + 4 * hx.zoom + Math.sin(ang0) * hx.r * 0.36 - t0 * hx.h;
          const x1 = hx.x + Math.cos(ang1) * hx.r * (1 - t1 * 0.2);
          const y1 = hx.y + 4 * hx.zoom + Math.sin(ang1) * hx.r * 0.36 - t1 * hx.h;

          ctx.strokeStyle = rgba(rgb, fade * taper * (frontPass ? 0.85 : 0.4));
          ctx.lineWidth = Math.max(0.8, (frontPass ? 4.8 : 3.2) * taper * hx.zoom);
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();

          if (frontPass) {
            ctx.strokeStyle = rgba([255, 255, 255], fade * taper * 0.72);
            ctx.lineWidth = Math.max(0.8, 1.8 * taper * hx.zoom);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }
  }

  private drawVortexes(ctx: CanvasRenderingContext2D, frontPass: boolean): void {
    for (const v of this.vortexes) {
      if (v.delay > 0) continue;
      const p = clamp(1 - v.life / v.max, 0, 1);
      const fade = clamp(p / 0.14, 0, 1) * clamp((1 - p) / 0.34, 0, 1);
      if (fade <= 0.01) continue;

      const spread = 0.7 + 0.55 * easeOutCubic(p);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      const bands = v.ribbons;
      for (let b = 0; b < bands; b++) {
        const bf = b / Math.max(1, bands - 1);
        const by = v.y + 4 * v.zoom - bf * v.h * (0.75 + p * 0.35);
        const rx = lerp(v.rBottom, v.rTop, bf) * spread;
        const ry = rx * 0.4;
        const aBase = v.rot + b * 1.45;
        const sweep = 1.9 + bf * 0.85;
        const segs = 14;

        for (let s = 0; s < segs; s++) {
          const u0 = s / segs;
          const u1 = (s + 1) / segs;
          const ang0 = aBase + u0 * sweep;
          const ang1 = aBase + u1 * sweep;
          const isFront = Math.sin((ang0 + ang1) * 0.5) >= 0;
          if (isFront !== frontPass) continue;

          const env = Math.sin(((u0 + u1) * 0.5) * Math.PI);
          if (env <= 0.02) continue;
          const x0 = v.x + Math.cos(ang0) * rx;
          const y0 = by + Math.sin(ang0) * ry;
          const x1 = v.x + Math.cos(ang1) * rx;
          const y1 = by + Math.sin(ang1) * ry;

          ctx.strokeStyle = rgba(v.rgb, fade * env * (frontPass ? 0.72 : 0.34));
          ctx.lineWidth = Math.max(0.8, (frontPass ? 6.5 : 4.2) * env * v.zoom);
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();

          ctx.strokeStyle = rgba([255, 255, 255], fade * env * (frontPass ? 0.78 : 0.35));
          ctx.lineWidth = Math.max(0.8, (frontPass ? 2.2 : 1.4) * env * v.zoom);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  private drawDashes(ctx: CanvasRenderingContext2D): void {
    for (const ds of this.dashes) {
      const p = clamp(1 - ds.life / ds.max, 0, 1);
      const fade = 1 - easeOutCubic(p);
      if (fade <= 0.01) continue;

      const dx = ds.x2 - ds.x1;
      const dy = ds.y2 - ds.y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const tailW = 24 * ds.zoom * (0.4 + 0.6 * fade);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Tapered luminous comet body
      const grad = ctx.createLinearGradient(ds.x1, ds.y1, ds.x2, ds.y2);
      grad.addColorStop(0, rgba(ds.rgb, 0));
      grad.addColorStop(0.55, rgba(ds.rgb, fade * 0.56));
      grad.addColorStop(1, rgba([255, 255, 255], fade * 0.92));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(ds.x1, ds.y1);
      ctx.lineTo(ds.x2 + nx * tailW * 0.5, ds.y2 + ny * tailW * 0.5);
      ctx.lineTo(ds.x2 - nx * tailW * 0.5, ds.y2 - ny * tailW * 0.5);
      ctx.closePath();
      ctx.fill();

      // Razor white center streak
      ctx.strokeStyle = rgba([255, 255, 255], fade * 0.85);
      ctx.lineWidth = Math.max(1, 3.8 * ds.zoom * fade);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lerp(ds.x1, ds.x2, 0.25), lerp(ds.y1, ds.y2, 0.25));
      ctx.lineTo(ds.x2, ds.y2);
      ctx.stroke();

      // Golden orbs floating along line
      for (const orb of ds.orbs) {
        const ox = lerp(ds.x1, ds.x2, orb.t) + nx * orb.off * (0.6 + p * 0.8);
        const oy = lerp(ds.y1, ds.y2, orb.t) + ny * orb.off * (0.6 + p * 0.8) - p * 18 * ds.zoom;
        const pulse = 0.75 + 0.25 * Math.sin(this.time * 16 + orb.phase);
        this.drawGlow(ctx, ox, oy, orb.r * 2.4 * fade * pulse, '#fde047', fade * 0.88, true);
      }

      ctx.restore();
    }
  }

  private drawCones(ctx: CanvasRenderingContext2D): void {
    for (const c of this.cones) {
      if (c.delay > 0) continue;
      const p = clamp(1 - c.life / c.max, 0, 1);
      const e = easeOutCubic(p);
      const r = lerp(c.r0, c.r1, e);
      const a = 1 - easeInQuad(p);
      const ang = Math.atan2(c.dirY, c.dirX);
      const half = c.spread * 0.5;

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      // Outer additive shock arc
      ctx.strokeStyle = rgba(c.rgb, a * 0.88);
      ctx.lineWidth = Math.max(1.2, 9 * (1 - p * 0.65));
      ctx.beginPath();
      ctx.arc(0, 0, r, ang - half, ang + half);
      ctx.stroke();

      // Hot inner rim
      ctx.strokeStyle = rgba([255, 255, 255], a * 0.9);
      ctx.lineWidth = Math.max(0.8, 3.2 * (1 - p * 0.65));
      ctx.beginPath();
      ctx.arc(0, 0, r, ang - half * 0.85, ang + half * 0.85);
      ctx.stroke();

      ctx.restore();
    }
  }

  private drawBeams(ctx: CanvasRenderingContext2D): void {
    for (const b of this.beams) {
      const p = clamp(1 - b.life / b.max, 0, 1);
      const fadeIn = clamp(p / 0.1, 0, 1);
      const fadeOut = clamp((1 - p) / 0.45, 0, 1);
      const a = fadeIn * fadeOut;
      if (a <= 0.01) continue;

      const dx = b.x2 - b.x1;
      const dy = b.y2 - b.y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const pulse = 0.86 + 0.14 * Math.sin(b.phase * 2.2);
      const w = b.width * (0.4 + 0.6 * fadeOut) * pulse;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      // Wide warm solar bloom beam
      ctx.strokeStyle = rgba([251, 146, 60], a * 0.36);
      ctx.lineWidth = w * 2.4;
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();

      // Bright golden mid beam
      ctx.strokeStyle = rgba(b.rgb, a * 0.82);
      ctx.lineWidth = w;
      ctx.stroke();

      // Hot razor white core
      ctx.strokeStyle = rgba([255, 255, 255], a * 0.96);
      ctx.lineWidth = Math.max(1.5, w * 0.38);
      ctx.stroke();

      // Two wrapping helical solar energy ribbons
      const segs = 24;
      for (let strand = 0; strand < 2; strand++) {
        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          const t = i / segs;
          const env = Math.sin(t * Math.PI);
          const wave =
            Math.sin(t * 14 - b.phase + strand * Math.PI) * w * 0.95 * (0.35 + 0.65 * env);
          const px = lerp(b.x1, b.x2, t) + nx * wave;
          const py = lerp(b.y1, b.y2, t) + ny * wave;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = rgba(strand === 0 ? [254, 240, 138] : [255, 255, 255], a * 0.72);
        ctx.lineWidth = Math.max(1, 2.4 * b.zoom * fadeOut);
        ctx.stroke();
      }

      // Origin & target star flares
      this.drawStarFlare(ctx, b.x1, b.y1, 34 * b.zoom * (0.6 + 0.4 * fadeOut), '#fef08a', a * 0.92, b.phase * 0.14);
      this.drawGlow(ctx, b.x2, b.y2, 56 * b.zoom * pulse, '#fde047', a * 0.88, true);
      this.drawStarFlare(ctx, b.x2, b.y2, 62 * b.zoom * pulse, '#fef08a', a, -b.phase * 0.18);

      ctx.restore();
    }
  }

  private drawSlashes(ctx: CanvasRenderingContext2D): void {
    for (const sl of this.slashes) {
      if (sl.delay > 0) continue;
      const p = clamp(1 - sl.life / sl.max, 0, 1);
      const a = 1 - easeOutCubic(p);
      if (a <= 0.01) continue;

      const drawCrescent = (radius: number, width: number, rgb: RGB, alpha: number): void => {
        const segs = 16;
        const baseA = sl.claw ? -HALF_PI : sl.angle;
        const start = baseA - sl.sweep * 0.5;
        const end = baseA + sl.sweep * (0.28 + 0.22 * easeOutExpo(Math.min(1, p * 2.2)));
        const outerPts: Array<{ x: number; y: number }> = [];
        const innerPts: Array<{ x: number; y: number }> = [];
        const clawCenterY = sl.claw ? radius * sl.curve * 0.78 : 0;

        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const ang = lerp(start, end, u);
          const env = Math.pow(Math.sin(u * Math.PI), sl.claw ? 0.55 : 0.72);
          const w = width * env * (1 - p * 0.45);
          const rx = radius;
          const ry = radius * sl.curve;
          const lx = Math.cos(ang) * rx;
          const ly = Math.sin(ang) * ry + clawCenterY;
          const nx = Math.cos(ang);
          const ny = Math.sin(ang) * (1 / Math.max(0.2, sl.curve));
          const nLen = Math.hypot(nx, ny) || 1;
          outerPts.push({ x: lx + (nx / nLen) * w * 0.65, y: ly + (ny / nLen) * w * 0.65 });
          innerPts.push({ x: lx - (nx / nLen) * w * 0.35, y: ly - (ny / nLen) * w * 0.35 });
        }

        ctx.beginPath();
        for (let i = 0; i < outerPts.length; i++) {
          if (i === 0) ctx.moveTo(outerPts[i].x, outerPts[i].y);
          else ctx.lineTo(outerPts[i].x, outerPts[i].y);
        }
        for (let i = innerPts.length - 1; i >= 0; i--) {
          ctx.lineTo(innerPts[i].x, innerPts[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = rgba(rgb, alpha);
        ctx.fill();
      };

      ctx.save();
      ctx.translate(sl.x, sl.y);
      if (sl.claw) ctx.rotate(sl.angle);
      ctx.globalCompositeOperation = 'lighter';

      // Outer luminous crescent
      drawCrescent(sl.r, sl.width * 1.15, sl.rgb, a * 0.85);
      // White steel razor edge
      drawCrescent(sl.r * 1.02, sl.width * 0.42, [255, 255, 255], a * 0.96);

      if (sl.double) {
        // Secondary trailing inner crescent
        drawCrescent(sl.r * 0.78, sl.width * 0.64, mixRgb(sl.rgb, [255, 255, 255], 0.4), a * 0.66);
      }

      if (sl.claw) {
        // Hot orange-white tip rip glow
        const tipA = -HALF_PI + sl.sweep * 0.42;
        this.drawGlow(
          ctx,
          Math.cos(tipA) * sl.r,
          Math.sin(tipA) * sl.r * sl.curve + sl.r * sl.curve * 0.78,
          sl.width * 2.1,
          '#fb923c',
          a * 0.56,
          true
        );
      }

      ctx.restore();
    }
  }

  private drawArrows(ctx: CanvasRenderingContext2D): void {
    const evalPos = (ar: ArrowProjectile, t: number): { x: number; y: number } => {
      const mx = (ar.x1 + ar.x2) * 0.5;
      const my = (ar.y1 + ar.y2) * 0.5 - ar.arc;
      const inv = 1 - t;
      return {
        x: inv * inv * ar.x1 + 2 * inv * t * mx + t * t * ar.x2,
        y: inv * inv * ar.y1 + 2 * inv * t * my + t * t * ar.y2,
      };
    };

    for (const ar of this.arrows) {
      if (ar.delay > 0) continue;
      const t = clamp(1 - ar.life / ar.max, 0, 1);
      const pos = evalPos(ar, t);
      const prev = evalPos(ar, Math.max(0, t - 0.04));
      const ang = Math.atan2(pos.y - prev.y, pos.x - prev.x);
      const z = ar.zoom;

      ctx.save();

      // Glowing wind trail ribbon sampled behind the arrow
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      const trailStart = Math.max(0, t - (ar.rain ? 0.48 : 0.34));
      const segs = 10;
      for (let i = 0; i < segs; i++) {
        const u0 = i / segs;
        const u1 = (i + 1) / segs;
        const p0 = evalPos(ar, lerp(trailStart, t, u0));
        const p1 = evalPos(ar, lerp(trailStart, t, u1));
        const alpha = u1 * (ar.heavy ? 0.85 : 0.68);
        ctx.strokeStyle = rgba(ar.rgb, alpha);
        ctx.lineWidth = Math.max(0.8, (ar.heavy ? 7.5 : 4.2) * u1 * z);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();

        ctx.strokeStyle = rgba([255, 255, 255], alpha * 0.8);
        ctx.lineWidth = Math.max(0.6, (ar.heavy ? 2.6 : 1.5) * u1 * z);
        ctx.stroke();
      }

      // Drawn feathered arrow projectile
      ctx.translate(pos.x, pos.y);
      ctx.rotate(ang);
      ctx.globalCompositeOperation = 'source-over';

      const len = (ar.heavy ? 32 : 24) * z;
      const shaftW = (ar.heavy ? 2.8 : 1.9) * z;

      // Dark subtle outline for contrast against bright VFX/sky
      ctx.strokeStyle = '#1c1512';
      ctx.lineWidth = shaftW + 1.4;
      ctx.beginPath();
      ctx.moveTo(-len * 0.62, 0);
      ctx.lineTo(len * 0.38, 0);
      ctx.stroke();

      // Wooden/charged shaft
      ctx.strokeStyle = ar.heavy ? '#fde68a' : '#d6b286';
      ctx.lineWidth = shaftW;
      ctx.beginPath();
      ctx.moveTo(-len * 0.62, 0);
      ctx.lineTo(len * 0.38, 0);
      ctx.stroke();

      // Fletching feathers
      const fLen = 8.5 * z;
      const fSpan = (ar.heavy ? 5.6 : 4.2) * z;
      ctx.fillStyle = ar.heavy ? '#fef08a' : '#f8f4ea';
      ctx.beginPath();
      ctx.moveTo(-len * 0.64, 0);
      ctx.lineTo(-len * 0.64 - fLen * 0.4, -fSpan);
      ctx.lineTo(-len * 0.64 + fLen * 0.6, -fSpan * 0.25);
      ctx.lineTo(-len * 0.64 + fLen * 0.45, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-len * 0.64, 0);
      ctx.lineTo(-len * 0.64 - fLen * 0.4, fSpan);
      ctx.lineTo(-len * 0.64 + fLen * 0.6, fSpan * 0.25);
      ctx.lineTo(-len * 0.64 + fLen * 0.45, 0);
      ctx.closePath();
      ctx.fill();

      // Crisp steel broadhead
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(len * 0.56, 0);
      ctx.lineTo(len * 0.22, -4.4 * z);
      ctx.lineTo(len * 0.28, 0);
      ctx.lineTo(len * 0.22, 4.4 * z);
      ctx.closePath();
      ctx.fill();

      // Additive glowing tip halo
      ctx.globalCompositeOperation = 'lighter';
      this.drawGlow(ctx, len * 0.46, 0, (ar.heavy ? 18 : 11) * z, ar.color, 0.9, true);

      ctx.restore();
    }
  }

  private drawBolts(ctx: CanvasRenderingContext2D): void {
    for (const bolt of this.bolts) {
      if (bolt.delay > 0) continue;
      const p = clamp(1 - bolt.life / bolt.max, 0, 1);
      // Organic jagged secondary re-strike flicker
      const flicker =
        p < 0.16
          ? 1.0
          : p < 0.28
          ? 0.42
          : p < 0.42
          ? 0.92
          : Math.pow(1 - (p - 0.42) / 0.58, 1.5);
      if (flicker <= 0.02) continue;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const passes: Array<{ scale: number; rgb: RGB; alpha: number }> = [
        { scale: 18 * bolt.zoom, rgb: [99, 102, 241], alpha: 0.34 * flicker },
        { scale: 8.5 * bolt.zoom, rgb: bolt.rgb, alpha: 0.72 * flicker },
        { scale: 3.1 * bolt.zoom, rgb: [255, 255, 255], alpha: 0.98 * flicker },
      ];

      for (const pass of passes) {
        for (const br of bolt.branches) {
          if (br.pts.length < 2) continue;
          ctx.strokeStyle = rgba(pass.rgb, pass.alpha * br.alpha);
          ctx.lineWidth = Math.max(0.8, pass.scale * br.width);
          ctx.beginPath();
          for (let i = 0; i < br.pts.length; i++) {
            const pt = br.pts[i];
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
      }

      // Ground strike bloom & star flare
      this.drawGlow(ctx, bolt.x, bolt.y, 76 * bolt.zoom * (0.7 + 0.3 * flicker), '#93c5fd', flicker * 0.92, true);
      this.drawStarFlare(ctx, bolt.x, bolt.y - 2 * bolt.zoom, 68 * bolt.zoom * flicker, '#c7d2fe', flicker, p * 0.5);

      ctx.restore();
    }
  }

  private drawFireballs(ctx: CanvasRenderingContext2D): void {
    for (const fb of this.fireballs) {
      if (fb.delay > 0) continue;
      const p = clamp(1 - fb.life / fb.max, 0, 1);
      const r = lerp(fb.r0, fb.r1, easeOutCubic(p));
      const a = 1 - easeInQuad(p);
      if (a <= 0.01) continue;
      const cy = fb.y + fb.driftY * p;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      this.drawGlow(ctx, fb.x, cy, r, fb.color, a * 0.92, fb.hotCore);
      if (fb.hotCore && p < 0.45) {
        this.drawGlow(ctx, fb.x, cy, r * 0.52, '#ffffff', (1 - p / 0.45) * 0.78, true);
      }
      ctx.restore();
    }
  }

  private drawStarBursts(ctx: CanvasRenderingContext2D): void {
    for (const sb of this.starbursts) {
      if (sb.delay > 0) continue;
      const p = clamp(1 - sb.life / sb.max, 0, 1);
      const outerR = lerp(sb.r0, sb.r1, easeOutCubic(p));
      const innerR = outerR * (sb.jagged ? 0.36 : 0.24);
      const a = 1 - easeOutCubic(p);
      if (a <= 0.01) continue;

      ctx.save();
      ctx.translate(sb.x, sb.y);
      ctx.rotate(sb.rot + sb.spin * p);
      ctx.globalCompositeOperation = 'lighter';

      this.drawGlow(ctx, 0, 0, outerR * 0.92, sb.color, a * 0.65, true);

      const verts = sb.points * 2;
      ctx.beginPath();
      for (let i = 0; i < verts; i++) {
        const ang = (i / verts) * TWO_PI;
        const jitter = sb.jagged && i % 2 === 0 ? 0.8 + 0.32 * Math.sin(i * 4.3 + sb.rot) : 1;
        const rr = (i % 2 === 0 ? outerR : innerR) * jitter;
        const px = Math.cos(ang) * rr;
        const py = Math.sin(ang) * rr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      ctx.fillStyle = rgba(sb.rgb, a * 0.86);
      ctx.fill();
      ctx.strokeStyle = rgba([255, 255, 255], a * 0.95);
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    }
  }

  private drawParticles(ctx: CanvasRenderingContext2D): void {
    // Pass 1: Non-additive grounded/volumetric particles (smoke, feathers, splinters)
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active || p.delay > 0 || p.additive) continue;
      this.drawSingleParticle(ctx, p);
    }

    // Pass 2: Additive luminous particles (sparks, embers, petals, ring sparks, lightning motes, cross_plus)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (!p.active || p.delay > 0 || !p.additive) continue;
      this.drawSingleParticle(ctx, p);
    }
    ctx.restore();
  }

  private drawSingleParticle(ctx: CanvasRenderingContext2D, p: Particle): void {
    const progress = clamp(1 - p.life / p.max, 0, 1);
    const fade = p.kind === 'smoke'
      ? clamp(progress / 0.16, 0, 1) * (1 - easeInQuad(progress))
      : 1 - easeInQuad(progress);
    if (fade <= 0.01) return;

    const sz = p.size * lerp(1, p.scaleEnd, progress);

    switch (p.kind) {
      case 'spark': {
        const spd = Math.hypot(p.vx, p.vy);
        const len = clamp(spd * 0.048, sz * 1.4, sz * 5.8);
        this.drawGlow(ctx, p.x, p.y, sz * p.glowScale, p.color, fade * 0.64, true);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.strokeStyle = rgba(p.rgb, fade * 0.92);
        ctx.lineWidth = Math.max(1, sz * 0.7);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-len * 0.75, 0);
        ctx.lineTo(len * 0.45, 0);
        ctx.stroke();
        ctx.strokeStyle = rgba([255, 255, 255], fade);
        ctx.lineWidth = Math.max(0.7, sz * 0.32);
        ctx.stroke();
        ctx.restore();
        break;
      }

      case 'ember': {
        const flick = 0.72 + 0.28 * Math.sin(this.time * 22 + p.phase);
        this.drawGlow(ctx, p.x, p.y, sz * p.glowScale, p.color, fade * flick * 0.88, true);
        break;
      }

      case 'smoke': {
        const variant =
          p.rgb[0] > 140 ? 'dust' : p.rgb[0] > 70 ? 'warm' : 'dark';
        const sprite = this.sprites.getSmokeSprite(variant);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = fade * (variant === 'dust' ? 0.56 : 0.68);
        ctx.drawImage(sprite, -sz, -sz, sz * 2, sz * 2);
        ctx.restore();
        break;
      }

      case 'feather': {
        const tumble = Math.cos(p.rot * 1.5 + p.phase);
        const wScale = 0.28 + Math.abs(tumble) * 0.72;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, wScale);
        ctx.globalAlpha = fade * 0.94;

        // Soft curved feather vane
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(-sz * 1.25, 0);
        ctx.quadraticCurveTo(-sz * 0.2, -sz * 0.62, sz * 1.15, -sz * 0.14);
        ctx.quadraticCurveTo(sz * 0.35, sz * 0.52, -sz * 1.25, 0);
        ctx.closePath();
        ctx.fill();

        // Subtle quill spine
        ctx.strokeStyle = 'rgba(255,255,255,0.68)';
        ctx.lineWidth = Math.max(0.6, sz * 0.12);
        ctx.beginPath();
        ctx.moveTo(-sz * 1.35, 0.05 * sz);
        ctx.lineTo(sz * 0.98, -sz * 0.08);
        ctx.stroke();

        ctx.restore();
        break;
      }

      case 'petal': {
        const flutter = 0.32 + Math.abs(Math.sin(p.rot * 1.4 + p.phase)) * 0.68;
        this.drawGlow(ctx, p.x, p.y, sz * 1.9, p.color, fade * 0.35, false);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, flutter);
        ctx.fillStyle = rgba(p.rgb, fade * 0.85);
        ctx.beginPath();
        ctx.moveTo(-sz * 0.8, 0);
        ctx.quadraticCurveTo(0, -sz * 0.92, sz * 0.9, 0);
        ctx.quadraticCurveTo(0, sz * 0.72, -sz * 0.8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        break;
      }

      case 'ring_spark': {
        this.drawGlow(ctx, p.x, p.y, sz * 2.5, p.color, fade * 0.7, true);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = rgba([255, 255, 255], fade * 0.94);
        ctx.beginPath();
        ctx.moveTo(0, -sz * 1.2);
        ctx.lineTo(sz * 0.62, 0);
        ctx.lineTo(0, sz * 1.2);
        ctx.lineTo(-sz * 0.62, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        break;
      }

      case 'wood_splinter': {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = fade;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = '#3b2412';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-sz * 1.1, -sz * 0.28);
        ctx.lineTo(sz * 1.05, -sz * 0.12);
        ctx.lineTo(sz * 0.72, sz * 0.3);
        ctx.lineTo(-sz * 0.95, sz * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        break;
      }

      case 'lightning_mote': {
        const flick = 0.55 + 0.45 * Math.sin(this.time * 40 + p.phase);
        this.drawGlow(ctx, p.x, p.y, sz * 2.6, p.color, fade * flick * 0.85, true);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot + Math.floor(this.time * 24) * 0.8);
        ctx.strokeStyle = rgba([255, 255, 255], fade * flick);
        ctx.lineWidth = Math.max(1, sz * 0.34);
        ctx.beginPath();
        ctx.moveTo(-sz * 1.3, -sz * 0.3);
        ctx.lineTo(-sz * 0.2, sz * 0.4);
        ctx.lineTo(sz * 0.35, -sz * 0.35);
        ctx.lineTo(sz * 1.25, sz * 0.25);
        ctx.stroke();
        ctx.restore();
        break;
      }

      case 'cross_plus': {
        this.drawGlow(ctx, p.x, p.y, sz * 2.5, p.color, fade * 0.65, true);
        ctx.save();
        ctx.translate(p.x, p.y);
        const arm = sz * 0.92;
        const thick = Math.max(1.2, sz * 0.34);
        ctx.fillStyle = rgba(p.rgb, fade * 0.92);
        ctx.fillRect(-thick * 0.5, -arm, thick, arm * 2);
        ctx.fillRect(-arm, -thick * 0.5, arm * 2, thick);
        ctx.fillStyle = rgba([255, 255, 255], fade * 0.92);
        ctx.fillRect(-thick * 0.26, -arm * 0.8, thick * 0.52, arm * 1.6);
        ctx.fillRect(-arm * 0.8, -thick * 0.26, arm * 1.6, thick * 0.52);
        ctx.restore();
        break;
      }
    }
  }

  private drawFloats(ctx: CanvasRenderingContext2D): void {
    if (this.floats.length === 0) return;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const f of this.floats) {
      const p = clamp(1 - f.life / f.max, 0, 1);
      // Crisp pop-in spring scale animation
      const pop =
        p < 0.16
          ? lerp(0.35, 1.24, easeOutBack(p / 0.16))
          : p < 0.28
          ? lerp(1.24, 1.0, (p - 0.16) / 0.12)
          : 1.0;
      const alpha = p > 0.68 ? 1 - (p - 0.68) / 0.32 : 1;
      if (alpha <= 0.01) continue;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.scale(pop, pop);
      ctx.globalAlpha = alpha;

      // Crisp additive glow behind crits / backstabs / explosions / ring-outs
      if (f.glow) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const gw = Math.max(46, f.text.length * f.size * 0.52);
        this.drawGlow(ctx, 0, 0, gw, f.color, 0.42 * alpha, false);
        ctx.restore();
      }

      ctx.font = `900 ${Math.round(f.size)}px Inter, system-ui, sans-serif`;
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;

      // Drop shadow pass
      ctx.fillStyle = 'rgba(8, 6, 14, 0.72)';
      ctx.fillText(f.text, 0, 2.5);

      // Thick dark outline + crisp fill
      ctx.strokeStyle = '#0c0a14';
      ctx.lineWidth = Math.max(4.5, f.size * 0.24);
      ctx.strokeText(f.text, 0, 0);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, 0, 0);

      // Optional subtitle badge pill (e.g. COSTAS!, ALTURA↑, EXPLOSÃO)
      if (f.sub) {
        ctx.font = '800 10.5px Inter, system-ui, sans-serif';
        const padX = 7;
        const badgeH = 16;
        const tw = ctx.measureText(f.sub).width;
        const bw = tw + padX * 2;
        const by = f.size * 0.58;

        drawRoundedRect(ctx, -bw * 0.5, by - badgeH * 0.5, bw, badgeH, 5);
        ctx.fillStyle = 'rgba(12, 10, 20, 0.88)';
        ctx.fill();
        ctx.strokeStyle = rgba(f.rgb, 0.82);
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.fillStyle = '#fef9c3';
        ctx.fillText(f.sub, 0, by + 0.5);
      }

      ctx.restore();
    }

    ctx.restore();
  }
}
