import type { StageTheme } from '../core/types.ts';
import { isLowQuality } from '../platform/quality.ts';

interface CloudLobe {
  ox: number; // normalized offset relative to bank width
  oy: number; // normalized offset relative to bank height
  rx: number; // normalized radius X
  ry: number; // normalized radius Y
  isHighlight: boolean;
}

interface CloudEntity {
  x: number; // normalized viewport space [-0.35..1.35]
  y: number; // normalized viewport space [0..1]
  w: number; // width as fraction of viewport width
  h: number; // height as fraction of viewport height
  speed: number; // horizontal fraction per second
  alpha: number;
  phase: number;
  lobes: CloudLobe[];
}

interface FogBand {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  alpha: number;
  bobAmp: number;
  phase: number;
}

interface GodRay {
  xFrac: number; // top anchor fraction along viewport width (can be negative off-left)
  widthFrac: number;
  angle: number; // radians from vertical (positive tilts down-right)
  baseAlpha: number;
  driftSpeed: number;
  driftAmp: number;
  pulseSpeed: number;
  phase: number;
}

interface BirdEntity {
  x: number; // normalized viewport x
  y: number; // normalized viewport y
  scale: number;
  speed: number;
  flapSpeed: number;
  glideFreq: number;
  phase: number;
  depthAlpha: number;
  bobAmp: number;
}

interface WindStreak {
  x: number; // normalized [-0.3..1.3]
  y: number; // normalized [0..1]
  len: number; // fraction of viewport width
  speed: number; // horizontal fraction per second
  curveAmp: number; // fraction of viewport height
  curveFreq: number;
  thickness: number;
  life: number;
  maxLife: number;
  phase: number;
}

interface AmbientParticle {
  x: number; // normalized [0..1]
  y: number; // normalized [0..1]
  size: number; // px base size
  vx: number; // normalized fraction per second
  vy: number; // normalized fraction per second
  alpha: number;
  phase: number;
  spinSpeed: number;
  kind: 'mote' | 'feather' | 'petal' | 'ember' | 'bokeh';
  tintVariant: number; // 0 | 1 | 2
}

interface WaterfallPuff {
  ox: number; // offset across lip [-0.45..0.45]
  speed: number;
  phase: number;
  sizeMin: number;
  sizeMax: number;
  riseFrac: number;
  driftAmp: number;
  alpha: number;
}

interface WaterfallDrop {
  ox: number;
  speed: number;
  phase: number;
  vx: number;
  dropLen: number;
  size: number;
  glint: boolean;
}

interface ThemeVisualSpec {
  skyWashTop: string;
  skyWashMid: string;
  skyWashBot: string;
  horizonGlow: string;
  horizonY: number;
  horizonSpan: number;
  rimGlowColor: string;
  cloudFarRGB: [number, number, number];
  cloudMidTopRGB: [number, number, number];
  cloudMidBotRGB: [number, number, number];
  fogRGB: [number, number, number];
  rayColorStart: string;
  rayColorMid: string;
  rayColorEnd: string;
  sunBloomInner: string;
  sunBloomMid: string;
  moteRGB: [number, number, number];
  moteAltRGB: [number, number, number];
  featherPrimary: string;
  featherSecondary: string;
  featherQuill: string;
  petalColors: [string, string, string];
  filmicTopLeft: string;
  filmicBotRight: string;
  vignetteColor: string;
  vignetteInner: number;
  vignetteOuter: number;
  birdColor: string;
  waterCausticColor: string;
  waterHighlightColor: string;
  sprayTintRGB: [number, number, number];
}

interface ThemeStamps {
  cloudFar: HTMLCanvasElement;
  cloudMidTop: HTMLCanvasElement;
  cloudMidBot: HTMLCanvasElement;
  fog: HTMLCanvasElement;
  mote: HTMLCanvasElement;
  moteAlt: HTMLCanvasElement;
  bokeh: HTMLCanvasElement;
  spray: HTMLCanvasElement;
  godRay: HTMLCanvasElement;
}

interface CachedGradients {
  w: number;
  h: number;
  theme: StageTheme;
  skyWash: CanvasGradient;
  skyWashPainted: CanvasGradient;
  horizon: CanvasGradient;
  rimGlow: CanvasGradient;
  sunBloom: CanvasGradient;
  filmic: CanvasGradient;
  vignette: CanvasGradient;
}

const THEME_SPECS: Record<StageTheme, ThemeVisualSpec> = {
  morning: {
    skyWashTop: 'rgba(255, 246, 214, 0.08)',
    skyWashMid: 'rgba(214, 234, 255, 0.02)',
    skyWashBot: 'rgba(186, 214, 242, 0.07)',
    horizonGlow: 'rgba(255, 241, 192, 0.24)',
    horizonY: 0.56,
    horizonSpan: 0.34,
    rimGlowColor: 'rgba(255, 238, 178, 0.16)',
    cloudFarRGB: [255, 250, 238],
    cloudMidTopRGB: [255, 248, 226],
    cloudMidBotRGB: [176, 194, 220],
    fogRGB: [248, 246, 236],
    rayColorStart: 'rgba(255, 240, 186, 0.42)',
    rayColorMid: 'rgba(255, 228, 152, 0.14)',
    rayColorEnd: 'rgba(255, 224, 148, 0)',
    sunBloomInner: 'rgba(255, 246, 206, 0.30)',
    sunBloomMid: 'rgba(255, 228, 156, 0.09)',
    moteRGB: [255, 248, 214],
    moteAltRGB: [255, 222, 134],
    featherPrimary: '#fcf7ea',
    featherSecondary: '#f7dfa0',
    featherQuill: 'rgba(168, 144, 102, 0.48)',
    petalColors: ['#fff6d6', '#fae0a2', '#f7f2e6'],
    filmicTopLeft: 'rgba(255, 236, 176, 0.055)',
    filmicBotRight: 'rgba(34, 58, 92, 0.065)',
    vignetteColor: 'rgba(16, 26, 44, 0.28)',
    vignetteInner: 0.34,
    vignetteOuter: 0.78,
    birdColor: 'rgba(54, 70, 96, 0.62)',
    waterCausticColor: 'rgba(202, 250, 255, 0.42)',
    waterHighlightColor: 'rgba(255, 252, 230, 0.66)',
    sprayTintRGB: [244, 252, 255],
  },
  breezy: {
    skyWashTop: 'rgba(72, 114, 162, 0.18)',
    skyWashMid: 'rgba(116, 160, 204, 0.08)',
    skyWashBot: 'rgba(64, 98, 140, 0.16)',
    horizonGlow: 'rgba(168, 216, 244, 0.20)',
    horizonY: 0.58,
    horizonSpan: 0.32,
    rimGlowColor: 'rgba(176, 226, 252, 0.12)',
    cloudFarRGB: [204, 226, 246],
    cloudMidTopRGB: [226, 242, 255],
    cloudMidBotRGB: [92, 122, 160],
    fogRGB: [212, 230, 244],
    rayColorStart: 'rgba(206, 240, 255, 0.38)',
    rayColorMid: 'rgba(144, 210, 244, 0.12)',
    rayColorEnd: 'rgba(128, 198, 236, 0)',
    sunBloomInner: 'rgba(206, 242, 255, 0.22)',
    sunBloomMid: 'rgba(142, 202, 238, 0.07)',
    moteRGB: [222, 244, 255],
    moteAltRGB: [152, 214, 246],
    featherPrimary: '#e6f3fc',
    featherSecondary: '#b9daf0',
    featherQuill: 'rgba(76, 108, 138, 0.45)',
    petalColors: ['#e0f2fe', '#bae6fd', '#cbd5e1'],
    filmicTopLeft: 'rgba(182, 226, 252, 0.045)',
    filmicBotRight: 'rgba(18, 36, 68, 0.11)',
    vignetteColor: 'rgba(12, 22, 42, 0.38)',
    vignetteInner: 0.31,
    vignetteOuter: 0.76,
    birdColor: 'rgba(42, 62, 88, 0.52)',
    waterCausticColor: 'rgba(196, 244, 255, 0.46)',
    waterHighlightColor: 'rgba(232, 250, 255, 0.68)',
    sprayTintRGB: [224, 244, 255],
  },
  sunset: {
    skyWashTop: 'rgba(98, 46, 92, 0.16)',
    skyWashMid: 'rgba(228, 118, 76, 0.11)',
    skyWashBot: 'rgba(74, 34, 72, 0.18)',
    horizonGlow: 'rgba(255, 168, 92, 0.32)',
    horizonY: 0.54,
    horizonSpan: 0.38,
    rimGlowColor: 'rgba(255, 164, 96, 0.24)',
    cloudFarRGB: [255, 198, 164],
    cloudMidTopRGB: [255, 206, 128],
    cloudMidBotRGB: [122, 58, 104],
    fogRGB: [255, 208, 180],
    rayColorStart: 'rgba(255, 192, 104, 0.50)',
    rayColorMid: 'rgba(248, 116, 86, 0.18)',
    rayColorEnd: 'rgba(194, 72, 92, 0)',
    sunBloomInner: 'rgba(255, 194, 102, 0.36)',
    sunBloomMid: 'rgba(244, 112, 76, 0.13)',
    moteRGB: [255, 226, 138],
    moteAltRGB: [255, 146, 82],
    featherPrimary: '#ffe3bc',
    featherSecondary: '#fca88a',
    featherQuill: 'rgba(128, 62, 58, 0.45)',
    petalColors: ['#ffda85', '#ff9f72', '#ffb89e'],
    filmicTopLeft: 'rgba(255, 182, 98, 0.085)',
    filmicBotRight: 'rgba(42, 16, 56, 0.13)',
    vignetteColor: 'rgba(28, 12, 34, 0.42)',
    vignetteInner: 0.30,
    vignetteOuter: 0.75,
    birdColor: 'rgba(72, 32, 58, 0.58)',
    waterCausticColor: 'rgba(255, 222, 178, 0.42)',
    waterHighlightColor: 'rgba(255, 240, 192, 0.70)',
    sprayTintRGB: [255, 232, 214],
  },
  sewer: {
    skyWashTop: 'rgba(12, 26, 32, 0.34)',
    skyWashMid: 'rgba(22, 54, 58, 0.14)',
    skyWashBot: 'rgba(8, 22, 24, 0.42)',
    horizonGlow: 'rgba(72, 148, 134, 0.22)',
    horizonY: 0.62,
    horizonSpan: 0.38,
    rimGlowColor: 'rgba(232, 178, 92, 0.14)',
    cloudFarRGB: [38, 66, 72],
    cloudMidTopRGB: [62, 102, 104],
    cloudMidBotRGB: [18, 36, 40],
    fogRGB: [44, 78, 82],
    rayColorStart: 'rgba(142, 206, 218, 0.28)',
    rayColorMid: 'rgba(92, 168, 172, 0.08)',
    rayColorEnd: 'rgba(42, 94, 98, 0)',
    sunBloomInner: 'rgba(255, 198, 114, 0.18)',
    sunBloomMid: 'rgba(98, 178, 164, 0.07)',
    moteRGB: [176, 242, 198],
    moteAltRGB: [255, 192, 96],
    featherPrimary: '#86efac',
    featherSecondary: '#5eead4',
    featherQuill: 'rgba(20, 48, 44, 0.45)',
    petalColors: ['#86efac', '#5eead4', '#fbbf24'],
    filmicTopLeft: 'rgba(116, 176, 188, 0.05)',
    filmicBotRight: 'rgba(10, 26, 28, 0.22)',
    vignetteColor: 'rgba(6, 14, 18, 0.56)',
    vignetteInner: 0.28,
    vignetteOuter: 0.74,
    birdColor: 'rgba(20, 36, 40, 0)',
    waterCausticColor: 'rgba(110, 231, 183, 0.36)',
    waterHighlightColor: 'rgba(209, 250, 229, 0.55)',
    sprayTintRGB: [168, 224, 216],
  },
};

const TWO_PI = Math.PI * 2;
const SPARKLE_STAMP_SIZE = 32;
const SPRAY_STAMP_SIZE = 96;

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

/** Deterministic pseudo-random in [0, 1) from integer seeds. Zero allocations. */
function seeded01(seed: number): number {
  let n = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b);
  n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function hashCoord(x: number, y: number, salt: number): number {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(salt | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function makeSoftCircleCanvas(size: number, rgb: [number, number, number], coreAlpha: number, midStop: number, midAlpha: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  if (gctx) {
    const r = size * 0.5;
    const g = gctx.createRadialGradient(r, r, size * 0.02, r, r, r);
    g.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${coreAlpha})`);
    g.addColorStop(midStop, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${midAlpha})`);
    g.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, size, size);
  }
  return c;
}

function makeSparkleCanvas(size: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  if (gctx) {
    const mid = size * 0.5;
    const halo = gctx.createRadialGradient(mid, mid, 0, mid, mid, mid * 0.8);
    halo.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    halo.addColorStop(0.28, 'rgba(255, 255, 255, 0.42)');
    halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
    gctx.fillStyle = halo;
    gctx.fillRect(0, 0, size, size);

    gctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    gctx.beginPath();
    const outer = mid * 0.92;
    const inner = mid * 0.14;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? outer : inner;
      const px = mid + Math.cos(ang) * rad;
      const py = mid + Math.sin(ang) * rad;
      if (i === 0) gctx.moveTo(px, py);
      else gctx.lineTo(px, py);
    }
    gctx.closePath();
    gctx.fill();
  }
  return c;
}

function makeGodRayCanvas(
  w: number,
  h: number,
  colorStart: string,
  colorMid: string,
  colorEnd: string
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const gctx = c.getContext('2d');
  if (!gctx) return c;

  const grad = gctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, colorStart);
  grad.addColorStop(0.45, colorMid);
  grad.addColorStop(1, colorEnd);
  gctx.fillStyle = grad;

  // Stack 12 concentric soft-edged cones so lateral borders feather organically (zero hard polygon edges!)
  const layers = 12;
  const cx = w * 0.5;
  for (let i = 0; i < layers; i++) {
    const f = 1 - i / layers;
    const topHalf = w * (0.04 + 0.17 * f);
    const botHalf = w * (0.08 + 0.42 * f);
    gctx.globalAlpha = 0.16 * (0.55 + 0.45 * (1 - f));
    gctx.beginPath();
    gctx.moveTo(cx - topHalf, 0);
    gctx.lineTo(cx + topHalf, 0);
    gctx.lineTo(cx + botHalf, h);
    gctx.lineTo(cx - botHalf, h);
    gctx.closePath();
    gctx.fill();
  }
  gctx.globalAlpha = 1;
  return c;
}

function buildCloudLobes(seed: number, isMid: boolean): CloudLobe[] {
  const lobes: CloudLobe[] = [];
  if (isMid) {
    // Lower atmospheric shadow belly
    lobes.push({ ox: 0.03, oy: 0.16, rx: 0.42, ry: 0.28, isHighlight: false });
    lobes.push({ ox: -0.22 + (seeded01(seed + 1) - 0.5) * 0.06, oy: 0.14, rx: 0.28, ry: 0.23, isHighlight: false });
    lobes.push({ ox: 0.24 + (seeded01(seed + 2) - 0.5) * 0.06, oy: 0.17, rx: 0.26, ry: 0.21, isHighlight: false });
    // Sunlit crown clusters shifted slightly top-left toward the light source
    lobes.push({ ox: -0.10 + (seeded01(seed + 3) - 0.5) * 0.08, oy: -0.09, rx: 0.30, ry: 0.26, isHighlight: true });
    lobes.push({ ox: 0.14 + (seeded01(seed + 4) - 0.5) * 0.08, oy: -0.03, rx: 0.26, ry: 0.22, isHighlight: true });
  } else {
    // Broad stretched far wisps
    lobes.push({ ox: 0, oy: 0, rx: 0.48, ry: 0.26, isHighlight: true });
    lobes.push({ ox: -0.28, oy: 0.04, rx: 0.28, ry: 0.18, isHighlight: true });
    lobes.push({ ox: 0.28, oy: -0.03, rx: 0.30, ry: 0.19, isHighlight: true });
  }
  return lobes;
}

export class AtmosphereEngine {
  private width = 1280;
  private height = 720;
  private lastTheme: StageTheme = 'morning';
  private hasDOM = typeof document !== 'undefined';

  private farClouds: CloudEntity[] = [];
  private midClouds: CloudEntity[] = [];
  private fogBands: FogBand[] = [];
  private godRays: GodRay[] = [];
  private birds: BirdEntity[] = [];
  private windStreaks: WindStreak[] = [];
  private bgParticles: AmbientParticle[] = [];
  private fgParticles: AmbientParticle[] = [];
  private wfPuffs: WaterfallPuff[] = [];
  private wfDrops: WaterfallDrop[] = [];

  // Distant breezy sheet-lightning state
  private lightningCooldown = 4.6;
  private lightningT = -1; // < 0 means idle
  private lightningDur = 0.72;
  private lightningX = 0.35;
  private lightningY = 0.22;
  private lightningIntensity = 0;

  // Reusable zero-GC offscreen stamps & screen-space gradients
  private themeStamps = new Map<StageTheme, ThemeStamps>();
  private sparkleStamp: HTMLCanvasElement | null = null;
  private whiteSprayStamp: HTMLCanvasElement | null = null;
  private cachedGrads: CachedGradients | null = null;
  private lightningGradCache: { w: number; h: number; grad: CanvasGradient } | null = null;

  constructor() {
    this.initPools();
  }

  private initPools(): void {
    // Far slow soft wisps (8)
    for (let i = 0; i < 8; i++) {
      this.farClouds.push({
        x: -0.25 + (i / 8) * 1.48 + (seeded01(i * 11 + 3) - 0.5) * 0.12,
        y: 0.06 + seeded01(i * 17 + 5) * 0.52,
        w: 0.32 + seeded01(i * 23 + 7) * 0.26,
        h: 0.09 + seeded01(i * 29 + 11) * 0.07,
        speed: 0.0045 + seeded01(i * 31 + 13) * 0.0055,
        alpha: 0.14 + seeded01(i * 37 + 17) * 0.12,
        phase: seeded01(i * 41 + 19) * TWO_PI,
        lobes: buildCloudLobes(100 + i * 13, false),
      });
    }

    // Mid sunlit cloud banks (10)
    for (let i = 0; i < 10; i++) {
      const lower = i >= 5;
      this.midClouds.push({
        x: -0.28 + ((i % 5) / 5) * 1.45 + (seeded01(i * 19 + 43) - 0.5) * 0.14,
        y: lower ? 0.62 + seeded01(i * 23 + 47) * 0.28 : 0.14 + seeded01(i * 29 + 53) * 0.34,
        w: lower ? 0.30 + seeded01(i * 31 + 59) * 0.22 : 0.22 + seeded01(i * 37 + 61) * 0.18,
        h: lower ? 0.16 + seeded01(i * 41 + 67) * 0.10 : 0.11 + seeded01(i * 43 + 71) * 0.08,
        speed: 0.009 + seeded01(i * 47 + 73) * 0.011,
        alpha: lower ? 0.26 + seeded01(i * 53 + 79) * 0.14 : 0.20 + seeded01(i * 59 + 83) * 0.12,
        phase: seeded01(i * 61 + 89) * TWO_PI,
        lobes: buildCloudLobes(300 + i * 17, true),
      });
    }

    // Low abyssal fog cushions (9)
    for (let i = 0; i < 9; i++) {
      this.fogBands.push({
        x: -0.2 + (i / 9) * 1.35 + (seeded01(i * 13 + 97) - 0.5) * 0.12,
        y: 0.78 + seeded01(i * 19 + 101) * 0.24,
        w: 0.36 + seeded01(i * 23 + 103) * 0.26,
        h: 0.14 + seeded01(i * 29 + 107) * 0.10,
        speed: 0.011 + seeded01(i * 31 + 109) * 0.012,
        alpha: 0.18 + seeded01(i * 37 + 113) * 0.14,
        bobAmp: 0.006 + seeded01(i * 41 + 127) * 0.008,
        phase: seeded01(i * 43 + 131) * TWO_PI,
      });
    }

    // Volumetric diagonal god rays from top-left (5)
    const rayDefs: Array<[number, number, number, number, number]> = [
      [-0.08, 0.16, 0.56, 0.16, 0.0],
      [0.08, 0.11, 0.58, 0.22, 1.3],
      [0.24, 0.20, 0.54, 0.15, 2.7],
      [0.42, 0.09, 0.60, 0.18, 4.0],
      [0.57, 0.13, 0.57, 0.11, 5.2],
    ];
    for (let i = 0; i < rayDefs.length; i++) {
      const [xFrac, widthFrac, angle, baseAlpha, phase] = rayDefs[i];
      this.godRays.push({
        xFrac,
        widthFrac,
        angle,
        baseAlpha,
        driftSpeed: 0.14 + i * 0.035,
        driftAmp: 0.016 + (i % 3) * 0.008,
        pulseSpeed: 0.38 + i * 0.09,
        phase,
      });
    }

    // Distant gliding birds for morning theme (7)
    for (let i = 0; i < 7; i++) {
      const clusterOffset = i < 4 ? 0 : 0.42;
      this.birds.push({
        x: ((0.18 + clusterOffset + (i % 4) * 0.042) % 1.05),
        y: (i < 4 ? 0.16 : 0.27) + (seeded01(i * 17 + 211) - 0.5) * 0.08,
        scale: 0.65 + seeded01(i * 23 + 223) * 0.55,
        speed: 0.016 + seeded01(i * 29 + 227) * 0.011,
        flapSpeed: 3.1 + seeded01(i * 31 + 229) * 1.1,
        glideFreq: 0.35 + seeded01(i * 37 + 233) * 0.22,
        phase: seeded01(i * 41 + 239) * TWO_PI,
        depthAlpha: 0.42 + seeded01(i * 43 + 241) * 0.35,
        bobAmp: 0.004 + seeded01(i * 47 + 251) * 0.004,
      });
    }

    // Cool swirling wind streaks for breezy theme (16)
    for (let i = 0; i < 16; i++) {
      const maxLife = 2.4 + seeded01(i * 19 + 307) * 2.2;
      this.windStreaks.push({
        x: seeded01(i * 23 + 311) * 1.3 - 0.2,
        y: 0.06 + seeded01(i * 29 + 313) * 0.86,
        len: 0.11 + seeded01(i * 31 + 317) * 0.14,
        speed: 0.16 + seeded01(i * 37 + 331) * 0.18,
        curveAmp: 0.008 + seeded01(i * 41 + 337) * 0.018,
        curveFreq: 1.4 + seeded01(i * 43 + 347) * 1.4,
        thickness: 0.9 + seeded01(i * 47 + 349) * 1.3,
        life: seeded01(i * 53 + 353) * maxLife,
        maxLife,
        phase: seeded01(i * 59 + 359) * TWO_PI,
      });
    }

    // Crisp background ambient motes / embers / specks (42)
    for (let i = 0; i < 42; i++) {
      const isTinyEmber = i % 5 === 0;
      this.bgParticles.push({
        x: seeded01(i * 11 + 401),
        y: seeded01(i * 13 + 409),
        size: isTinyEmber ? 2.4 + seeded01(i * 17 + 419) * 1.8 : 1.0 + seeded01(i * 19 + 421) * 1.8,
        vx: 0.004 + seeded01(i * 23 + 431) * 0.012,
        vy: -0.005 - seeded01(i * 29 + 433) * 0.012,
        alpha: 0.22 + seeded01(i * 31 + 439) * 0.44,
        phase: seeded01(i * 37 + 443) * TWO_PI,
        spinSpeed: 0.6 + seeded01(i * 41 + 449) * 1.1,
        kind: isTinyEmber ? 'ember' : 'mote',
        tintVariant: i % 3,
      });
    }

    // Foreground depth-of-field larger soft particles: feathers, petals, bokeh (16)
    for (let i = 0; i < 16; i++) {
      const kind: AmbientParticle['kind'] = i < 7 ? 'feather' : i < 12 ? 'petal' : 'bokeh';
      this.fgParticles.push({
        x: seeded01(i * 17 + 503),
        y: seeded01(i * 19 + 509),
        size:
          kind === 'bokeh'
            ? 14 + seeded01(i * 23 + 521) * 16
            : kind === 'feather'
            ? 9 + seeded01(i * 29 + 523) * 7
            : 6 + seeded01(i * 31 + 541) * 5,
        vx: kind === 'bokeh' ? 0.016 + seeded01(i * 37 + 547) * 0.018 : 0.018 + seeded01(i * 37 + 547) * 0.024,
        vy: kind === 'feather' ? 0.014 + seeded01(i * 41 + 557) * 0.014 : -0.009 - seeded01(i * 41 + 557) * 0.016,
        alpha: kind === 'bokeh' ? 0.14 + seeded01(i * 43 + 563) * 0.12 : 0.42 + seeded01(i * 43 + 563) * 0.30,
        phase: seeded01(i * 47 + 569) * TWO_PI,
        spinSpeed: 0.9 + seeded01(i * 53 + 571) * 1.2,
        kind,
        tintVariant: i % 3,
      });
    }

    // Waterfall spray puff pool (10)
    for (let i = 0; i < 10; i++) {
      this.wfPuffs.push({
        ox: (seeded01(i * 13 + 601) - 0.5) * 0.92,
        speed: 0.42 + seeded01(i * 17 + 607) * 0.34,
        phase: i / 10 + seeded01(i * 19 + 613) * 0.08,
        sizeMin: 0.24 + seeded01(i * 23 + 617) * 0.16,
        sizeMax: 0.58 + seeded01(i * 29 + 619) * 0.28,
        riseFrac: 0.18 + seeded01(i * 31 + 631) * 0.32,
        driftAmp: 0.08 + seeded01(i * 37 + 641) * 0.12,
        alpha: 0.28 + seeded01(i * 41 + 643) * 0.22,
      });
    }

    // Waterfall droplet pool (18)
    for (let i = 0; i < 18; i++) {
      this.wfDrops.push({
        ox: (seeded01(i * 11 + 701) - 0.5) * 0.88,
        speed: 0.85 + seeded01(i * 13 + 709) * 0.72,
        phase: seeded01(i * 17 + 719),
        vx: (seeded01(i * 19 + 727) - 0.5) * 0.34,
        dropLen: 0.55 + seeded01(i * 23 + 733) * 0.78,
        size: 1.4 + seeded01(i * 29 + 739) * 2.2,
        glint: i % 4 === 0,
      });
    }
  }

  private ensureStamps(theme: StageTheme): ThemeStamps | null {
    if (!this.hasDOM) return null;
    if (!this.sparkleStamp) {
      this.sparkleStamp = makeSparkleCanvas(SPARKLE_STAMP_SIZE);
    }
    if (!this.whiteSprayStamp) {
      this.whiteSprayStamp = makeSoftCircleCanvas(SPRAY_STAMP_SIZE, [246, 252, 255], 0.78, 0.45, 0.26);
    }
    let st = this.themeStamps.get(theme);
    if (!st) {
      const spec = THEME_SPECS[theme];
      st = {
        cloudFar: makeSoftCircleCanvas(128, spec.cloudFarRGB, 0.58, 0.46, 0.24),
        cloudMidTop: makeSoftCircleCanvas(128, spec.cloudMidTopRGB, 0.72, 0.50, 0.28),
        cloudMidBot: makeSoftCircleCanvas(128, spec.cloudMidBotRGB, 0.54, 0.52, 0.20),
        fog: makeSoftCircleCanvas(128, spec.fogRGB, 0.56, 0.54, 0.20),
        mote: makeSoftCircleCanvas(48, spec.moteRGB, 0.96, 0.34, 0.36),
        moteAlt: makeSoftCircleCanvas(48, spec.moteAltRGB, 0.92, 0.36, 0.32),
        bokeh: makeSoftCircleCanvas(64, spec.moteRGB, 0.48, 0.68, 0.26),
        spray: makeSoftCircleCanvas(SPRAY_STAMP_SIZE, spec.sprayTintRGB, 0.78, 0.48, 0.26),
        godRay: makeGodRayCanvas(160, 256, spec.rayColorStart, spec.rayColorMid, spec.rayColorEnd),
      };
      this.themeStamps.set(theme, st);
    }
    return st;
  }

  private ensureGradients(ctx: CanvasRenderingContext2D, w: number, h: number, theme: StageTheme): CachedGradients {
    if (this.cachedGrads && this.cachedGrads.w === w && this.cachedGrads.h === h && this.cachedGrads.theme === theme) {
      return this.cachedGrads;
    }
    const spec = THEME_SPECS[theme];

    const skyWash = ctx.createLinearGradient(0, 0, 0, h);
    skyWash.addColorStop(0, spec.skyWashTop);
    skyWash.addColorStop(0.5, spec.skyWashMid);
    skyWash.addColorStop(1, spec.skyWashBot);

    const skyWashPainted = ctx.createLinearGradient(0, 0, w, h);
    skyWashPainted.addColorStop(0, spec.rimGlowColor.replace(/[\d.]+\)$/, '0.07)'));
    skyWashPainted.addColorStop(0.55, 'rgba(0,0,0,0)');
    skyWashPainted.addColorStop(1, spec.skyWashBot.replace(/[\d.]+\)$/, '0.05)'));

    const hy = h * spec.horizonY;
    const hSpan = h * spec.horizonSpan;
    const horizon = ctx.createLinearGradient(0, hy - hSpan, 0, hy + hSpan);
    horizon.addColorStop(0, 'rgba(0,0,0,0)');
    horizon.addColorStop(0.5, spec.horizonGlow);
    horizon.addColorStop(1, 'rgba(0,0,0,0)');

    const rimGlow = ctx.createRadialGradient(-w * 0.04, h * 0.42, w * 0.02, -w * 0.04, h * 0.42, w * 0.56);
    rimGlow.addColorStop(0, spec.rimGlowColor);
    rimGlow.addColorStop(0.55, spec.rimGlowColor.replace(/[\d.]+\)$/, '0.05)'));
    rimGlow.addColorStop(1, 'rgba(0,0,0,0)');

    const sunBloom = ctx.createRadialGradient(w * 0.04, h * 0.02, 8, w * 0.04, h * 0.02, Math.max(w, h) * 0.62);
    sunBloom.addColorStop(0, spec.sunBloomInner);
    sunBloom.addColorStop(0.38, spec.sunBloomMid);
    sunBloom.addColorStop(1, 'rgba(0,0,0,0)');

    const filmic = ctx.createLinearGradient(0, 0, w, h);
    filmic.addColorStop(0, spec.filmicTopLeft);
    filmic.addColorStop(0.48, 'rgba(0,0,0,0)');
    filmic.addColorStop(1, spec.filmicBotRight);

    const vignette = ctx.createRadialGradient(
      w * 0.5,
      h * 0.47,
      Math.max(w, h) * spec.vignetteInner,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * spec.vignetteOuter
    );
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, spec.vignetteColor);

    this.cachedGrads = {
      w,
      h,
      theme,
      skyWash,
      skyWashPainted,
      horizon,
      rimGlow,
      sunBloom,
      filmic,
      vignette,
    };
    return this.cachedGrads;
  }

  resize(w: number, h: number): void {
    const nw = Math.max(1, w);
    const nh = Math.max(1, h);
    if (nw !== this.width || nh !== this.height) {
      this.width = nw;
      this.height = nh;
      this.cachedGrads = null;
      this.lightningGradCache = null;
    }
  }

  update(dt: number, _time: number, theme: StageTheme): void {
    const safeDt = clamp(dt, 0, 0.1);
    if (theme !== this.lastTheme) {
      this.lastTheme = theme;
      this.lightningT = -1;
      this.lightningIntensity = 0;
      this.lightningCooldown = 4.6;
    }

    // Wind speed factor per theme (breezy rushes noticeably faster!)
    const windMul = theme === 'breezy' ? 2.1 : theme === 'sunset' ? 0.92 : 1.0;

    // 1. Far parallax cloud wisps
    for (let i = 0; i < this.farClouds.length; i++) {
      const c = this.farClouds[i];
      c.x += c.speed * windMul * safeDt;
      if (c.x - c.w * 0.6 > 1.25) {
        c.x = -0.25 - c.w * 0.6;
      }
    }

    // 2. Mid sunlit cloud banks
    for (let i = 0; i < this.midClouds.length; i++) {
      const c = this.midClouds[i];
      c.x += c.speed * windMul * safeDt;
      if (c.x - c.w * 0.6 > 1.25) {
        c.x = -0.25 - c.w * 0.6;
      }
    }

    // 3. Low abyssal fog cushions
    for (let i = 0; i < this.fogBands.length; i++) {
      const f = this.fogBands[i];
      f.x += f.speed * windMul * safeDt;
      if (f.x - f.w * 0.6 > 1.22) {
        f.x = -0.22 - f.w * 0.6;
      }
    }

    // 4. Morning gliding silhouette birds
    if (theme === 'morning') {
      for (let i = 0; i < this.birds.length; i++) {
        const b = this.birds[i];
        b.x += b.speed * safeDt;
        if (b.x > 1.12) {
          b.x = -0.10 - (i % 3) * 0.035;
        }
      }
    }

    // 5. Breezy wind streaks & subtle sheet lightning
    if (theme === 'breezy') {
      for (let i = 0; i < this.windStreaks.length; i++) {
        const ws = this.windStreaks[i];
        ws.x += ws.speed * safeDt;
        ws.life += safeDt;
        if (ws.life >= ws.maxLife || ws.x - ws.len > 1.2) {
          ws.life = 0;
          ws.x = -ws.len - 0.08;
          ws.y = 0.06 + seeded01((i * 37 + Math.floor(_time * 10)) | 0) * 0.86;
        }
      }

      if (this.lightningT >= 0) {
        this.lightningT += safeDt;
        if (this.lightningT >= this.lightningDur) {
          this.lightningT = -1;
          this.lightningIntensity = 0;
          this.lightningCooldown = 7.5 + Math.random() * 6.0;
        } else {
          // Soft double-pulse sheet lightning behind clouds (never jarring, max 0.26)
          const p = this.lightningT / this.lightningDur;
          const pulse1 = Math.exp(-Math.pow((p - 0.14) / 0.10, 2));
          const pulse2 = 0.56 * Math.exp(-Math.pow((p - 0.42) / 0.14, 2));
          this.lightningIntensity = Math.min(1, pulse1 + pulse2);
        }
      } else {
        this.lightningCooldown -= safeDt;
        if (this.lightningCooldown <= 0) {
          this.lightningT = 0;
          this.lightningX = 0.18 + Math.random() * 0.64;
          this.lightningY = 0.08 + Math.random() * 0.28;
        }
      }
    } else {
      this.lightningIntensity = 0;
    }

    // 6. Background crisp particles
    for (let i = 0; i < this.bgParticles.length; i++) {
      const p = this.bgParticles[i];
      if (theme === 'sunset') {
        // Thermal updraft rising golden embers & dusk motes
        p.x += (p.vx * 0.55 + Math.sin(_time * 0.9 + p.phase) * 0.008) * safeDt;
        p.y += (p.vy * 1.45 - 0.008) * safeDt;
      } else if (theme === 'breezy') {
        // Brisk crosswind specks
        p.x += p.vx * 3.1 * safeDt;
        p.y += (p.vy * 0.35 + Math.sin(_time * 2.2 + p.phase) * 0.008) * safeDt;
      } else {
        // Gentle rising morning sun motes
        p.x += (p.vx * 0.8 + Math.sin(_time * 0.7 + p.phase) * 0.005) * safeDt;
        p.y += p.vy * 0.65 * safeDt;
      }
      if (p.x > 1.05) p.x = -0.05;
      else if (p.x < -0.05) p.x = 1.05;
      if (p.y > 1.05) p.y = -0.05;
      else if (p.y < -0.05) p.y = 1.05;
    }

    // 7. Foreground depth-of-field particles
    for (let i = 0; i < this.fgParticles.length; i++) {
      const p = this.fgParticles[i];
      if (theme === 'sunset') {
        // Glowing sun-petals & bokeh embers rising lazily
        p.x += (p.vx * 0.55 + Math.sin(_time * 1.15 + p.phase) * 0.012) * safeDt;
        p.y += (p.kind === 'feather' ? -0.018 : -0.022) * safeDt;
      } else if (theme === 'breezy') {
        // Wind-carried pale feathers & fast mist bokeh
        p.x += p.vx * 2.8 * safeDt;
        p.y += (Math.sin(_time * 2.3 + p.phase) * 0.018 + 0.008) * safeDt;
      } else {
        // Floating sunlit feathers drifting gently diagonally down
        p.x += (p.vx * 0.85 + Math.sin(_time * 1.45 + p.phase) * 0.014) * safeDt;
        p.y += (p.kind === 'bokeh' ? -0.008 : 0.016) * safeDt;
      }
      if (p.x > 1.08) p.x = -0.08;
      else if (p.x < -0.08) p.x = 1.08;
      if (p.y > 1.08) p.y = -0.08;
      else if (p.y < -0.08) p.y = 1.08;
    }
  }

  drawBehindBoard(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    time: number,
    theme: StageTheme,
    panX: number,
    panY: number,
    isPainted: boolean
  ): void {
    this.resize(w, h);
    this.lastTheme = theme;
    const spec = THEME_SPECS[theme];
    const grads = this.ensureGradients(ctx, w, h, theme);
    const stamps = this.ensureStamps(theme);
    const paintedDim = isPainted ? 0.36 : 1.0;

    ctx.save();

    // 1. Subtle atmospheric sky wash & twilight horizon sheen
    ctx.fillStyle = isPainted ? grads.skyWashPainted : grads.skyWash;
    ctx.fillRect(0, 0, w, h);

    if (theme === 'sunset' || !isPainted) {
      ctx.globalAlpha = isPainted ? 0.42 : 1.0;
      ctx.fillStyle = grads.horizon;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }

    // 2. Breezy distant sheet-lightning pocket behind clouds (very atmospheric, capped softly)
    if (theme === 'breezy' && this.lightningIntensity > 0.005) {
      const lx = this.lightningX * w + panX * 0.05;
      const ly = this.lightningY * h + panY * 0.04;
      const lr = Math.max(w, h) * 0.42;
      if (!this.lightningGradCache || this.lightningGradCache.w !== w || this.lightningGradCache.h !== h) {
        const lg = ctx.createRadialGradient(0, 0, lr * 0.04, 0, 0, lr);
        lg.addColorStop(0, 'rgba(220, 242, 255, 0.92)');
        lg.addColorStop(0.36, 'rgba(154, 206, 248, 0.42)');
        lg.addColorStop(1, 'rgba(110, 168, 224, 0)');
        this.lightningGradCache = { w, h, grad: lg };
      }
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = this.lightningIntensity * (isPainted ? 0.16 : 0.25);
      ctx.translate(lx, ly);
      ctx.scale(1.35, 0.85);
      ctx.fillStyle = this.lightningGradCache.grad;
      ctx.beginPath();
      ctx.arc(0, 0, lr, 0, TWO_PI);
      ctx.fill();
      ctx.restore();
    }

    // 3. Far slow soft parallax wisps
    if (stamps) {
      const farPx = panX * 0.05;
      const farPy = panY * 0.04;
      for (let i = 0; i < this.farClouds.length; i++) {
        const c = this.farClouds[i];
        const cx = c.x * w + farPx;
        const cy = c.y * h + farPy + Math.sin(time * 0.25 + c.phase) * h * 0.006;
        const cw = c.w * w;
        const ch = c.h * h;
        ctx.globalAlpha = c.alpha * (isPainted ? 0.42 : 1.0);
        for (let j = 0; j < c.lobes.length; j++) {
          const l = c.lobes[j];
          const dw = l.rx * 2 * cw;
          const dh = l.ry * 2 * ch;
          ctx.drawImage(stamps.cloudFar, cx + l.ox * cw - dw * 0.5, cy + l.oy * ch - dh * 0.5, dw, dh);
        }
      }
    }

    // 4. Morning distant gliding silhouette birds way off in the sky
    if (theme === 'morning') {
      const birdPx = panX * 0.07;
      const birdPy = panY * 0.05;
      ctx.save();
      ctx.strokeStyle = spec.birdColor;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < this.birds.length; i++) {
        const b = this.birds[i];
        // Intermittent soaring/gliding cycle (flaps softly, then holds wings aloft)
        const glideCycle = Math.sin(time * b.glideFreq + b.phase);
        const flapAmp = glideCycle > 0.15 ? 0.18 : 1.0;
        const flap = Math.sin(time * b.flapSpeed + b.phase) * flapAmp;
        const bx = b.x * w + birdPx;
        const by = b.y * h + birdPy + Math.sin(time * 0.7 + b.phase) * h * b.bobAmp;
        const sz = (5.8 + b.scale * 4.5) * (Math.min(w, h) / 720);
        ctx.globalAlpha = b.depthAlpha * (isPainted ? 0.78 : 0.92);
        ctx.lineWidth = Math.max(1.0, sz * 0.16);
        this.traceBirdWings(ctx, bx, by, sz, flap);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 5. Mid sunlit cloud banks (cool/warm underside + bright top-left crown!)
    if (stamps) {
      const midPx = panX * 0.13;
      const midPy = panY * 0.10;
      const flashBoost = theme === 'breezy' ? this.lightningIntensity * 0.14 : 0;
      for (let i = 0; i < this.midClouds.length; i++) {
        const c = this.midClouds[i];
        const cx = c.x * w + midPx;
        const cy = c.y * h + midPy + Math.sin(time * 0.34 + c.phase) * h * 0.008;
        const cw = c.w * w;
        const ch = c.h * h;
        const baseA = clamp(c.alpha * paintedDim + flashBoost * (1 - c.y), 0, 0.8);
        // Subtle vertical shadow-to-sunlight lobe order
        for (let j = 0; j < c.lobes.length; j++) {
          const l = c.lobes[j];
          const dw = l.rx * 2 * cw;
          const dh = l.ry * 2 * ch;
          ctx.globalAlpha = l.isHighlight ? baseA : baseA * 0.78;
          ctx.drawImage(
            l.isHighlight ? stamps.cloudMidTop : stamps.cloudMidBot,
            cx + l.ox * cw - dw * 0.5,
            cy + l.oy * ch - dh * 0.5,
            dw,
            dh
          );
        }
      }
    }

    // 6. Low abyssal fog cushion drifting slowly beneath the floating island
    if (stamps) {
      const fogPx = panX * 0.18;
      const fogPy = panY * 0.14;
      for (let i = 0; i < this.fogBands.length; i++) {
        const f = this.fogBands[i];
        const fx = f.x * w + fogPx;
        const fy = f.y * h + fogPy + Math.sin(time * 0.42 + f.phase) * h * f.bobAmp;
        const fw = f.w * w;
        const fh = f.h * h;
        ctx.globalAlpha = f.alpha * (isPainted ? 0.52 : 1.0);
        ctx.drawImage(stamps.fog, fx - fw * 0.5, fy - fh * 0.5, fw, fh);
      }
    }

    // 7. Crisp background ambient particles (behind diorama for true HD-2D Z-depth!)
    if (stamps) {
      const bgPx = panX * 0.10;
      const bgPy = panY * 0.08;
      ctx.globalCompositeOperation = theme === 'sunset' ? 'screen' : 'source-over';
      for (let i = 0; i < this.bgParticles.length; i++) {
        const p = this.bgParticles[i];
        const px = p.x * w + bgPx;
        const py = p.y * h + bgPy;
        const twinkle = 0.62 + 0.38 * Math.sin(time * (theme === 'sunset' ? 2.6 : 1.9) + p.phase);
        const alpha = p.alpha * twinkle * (theme === 'breezy' ? 0.72 : 1.0);
        const d = (theme === 'sunset' && p.kind === 'ember' ? p.size * 5.2 : p.size * 4.0);
        ctx.globalAlpha = alpha;
        const img = p.tintVariant === 0 ? stamps.moteAlt : stamps.mote;
        ctx.drawImage(img, px - d * 0.5, py - d * 0.5, d, d);
      }
    }

    // 8. Sunset warm atmospheric rim glow creeping behind the island's sunward flank
    if (theme === 'sunset' && !isLowQuality()) {
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = isPainted ? 0.55 : 0.85;
      ctx.fillStyle = grads.rimGlow;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.restore();
  }

  drawInFrontOfBoard(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    time: number,
    theme: StageTheme
  ): void {
    this.resize(w, h);
    this.lastTheme = theme;
    const spec = THEME_SPECS[theme];
    const grads = this.ensureGradients(ctx, w, h, theme);
    const stamps = this.ensureStamps(theme);

    ctx.save();

    // 1. Top-left radiant sun bloom + animated volumetric god rays (screen blend)
    ctx.save();
    if (!isLowQuality()) {
      ctx.globalCompositeOperation = 'screen';
      const bloomPulse = 0.90 + Math.sin(time * 0.55) * 0.10;
      ctx.globalAlpha = bloomPulse;
      ctx.fillStyle = grads.sunBloom;
      ctx.fillRect(0, 0, w, h);
    }

    if (stamps && !isLowQuality()) {
      const rayLen = Math.hypot(w, h) * 1.18;
      const themeRayGain = theme === 'sunset' ? 1.55 : theme === 'breezy' ? 1.15 : 1.32;
      const breezyFlashBoost = theme === 'breezy' ? this.lightningIntensity * 0.34 : 0;

      for (let i = 0; i < this.godRays.length; i++) {
        const r = this.godRays[i];
        const sway = Math.sin(time * r.driftSpeed + r.phase) * r.driftAmp;
        const pulse = 0.65 + 0.35 * Math.sin(time * r.pulseSpeed + r.phase);
        const ax = (r.xFrac + sway) * w;
        const ay = -h * 0.14;
        const coneW = r.widthFrac * w * 2.55;

        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(-r.angle + sway * 0.15);
        ctx.globalAlpha = clamp((r.baseAlpha * pulse * themeRayGain) + breezyFlashBoost, 0, 0.58);
        ctx.drawImage(stamps.godRay, -coneW * 0.5, 0, coneW, rayLen);
        ctx.restore();
      }
    }
    ctx.restore();

    // 2. Theme-specific foreground atmospheric spectacle
    if (theme === 'breezy') {
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 0; i < this.windStreaks.length; i++) {
        const ws = this.windStreaks[i];
        const lifeT = ws.life / ws.maxLife;
        const env = Math.sin(clamp(lifeT, 0, 1) * Math.PI);
        if (env <= 0.02) continue;

        const x0 = ws.x * w;
        const x1 = x0 + ws.len * w;
        const ym = ws.y * h + Math.sin(time * 1.2 + ws.phase) * h * 0.014;
        const amp = ws.curveAmp * h;
        const s0 = Math.sin(time * ws.curveFreq + ws.phase) * amp;
        const s1 = Math.cos(time * ws.curveFreq * 0.8 + ws.phase) * amp;
        const slant = -ws.len * h * 0.08;

        ctx.strokeStyle = i % 3 === 0 ? 'rgba(226, 246, 255, 0.9)' : 'rgba(182, 224, 248, 0.82)';
        ctx.lineWidth = ws.thickness;
        ctx.globalAlpha = env * (i % 4 === 0 ? 0.24 : 0.14);
        ctx.beginPath();
        ctx.moveTo(x0, ym);
        ctx.bezierCurveTo(
          x0 + (x1 - x0) * 0.34,
          ym + s0 + slant * 0.3,
          x0 + (x1 - x0) * 0.68,
          ym - s1 + slant * 0.7,
          x1,
          ym + slant
        );
        ctx.stroke();
      }
      ctx.restore();
    } else if (theme === 'sunset') {
      // Subtle twilight warm rim bloom grazing left frame edge
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.28 + Math.sin(time * 0.6) * 0.05;
      ctx.fillStyle = grads.rimGlow;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 3. Foreground depth-of-field larger soft particles (feathers, sun-petals, bokeh orbs)
    for (let i = 0; i < this.fgParticles.length; i++) {
      const p = this.fgParticles[i];
      const px = p.x * w;
      const py = p.y * h;
      const pulse = 0.78 + 0.22 * Math.sin(time * 1.8 + p.phase);

      if (p.kind === 'bokeh') {
        if (stamps) {
          ctx.save();
          if (!isLowQuality()) ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = p.alpha * pulse * (theme === 'sunset' ? 1.15 : 0.85);
          const d = p.size * (theme === 'sunset' ? 2.5 : 2.1);
          ctx.drawImage(stamps.bokeh, px - d * 0.5, py - d * 0.5, d, d);
          ctx.restore();
        }
      } else if (p.kind === 'feather') {
        // Morning: prominent white/gold drifting feathers; Breezy: cool windswept feathers; Sunset: warm sun-petals
        if (theme === 'sunset') {
          this.drawSunPetal(ctx, px, py, p.size * 0.85, time * p.spinSpeed + p.phase, spec.petalColors[p.tintVariant], p.alpha * pulse, stamps);
        } else {
          const rot = Math.sin(time * p.spinSpeed + p.phase) * 0.68 + (theme === 'breezy' ? -0.18 : 0.34);
          const fCol = p.tintVariant === 1 ? spec.featherSecondary : spec.featherPrimary;
          ctx.save();
          ctx.globalAlpha = p.alpha * pulse * (theme === 'breezy' ? 0.78 : 1.0);
          ctx.translate(px, py);
          ctx.rotate(rot);
          this.traceFeather(ctx, p.size, fCol, spec.featherQuill);
          ctx.restore();
        }
      } else {
        // 'petal' slot: golden embers/sun-petals in sunset, delicate sunlit flecks/petals in morning & breezy
        if (theme === 'sunset') {
          this.drawSunPetal(ctx, px, py, p.size, time * p.spinSpeed * 1.2 + p.phase, spec.petalColors[p.tintVariant], p.alpha * pulse, stamps);
        } else if (theme === 'morning' && stamps) {
          ctx.save();
          if (!isLowQuality()) ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = p.alpha * pulse * 0.78;
          const d = p.size * 2.2;
          ctx.drawImage(p.tintVariant === 0 ? stamps.moteAlt : stamps.mote, px - d * 0.5, py - d * 0.5, d, d);
          ctx.restore();
        } else if (theme === 'breezy' && stamps) {
          ctx.save();
          if (!isLowQuality()) ctx.globalCompositeOperation = 'screen';
          ctx.globalAlpha = p.alpha * pulse * 0.52;
          const d = p.size * 2.0;
          ctx.drawImage(stamps.bokeh, px - d * 0.5, py - d * 0.5, d, d);
          ctx.restore();
        }
      }
    }

    // 4. Subtle warm/cool filmic color wash tuned per theme so sprites POP
    ctx.fillStyle = grads.filmic;
    ctx.fillRect(0, 0, w, h);

    // 5. Soft edge vignette framing the diorama
    ctx.fillStyle = grads.vignette;
    ctx.fillRect(0, 0, w, h);

    ctx.restore();
  }

  drawWaterShimmer(
    ctx: CanvasRenderingContext2D,
    sx: number,
    sy: number,
    tw: number,
    th: number,
    time: number,
    x: number,
    y: number
  ): void {
    const hw = tw * 0.5;
    const hh = th * 0.5;
    const spec = THEME_SPECS[this.lastTheme];
    this.ensureStamps(this.lastTheme);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sx, sy - hh);
    ctx.lineTo(sx + hw, sy);
    ctx.lineTo(sx, sy + hh);
    ctx.lineTo(sx - hw, sy);
    ctx.closePath();
    ctx.clip();

    // 1. Breathing translucent surface sheen (phase-staggered per tile)
    const sheen = 0.12 + Math.sin(time * 2.3 + x * 1.15 + y * 0.92) * 0.06;
    ctx.fillStyle = this.lastTheme === 'sunset'
      ? `rgba(255, 224, 184, ${sheen * 0.85})`
      : `rgba(176, 240, 250, ${sheen})`;
    ctx.fill();

    // 2. Animated diagonal caustic ripple ribbons
    ctx.strokeStyle = spec.waterCausticColor;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const flow = ((time * (0.28 + i * 0.07) + x * 0.31 + y * 0.19 + i * 0.34) % 1);
      const offsetY = (flow - 0.5) * th * 1.05;
      const wave = Math.sin(time * 2.6 + x * 1.7 + y * 1.3 + i * 2.1) * hh * 0.18;
      const ribbonAlpha = Math.sin(flow * Math.PI) * 0.72;
      ctx.globalAlpha = ribbonAlpha;
      ctx.lineWidth = Math.max(1.0, th * (0.048 + (i === 1 ? 0.022 : 0)));
      ctx.beginPath();
      ctx.moveTo(sx - hw * 0.85, sy + offsetY + wave);
      ctx.quadraticCurveTo(
        sx,
        sy + offsetY - wave * 1.35,
        sx + hw * 0.85,
        sy + offsetY + wave * 0.45
      );
      ctx.stroke();
    }

    // 3. Soft sun-kissed NW rim highlight
    ctx.globalAlpha = 0.45;
    ctx.strokeStyle = spec.waterHighlightColor;
    ctx.lineWidth = Math.max(1.0, th * 0.04);
    ctx.beginPath();
    ctx.moveTo(sx - hw * 0.86, sy - hh * 0.06);
    ctx.lineTo(sx, sy - hh * 0.90);
    ctx.stroke();

    // 4. Twinkling sunlit specular sparkles (pre-baked 4-point star stamp)
    if (this.sparkleStamp) {
      for (let i = 0; i < 3; i++) {
        const rx = (hashCoord(x, y, i * 11 + 3) - 0.5) * tw * 0.58;
        const ry = (hashCoord(x, y, i * 17 + 7) - 0.5) * th * 0.52;
        const freq = 2.1 + hashCoord(x, y, i * 23 + 13) * 2.2;
        const ph = hashCoord(x, y, i * 29 + 19) * TWO_PI;
        const sVal = Math.sin(time * freq + ph);
        if (sVal > 0.35) {
          const t = (sVal - 0.35) / 0.65;
          const glint = t * t * t; // sharp sunlit peak
          const sz = Math.max(5, th * (0.28 + glint * 0.24));
          ctx.globalAlpha = glint * 0.92;
          ctx.drawImage(this.sparkleStamp, sx + rx - sz * 0.5, sy + ry - sz * 0.5, sz, sz);
        }
      }
    }

    ctx.restore();
  }

  drawPaintedWaterfallFX(
    ctx: CanvasRenderingContext2D,
    wx: number,
    wy: number,
    ww: number,
    time: number
  ): void {
    const stamps = this.ensureStamps(this.lastTheme);
    const sprayStamp = stamps ? stamps.spray : this.whiteSprayStamp;
    const curtainH = ww * 1.42;

    ctx.save();

    // 1. Falling translucent mist curtains & vertical foam ribbons
    const ribbonCount = 5;
    for (let i = 0; i < ribbonCount; i++) {
      const f = i / (ribbonCount - 1) - 0.5;
      const rx = wx + f * ww * 0.78 + Math.sin(time * 1.6 + i * 1.4) * ww * 0.04;
      const scroll = (time * ww * 1.45 + i * curtainH * 0.27) % curtainH;
      const segTop = wy - ww * 0.06 + scroll * 0.85;
      const segLen = ww * (0.42 + (i % 2) * 0.18);
      const fade = Math.sin(clamp(scroll / curtainH, 0, 1) * Math.PI);
      const endY = Math.min(wy + curtainH, segTop + segLen);
      const bottomAtten = clamp(1 - (endY - wy) / (curtainH * 1.12), 0.12, 1);

      ctx.strokeStyle = i % 2 === 0 ? 'rgba(244, 252, 255, 0.55)' : 'rgba(182, 232, 246, 0.42)';
      ctx.lineWidth = Math.max(1.2, ww * (0.045 + (i === 2 ? 0.025 : 0)));
      ctx.lineCap = 'round';
      ctx.globalAlpha = fade * bottomAtten * 0.85;
      ctx.beginPath();
      ctx.moveTo(rx, segTop);
      ctx.lineTo(rx + Math.sin(time * 2.1 + i) * ww * 0.025, endY);
      ctx.stroke();
    }

    // Soft downward mist veil cone beneath the lip
    if (sprayStamp) {
      ctx.globalAlpha = 0.22 + Math.sin(time * 1.4) * 0.04;
      const veilW = ww * 1.38;
      const veilH = ww * 1.35;
      ctx.drawImage(sprayStamp, wx - veilW * 0.5, wy - ww * 0.14, veilW, veilH);
    }

    // 2. Shimmering whitewater foam lip line
    ctx.globalAlpha = 0.58 + Math.sin(time * 4.5) * 0.14;
    ctx.strokeStyle = 'rgba(246, 254, 255, 0.92)';
    ctx.lineWidth = Math.max(1.5, ww * 0.075);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wx - ww * 0.46, wy + Math.sin(time * 3.8) * ww * 0.02);
    ctx.quadraticCurveTo(wx, wy - ww * 0.05 + Math.cos(time * 4.2) * ww * 0.025, wx + ww * 0.46, wy + Math.sin(time * 3.4 + 1.2) * ww * 0.02);
    ctx.stroke();

    // 3. Billowing spray puffs cycling smoothly over time
    if (sprayStamp) {
      for (let i = 0; i < this.wfPuffs.length; i++) {
        const pf = this.wfPuffs[i];
        const life = (time * pf.speed + pf.phase) % 1;
        const env = Math.sin(life * Math.PI);
        const radius = ww * (pf.sizeMin + (pf.sizeMax - pf.sizeMin) * life);
        const px = wx + pf.ox * ww + Math.sin(time * 1.3 + pf.phase * TWO_PI) * ww * pf.driftAmp;
        const py = wy - Math.sin(life * Math.PI) * pf.riseFrac * ww * 0.42 + life * ww * 0.56;
        ctx.globalAlpha = pf.alpha * env;
        ctx.drawImage(sprayStamp, px - radius, py - radius, radius * 2, radius * 2);
      }
    }

    // 4. Sparkling water droplets arcing off the lip
    for (let i = 0; i < this.wfDrops.length; i++) {
      const dr = this.wfDrops[i];
      const life = (time * dr.speed + dr.phase) % 1;
      const env = Math.sin(life * Math.PI);
      const dx = wx + dr.ox * ww + dr.vx * ww * life;
      const dy = wy - ww * 0.08 * Math.sin(life * Math.PI) + life * life * ww * dr.dropLen;

      if (dr.glint && this.sparkleStamp && life < 0.78) {
        const gSize = Math.max(5, ww * 0.16 * env);
        ctx.globalAlpha = env * 0.85;
        ctx.drawImage(this.sparkleStamp, dx - gSize * 0.5, dy - gSize * 0.5, gSize, gSize);
      } else {
        const sz = Math.max(1.2, dr.size * (ww / 88));
        ctx.globalAlpha = env * 0.72;
        ctx.fillStyle = '#f2fcff';
        ctx.beginPath();
        ctx.arc(dx, dy, sz, 0, TWO_PI);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  private traceBirdWings(ctx: CanvasRenderingContext2D, x: number, y: number, sz: number, flap: number): void {
    const wingY = -sz * 0.58 * flap;
    const tipY = wingY + sz * 0.18 * (flap >= 0 ? -0.4 : 0.9);
    ctx.beginPath();
    ctx.moveTo(x - sz * 1.15, y + tipY);
    ctx.quadraticCurveTo(x - sz * 0.52, y + wingY - sz * 0.24, x, y);
    ctx.quadraticCurveTo(x + sz * 0.52, y + wingY - sz * 0.24, x + sz * 1.15, y + tipY);
  }

  private traceFeather(ctx: CanvasRenderingContext2D, len: number, fill: string, quill: string): void {
    const hw = len * 0.26;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-len * 0.9, 0);
    ctx.quadraticCurveTo(-len * 0.15, -hw * 1.45, len * 0.88, -hw * 0.1);
    ctx.quadraticCurveTo(-len * 0.08, hw * 1.15, -len * 0.9, 0);
    ctx.closePath();
    ctx.fill();

    // Subtle central rachis quill
    ctx.strokeStyle = quill;
    ctx.lineWidth = Math.max(0.65, len * 0.065);
    ctx.beginPath();
    ctx.moveTo(-len * 1.12, hw * 0.08);
    ctx.quadraticCurveTo(0, -hw * 0.18, len * 0.78, -hw * 0.08);
    ctx.stroke();
  }

  private drawSunPetal(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    rot: number,
    color: string,
    alpha: number,
    stamps: ThemeStamps | null
  ): void {
    ctx.save();
    if (stamps) {
      if (!isLowQuality()) ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = alpha * 0.52;
      const halo = size * 3.8;
      ctx.drawImage(stamps.moteAlt, x - halo * 0.5, y - halo * 0.5, halo, halo);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-size * 0.9, 0);
    ctx.quadraticCurveTo(0, -size * 0.72, size * 0.92, -size * 0.08);
    ctx.quadraticCurveTo(size * 0.12, size * 0.62, -size * 0.9, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
