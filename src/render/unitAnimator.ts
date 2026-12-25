import type { KnockbackPreview, TileRef, Unit } from '../core/types.ts';

export interface ScreenPoint {
  sx: number;
  sy: number;
}

export interface UnitAfterimage {
  sx: number;
  sy: number;
  size: number;
  flipX: boolean;
  alpha: number;
  color: string;
  life: number;
  max: number;
}

export interface UnitAnimState {
  x: number;
  y: number;
  z: number;
  offZ: number;
  pathQueue: TileRef[];
  hopT: number;
  hopHeight: number;
  isLeaping: boolean;
  isPushed: boolean;
  lungeX: number;
  lungeY: number;
  recoilX: number;
  recoilY: number;
  tilt: number;
  scaleX: number;
  scaleY: number;
  flash: number;
  flashColor: string;
  bobSeed: number;
  fallT: number;
  fallVx: number;
  fallVy: number;
  deathT: number;
  castT: number;
  victorious: boolean;
  afterimages: UnitAfterimage[];
}

export interface UnitStepResult {
  x: number;
  y: number;
  z: number;
  offZ: number;
  offsetX: number;
  offsetY: number;
  tilt: number;
  scaleX: number;
  scaleY: number;
  alpha: number;
  flash: number;
  flashColor: string;
  hopArc: number;
  landingImpact: boolean;
  castGlow: number;
  castColor: string;
}

interface InternalMotion {
  hopStartX: number;
  hopStartY: number;
  hopStartZ: number;
  hopStartOffZ: number;
  hopEndZ: number;
  hopEndOffZ: number;
  hopInitialized: boolean;
  hopSpeed: number;
  scaleVx: number;
  scaleVy: number;
  tiltV: number;
  windupT: number;
  windupMax: number;
  lungeDirX: number;
  lungeDirY: number;
  lungeMag: number;
  lungeHeavy: boolean;
  lungePending: boolean;
  castMax: number;
  castColor: string;
  pushKind: 'slide' | 'drop' | null;
  victoryHopT: number;
  victoryCooldown: number;
}

const MAX_AFTERIMAGES = 8;
const DEATH_DURATION = 0.68;
const RINGOUT_GRAVITY = 820;
const FALL_TILT_SPEED = 9.2;
const SPRING_K = 240;
const SPRING_DAMP = 19;
const TILT_SPRING_K = 210;
const TILT_SPRING_DAMP = 17;

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function easeOutCubic(t: number): number {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function quadPoint(
  p0x: number,
  p0y: number,
  cx: number,
  cy: number,
  p1x: number,
  p1y: number,
  t: number
): { x: number; y: number; dx: number; dy: number } {
  const mt = 1 - t;
  return {
    x: mt * mt * p0x + 2 * mt * t * cx + t * t * p1x,
    y: mt * mt * p0y + 2 * mt * t * cy + t * t * p1y,
    dx: 2 * mt * (cx - p0x) + 2 * t * (p1x - cx),
    dy: 2 * mt * (cy - p0y) + 2 * t * (p1y - cy),
  };
}

function createInternal(): InternalMotion {
  return {
    hopStartX: 0,
    hopStartY: 0,
    hopStartZ: 0,
    hopStartOffZ: 0,
    hopEndZ: 0,
    hopEndOffZ: 0,
    hopInitialized: false,
    hopSpeed: 5.8,
    scaleVx: 0,
    scaleVy: 0,
    tiltV: 0,
    windupT: 0,
    windupMax: 0,
    lungeDirX: 0,
    lungeDirY: 0,
    lungeMag: 0,
    lungeHeavy: false,
    lungePending: false,
    castMax: 0.58,
    castColor: '#fde68a',
    pushKind: null,
    victoryHopT: 0,
    victoryCooldown: 0.15,
  };
}

export class UnitAnimator {
  private states = new Map<string, UnitAnimState>();
  private motion = new Map<string, InternalMotion>();
  private tintCanvas: HTMLCanvasElement | null = null;
  private tintCtx: CanvasRenderingContext2D | null = null;

  clear(): void {
    this.states.clear();
    this.motion.clear();
  }

  get(id: string): UnitAnimState | undefined {
    return this.states.get(id);
  }

  ensure(id: string, x: number, y: number, z: number, offZ = 0, seed?: number): UnitAnimState {
    let st = this.states.get(id);
    if (!st) {
      st = {
        x,
        y,
        z,
        offZ,
        pathQueue: [],
        hopT: 0,
        hopHeight: 15,
        isLeaping: false,
        isPushed: false,
        lungeX: 0,
        lungeY: 0,
        recoilX: 0,
        recoilY: 0,
        tilt: 0,
        scaleX: 1,
        scaleY: 1,
        flash: 0,
        flashColor: '#fff9eb',
        bobSeed: seed !== undefined ? seed : Math.random() * Math.PI * 2,
        fallT: 0,
        fallVx: 0,
        fallVy: 0,
        deathT: 0,
        castT: 0,
        victorious: false,
        afterimages: [],
      };
      this.states.set(id, st);
      this.motion.set(id, createInternal());
    }
    return st;
  }

  private ensureMotion(id: string): InternalMotion {
    let m = this.motion.get(id);
    if (!m) {
      m = createInternal();
      this.motion.set(id, m);
    }
    return m;
  }

  queueMove(id: string, path: TileRef[], isLeap = false): void {
    if (path.length === 0) return;
    let st = this.states.get(id);
    if (!st) {
      st = this.ensure(id, path[0].x, path[0].y, 0, 0);
    }
    const m = this.ensureMotion(id);

    const queue =
      path.length > 1 &&
      Math.round(st.x) === path[0].x &&
      Math.round(st.y) === path[0].y
        ? path.slice(1)
        : path.slice();

    if (queue.length === 0) return;

    st.pathQueue = queue;
    st.hopT = 0;
    st.isLeaping = isLeap;
    st.isPushed = false;
    m.pushKind = null;
    m.hopInitialized = false;

    if (isLeap) {
      st.hopHeight = 52;
      m.hopSpeed = 2.55;
      // Springy crouch-to-launch anticipation
      st.scaleX = 1.18;
      st.scaleY = 0.8;
      m.scaleVx = -1.6;
      m.scaleVy = 2.8;
    } else {
      st.hopHeight = 15;
      m.hopSpeed = queue.length > 3 ? 6.8 : 5.6;
    }
  }

  queuePush(id: string, to: TileRef, kind: 'slide' | 'drop'): void {
    let st = this.states.get(id);
    if (!st) {
      st = this.ensure(id, to.x, to.y, 0, 0);
    }
    const m = this.ensureMotion(id);

    const dx = to.x - st.x;
    const dy = to.y - st.y;
    const sign = dx - dy >= 0 ? 1 : -1;

    st.pathQueue = [to];
    st.hopT = 0;
    st.isLeaping = false;
    st.isPushed = true;
    st.hopHeight = kind === 'drop' ? 24 : 5;
    m.pushKind = kind;
    m.hopInitialized = false;
    m.hopSpeed = kind === 'drop' ? 4.2 : 6.4;

    st.scaleX = 1.2;
    st.scaleY = 0.82;
    st.tilt = -sign * (kind === 'drop' ? 0.24 : 0.16);
    m.tiltV = sign * 0.4;
  }

  snap(id: string, x: number, y: number, z: number, offZ = 0): void {
    const st = this.ensure(id, x, y, z, offZ);
    const m = this.ensureMotion(id);
    st.x = x;
    st.y = y;
    st.z = z;
    st.offZ = offZ;
    st.pathQueue = [];
    st.hopT = 0;
    st.hopHeight = 15;
    st.isLeaping = false;
    st.isPushed = false;
    st.lungeX = 0;
    st.lungeY = 0;
    st.recoilX = 0;
    st.recoilY = 0;
    st.tilt = 0;
    st.scaleX = 1;
    st.scaleY = 1;
    st.flash = 0;
    st.fallT = 0;
    st.fallVx = 0;
    st.fallVy = 0;
    st.deathT = 0;
    st.castT = 0;
    st.afterimages = [];

    m.hopInitialized = false;
    m.scaleVx = 0;
    m.scaleVy = 0;
    m.tiltV = 0;
    m.windupT = 0;
    m.windupMax = 0;
    m.lungePending = false;
    m.pushKind = null;
  }

  triggerAttack(id: string, dx: number, dy: number, heavy = false): void {
    const st = this.states.get(id);
    if (!st) return;
    const m = this.ensureMotion(id);

    const len = Math.hypot(dx, dy);
    const nx = len > 0.001 ? dx / len : 1;
    const ny = len > 0.001 ? dy / len : 0;

    // Brief anticipation wind-up before the punch lunge
    m.lungeDirX = nx;
    m.lungeDirY = ny;
    m.lungeMag = heavy ? 26 : 16;
    m.lungeHeavy = heavy;
    m.windupMax = heavy ? 0.085 : 0.055;
    m.windupT = m.windupMax;
    m.lungePending = true;

    st.scaleX = heavy ? 1.24 : 1.16;
    st.scaleY = heavy ? 0.76 : 0.84;
    m.scaleVx = -0.5;
    m.scaleVy = 0.6;
    st.tilt = -nx * (heavy ? 0.17 : 0.11);
    m.tiltV = -nx * 0.4;

    if (heavy) {
      st.flash = Math.max(st.flash, 0.09);
      st.flashColor = '#fef08a';
    }
  }

  triggerHurt(id: string, dx: number, dy: number, heavy = false): void {
    const st = this.states.get(id);
    if (!st) return;
    const m = this.ensureMotion(id);

    const len = Math.hypot(dx, dy);
    const nx = len > 0.001 ? dx / len : 0.85;
    const ny = len > 0.001 ? dy / len : -0.45;

    const mag = heavy ? 19 : 11;
    st.recoilX += nx * mag;
    st.recoilY += ny * mag * 0.72;
    st.tilt += nx * (heavy ? 0.28 : 0.17);
    m.tiltV += nx * (heavy ? 1.2 : 0.6);

    // Crisp horizontal impact stretch + vertical squash
    st.scaleX = heavy ? 1.32 : 1.22;
    st.scaleY = heavy ? 0.7 : 0.79;
    m.scaleVx = -1.2;
    m.scaleVy = 1.6;

    st.flash = heavy ? 0.28 : 0.21;
    st.flashColor = heavy ? '#ffedd5' : '#fff9eb';
  }

  triggerCast(id: string, color = '#fde68a'): void {
    const st = this.states.get(id);
    if (!st) return;
    const m = this.ensureMotion(id);

    m.castMax = 0.58;
    m.castColor = color;
    st.castT = m.castMax;

    st.scaleX = 0.89;
    st.scaleY = 1.15;
    m.scaleVx = 0.6;
    m.scaleVy = -0.7;

    st.flash = Math.max(st.flash, 0.14);
    st.flashColor = color;
  }

  triggerRingOut(id: string, pushDx: number, pushDy: number): void {
    const st = this.states.get(id);
    if (!st) return;
    const m = this.ensureMotion(id);

    const len = Math.hypot(pushDx, pushDy);
    const nx = len > 0.001 ? pushDx / len : 0.8;
    const ny = len > 0.001 ? pushDy / len : 0.3;

    st.pathQueue = [];
    st.isLeaping = false;
    st.isPushed = false;
    st.fallT = 0.001;
    st.fallVx = nx * 138;
    st.fallVy = ny * 48 - 195;
    st.flash = Math.max(st.flash, 0.18);
    st.flashColor = '#fed7aa';
    st.scaleX = 1.16;
    st.scaleY = 0.84;
    m.lungePending = false;
    m.windupT = 0;
  }

  triggerDeath(id: string): void {
    const st = this.states.get(id);
    if (!st || st.fallT > 0) return;
    const m = this.ensureMotion(id);

    st.pathQueue = [];
    st.deathT = 0.001;
    st.flash = 0.24;
    st.flashColor = '#f8fafc';
    st.scaleX = 1.2;
    st.scaleY = 0.82;
    st.tilt = 0.16;
    m.lungePending = false;
    m.windupT = 0;
  }

  setVictory(ids: string[]): void {
    const set = new Set(ids);
    let idx = 0;
    for (const [id, st] of this.states) {
      const m = this.ensureMotion(id);
      if (set.has(id)) {
        if (!st.victorious) {
          st.victorious = true;
          m.victoryHopT = 0;
          m.victoryCooldown = 0.06 + idx * 0.14;
        }
        idx++;
      } else {
        st.victorious = false;
      }
    }
  }

  pushAfterimage(
    id: string,
    sx: number,
    sy: number,
    size: number,
    flipX: boolean,
    color: string
  ): void {
    const st = this.states.get(id);
    if (!st) return;
    st.afterimages.push({
      sx,
      sy,
      size,
      flipX,
      alpha: 0.48,
      color,
      life: 0.24,
      max: 0.24,
    });
    if (st.afterimages.length > MAX_AFTERIMAGES) {
      st.afterimages.splice(0, st.afterimages.length - MAX_AFTERIMAGES);
    }
  }

  step(
    id: string,
    targetX: number,
    targetY: number,
    targetZ: number,
    targetOffZ: number,
    dt: number,
    time: number,
    isFlying: boolean,
    isMovingCb?: (
      x: number,
      y: number,
      z: number,
      offZ: number,
      isLeaping: boolean,
      isPushed: boolean
    ) => void
  ): UnitStepResult {
    const st = this.ensure(id, targetX, targetY, targetZ, targetOffZ);
    const m = this.ensureMotion(id);
    const safeDt = clamp(dt, 0, 0.05);

    let hopArc = 0;
    let landingImpact = false;
    let offsetX = 0;
    let offsetY = 0;
    let alpha = 1;

    // 1. Path / Leap / Push interpolation
    if (st.fallT === 0 && st.deathT === 0) {
      if (st.pathQueue.length > 0) {
        const next = st.pathQueue[0];
        if (!m.hopInitialized) {
          const remaining = st.pathQueue.length;
          m.hopStartX = st.x;
          m.hopStartY = st.y;
          m.hopStartZ = st.z;
          m.hopStartOffZ = st.offZ;
          m.hopEndZ = remaining === 1 ? targetZ : st.z + (targetZ - st.z) / remaining;
          m.hopEndOffZ = remaining === 1 ? targetOffZ : st.offZ + (targetOffZ - st.offZ) / remaining;
          m.hopInitialized = true;
        }

        const remaining = st.pathQueue.length;
        const stepGoalZ = remaining === 1 ? targetZ : m.hopEndZ;
        const stepGoalOffZ = remaining === 1 ? targetOffZ : m.hopEndOffZ;

        st.hopT += safeDt * m.hopSpeed;
        const rawT = clamp(st.hopT, 0, 1);
        const eased = st.isPushed ? easeOutCubic(rawT) : easeInOutQuad(rawT);

        st.x = m.hopStartX + (next.x - m.hopStartX) * eased;
        st.y = m.hopStartY + (next.y - m.hopStartY) * eased;
        st.z = m.hopStartZ + (stepGoalZ - m.hopStartZ) * eased;
        st.offZ = m.hopStartOffZ + (stepGoalOffZ - m.hopStartOffZ) * eased;

        if (isMovingCb) {
          isMovingCb(st.x, st.y, st.z, st.offZ, st.isLeaping, st.isPushed);
        }

        const arcAmp = isFlying && !st.isLeaping && !st.isPushed ? st.hopHeight * 0.42 : st.hopHeight;
        hopArc = Math.sin(rawT * Math.PI) * arcAmp;

        // Slight banking tilt while leaping or gliding
        if (!st.isPushed) {
          const moveDir = next.x - next.y >= m.hopStartX - m.hopStartY ? 1 : -1;
          const bank = Math.sin(rawT * Math.PI) * (st.isLeaping ? 0.14 : 0.06) * moveDir;
          st.tilt += (bank - st.tilt) * Math.min(1, safeDt * 12);
        }

        if (st.hopT >= 1) {
          const wasLeaping = st.isLeaping;
          const wasPushed = st.isPushed;
          const wasDrop = m.pushKind === 'drop';

          st.x = next.x;
          st.y = next.y;
          if (remaining === 1) {
            st.z = targetZ;
            st.offZ = targetOffZ;
          } else {
            st.z = stepGoalZ;
            st.offZ = stepGoalOffZ;
          }
          st.hopT = 0;
          st.pathQueue.shift();
          m.hopInitialized = false;

          if (st.pathQueue.length === 0) {
            st.isLeaping = false;
            st.isPushed = false;
            m.pushKind = null;
          }

          // Satisfying landing squash & touchdown signal
          if (wasLeaping) {
            st.scaleX = 1.32;
            st.scaleY = 0.72;
            m.scaleVx = -1.4;
            m.scaleVy = 1.8;
            landingImpact = true;
          } else if (wasPushed) {
            st.scaleX = wasDrop ? 1.26 : 1.16;
            st.scaleY = wasDrop ? 0.76 : 0.86;
            landingImpact = wasDrop;
          } else if (!isFlying) {
            st.scaleX = 1.14;
            st.scaleY = 0.88;
            landingImpact = true;
          } else {
            st.scaleX = 1.06;
            st.scaleY = 0.95;
          }
        }
      } else {
        const settle = Math.min(1, safeDt * 15);
        st.x += (targetX - st.x) * settle;
        st.y += (targetY - st.y) * settle;
        st.z += (targetZ - st.z) * settle;
        st.offZ += (targetOffZ - st.offZ) * settle;
      }
    }

    // 2. Attack wind-up -> punch lunge -> follow-through
    if (m.windupT > 0) {
      m.windupT -= safeDt;
      const wp = 1 - clamp(m.windupT / Math.max(0.001, m.windupMax), 0, 1);
      const back = Math.sin(wp * Math.PI * 0.5) * (m.lungeHeavy ? 8.5 : 5);
      st.lungeX = -m.lungeDirX * back;
      st.lungeY = -m.lungeDirY * back * 0.72;

      if (m.windupT <= 0 && m.lungePending) {
        m.lungePending = false;
        st.lungeX = m.lungeDirX * m.lungeMag;
        st.lungeY = m.lungeDirY * m.lungeMag * 0.72;
        st.tilt = m.lungeDirX * (m.lungeHeavy ? 0.25 : 0.17);
        m.tiltV = m.lungeDirX * 0.8;
        st.scaleX = m.lungeHeavy ? 1.28 : 1.18;
        st.scaleY = m.lungeHeavy ? 0.78 : 0.86;
        m.scaleVx = -1.6;
        m.scaleVy = 1.4;
      }
    } else {
      const lungeDecay = Math.pow(0.0015, safeDt);
      st.lungeX *= lungeDecay;
      st.lungeY *= lungeDecay;
    }

    // 3. Hurt recoil damping
    const recoilDecay = Math.pow(0.0025, safeDt);
    st.recoilX *= recoilDecay;
    st.recoilY *= recoilDecay;

    // 4. Spring-damped squash & stretch + tilt recovery
    if (st.fallT === 0) {
      const ax = (1 - st.scaleX) * SPRING_K - m.scaleVx * SPRING_DAMP;
      const ay = (1 - st.scaleY) * SPRING_K - m.scaleVy * SPRING_DAMP;
      m.scaleVx += ax * safeDt;
      m.scaleVy += ay * safeDt;
      st.scaleX = clamp(st.scaleX + m.scaleVx * safeDt, 0.55, 1.55);
      st.scaleY = clamp(st.scaleY + m.scaleVy * safeDt, 0.55, 1.55);

      const at = (0 - st.tilt) * TILT_SPRING_K - m.tiltV * TILT_SPRING_DAMP;
      m.tiltV += at * safeDt;
      st.tilt = clamp(st.tilt + m.tiltV * safeDt, -0.55, 0.55);
    }

    // 5. Hit flash timer
    if (st.flash > 0) {
      st.flash = Math.max(0, st.flash - safeDt);
    }

    // 6. Cast anticipation lift & glow pulse
    let castGlow = 0;
    if (st.castT > 0) {
      st.castT = Math.max(0, st.castT - safeDt);
      const cp = 1 - st.castT / Math.max(0.001, m.castMax);
      const bell = Math.sin(cp * Math.PI);
      castGlow = bell;
      hopArc += bell * (isFlying ? 9 : 7);
    }

    // 7. Celebratory victory hops!
    if (st.victorious && st.pathQueue.length === 0 && st.fallT === 0 && st.deathT === 0) {
      if (m.victoryCooldown > 0) {
        m.victoryCooldown -= safeDt;
      } else {
        m.victoryHopT += safeDt * 3.1;
        if (m.victoryHopT >= 1) {
          m.victoryHopT = 0;
          m.victoryCooldown = 0.28 + Math.random() * 0.22;
          st.scaleX = 1.19;
          st.scaleY = 0.83;
          landingImpact = true;
        } else {
          const vp = m.victoryHopT;
          hopArc += Math.sin(vp * Math.PI) * 14;
          st.tilt += Math.sin(vp * Math.PI * 2) * 0.04;
        }
      }
    }

    // 8. Ring-out cliff plunge (outward arc, tumble spin, shrink & fade)
    if (st.fallT > 0) {
      st.fallT += safeDt;
      const t = st.fallT;
      offsetX = st.fallVx * t;
      offsetY = st.fallVy * t + 0.5 * RINGOUT_GRAVITY * t * t;
      st.tilt = t * (st.fallVx >= 0 ? FALL_TILT_SPEED : -FALL_TILT_SPEED);
      const shrink = Math.max(0.06, 1 - Math.pow(Math.max(0, t - 0.08), 1.12) * 1.05);
      st.scaleX = shrink;
      st.scaleY = shrink;
      alpha = clamp(1 - Math.max(0, t - 0.22) * 1.45, 0, 1);
      hopArc = 0;
    } else if (st.deathT > 0) {
      // 9. Graceful non-ringout dissolve defeat
      st.deathT += safeDt;
      const p = clamp(st.deathT / DEATH_DURATION, 0, 1);
      const ease = easeOutCubic(p);
      offsetY = -ease * 24;
      st.tilt = ease * 0.14 * (Math.sin(p * 18) * (1 - p) + 0.5);
      st.scaleX = 1 + ease * 0.14;
      st.scaleY = Math.max(0.28, 1 - ease * 0.62);
      alpha = Math.pow(1 - p, 1.45);
      hopArc = 0;
    } else {
      offsetX = st.lungeX + st.recoilX;
      offsetY = st.lungeY + st.recoilY;
    }

    // Subtle organic idle breath layered onto returned transform (keeps spring resting cleanly at 1)
    const idleAlive = st.fallT === 0 && st.deathT === 0 && st.pathQueue.length === 0;
    const breathWave = idleAlive ? Math.sin(time * (isFlying ? 4.4 : 2.9) + st.bobSeed) : 0;
    const breathAmp = isFlying ? 0.022 : 0.018;

    return {
      x: st.x,
      y: st.y,
      z: st.z,
      offZ: st.offZ,
      offsetX,
      offsetY,
      tilt: st.tilt,
      scaleX: st.scaleX * (1 - breathWave * breathAmp * 0.8),
      scaleY: st.scaleY * (1 + breathWave * breathAmp),
      alpha,
      flash: st.flash,
      flashColor: st.flashColor,
      hopArc,
      landingImpact,
      castGlow,
      castColor: m.castColor,
    };
  }

  drawStatusAuras(
    ctx: CanvasRenderingContext2D,
    u: Unit,
    sx: number,
    sy: number,
    tw: number,
    th: number,
    size: number,
    time: number,
    zoom: number
  ): void {
    if (!u.alive || u.falling) return;
    const z = Math.max(0.35, zoom);
    const isoSquash = Math.max(0.32, Math.min(0.75, th / Math.max(1, tw)));

    // 1. Boss crown aura: regal crimson-gold dark ember aura behind feet
    if (u.isBoss) {
      const pulse = 0.5 + Math.sin(time * 3.4) * 0.5;
      ctx.save();
      ctx.translate(sx, sy + 2 * z);
      ctx.scale(1, isoSquash);

      const poolR = tw * (0.56 + pulse * 0.05);
      const rg = ctx.createRadialGradient(0, 0, tw * 0.08, 0, 0, poolR);
      rg.addColorStop(0, 'rgba(62, 10, 24, 0.52)');
      rg.addColorStop(0.55, `rgba(185, 28, 48, ${0.26 + pulse * 0.1})`);
      rg.addColorStop(0.84, `rgba(245, 190, 72, ${0.2 + pulse * 0.1})`);
      rg.addColorStop(1, 'rgba(185, 28, 48, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, poolR, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(time * 0.35);
      ctx.strokeStyle = `rgba(250, 204, 102, ${0.42 + pulse * 0.22})`;
      ctx.lineWidth = 1.6 * z;
      ctx.setLineDash([7 * z, 5 * z]);
      ctx.beginPath();
      ctx.arc(0, 0, tw * 0.44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Subtle rising crimson-gold embers behind feet/legs
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const phase = (time * 0.65 + i / 6) % 1;
        const angle = i * 1.15 + time * 0.9;
        const ex = sx + Math.cos(angle) * tw * 0.36;
        const ey = sy - phase * size * 0.55 + Math.sin(angle) * th * 0.22;
        const r = (1.6 + (1 - phase) * 2.1) * z;
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.72;
        ctx.fillStyle = i % 2 === 0 ? '#fbbf24' : '#f43f5e';
        ctx.beginPath();
        ctx.arc(ex, ey, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Aura Celestial passive: subtle rotating golden mandala ring under feet
    if (u.passiveId === 'aura_celestial' && (u.skillLevels.aura_celestial ?? 0) > 0) {
      const pulse = 0.5 + Math.sin(time * 2.8) * 0.5;
      ctx.save();
      ctx.translate(sx, sy + 1 * z);
      ctx.scale(1, isoSquash);

      const outerR = tw * 0.5;
      const innerR = tw * 0.34;

      const mg = ctx.createRadialGradient(0, 0, innerR * 0.2, 0, 0, outerR * 1.15);
      mg.addColorStop(0, `rgba(254, 240, 138, ${0.14 + pulse * 0.08})`);
      mg.addColorStop(0.7, `rgba(250, 204, 21, ${0.09 + pulse * 0.05})`);
      mg.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(0, 0, outerR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(time * 0.55);
      ctx.strokeStyle = `rgba(253, 224, 102, ${0.5 + pulse * 0.2})`;
      ctx.lineWidth = 1.4 * z;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 250, 210, ${0.38 + pulse * 0.16})`;
      ctx.lineWidth = 1.0 * z;
      ctx.beginPath();
      ctx.arc(0, 0, innerR, 0, Math.PI * 2);
      ctx.stroke();

      // 8-point sacred mandala star petals
      const spokes = 8;
      ctx.strokeStyle = `rgba(253, 224, 102, ${0.36 + pulse * 0.18})`;
      ctx.lineWidth = 1.05 * z;
      for (let i = 0; i < spokes; i++) {
        const a = (i / spokes) * Math.PI * 2;
        const nextA = ((i + 1) / spokes) * Math.PI * 2;
        const midA = (a + nextA) * 0.5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * innerR, Math.sin(a) * innerR);
        ctx.lineTo(Math.cos(midA) * outerR, Math.sin(midA) * outerR);
        ctx.lineTo(Math.cos(nextA) * innerR, Math.sin(nextA) * innerR);
        ctx.stroke();

        // Subtle golden jewel beads around outer rim
        ctx.fillStyle = `rgba(254, 249, 195, ${0.65 + pulse * 0.25})`;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * outerR, Math.sin(a) * outerR, 1.9 * z, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Vulnerable: pulsing cracked magenta diamond warning ring at feet
    if (u.statuses.vulnerable > 0) {
      const pulse = 0.5 + Math.sin(time * 7.2) * 0.5;
      const dScale = 1 + pulse * 0.08;
      const rx = tw * 0.44 * dScale;
      const ry = th * 0.42 * dScale;

      ctx.save();
      ctx.translate(sx, sy + 1 * z);

      ctx.fillStyle = `rgba(236, 72, 153, ${0.12 + pulse * 0.1})`;
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.lineTo(rx, 0);
      ctx.lineTo(0, ry);
      ctx.lineTo(-rx, 0);
      ctx.closePath();
      ctx.fill();

      // Cracked diamond outline (broken segments with fracture jitter)
      ctx.strokeStyle = `rgba(244, 114, 182, ${0.78 + pulse * 0.2})`;
      ctx.lineWidth = 2.0 * z;
      ctx.setLineDash([9 * z, 4 * z, 5 * z, 3 * z]);
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.lineTo(rx, 0);
      ctx.lineTo(0, ry);
      ctx.lineTo(-rx, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      // Sharp crack notches at the 4 cardinal tips
      ctx.strokeStyle = '#fbcfe8';
      ctx.lineWidth = 1.4 * z;
      const notch = 4.5 * z;
      ctx.beginPath();
      ctx.moveTo(-notch * 0.5, -ry - notch * 0.6);
      ctx.lineTo(0, -ry + notch * 0.35);
      ctx.lineTo(notch * 0.45, -ry - notch * 0.55);
      ctx.moveTo(rx - notch * 0.35, -notch * 0.45);
      ctx.lineTo(rx + notch * 0.55, 0);
      ctx.lineTo(rx - notch * 0.3, notch * 0.45);
      ctx.moveTo(-notch * 0.45, ry + notch * 0.6);
      ctx.lineTo(0, ry - notch * 0.35);
      ctx.lineTo(notch * 0.5, ry + notch * 0.55);
      ctx.moveTo(-rx + notch * 0.35, -notch * 0.45);
      ctx.lineTo(-rx - notch * 0.55, 0);
      ctx.lineTo(-rx + notch * 0.3, notch * 0.45);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Burn: dancing amber/orange flame wisps rising subtly around shoulders
    if (u.statuses.burn > 0) {
      ctx.save();
      const baseShoulderY = sy - size * (u.flying ? 0.58 : 0.44);
      const count = 5;
      for (let i = 0; i < count; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const life = (time * 1.45 + i * 0.37) % 1;
        const spread = (i === 2 ? 0 : side) * tw * (0.2 + Math.sin(life * 5 + i) * 0.05);
        const fx = sx + spread + Math.sin(time * 9 + i * 2.3) * 2.8 * z;
        const fy = baseShoulderY - life * size * 0.34;
        const w = (4.2 + (1 - life) * 2.8) * z;
        const h = (8.5 + (1 - life) * 5.2) * z;
        const a = Math.sin(life * Math.PI) * 0.88;

        ctx.globalAlpha = a;
        // Outer amber-crimson teardrop
        ctx.fillStyle = i % 2 === 0 ? '#f97316' : '#ef4444';
        ctx.beginPath();
        ctx.moveTo(fx, fy - h);
        ctx.quadraticCurveTo(fx + w, fy - h * 0.15, fx, fy + h * 0.25);
        ctx.quadraticCurveTo(fx - w, fy - h * 0.15, fx, fy - h);
        ctx.fill();

        // Inner golden-white flame core
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(fx, fy - h * 0.62);
        ctx.quadraticCurveTo(fx + w * 0.48, fy - h * 0.08, fx, fy + h * 0.12);
        ctx.quadraticCurveTo(fx - w * 0.48, fy - h * 0.08, fx, fy - h * 0.62);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Shield: translucent shimmering cyan-gold hexagonal/elliptical crystal barrier
    if (u.statuses.shield > 0) {
      const cy = sy - size * (u.flying ? 0.56 : 0.44);
      const rx = tw * 0.41;
      const ry = size * 0.49;
      const shimmer = 0.5 + Math.sin(time * 4.1) * 0.5;

      ctx.save();
      ctx.translate(sx, cy);

      // Soft translucent crystal dome fill
      const bg = ctx.createRadialGradient(-rx * 0.25, -ry * 0.28, ry * 0.08, 0, 0, Math.max(rx, ry));
      bg.addColorStop(0, `rgba(224, 252, 255, ${0.22 + shimmer * 0.1})`);
      bg.addColorStop(0.62, `rgba(125, 211, 252, ${0.14 + shimmer * 0.06})`);
      bg.addColorStop(0.92, `rgba(253, 224, 128, ${0.22 + shimmer * 0.1})`);
      bg.addColorStop(1, 'rgba(125, 211, 252, 0.04)');

      // Hexagonal crystal rim blended smoothly with elliptical contour
      const traceCrystalHex = (scaleX: number, scaleY: number) => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const px = Math.cos(a) * rx * scaleX;
          const py = Math.sin(a) * ry * scaleY;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      };

      traceCrystalHex(1, 1);
      ctx.fillStyle = bg;
      ctx.fill();

      // Cyan-gold outer edge
      const rim = ctx.createLinearGradient(-rx, -ry, rx, ry);
      rim.addColorStop(0, `rgba(224, 252, 255, ${0.72 + shimmer * 0.22})`);
      rim.addColorStop(0.5, `rgba(125, 211, 252, ${0.58 + shimmer * 0.18})`);
      rim.addColorStop(1, `rgba(253, 224, 118, ${0.76 + shimmer * 0.2})`);
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1.9 * z;
      ctx.stroke();

      // Inner delicate facet web
      ctx.strokeStyle = `rgba(186, 230, 253, ${0.24 + shimmer * 0.12})`;
      ctx.lineWidth = 0.9 * z;
      traceCrystalHex(0.76, 0.78);
      ctx.stroke();

      // Rotating diagonal specular glint traveling across the crystal dome
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.92, ry * 0.95, 0, 0, Math.PI * 2);
      ctx.clip();
      const glintPos = ((time * 0.65) % 2.4 - 1.2) * (rx + ry * 0.6);
      const gg = ctx.createLinearGradient(glintPos - 14 * z, -ry, glintPos + 14 * z, ry);
      gg.addColorStop(0, 'rgba(255,255,255,0)');
      gg.addColorStop(0.5, 'rgba(255,252,228,0.28)');
      gg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gg;
      ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
      ctx.restore();

      // Subtle orbiting crystal motes
      for (let i = 0; i < 2; i++) {
        const a = time * 2.1 + i * Math.PI;
        const mx = Math.cos(a) * rx * 1.02;
        const my = Math.sin(a) * ry * 0.28;
        ctx.fillStyle = i === 0 ? '#e0f2fe' : '#fef08a';
        ctx.beginPath();
        ctx.arc(mx, my, 2.2 * z, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private getTintedSprite(
    img: HTMLImageElement,
    color: string
  ): HTMLCanvasElement | null {
    const w = Math.min(256, Math.max(16, img.naturalWidth || 128));
    const h = Math.min(256, Math.max(16, img.naturalHeight || 128));
    if (!this.tintCanvas) {
      this.tintCanvas = document.createElement('canvas');
      this.tintCtx = this.tintCanvas.getContext('2d');
    }
    const c = this.tintCanvas;
    const g = this.tintCtx;
    if (!g) return null;

    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    } else {
      g.clearRect(0, 0, w, h);
    }

    g.globalCompositeOperation = 'source-over';
    g.drawImage(img, 0, 0, w, h);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = color;
    g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'source-over';
    return c;
  }

  drawAfterimages(
    ctx: CanvasRenderingContext2D,
    id: string,
    img: HTMLImageElement,
    flashCanvas: HTMLCanvasElement | null | undefined,
    dt: number
  ): void {
    const st = this.states.get(id);
    if (!st || st.afterimages.length === 0) return;
    if (!img.complete || img.naturalWidth === 0) return;

    const safeDt = clamp(dt, 0, 0.05);
    for (let i = st.afterimages.length - 1; i >= 0; i--) {
      const ai = st.afterimages[i];
      ai.life -= safeDt;
      if (ai.life <= 0) {
        st.afterimages.splice(i, 1);
        continue;
      }

      const ratio = ai.life / Math.max(0.001, ai.max);
      const tinted = this.getTintedSprite(img, ai.color);
      const drawSource = tinted ?? flashCanvas ?? img;

      ctx.save();
      ctx.globalAlpha = ai.alpha * ratio * ratio;
      ctx.translate(ai.sx, ai.sy);
      if (ai.flipX) ctx.scale(-1, 1);
      const s = ai.size * (0.94 + ratio * 0.06);
      ctx.drawImage(drawSource, -s / 2, -s / 2, s, s);
      ctx.restore();
    }
  }
}

export function drawMoveBreadcrumbs(
  ctx: CanvasRenderingContext2D,
  points: ScreenPoint[],
  time: number,
  zoom: number
): void {
  if (points.length === 0) return;
  const z = Math.max(0.4, zoom);
  const pulse = 0.5 + Math.sin(time * 5.2) * 0.5;
  const dest = points[points.length - 1];

  ctx.save();

  if (points.length >= 2) {
    // Build smooth quadratic path through intermediate midpoints
    const traceCurve = () => {
      ctx.beginPath();
      ctx.moveTo(points[0].sx, points[0].sy);
      if (points.length === 2) {
        ctx.lineTo(points[1].sx, points[1].sy);
      } else {
        for (let i = 1; i < points.length - 1; i++) {
          const midX = (points[i].sx + points[i + 1].sx) * 0.5;
          const midY = (points[i].sy + points[i + 1].sy) * 0.5;
          ctx.quadraticCurveTo(points[i].sx, points[i].sy, midX, midY);
        }
        ctx.lineTo(dest.sx, dest.sy);
      }
    };

    // Dark soft backing so line reads cleanly over bright stone & sunlit grass
    traceCurve();
    ctx.strokeStyle = 'rgba(12, 24, 38, 0.42)';
    ctx.lineWidth = 6.2 * z;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Soft cyan-gold halo
    const grad = ctx.createLinearGradient(points[0].sx, points[0].sy, dest.sx, dest.sy);
    grad.addColorStop(0, 'rgba(125, 211, 252, 0.88)');
    grad.addColorStop(0.55, 'rgba(186, 230, 253, 0.94)');
    grad.addColorStop(1, 'rgba(254, 240, 138, 0.98)');

    traceCurve();
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.28)';
    ctx.lineWidth = 8.5 * z;
    ctx.stroke();

    // Animated dashed golden-cyan line
    traceCurve();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3.0 * z;
    ctx.setLineDash([8 * z, 7 * z]);
    ctx.lineDashOffset = -time * 38 * z;
    ctx.stroke();
    ctx.setLineDash([]);

    // Stepping chevron dots along each segment
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const segDx = b.sx - a.sx;
      const segDy = b.sy - a.sy;
      const segLen = Math.hypot(segDx, segDy);
      if (segLen < 2) continue;

      const ang = Math.atan2(segDy, segDx);
      const tFlow = (time * 1.35 + i * 0.35) % 1;
      const px = a.sx + segDx * tFlow;
      const py = a.sy + segDy * tFlow;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.fillStyle = i === points.length - 2 ? '#fef08a' : '#e0f2fe';
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.lineWidth = 1.0 * z;
      ctx.beginPath();
      ctx.moveTo(5.2 * z, 0);
      ctx.lineTo(-3.2 * z, -3.6 * z);
      ctx.lineTo(-1.4 * z, 0);
      ctx.lineTo(-3.2 * z, 3.6 * z);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Small waypoint anchor dot on intermediate tile centers
      if (i > 0) {
        ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.beginPath();
        ctx.arc(a.sx, a.sy, 2.3 * z, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Destination pulsing isometric ring
  const rx = (15 + pulse * 4.5) * z;
  const ry = (8 + pulse * 2.3) * z;

  ctx.strokeStyle = `rgba(254, 240, 138, ${0.42 + pulse * 0.36})`;
  ctx.lineWidth = 2.0 * z;
  ctx.beginPath();
  ctx.ellipse(dest.sx, dest.sy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = `rgba(125, 211, 252, ${0.22 + pulse * 0.14})`;
  ctx.beginPath();
  ctx.ellipse(dest.sx, dest.sy, 11.5 * z, 6.2 * z, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.8 * z;
  ctx.beginPath();
  ctx.ellipse(dest.sx, dest.sy, 10.5 * z, 5.6 * z, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp center diamond marker
  ctx.fillStyle = '#fffdf2';
  ctx.beginPath();
  ctx.moveTo(dest.sx, dest.sy - 3.6 * z);
  ctx.lineTo(dest.sx + 4.2 * z, dest.sy);
  ctx.lineTo(dest.sx, dest.sy + 3.6 * z);
  ctx.lineTo(dest.sx - 4.2 * z, dest.sy);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawBadgePill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  textColor: string,
  borderColor: string,
  zoom: number
): void {
  const z = Math.max(0.45, zoom);
  ctx.font = `800 ${Math.round(10.5 * z)}px Inter, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const padX = 7 * z;
  const h = 16.5 * z;
  const w = ctx.measureText(text).width + padX * 2;
  const r = 5.5 * z;

  ctx.fillStyle = 'rgba(18, 16, 26, 0.9)';
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1.4 * z;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, r);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.fillText(text, x, y + 0.5 * z);
}

function drawRingOutSkullBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  zoom: number
): void {
  const z = Math.max(0.45, zoom);
  const pulse = Math.sin(time * 10.5);
  const sc = 1 + pulse * 0.12;

  ctx.save();
  ctx.translate(x, y);

  // Expanding hazard halo
  const haloR = (16 + ((time * 26) % 14)) * z;
  ctx.strokeStyle = `rgba(248, 113, 113, ${Math.max(0, 0.65 - (haloR / z - 16) / 14 * 0.65)})`;
  ctx.lineWidth = 1.8 * z;
  ctx.beginPath();
  ctx.arc(0, 0, haloR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.scale(sc, sc);

  // Soft outer glow ring (replaces expensive Canvas 2D shadowBlur on mobile)
  ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
  ctx.beginPath();
  ctx.arc(0, 0, 17 * z, 0, Math.PI * 2);
  ctx.fill();

  // Crimson-gold medallion
  ctx.fillStyle = 'rgba(153, 27, 27, 0.96)';
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2.0 * z;
  ctx.beginPath();
  ctx.arc(0, 0, 12.5 * z, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Vector skull icon (crisp across all OS fonts)
  ctx.fillStyle = '#fff7ed';
  ctx.beginPath();
  ctx.arc(0, -1.6 * z, 6.2 * z, Math.PI * 0.85, Math.PI * 0.15, false);
  ctx.lineTo(4.0 * z, 4.6 * z);
  ctx.lineTo(2.0 * z, 4.6 * z);
  ctx.lineTo(2.0 * z, 6.8 * z);
  ctx.lineTo(-2.0 * z, 6.8 * z);
  ctx.lineTo(-2.0 * z, 4.6 * z);
  ctx.lineTo(-4.0 * z, 4.6 * z);
  ctx.closePath();
  ctx.fill();

  // Eye sockets & nose slit
  ctx.fillStyle = '#7f1d1d';
  ctx.beginPath();
  ctx.arc(-2.4 * z, -1.4 * z, 1.55 * z, 0, Math.PI * 2);
  ctx.arc(2.4 * z, -1.4 * z, 1.55 * z, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 0.3 * z);
  ctx.lineTo(1.2 * z, 2.3 * z);
  ctx.lineTo(-1.2 * z, 2.3 * z);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawMarchingKnockback(
  ctx: CanvasRenderingContext2D,
  p1: ScreenPoint,
  p2: ScreenPoint,
  outcome: KnockbackPreview['outcome'],
  dmgLabel: string | null | undefined,
  time: number,
  zoom: number
): void {
  const z = Math.max(0.45, zoom);
  const pulse = 0.5 + Math.sin(time * 9.0) * 0.5;

  const isRingOut = outcome === 'ringout';
  const isBarrel = outcome === 'barrel-boom';
  const isCollision = outcome === 'collision-unit' || outcome === 'collision-prop';
  const isDrop = outcome === 'fall-drop';

  const mainColor = isRingOut
    ? '#ef4444'
    : isBarrel
    ? '#facc15'
    : isCollision
    ? '#fb923c'
    : isDrop
    ? '#f59e0b'
    : '#fbbf24';
  const glowColor = isRingOut
    ? 'rgba(239, 68, 68, 0.38)'
    : isBarrel
    ? 'rgba(250, 204, 21, 0.38)'
    : 'rgba(251, 146, 60, 0.34)';
  const accentColor = isRingOut ? '#fef08a' : isBarrel ? '#fff7ed' : '#fde68a';

  const lift = 12 * z;
  const x1 = p1.sx;
  const y1 = p1.sy - lift;
  const x2 = p2.sx;
  const y2 = p2.sy - lift;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const arcH = Math.max(24 * z, Math.min(54 * z, dist * 0.34));
  const cx = (x1 + x2) * 0.5;
  const cy = Math.min(y1, y2) - arcH;

  ctx.save();

  // Impact landing ring directly on destination tile surface
  ctx.strokeStyle = mainColor;
  ctx.lineWidth = 1.8 * z;
  ctx.globalAlpha = 0.65 + pulse * 0.3;
  ctx.beginPath();
  ctx.ellipse(p2.sx, p2.sy, (11 + pulse * 4) * z, (6 + pulse * 2.2) * z, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Contrast dark outline underneath marching arc
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = 'rgba(18, 12, 20, 0.62)';
  ctx.lineWidth = 6.4 * z;
  ctx.stroke();

  // Soft colored aura bloom
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = 9.0 * z;
  ctx.stroke();

  // Animated marching-ants dashed arc flowing toward destination
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.strokeStyle = mainColor;
  ctx.lineWidth = 3.2 * z;
  ctx.setLineDash([7 * z, 5 * z]);
  ctx.lineDashOffset = -time * 48 * z;
  ctx.stroke();
  ctx.setLineDash([]);

  // Fast tracer spark riding along the push curve
  const tracerT = (time * 1.65) % 1;
  const tr = quadPoint(x1, y1, cx, cy, x2, y2, tracerT);
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.arc(tr.x, tr.y, 3.2 * z, 0, Math.PI * 2);
  ctx.fill();

  // Crisp barbed arrowhead aligned with the true ending tangent
  const endTang = quadPoint(x1, y1, cx, cy, x2, y2, 0.99);
  const ang = Math.atan2(endTang.dy, endTang.dx);
  const headLen = 11.5 * z;
  ctx.fillStyle = mainColor;
  ctx.strokeStyle = '#1f161b';
  ctx.lineWidth = 1.4 * z;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - 0.52) * headLen, y2 - Math.sin(ang - 0.52) * headLen);
  ctx.lineTo(x2 - Math.cos(ang) * headLen * 0.58, y2 - Math.sin(ang) * headLen * 0.58);
  ctx.lineTo(x2 - Math.cos(ang + 0.52) * headLen, y2 - Math.sin(ang + 0.52) * headLen);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Outcome-specific indicator badge at destination
  if (isRingOut) {
    drawRingOutSkullBadge(ctx, p2.sx, p2.sy - 29 * z, time, z);
    if (dmgLabel) {
      drawBadgePill(ctx, p2.sx, p2.sy - 51 * z, dmgLabel, '#fef08a', '#ef4444', z);
    }
  } else if (isBarrel) {
    // Pulsing 8-point starburst behind BOOM badge
    ctx.save();
    ctx.translate(p2.sx, p2.sy - 27 * z);
    ctx.rotate(time * 1.4);
    const sc = 1 + pulse * 0.14;
    ctx.scale(sc, sc);
    ctx.fillStyle = 'rgba(249, 115, 22, 0.92)';
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.4 * z;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = (i % 2 === 0 ? 15 : 8.5) * z;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    drawBadgePill(ctx, p2.sx, p2.sy - 27 * z, dmgLabel || 'BOOM!', '#fef08a', '#f97316', z);
  } else if (isCollision) {
    // Sharp collision starburst diamond + damage pill
    ctx.save();
    ctx.translate(p2.sx, p2.sy - 24 * z);
    const sc = 1 + pulse * 0.1;
    ctx.scale(sc, sc);
    ctx.fillStyle = 'rgba(251, 146, 60, 0.85)';
    ctx.beginPath();
    ctx.moveTo(0, -13 * z);
    ctx.lineTo(4 * z, -4 * z);
    ctx.lineTo(13 * z, 0);
    ctx.lineTo(4 * z, 4 * z);
    ctx.lineTo(0, 13 * z);
    ctx.lineTo(-4 * z, 4 * z);
    ctx.lineTo(-13 * z, 0);
    ctx.lineTo(-4 * z, -4 * z);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    if (dmgLabel) {
      drawBadgePill(ctx, p2.sx, p2.sy - 26 * z, dmgLabel, '#fef08a', '#fb923c', z);
    }
  } else if (isDrop) {
    // Downward drop chevron + damage pill
    const bob = Math.sin(time * 7.5) * 2.5 * z;
    ctx.save();
    ctx.strokeStyle = '#fdba74';
    ctx.lineWidth = 2.4 * z;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(p2.sx - 6 * z, p2.sy - 38 * z + bob);
    ctx.lineTo(p2.sx, p2.sy - 31 * z + bob);
    ctx.lineTo(p2.sx + 6 * z, p2.sy - 38 * z + bob);
    ctx.stroke();
    ctx.restore();
    if (dmgLabel) {
      drawBadgePill(ctx, p2.sx, p2.sy - 22 * z, dmgLabel, '#fed7aa', '#f59e0b', z);
    }
  } else if (dmgLabel) {
    drawBadgePill(ctx, p2.sx, p2.sy - 23 * z, dmgLabel, '#fef08a', '#fbbf24', z);
  }

  ctx.restore();
}
