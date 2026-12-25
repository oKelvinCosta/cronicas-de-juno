/**
 * Rendering quality profile shared across the game.
 *
 * `auto` selects `low` on touch devices with constrained hardware (<= 4 GB RAM
 * or <= 4 cores) or compact phones so battles stay smooth and cool. Players can
 * override between `high` and `low` from the in-battle menu.
 */

import { isCompactTouch, isTouchMode } from './device.ts';

export type QualityPref = 'auto' | 'high' | 'low';

const STORAGE_KEY = 'juno.quality';

let pref: QualityPref = loadPref();
const listeners = new Set<(low: boolean) => void>();

function loadPref(): QualityPref {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === 'high' || v === 'low' || v === 'auto') return v;
  } catch {
    /* storage unavailable */
  }
  return 'auto';
}

type NetworkInfo = {
  saveData?: boolean;
  effectiveType?: string;
};

function getNetworkInfo(): NetworkInfo | null {
  const nav = navigator as Navigator & { connection?: NetworkInfo };
  return nav.connection ?? null;
}

function detectLow(): boolean {
  if (pref === 'low') return true;
  if (pref === 'high') return false;
  const conn = getNetworkInfo();
  if (conn?.saveData) return true;
  if (conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g' || conn?.effectiveType === '3g') {
    return true;
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  const mem = nav.deviceMemory;
  const cores = navigator.hardwareConcurrency;
  if (typeof mem === 'number' && mem > 0 && mem <= 4) return true;
  if (typeof cores === 'number' && cores > 0 && cores <= 4 && isTouchMode()) return true;
  // Don't force low quality on flagship phones that report >= 6 GB RAM / > 4 cores.
  const hasKnownGoodSpecs =
    (typeof mem === 'number' && mem > 4) || (typeof cores === 'number' && cores > 4);
  if (hasKnownGoodSpecs) return false;
  return isCompactTouch();
}

export function syncQualityClass(): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('quality-4g', detectLow());
}

export function getQualityPref(): QualityPref {
  return pref;
}

export function getQualityLabel(target: QualityPref = pref): string {
  switch (target) {
    case 'high':
      return 'Alta';
    case 'low':
      return '4G';
    default:
      return detectLow() ? 'Auto (4G)' : 'Auto (Alta)';
  }
}

export function isLowQuality(): boolean {
  return detectLow();
}

export function getMaxDpr(): number {
  return detectLow() ? 1.25 : 2;
}

/**
 * Resolves a runtime image path to `./assets-mobile/...` when active quality is `low` (4G),
 * leaving external URLs, data URLs, and PWA icons untouched.
 */
export function resolveAssetUrl(url: string): string {
  if (!url || !detectLow()) return url;
  if (url.startsWith('./assets/') && !url.startsWith('./assets/icons/')) {
    return url.replace('./assets/', './assets-mobile/');
  }
  if (url.startsWith('assets/') && !url.startsWith('assets/icons/')) {
    return url.replace('assets/', 'assets-mobile/');
  }
  return url;
}

export function setQualityPref(next: QualityPref): void {
  pref = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  syncQualityClass();
  const low = detectLow();
  for (const fn of listeners) fn(low);
}

export function cycleQualityPref(): QualityPref {
  const order: QualityPref[] = ['auto', 'high', 'low'];
  const idx = order.indexOf(pref);
  const next = order[(idx + 1) % order.length];
  setQualityPref(next);
  return next;
}

export function toggleQuality(): boolean {
  const next: QualityPref = detectLow() ? 'high' : 'low';
  setQualityPref(next);
  return next === 'low';
}

export function onQualityChange(fn: (low: boolean) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Keep root CSS class aligned on initial load.
syncQualityClass();
