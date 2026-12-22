/**
 * PWA registration and install prompt hook.
 *
 * Expects an optional button with id `installAppBtn` (created hidden by the
 * title screen). When the browser fires `beforeinstallprompt`, the button is
 * revealed; on click, the native install prompt opens.
 *
 * Safe to call under `file://` or browsers without Service Worker support.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let wired = false;

function syncInstallButton(): void {
  const btn = document.getElementById('installAppBtn') as HTMLButtonElement | null;
  if (!btn) return;
  const show = Boolean(deferredPrompt);
  btn.classList.toggle('hidden', !show);
  btn.hidden = !show;
  if (show && !btn.dataset.pwaBound) {
    btn.dataset.pwaBound = '1';
    btn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      const ev = deferredPrompt;
      deferredPrompt = null;
      syncInstallButton();
      try {
        await ev.prompt();
        await ev.userChoice;
      } catch {
        /* dismissed */
      }
    });
  }
}

export function initPWA(): void {
  if (wired) return;
  wired = true;

  // Register Service Worker only on secure origins (https or localhost).
  const isHttp = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (isHttp && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        /* offline / unsupported — ignore */
      });
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    syncInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    syncInstallButton();
  });

  // In case the title screen mounts after `beforeinstallprompt` fires.
  const mo = new MutationObserver(() => {
    if (deferredPrompt) syncInstallButton();
  });
  mo.observe(document.body, { childList: true, subtree: true });
}
