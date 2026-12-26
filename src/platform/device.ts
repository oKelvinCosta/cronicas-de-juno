/**
 * Device / form-factor helpers shared by the game and the stage editor.
 *
 * Sets classes on <html> so CSS can adapt without touching the desktop path:
 *   - `is-touch`      → primary pointer is coarse (phones / tablets) or the last
 *                       interaction was a touch (hybrid laptops flip dynamically).
 *   - `is-short`      → viewport height ≤ 500px (phones in landscape).
 *   - `is-narrow`     → viewport width ≤ 600px (phones in portrait).
 *   - `is-portrait` / `is-landscape`
 *   - `is-standalone` → running as an installed PWA.
 *
 * Also exposes `--app-h` (the real visible height, works around mobile URL
 * bars on browsers without `dvh`) and dispatches `juno:viewport` on change.
 */

export interface ViewportInfo {
  width: number;
  height: number;
  portrait: boolean;
  short: boolean;
  narrow: boolean;
  touch: boolean;
}

export const APP_VERSION = 'v1.2.12-mobile';

const SHORT_MAX_H = 500;
const NARROW_MAX_W = 600;

let initialized = false;
let touchMode = false;

function coarseQuery(): MediaQueryList | null {
  return typeof matchMedia === 'function' ? matchMedia('(pointer: coarse)') : null;
}

export function isTouchMode(): boolean {
  return touchMode;
}

export function getViewportInfo(): ViewportInfo {
  const width = window.innerWidth;
  const height = window.innerHeight;
  return {
    width,
    height,
    portrait: height > width,
    short: height <= SHORT_MAX_H,
    narrow: width <= NARROW_MAX_W,
    touch: touchMode,
  };
}

/** True when the device is a phone-sized touch screen (either orientation). */
export function isCompactTouch(): boolean {
  const v = getViewportInfo();
  return v.touch && (v.short || v.narrow);
}

export function isStandalone(): boolean {
  return (
    (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches) ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function setTouchMode(on: boolean): void {
  if (touchMode === on) return;
  touchMode = on;
  document.documentElement.classList.toggle('is-touch', on);
  window.dispatchEvent(new CustomEvent('juno:viewport', { detail: getViewportInfo() }));
}

function applyViewportClasses(): void {
  const v = getViewportInfo();
  const root = document.documentElement;
  root.classList.toggle('is-short', v.short);
  root.classList.toggle('is-narrow', v.narrow);
  root.classList.toggle('is-portrait', v.portrait);
  root.classList.toggle('is-landscape', !v.portrait);
  root.classList.toggle('is-standalone', isStandalone());
  root.style.setProperty('--app-h', `${v.height}px`);
  root.style.setProperty('--app-w', `${v.width}px`);
  window.dispatchEvent(new CustomEvent('juno:viewport', { detail: v }));
}

/** Idempotent. Call once at boot from each entry point. */
export function initDevice(): void {
  if (initialized) return;
  initialized = true;

  const mq = coarseQuery();
  touchMode = Boolean(mq?.matches);
  document.documentElement.classList.toggle('is-touch', touchMode);
  mq?.addEventListener?.('change', (e) => setTouchMode(e.matches));

  // Hybrid devices: follow the last real interaction.
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'touch') setTouchMode(true);
      else if (e.pointerType === 'mouse' && !mq?.matches) setTouchMode(false);
    },
    { capture: true, passive: true }
  );

  let raf = 0;
  const schedule = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(applyViewportClasses);
  };
  window.addEventListener('resize', schedule);
  window.addEventListener('orientationchange', () => setTimeout(applyViewportClasses, 120));
  window.visualViewport?.addEventListener('resize', schedule);

  // iOS Safari: block double-tap zoom & pinch-zoom of the page itself (the
  // canvases implement their own pinch). `touch-action` handles most browsers.
  document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false } as AddEventListenerOptions);
  document.addEventListener('dblclick', (e) => {
    if (touchMode) e.preventDefault();
  });

  applyViewportClasses();
}

/**
 * Enter fullscreen and (where supported — Android Chrome) lock to landscape.
 * Must be called from a user gesture. Silently degrades on iOS.
 */
export async function enterImmersiveLandscape(): Promise<boolean> {
  const root = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
  try {
    if (!document.fullscreenElement) {
      if (root.requestFullscreen) await root.requestFullscreen({ navigationUI: 'hide' });
      else if (root.webkitRequestFullscreen) await root.webkitRequestFullscreen();
    }
  } catch {
    /* not allowed — ignore */
  }
  try {
    const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    if (orientation?.lock) await orientation.lock('landscape');
  } catch {
    /* lock unsupported (iOS / desktop) — ignore */
  }
  return Boolean(document.fullscreenElement);
}

export async function exitImmersive(): Promise<void> {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
  } catch {
    /* ignore */
  }
}

export function canFullscreen(): boolean {
  const root = document.documentElement as HTMLElement & { webkitRequestFullscreen?: unknown };
  return Boolean(root.requestFullscreen || root.webkitRequestFullscreen);
}

/** Light haptic tick on supported devices (Android). */
export function haptic(ms = 8): void {
  if (!touchMode) return;
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* ignore */
  }
}
