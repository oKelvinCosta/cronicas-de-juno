/**
 * Touch gesture recognizer shared by the battle canvas and the stage editor.
 *
 * The core (`GestureRecognizer`) is pure: it is fed pointer samples with
 * explicit timestamps, so it is fully unit-testable under `node --test`.
 * `attachGestures()` wires it to a DOM element with pointer events.
 *
 * Gestures:
 *   - tap         → 1 pointer, released before moving > `tapSlop` and before `longPressMs`
 *   - longPress   → 1 pointer held still for `longPressMs` (fires while still down)
 *   - drag*       → 1 pointer moved beyond `tapSlop`
 *   - pinch*      → 2 pointers: scale + centroid translation (pan) in one stream
 *
 * A second finger landing during a drag cancels the drag (`dragCancel`) and
 * starts a pinch, so one-finger tools never fire by accident while zooming.
 */

export interface GesturePoint {
  x: number;
  y: number;
  pointerType: string;
}

export interface PinchInfo {
  /** Total scale since the pinch began. */
  scale: number;
  /** Incremental scale since the previous pinch event. */
  dScale: number;
  /** Current centroid. */
  cx: number;
  cy: number;
  /** Centroid translation since the previous pinch event. */
  dx: number;
  dy: number;
}

export interface GestureCallbacks {
  /** Pointer went down (before any classification). */
  press?(p: GesturePoint): void;
  tap?(p: GesturePoint): void;
  longPress?(p: GesturePoint): void;
  dragStart?(p: GesturePoint): void;
  dragMove?(p: GesturePoint, dx: number, dy: number): void;
  dragEnd?(p: GesturePoint): void;
  /** Drag aborted because a second finger arrived (undo any stroke). */
  dragCancel?(): void;
  pinchStart?(info: PinchInfo): void;
  pinch?(info: PinchInfo): void;
  pinchEnd?(): void;
}

export interface GestureOptions {
  tapSlop?: number;
  longPressMs?: number;
  /** Disable long-press detection entirely (drags start immediately on hold). */
  longPress?: boolean;
}

interface Track {
  id: number;
  x0: number;
  y0: number;
  x: number;
  y: number;
  t0: number;
  pointerType: string;
}

type Phase = 'idle' | 'pending' | 'dragging' | 'longpressed' | 'pinching' | 'settling';

export class GestureRecognizer {
  private tracks = new Map<number, Track>();
  private phase: Phase = 'idle';
  private readonly tapSlop: number;
  private readonly longPressMs: number;
  private readonly longPressEnabled: boolean;
  private pinchStartDist = 0;
  private pinchPrevDist = 0;
  private pinchPrevCx = 0;
  private pinchPrevCy = 0;

  private cb: GestureCallbacks;

  constructor(cb: GestureCallbacks, opts: GestureOptions = {}) {
    this.cb = cb;
    this.tapSlop = opts.tapSlop ?? 10;
    this.longPressMs = opts.longPressMs ?? 480;
    this.longPressEnabled = opts.longPress ?? true;
  }

  get state(): Phase {
    return this.phase;
  }

  get activePointers(): number {
    return this.tracks.size;
  }

  down(id: number, x: number, y: number, t: number, pointerType = 'touch'): void {
    this.tracks.set(id, { id, x0: x, y0: y, x, y, t0: t, pointerType });
    if (this.tracks.size === 1) {
      this.phase = 'pending';
      this.cb.press?.({ x, y, pointerType });
      return;
    }
    if (this.tracks.size === 2) {
      if (this.phase === 'dragging') this.cb.dragCancel?.();
      this.beginPinch();
    }
    // 3+ fingers: ignore extra pointers, keep current pinch.
  }

  move(id: number, x: number, y: number, _t: number): void {
    const tr = this.tracks.get(id);
    if (!tr) return;
    const px = tr.x;
    const py = tr.y;
    tr.x = x;
    tr.y = y;

    if (this.phase === 'pending') {
      if (Math.hypot(x - tr.x0, y - tr.y0) > this.tapSlop) {
        this.phase = 'dragging';
        const p = { x: tr.x0, y: tr.y0, pointerType: tr.pointerType };
        this.cb.dragStart?.(p);
        this.cb.dragMove?.({ x, y, pointerType: tr.pointerType }, x - tr.x0, y - tr.y0);
      }
      return;
    }
    if (this.phase === 'dragging') {
      this.cb.dragMove?.({ x, y, pointerType: tr.pointerType }, x - px, y - py);
      return;
    }
    if (this.phase === 'pinching') {
      this.emitPinch();
    }
  }

  up(id: number, x: number, y: number, t: number): void {
    const tr = this.tracks.get(id);
    if (!tr) return;
    tr.x = x;
    tr.y = y;
    const p = { x, y, pointerType: tr.pointerType };

    if (this.phase === 'pending') {
      this.tracks.delete(id);
      this.phase = 'idle';
      const held = t - tr.t0;
      if (!this.longPressEnabled || held < this.longPressMs) this.cb.tap?.(p);
      else this.cb.longPress?.(p);
      return;
    }
    if (this.phase === 'dragging') {
      this.tracks.delete(id);
      this.phase = 'idle';
      this.cb.dragEnd?.(p);
      return;
    }
    if (this.phase === 'longpressed') {
      this.tracks.delete(id);
      this.phase = 'idle';
      return;
    }
    if (this.phase === 'pinching') {
      this.tracks.delete(id);
      if (this.tracks.size < 2) {
        this.cb.pinchEnd?.();
        // Remaining finger must lift before a new gesture starts.
        this.phase = this.tracks.size === 0 ? 'idle' : 'settling';
      } else {
        this.beginPinch();
      }
      return;
    }
    // settling
    this.tracks.delete(id);
    if (this.tracks.size === 0) this.phase = 'idle';
  }

  cancel(id: number): void {
    if (!this.tracks.has(id)) return;
    this.tracks.delete(id);
    if (this.phase === 'dragging') this.cb.dragCancel?.();
    if (this.phase === 'pinching' && this.tracks.size < 2) this.cb.pinchEnd?.();
    this.phase = this.tracks.size === 0 ? 'idle' : 'settling';
  }

  /** Call periodically (or from a timer) to detect long-presses while held. */
  poll(t: number): void {
    if (!this.longPressEnabled || this.phase !== 'pending' || this.tracks.size !== 1) return;
    const tr = this.tracks.values().next().value as Track;
    if (t - tr.t0 >= this.longPressMs) {
      this.phase = 'longpressed';
      this.cb.longPress?.({ x: tr.x, y: tr.y, pointerType: tr.pointerType });
    }
  }

  reset(): void {
    if (this.phase === 'dragging') this.cb.dragCancel?.();
    if (this.phase === 'pinching') this.cb.pinchEnd?.();
    this.tracks.clear();
    this.phase = 'idle';
  }

  private pair(): [Track, Track] {
    const it = this.tracks.values();
    return [it.next().value as Track, it.next().value as Track];
  }

  private beginPinch(): void {
    const [a, b] = this.pair();
    this.phase = 'pinching';
    this.pinchStartDist = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
    this.pinchPrevDist = this.pinchStartDist;
    this.pinchPrevCx = (a.x + b.x) / 2;
    this.pinchPrevCy = (a.y + b.y) / 2;
    this.cb.pinchStart?.({ scale: 1, dScale: 1, cx: this.pinchPrevCx, cy: this.pinchPrevCy, dx: 0, dy: 0 });
  }

  private emitPinch(): void {
    const [a, b] = this.pair();
    const dist = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
    const cx = (a.x + b.x) / 2;
    const cy = (a.y + b.y) / 2;
    const info: PinchInfo = {
      scale: dist / this.pinchStartDist,
      dScale: dist / this.pinchPrevDist,
      cx,
      cy,
      dx: cx - this.pinchPrevCx,
      dy: cy - this.pinchPrevCy,
    };
    this.pinchPrevDist = dist;
    this.pinchPrevCx = cx;
    this.pinchPrevCy = cy;
    this.cb.pinch?.(info);
  }
}

export interface AttachOptions extends GestureOptions {
  /** Pointer types handled by the recognizer (default: touch + pen). */
  pointerTypes?: string[];
  /** Coordinates relative to the element instead of the viewport. */
  local?: boolean;
}

/**
 * Wire a recognizer to an element. Returns a disposer.
 * Coordinates are viewport (clientX/Y) unless `local` is set.
 */
export function attachGestures(el: HTMLElement, cb: GestureCallbacks, opts: AttachOptions = {}): () => void {
  const types = new Set(opts.pointerTypes ?? ['touch', 'pen']);
  const rec = new GestureRecognizer(cb, opts);
  let timer = 0;

  const pt = (e: PointerEvent) => {
    if (!opts.local) return { x: e.clientX, y: e.clientY };
    const r = el.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const armTimer = () => {
    window.clearTimeout(timer);
    if (opts.longPress === false) return;
    timer = window.setTimeout(() => rec.poll(performance.now()), (opts.longPressMs ?? 480) + 10);
  };

  const onDown = (e: PointerEvent) => {
    if (!types.has(e.pointerType)) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    const p = pt(e);
    rec.down(e.pointerId, p.x, p.y, performance.now(), e.pointerType);
    if (rec.activePointers === 1) armTimer();
    else window.clearTimeout(timer);
  };
  const onMove = (e: PointerEvent) => {
    if (!types.has(e.pointerType)) return;
    const p = pt(e);
    rec.move(e.pointerId, p.x, p.y, performance.now());
    if (rec.state !== 'pending') window.clearTimeout(timer);
  };
  const onUp = (e: PointerEvent) => {
    if (!types.has(e.pointerType)) return;
    const p = pt(e);
    rec.up(e.pointerId, p.x, p.y, performance.now());
    if (rec.activePointers === 0) window.clearTimeout(timer);
  };
  const onCancel = (e: PointerEvent) => {
    if (!types.has(e.pointerType)) return;
    rec.cancel(e.pointerId);
    window.clearTimeout(timer);
  };
  const onCtx = (e: Event) => {
    // Suppress the native long-press context menu / callout on touch.
    if ((e as PointerEvent).pointerType === 'touch' || rec.activePointers > 0) e.preventDefault();
  };

  el.addEventListener('pointerdown', onDown);
  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onCancel);
  el.addEventListener('lostpointercapture', onCancel);
  el.addEventListener('contextmenu', onCtx);

  return () => {
    window.clearTimeout(timer);
    el.removeEventListener('pointerdown', onDown);
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerup', onUp);
    el.removeEventListener('pointercancel', onCancel);
    el.removeEventListener('lostpointercapture', onCancel);
    el.removeEventListener('contextmenu', onCtx);
  };
}

/**
 * Zoom a camera whose content is centered at (viewW/2 + panX, viewH/2 + panY)
 * around a screen-space focal point, keeping the point under the fingers fixed.
 */
export function zoomAroundPoint(
  cam: { zoom: number; panX: number; panY: number },
  nextZoom: number,
  fx: number,
  fy: number,
  viewW: number,
  viewH: number
): void {
  const z0 = cam.zoom;
  if (z0 <= 0 || nextZoom === z0) {
    cam.zoom = nextZoom;
    return;
  }
  const k = nextZoom / z0;
  const ox = viewW / 2 + cam.panX;
  const oy = viewH / 2 + cam.panY;
  cam.panX = fx - viewW / 2 - (fx - ox) * k;
  cam.panY = fy - viewH / 2 - (fy - oy) * k;
  cam.zoom = nextZoom;
}
