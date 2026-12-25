import './sharedStyles.css';

/**
 * Injects shared design tokens, scrollbar styling, and reusable button classes once.
 */
export function ensureSharedUiStyles(): void {
  // Styles are statically bundled via ./sharedStyles.css into dist/game.css and dist/editor.css.
}

/**
 * Strips redundant chapter prefixes ("Fase 1: ") and prototype version suffixes (" v2")
 * for clean UI presentation while preserving the underlying stage data.
 */
export function cleanStageDisplayName(name: string): string {
  const raw = String(name ?? '').trim();
  if (!raw) return '';
  const cleaned = raw
    .replace(/^(?:Fase|Stage)\s+\d+\s*[-:•]\s*/i, '')
    .replace(/\s+v\d+(?:\.\d+)?$/i, '')
    .trim();
  return cleaned || raw;
}

/**
 * Escapes HTML special characters for safe template rendering.
 */
export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Enables native closedby="any" light dismiss with a pointer fallback for Safari/older engines,
 * and clears stale returnValue on close.
 */
export function enableDialogLightDismiss(dlg: HTMLDialogElement): void {
  dlg.setAttribute('closedby', 'any');

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e: PointerEvent): boolean => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dlg.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dlg.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        dlg.close();
      }
      pressedOutside = false;
    });
  }

  dlg.addEventListener('close', () => {
    dlg.returnValue = '';
  });
}
