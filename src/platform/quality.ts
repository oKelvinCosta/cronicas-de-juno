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

function detectLow(): boolean {
  if (pref === 'low') return true;
  if (pref === 'high') return false;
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

export function getQualityPref(): QualityPref {
  return pref;
}

export function isLowQuality(): boolean {
  return detectLow();
}

export function getMaxDpr(): number {
  return detectLow() ? 2 : 3;
}

export function setQualityPref(next: QualityPref): void {
  pref = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  const low = detectLow();
  for (const fn of listeners) fn(low);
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
