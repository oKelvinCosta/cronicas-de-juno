import {
  cycleQualityPref,
  getQualityLabel,
  getQualityPref,
  isLowQuality,
  onQualityChange,
  type QualityPref,
} from '../platform/quality.ts';

function formatQualityButtonText(pref: QualityPref = getQualityPref()): string {
  const icon = pref === 'high' ? '✦' : pref === 'low' ? '📶' : '◐';
  return `${icon} ${getQualityLabel(pref)}`;
}

/**
 * Reusable compact button that cycles image quality between Auto / Alta / 4G.
 * Keeps its label and pressed state synced with any other quality toggle in the app.
 */
export function createQualityCycleButton(
  className: string,
  onChange?: (pref: QualityPref, isLow: boolean) => void
): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = className;

  const sync = () => {
    const pref = getQualityPref();
    btn.textContent = formatQualityButtonText(pref);
    btn.setAttribute(
      'title',
      'Qualidade das imagens: Auto (Alta no PC/S26 e 4G se conexão lenta), Alta (Desktop) ou 4G (Econômica).'
    );
    btn.classList.toggle('on', !isLowQuality());
  };

  btn.addEventListener('click', () => {
    const next = cycleQualityPref();
    sync();
    onChange?.(next, isLowQuality());
  });

  onQualityChange(() => sync());
  sync();
  return btn;
}
