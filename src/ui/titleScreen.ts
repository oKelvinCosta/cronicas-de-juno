import { enableDialogLightDismiss, ensureSharedUiStyles } from './sharedStyles.ts';
import { APP_VERSION, enterImmersiveLandscape } from '../platform/device.ts';
import { createQualityCycleButton } from './qualityToggle.ts';

export interface TitleScreenCallbacks {
  onContinue: () => void;
  onNewGame: () => void;
  onToggleMusic: () => void;
  onToggleMute: () => void;
  onToggleSpeed: () => void;
  onMusicVolumeChange?: (volume: number) => void;
  onSfxVolumeChange?: (volume: number) => void;
  onOpenGuide: () => void;
  onOpenEditor?: () => void;
  onOpenCampaignFlow?: () => void;
  onImportStageJson: (file: File) => void;
  onClearCustomStages: () => void;
}

export interface TitleScreenShowOptions {
  hasSave: boolean;
  muted: boolean;
  musicMuted: boolean;
  fastMode: boolean;
  musicVolume?: number;
  sfxVolume?: number;
}

export interface TitleScreenAudioOptions {
  muted: boolean;
  musicMuted: boolean;
  fastMode: boolean;
  musicVolume?: number;
  sfxVolume?: number;
}

type MenuActionId = 'continue' | 'newgame' | 'options' | 'credits';

const STYLE_ID = 'juno-title-screen-css';
const OVERLAY_ID = 'titleScreenOverlay';

const PARTICLES: Array<{ left: string; top: string; size: number; delay: string; dur: string; dx: string }> = [
  { left: '12%', top: '76%', size: 4, delay: '0s', dur: '7.5s', dx: '18px' },
  { left: '22%', top: '84%', size: 3, delay: '1.2s', dur: '8.8s', dx: '-14px' },
  { left: '31%', top: '70%', size: 5, delay: '2.6s', dur: '7.2s', dx: '22px' },
  { left: '39%', top: '88%', size: 3, delay: '0.7s', dur: '9.4s', dx: '-10px' },
  { left: '46%', top: '78%', size: 4, delay: '3.1s', dur: '8.1s', dx: '16px' },
  { left: '54%', top: '82%', size: 3, delay: '1.8s', dur: '7.9s', dx: '-18px' },
  { left: '61%', top: '73%', size: 5, delay: '0.4s', dur: '8.5s', dx: '14px' },
  { left: '68%', top: '86%', size: 4, delay: '2.9s', dur: '9.1s', dx: '-20px' },
  { left: '77%', top: '74%', size: 3, delay: '1.5s', dur: '7.6s', dx: '12px' },
  { left: '85%', top: '82%', size: 4, delay: '3.7s', dur: '8.4s', dx: '-16px' },
  { left: '18%', top: '52%', size: 3, delay: '4.1s', dur: '9.6s', dx: '14px' },
  { left: '73%', top: '54%', size: 3, delay: '2.2s', dur: '8.9s', dx: '-12px' },
];

const TITLE_CSS = `
/* ── Crônicas de Juno: Title Screen (Tactics Ogre Reborn inspired) ───── */
#${OVERLAY_ID} {
  position: fixed;
  inset: 0;
  z-index: 65;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: clamp(20px, 4vh, 42px) 20px clamp(28px, 4.2vh, 44px);
  overflow: hidden;
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  background: #0d1422;
}
#${OVERLAY_ID}.hidden {
  display: none !important;
}
.jts-bg {
  position: absolute;
  inset: 0;
  background: url('./assets/bg/title-mural-juno.webp') center/cover no-repeat;
  transform: scale(1.02);
  filter: saturate(1.05) contrast(1.03);
  pointer-events: none;
}
html.quality-4g .jts-bg {
  background-image: url('./assets-mobile/bg/title-mural-juno.webp');
}
.jts-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 42%, rgba(8, 13, 24, 0) 32%, rgba(5, 9, 18, 0.56) 76%, rgba(4, 7, 14, 0.88) 100%),
    linear-gradient(180deg, rgba(5, 9, 18, 0.68) 0%, rgba(7, 11, 22, 0.14) 24%, rgba(8, 13, 24, 0.04) 44%, rgba(6, 10, 20, 0.24) 60%, rgba(5, 9, 18, 0.86) 81%, rgba(4, 7, 14, 0.96) 100%);
  pointer-events: none;
}
.jts-particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.jts-mote {
  position: absolute;
  border-radius: 999px;
  background: radial-gradient(circle, #fffbeb 0%, #fde047 55%, rgba(245, 158, 11, 0) 100%);
  box-shadow: 0 0 10px rgba(253, 224, 71, 0.75);
  opacity: 0;
  animation: jtsFloat var(--jts-dur, 8s) var(--jts-delay, 0s) ease-in-out infinite;
}
@keyframes jtsFloat {
  0% { opacity: 0; transform: translate3d(0, 16px, 0) scale(0.75); }
  20% { opacity: 0.75; }
  75% { opacity: 0.55; }
  100% { opacity: 0; transform: translate3d(var(--jts-dx, 12px), -140px, 0) scale(1.15); }
}

/* Top-right Admin Menu */
.jts-admin-wrap {
  position: fixed;
  top: 16px;
  right: 18px;
  z-index: 68;
}
.jts-admin-btn {
  height: 32px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.52);
  background: rgba(14, 21, 36, 0.88);
  color: rgba(250, 238, 208, 0.9);
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  opacity: 0.84;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
  transition: opacity 0.14s, border-color 0.14s, filter 0.14s;
}
.jts-admin-btn:hover,
.jts-admin-btn.open {
  opacity: 1;
  border-color: var(--juno-gold-bright, #fae3a2);
  filter: brightness(1.12);
}
.jts-admin-btn:focus-visible,
.jts-admin-item:focus-visible,
.jts-menu-btn:focus-visible,
.jts-inline-btn:focus-visible,
.jts-dlg-btn:focus-visible,
.jts-dlg-close:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}
.jts-admin-drop {
  position: absolute;
  top: 40px;
  right: 0;
  min-width: 224px;
  border-radius: 12px;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(28, 41, 64, 0.98), rgba(13, 20, 35, 0.99)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.78));
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.72);
}
.jts-admin-drop.hidden {
  display: none;
}
.jts-admin-meta {
  padding: 4px 10px 3px;
  font-size: 10px;
  color: var(--juno-text-muted, #9eb0c9);
  text-transform: uppercase;
  letter-spacing: 0.75px;
}
.jts-admin-item {
  width: 100%;
  padding: 9px 11px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--juno-text, #f8f5ec);
  font-size: 12px;
  font-weight: 600;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.12s, border-color 0.12s;
}
.jts-admin-item:hover {
  background: rgba(236, 201, 116, 0.14);
  border-color: rgba(223, 195, 125, 0.42);
}
.jts-admin-item.danger { color: #fecaca; }
.jts-admin-item.danger:hover {
  background: rgba(239, 68, 68, 0.16);
  border-color: rgba(248, 113, 113, 0.42);
}
.jts-admin-sep {
  height: 1px;
  margin: 2px 6px;
  background: rgba(223, 195, 125, 0.22);
}

/* Stage Composition: High Crest + Open Mural Center + Floating Lower-Center Menu */
.jts-center {
  position: relative;
  z-index: 2;
  flex: 1;
  width: min(860px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  min-height: 0;
}
.jts-logo-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4px 20px 8px;
  background: radial-gradient(ellipse at 50% 52%, rgba(6, 10, 20, 0.45) 0%, rgba(6, 10, 20, 0) 74%);
  animation: jtsRevealDown 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes jtsRevealDown {
  from { opacity: 0.72; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}
.jts-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: clamp(30px, 4.3vw, 52px);
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1.05;
  text-transform: uppercase;
  background: linear-gradient(115deg, #f3d078 8%, #fffbeb 38%, #e2a93b 62%, #fbe5a2 92%);
  background-size: 220% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 3px 0 rgba(12, 16, 26, 0.96)) drop-shadow(0 12px 26px rgba(0, 0, 0, 0.92));
  animation: jtsGoldSweep 7s linear infinite;
}
@keyframes jtsGoldSweep {
  0% { background-position: -120% center; }
  100% { background-position: 220% center; }
}
.jts-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: min(340px, 74vw);
  margin: 9px 0 7px;
}
.jts-ornament span {
  flex: 1;
  height: 1.5px;
  background: linear-gradient(90deg, transparent, rgba(250, 227, 162, 0.88));
}
.jts-ornament span:last-child {
  background: linear-gradient(90deg, rgba(250, 227, 162, 0.88), transparent);
}
.jts-ornament i {
  width: 8px;
  height: 8px;
  display: block;
  transform: rotate(45deg);
  background: #fef08a;
  border: 1px solid #b45309;
  box-shadow: 0 0 12px rgba(253, 224, 71, 0.9);
}
.jts-subtitle {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: clamp(13px, 1.85vw, 18px);
  font-weight: 600;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: #eef6ff;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.96), 0 0 20px rgba(8, 13, 24, 0.92);
}

/* Floating Borderless Menu (Tactics Ogre Reborn style) */
.jts-menu-nav {
  width: min(380px, 92vw);
  padding: 12px 16px 4px;
  background: radial-gradient(ellipse at 50% 48%, rgba(5, 9, 18, 0.64) 0%, rgba(5, 9, 18, 0.22) 56%, rgba(5, 9, 18, 0) 80%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  animation: jtsRevealUp 0.26s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes jtsRevealUp {
  from { opacity: 0.72; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.jts-menu-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}
.jts-menu-btn {
  position: relative;
  width: min(330px, 86vw);
  height: 41px;
  padding: 0 28px;
  border: none;
  border-radius: 0;
  background: transparent;
  color: rgba(244, 235, 212, 0.9);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.96), 0 0 14px rgba(0, 0, 0, 0.85);
  transition: color 0.14s ease, transform 0.14s ease;
}
.jts-menu-btn::before,
.jts-menu-btn::after {
  content: '';
  position: absolute;
  left: 8%;
  right: 8%;
  height: 1px;
  opacity: 0;
  pointer-events: none;
  background: linear-gradient(90deg, transparent 0%, rgba(250, 227, 162, 0.72) 50%, transparent 100%);
  transition: opacity 0.15s ease;
}
.jts-menu-btn::before { top: 0; }
.jts-menu-btn::after { bottom: 0; }

.jts-menu-btn.focused:not([aria-disabled="true"]),
.jts-menu-btn:hover:not([aria-disabled="true"]) {
  background: linear-gradient(
    90deg,
    rgba(212, 161, 61, 0) 0%,
    rgba(196, 138, 34, 0.24) 24%,
    rgba(235, 186, 74, 0.34) 50%,
    rgba(196, 138, 34, 0.24) 76%,
    rgba(212, 161, 61, 0) 100%
  );
  color: #fffdf5;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.96), 0 0 16px rgba(250, 204, 21, 0.42);
}
.jts-menu-btn.focused:not([aria-disabled="true"])::before,
.jts-menu-btn.focused:not([aria-disabled="true"])::after,
.jts-menu-btn:hover:not([aria-disabled="true"])::before,
.jts-menu-btn:hover:not([aria-disabled="true"])::after {
  opacity: 1;
}
.jts-menu-btn[aria-disabled="true"] {
  opacity: 0.35;
  cursor: not-allowed;
}
.jts-menu-inner {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.jts-cursor {
  position: absolute;
  right: calc(100% + 14px);
  top: 50%;
  transform: translateY(-50%);
  font-size: 14px;
  color: #fde047;
  text-shadow: 0 0 12px rgba(250, 204, 21, 0.95);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.12s ease;
}
.jts-menu-btn.focused:not([aria-disabled="true"]) .jts-cursor {
  opacity: 1;
  animation: jtsCursorBob 1.1s ease-in-out infinite;
}
@keyframes jtsCursorBob {
  0%, 100% { transform: translate(0, -50%); }
  50% { transform: translate(4px, -50%); }
}
.jts-menu-label {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

/* Inline New Game Confirmation */
.jts-confirm-box {
  width: min(350px, 90vw);
  margin-top: 4px;
  padding: 11px 13px;
  border-radius: 10px;
  background: rgba(11, 17, 30, 0.96);
  border: 1px solid rgba(251, 146, 60, 0.65);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.72), inset 0 0 16px rgba(154, 52, 18, 0.22);
  display: flex;
  flex-direction: column;
  gap: 9px;
  text-align: left;
}
.jts-confirm-box.hidden {
  display: none;
}
.jts-confirm-msg {
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
  color: #ffedd5;
}
.jts-confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
.jts-inline-btn {
  height: 32px;
  padding: 0 13px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid rgba(223, 195, 125, 0.52);
  background: rgba(24, 34, 54, 0.94);
  color: #f8f5ec;
}
.jts-inline-btn:hover { filter: brightness(1.14); border-color: #fae3a2; }
.jts-inline-btn.danger {
  border-color: rgba(251, 146, 60, 0.78);
  background: linear-gradient(180deg, #ea580c, #9a3412);
  color: #fffbeb;
}

.jts-kbd-tip {
  margin-top: 2px;
  font-size: 10.5px;
  color: rgba(214, 224, 240, 0.68);
  letter-spacing: 0.05em;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.95);
}
.jts-footer-ver {
  position: absolute;
  bottom: 11px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  font-size: 10.5px;
  color: rgba(226, 232, 240, 0.58);
  letter-spacing: 0.09em;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.9);
  white-space: nowrap;
}
.jts-version-badge {
  position: absolute;
  bottom: max(10px, env(safe-area-inset-bottom, 0px));
  left: max(12px, env(safe-area-inset-left, 0px));
  z-index: 6;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #fde68a;
  background: rgba(12, 18, 32, 0.82);
  border: 1px solid rgba(250, 227, 162, 0.55);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.48);
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}

/* Native <dialog> Modals for Options & Credits */
dialog.jts-dialog {
  margin: auto;
  padding: 0;
  width: min(480px, calc(100vw - 28px));
  max-height: calc(100vh - 36px);
  border-radius: 15px;
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.82));
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(28, 41, 64, 0.98), rgba(13, 20, 35, 0.99)));
  color: var(--juno-text, #f8f5ec);
  box-shadow: 0 22px 58px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  overflow: hidden;
}
dialog.jts-dialog:modal {
  overscroll-behavior: contain;
}
dialog.jts-dialog::backdrop {
  background: rgba(5, 8, 16, 0.78);
  overflow: hidden;
  overscroll-behavior: contain;
}
.jts-dlg-body {
  padding: 18px 20px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.jts-dlg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--juno-border-subtle, rgba(223, 195, 125, 0.28));
}
.jts-dlg-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 20px;
  color: var(--juno-gold-bright, #fae3a2);
}
.jts-dlg-close {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.92);
  color: #f8f5ec;
  font-size: 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.jts-dlg-close:hover { border-color: #fef08a; filter: brightness(1.18); }

.jts-opt-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.jts-opt-ctrl {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.jts-opt-vol {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  color: #fae3a2;
  font-variant-numeric: tabular-nums;
}
.jts-opt-vol input[type="range"] {
  width: 78px;
  accent-color: #ecc974;
  cursor: pointer;
}
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.jts-opt-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.26);
}
.jts-opt-info strong {
  display: block;
  font-size: 13px;
  color: #fef8e8;
}
.jts-opt-info span {
  display: block;
  font-size: 11px;
  color: var(--juno-text-muted, #9eb0c9);
  margin-top: 2px;
}
.jts-dlg-btn {
  min-width: 116px;
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(24, 34, 54, 0.94);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.12s, border-color 0.12s;
}
.jts-dlg-btn:hover { filter: brightness(1.14); border-color: #fef08a; }
.jts-dlg-btn.on {
  background: linear-gradient(135deg, rgba(164, 114, 24, 0.95), rgba(102, 66, 14, 0.96));
  border-color: #fde047;
  color: #fffbeb;
}
.jts-dlg-btn.primary {
  background: linear-gradient(135deg, #d4a13d, #9d6d19);
  border-color: #fef08a;
  color: #17141d;
  font-weight: 800;
}
.jts-credits-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 12.5px;
  line-height: 1.5;
  color: #dce6f5;
}
.jts-credits-card {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.24);
}
.jts-credits-card h2 {
  margin: 0 0 4px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #fde68a;
}
.jts-credits-card p {
  margin: 0;
  font-size: 12px;
  color: #cbd5e1;
}
.jts-dlg-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 4px;
}

/* Touch Fullscreen Button & Portrait Orientation Hint */
.jts-fs-btn {
  display: none;
  position: fixed;
  top: max(12px, env(safe-area-inset-top, 0px));
  left: max(14px, env(safe-area-inset-left, 0px));
  z-index: 68;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.62);
  background: rgba(14, 21, 36, 0.9);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  align-items: center;
  gap: 6px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
}
html.is-touch .jts-fs-btn {
  display: inline-flex;
}
html.is-standalone .jts-fs-btn {
  display: none;
}

.jts-orient-hint {
  display: none;
  margin-top: 4px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(14, 21, 36, 0.84);
  border: 1px solid rgba(250, 227, 162, 0.42);
  color: #fde68a;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9);
}
html.is-touch.is-portrait .jts-orient-hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

#installAppBtn {
  margin-top: 4px;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid rgba(250, 227, 162, 0.72);
  background: linear-gradient(145deg, rgba(28, 42, 68, 0.94), rgba(14, 21, 36, 0.96));
  color: #fef3c7;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
}
#installAppBtn.hidden,
#installAppBtn[hidden] {
  display: none !important;
}

/* Touch mode sizing & keyboard tip swap */
html.is-touch .jts-kbd-tip {
  display: none;
}
html.is-touch .jts-admin-wrap {
  top: max(12px, env(safe-area-inset-top, 0px));
  right: max(14px, env(safe-area-inset-right, 0px));
}
html.is-touch .jts-admin-btn {
  min-height: 44px;
  padding: 0 14px;
  font-size: 12px;
}
html.is-touch .jts-admin-drop {
  top: 50px;
  max-height: calc(var(--app-h, 100dvh) - 68px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
html.is-touch .jts-admin-item {
  min-height: 44px;
  font-size: 12.5px;
}
html.is-touch .jts-menu-btn {
  min-height: 44px;
  height: 44px;
}
html.is-touch .jts-inline-btn {
  min-height: 44px;
  padding: 0 16px;
  font-size: 12px;
}
html.is-touch .jts-dlg-close {
  width: 44px;
  height: 44px;
  font-size: 20px;
}
html.is-touch .jts-dlg-btn {
  min-height: 44px;
  font-size: 12.5px;
}

@media (pointer: coarse) {
  .jts-menu-btn,
  .jts-inline-btn,
  .jts-dlg-btn,
  .jts-admin-btn,
  .jts-admin-item {
    min-height: 44px;
  }
  .jts-dlg-close {
    width: 44px;
    height: 44px;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short #${OVERLAY_ID} {
  height: var(--app-h, 100dvh);
  padding: max(12px, env(safe-area-inset-top, 0px)) max(18px, env(safe-area-inset-right, 0px)) max(22px, env(safe-area-inset-bottom, 0px)) max(18px, env(safe-area-inset-left, 0px));
}
html.is-short .jts-center {
  flex-direction: row;
  align-items: center;
  justify-content: space-evenly;
  gap: 18px;
  padding-top: 28px;
  width: 100%;
}
html.is-short .jts-logo-block {
  flex: 1 1 48%;
  padding: 6px 12px;
}
html.is-short .jts-title {
  font-size: clamp(24px, 4.4vw, 38px);
}
html.is-short .jts-subtitle {
  font-size: clamp(11.5px, 1.8vw, 15px);
  letter-spacing: 0.2em;
}
html.is-short .jts-menu-nav {
  flex: 0 1 320px;
  width: min(320px, 46vw);
  padding: 10px 12px;
  gap: 4px;
  border-radius: 16px;
  background: radial-gradient(ellipse at center, rgba(10, 15, 28, 0.72) 0%, rgba(10, 15, 28, 0.42) 68%, rgba(10, 15, 28, 0) 100%);
}
html.is-short .jts-menu-btn {
  width: 100%;
  height: 44px;
  min-height: 44px;
  padding: 0 18px;
}
html.is-short .jts-menu-label {
  font-size: 15.5px;
}
html.is-short .jts-confirm-box {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 70;
  width: min(360px, calc(100vw - 32px));
}
html.is-short .jts-footer-ver {
  bottom: max(5px, env(safe-area-inset-bottom, 0px));
  font-size: 10px;
}
html.is-short dialog.jts-dialog {
  max-height: calc(var(--app-h, 100dvh) - 18px);
  width: min(560px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
}
html.is-short .jts-dlg-body {
  padding: 12px 16px;
  max-height: calc(var(--app-h, 100dvh) - 22px);
  gap: 10px;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
html.is-short .jts-opt-row {
  padding: 8px 10px;
}

@media (max-height: 500px) {
  #${OVERLAY_ID} {
    height: var(--app-h, 100dvh);
    padding: max(12px, env(safe-area-inset-top, 0px)) max(18px, env(safe-area-inset-right, 0px)) max(22px, env(safe-area-inset-bottom, 0px)) max(18px, env(safe-area-inset-left, 0px));
  }
  .jts-center {
    flex-direction: row;
    align-items: center;
    justify-content: space-evenly;
    gap: 18px;
    padding-top: 28px;
    width: 100%;
  }
  .jts-logo-block {
    flex: 1 1 48%;
    padding: 6px 12px;
  }
  .jts-title {
    font-size: clamp(24px, 4.4vw, 38px);
  }
  .jts-subtitle {
    font-size: clamp(11.5px, 1.8vw, 15px);
    letter-spacing: 0.2em;
  }
  .jts-menu-nav {
    flex: 0 1 320px;
    width: min(320px, 46vw);
    padding: 8px 12px;
    gap: 4px;
  }
  .jts-menu-btn {
    width: 100%;
    height: 44px;
    min-height: 44px;
    padding: 0 18px;
  }
  .jts-menu-label {
    font-size: 15.5px;
  }
  .jts-footer-ver {
    bottom: max(5px, env(safe-area-inset-bottom, 0px));
    font-size: 10px;
  }
  dialog.jts-dialog {
    max-height: calc(var(--app-h, 100dvh) - 18px);
    width: min(560px, calc(100vw - 24px));
  }
  .jts-dlg-body {
    padding: 12px 16px;
    max-height: calc(var(--app-h, 100dvh) - 22px);
    gap: 10px;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
}

@media (orientation: portrait) {
  #${OVERLAY_ID} {
    padding: max(68px, calc(env(safe-area-inset-top, 0px) + 56px)) max(14px, env(safe-area-inset-right, 0px)) max(30px, calc(env(safe-area-inset-bottom, 0px) + 22px)) max(14px, env(safe-area-inset-left, 0px));
  }
  dialog.jts-dialog {
    max-height: calc(var(--app-h, 100dvh) - 24px);
  }
  .jts-dlg-body {
    max-height: calc(var(--app-h, 100dvh) - 28px);
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .jts-opt-row {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jts-mote,
  .jts-title,
  .jts-cursor,
  .jts-logo-block,
  .jts-menu-nav {
    animation: none !important;
  }
  .jts-mote { opacity: 0.35; }
}
`;

export class TitleScreenUI {
  private cb: TitleScreenCallbacks;
  private overlay: HTMLElement;
  private visible = false;
  private hasSave = false;
  private audioOpts: TitleScreenAudioOptions = {
    muted: false,
    musicMuted: false,
    fastMode: false,
    musicVolume: 0.78,
    sfxVolume: 0.85,
  };
  private optMusicRange!: HTMLInputElement;
  private optMusicPct!: HTMLElement;
  private optSfxRange!: HTMLInputElement;
  private optSfxPct!: HTMLElement;
  private focusedIdx = 0;
  private confirmOpen = false;
  private adminOpen = false;

  private menuButtons = new Map<MenuActionId, HTMLButtonElement>();
  private confirmBox!: HTMLElement;
  private cancelConfirmBtn!: HTMLButtonElement;
  private doConfirmBtn!: HTMLButtonElement;

  private adminBtn!: HTMLButtonElement;
  private adminDrop!: HTMLElement;
  private importInput!: HTMLInputElement;

  private optionsDialog!: HTMLDialogElement;
  private optMusicBtn!: HTMLButtonElement;
  private optSfxBtn!: HTMLButtonElement;
  private optSpeedBtn!: HTMLButtonElement;
  private creditsDialog!: HTMLDialogElement;

  private readonly orderedActions: MenuActionId[] = ['continue', 'newgame', 'options', 'credits'];
  private keyBound = false;

  private readonly onWindowKeyDown = (e: KeyboardEvent): void => {
    if (!this.visible) return;
    if (document.querySelector('.jc-help-backdrop')) return;

    if (this.adminOpen && e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.setAdminOpen(false);
      this.adminBtn.focus();
      return;
    }

    if (this.optionsDialog.open || this.creditsDialog.open) {
      return;
    }

    if (this.confirmOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.closeNewGameConfirm();
      }
      return;
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      e.stopPropagation();
      const enabled = this.getEnabledActions();
      if (enabled.length === 0) return;
      const curAction = this.orderedActions[this.focusedIdx];
      let pos = enabled.indexOf(curAction);
      if (pos === -1) pos = 0;
      else if (e.key === 'Home') pos = 0;
      else if (e.key === 'End') pos = enabled.length - 1;
      else if (e.key === 'ArrowDown') pos = (pos + 1) % enabled.length;
      else pos = (pos - 1 + enabled.length) % enabled.length;

      const nextAction = enabled[pos];
      this.setFocusedAction(nextAction, true);
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (!this.overlay.contains(target) ||
          target.closest('.jts-admin-wrap') ||
          target.closest('.jts-confirm-box'))
      ) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const action = this.orderedActions[this.focusedIdx];
      this.activateAction(action);
    }
  };

  private readonly onDocumentClick = (e: MouseEvent): void => {
    if (!this.visible || !this.adminOpen) return;
    const t = e.target as Node | null;
    if (t && !this.adminDrop.contains(t) && !this.adminBtn.contains(t)) {
      this.setAdminOpen(false);
    }
  };

  constructor(cb: TitleScreenCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.overlay = this.buildOverlay();
    document.body.appendChild(this.overlay);
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = TITLE_CSS;
    document.head.appendChild(style);
  }

  private buildOverlay(): HTMLElement {
    const existing = document.getElementById(OVERLAY_ID);
    if (existing) existing.remove();

    const root = document.createElement('div');
    root.id = OVERLAY_ID;
    root.className = 'hidden';

    const bg = document.createElement('div');
    bg.className = 'jts-bg';
    const vignette = document.createElement('div');
    vignette.className = 'jts-vignette';
    const particles = document.createElement('div');
    particles.className = 'jts-particles';
    particles.setAttribute('aria-hidden', 'true');

    for (const p of PARTICLES) {
      const mote = document.createElement('span');
      mote.className = 'jts-mote';
      mote.style.left = p.left;
      mote.style.top = p.top;
      mote.style.width = `${p.size}px`;
      mote.style.height = `${p.size}px`;
      mote.style.setProperty('--jts-delay', p.delay);
      mote.style.setProperty('--jts-dur', p.dur);
      mote.style.setProperty('--jts-dx', p.dx);
      particles.appendChild(mote);
    }

    // Discreet Admin Menu (top-right)
    const adminWrap = document.createElement('div');
    adminWrap.className = 'jts-admin-wrap';

    this.adminBtn = document.createElement('button');
    this.adminBtn.type = 'button';
    this.adminBtn.className = 'jts-admin-btn';
    this.adminBtn.setAttribute('aria-haspopup', 'menu');
    this.adminBtn.setAttribute('aria-expanded', 'false');
    this.adminBtn.title = 'Ferramentas de Administração e Editor';
    this.adminBtn.innerHTML = '<span>⚙</span><span>Admin</span>';
    this.adminBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setAdminOpen(!this.adminOpen);
    });

    this.adminDrop = document.createElement('div');
    this.adminDrop.className = 'jts-admin-drop hidden';
    this.adminDrop.setAttribute('role', 'menu');

    const adminMeta = document.createElement('div');
    adminMeta.className = 'jts-admin-meta';
    adminMeta.textContent = 'Ferramentas';

    const editorBtn = document.createElement(this.cb.onOpenEditor ? 'button' : 'a');
    if (editorBtn instanceof HTMLAnchorElement) {
      editorBtn.href = './editor.html';
    } else {
      editorBtn.type = 'button';
      editorBtn.addEventListener('click', () => {
        this.setAdminOpen(false);
        this.cb.onOpenEditor?.();
      });
    }
    editorBtn.className = 'jts-admin-item';
    editorBtn.setAttribute('role', 'menuitem');
    editorBtn.innerHTML = '<span>🛠</span><span>Editor de Fases</span>';

    const flowBtn = document.createElement('button');
    flowBtn.type = 'button';
    flowBtn.className = 'jts-admin-item';
    flowBtn.setAttribute('role', 'menuitem');
    flowBtn.innerHTML = '<span>◈</span><span>Fluxograma &amp; Mapa</span>';
    flowBtn.addEventListener('click', () => {
      this.setAdminOpen(false);
      this.cb.onOpenCampaignFlow?.();
    });

    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'jts-admin-item';
    importBtn.setAttribute('role', 'menuitem');
    importBtn.innerHTML = '<span>📂</span><span>Importar Fase (JSON)</span>';

    this.importInput = document.createElement('input');
    this.importInput.type = 'file';
    this.importInput.accept = '.json,application/json';
    this.importInput.className = 'hidden';
    this.importInput.style.display = 'none';

    importBtn.addEventListener('click', () => {
      this.setAdminOpen(false);
      this.importInput.value = '';
      this.importInput.click();
    });
    this.importInput.addEventListener('change', () => {
      const file = this.importInput.files?.[0];
      if (file) this.cb.onImportStageJson(file);
    });

    const sep = document.createElement('div');
    sep.className = 'jts-admin-sep';

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'jts-admin-item danger';
    clearBtn.setAttribute('role', 'menuitem');
    clearBtn.innerHTML = '<span>🗑</span><span>Limpar Fases Custom</span>';
    clearBtn.addEventListener('click', () => {
      this.setAdminOpen(false);
      this.cb.onClearCustomStages();
    });

    this.adminDrop.append(adminMeta, editorBtn, flowBtn, importBtn, this.importInput, sep, clearBtn);
    adminWrap.append(this.adminBtn, this.adminDrop);

    // High Crest + Open Mural Center + Lower Floating Menu
    const center = document.createElement('main');
    center.className = 'jts-center';

    const logoBlock = document.createElement('div');
    logoBlock.className = 'jts-logo-block';

    const h1 = document.createElement('h1');
    h1.className = 'jts-title font-title';
    h1.textContent = 'CRÔNICAS DE JUNO';

    const ornament = document.createElement('div');
    ornament.className = 'jts-ornament';
    ornament.setAttribute('aria-hidden', 'true');
    ornament.append(
      document.createElement('span'),
      document.createElement('i'),
      document.createElement('span')
    );

    const sub = document.createElement('p');
    sub.className = 'jts-subtitle font-title';
    sub.textContent = 'Arquipélago dos Ventos';

    logoBlock.append(h1, ornament, sub);

    const menuNav = document.createElement('nav');
    menuNav.className = 'jts-menu-nav';
    menuNav.setAttribute('aria-label', 'Menu Principal');

    const menuList = document.createElement('div');
    menuList.className = 'jts-menu-list';

    const defs: Array<{ id: MenuActionId; label: string }> = [
      { id: 'continue', label: 'Continuar' },
      { id: 'newgame', label: 'Novo Jogo' },
      { id: 'options', label: 'Opções' },
      { id: 'credits', label: 'Créditos' },
    ];

    for (const d of defs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jts-menu-btn';
      btn.dataset.action = d.id;

      const inner = document.createElement('span');
      inner.className = 'jts-menu-inner';

      const cursor = document.createElement('span');
      cursor.className = 'jts-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      cursor.textContent = '◈';

      const lbl = document.createElement('span');
      lbl.className = 'jts-menu-label';
      lbl.textContent = d.label;

      inner.append(cursor, lbl);
      btn.appendChild(inner);

      btn.addEventListener('mouseenter', () => {
        if (this.isActionDisabled(d.id)) return;
        this.setFocusedAction(d.id, false);
      });
      btn.addEventListener('focus', () => {
        if (this.isActionDisabled(d.id)) return;
        this.setFocusedAction(d.id, false);
      });
      btn.addEventListener('click', () => {
        if (this.isActionDisabled(d.id)) return;
        this.setFocusedAction(d.id, false);
        this.activateAction(d.id);
      });

      this.menuButtons.set(d.id, btn);
      menuList.appendChild(btn);
    }

    // Inline confirmation for New Game when save exists
    this.confirmBox = document.createElement('div');
    this.confirmBox.className = 'jts-confirm-box hidden';
    this.confirmBox.setAttribute('role', 'region');
    this.confirmBox.setAttribute('aria-label', 'Confirmar Novo Jogo');

    const confirmMsg = document.createElement('p');
    confirmMsg.className = 'jts-confirm-msg';
    confirmMsg.textContent = 'Há um progresso salvo. Iniciar um Novo Jogo apagará a campanha atual. Deseja continuar?';

    const confirmActions = document.createElement('div');
    confirmActions.className = 'jts-confirm-actions';

    this.cancelConfirmBtn = document.createElement('button');
    this.cancelConfirmBtn.type = 'button';
    this.cancelConfirmBtn.className = 'jts-inline-btn';
    this.cancelConfirmBtn.textContent = 'Cancelar';
    this.cancelConfirmBtn.addEventListener('click', () => this.closeNewGameConfirm());

    this.doConfirmBtn = document.createElement('button');
    this.doConfirmBtn.type = 'button';
    this.doConfirmBtn.className = 'jts-inline-btn danger';
    this.doConfirmBtn.textContent = 'Confirmar Novo Jogo';
    this.doConfirmBtn.addEventListener('click', () => {
      this.closeNewGameConfirm();
      this.cb.onNewGame();
    });

    confirmActions.append(this.cancelConfirmBtn, this.doConfirmBtn);
    this.confirmBox.append(confirmMsg, confirmActions);

    const installBtn = document.createElement('button');
    installBtn.id = 'installAppBtn';
    installBtn.type = 'button';
    installBtn.className = 'hidden';
    installBtn.hidden = true;
    installBtn.textContent = '📲 Instalar App';

    const orientHint = document.createElement('div');
    orientHint.className = 'jts-orient-hint';
    orientHint.setAttribute('role', 'note');
    orientHint.textContent = '↻ Melhor jogado com o celular deitado';

    const kbdTip = document.createElement('div');
    kbdTip.className = 'jts-kbd-tip';
    kbdTip.textContent = '↑ ↓ Navegar • Enter Confirmar';

    menuNav.append(menuList, this.confirmBox, installBtn, orientHint, kbdTip);
    center.append(logoBlock, menuNav);

    const fsBtn = document.createElement('button');
    fsBtn.type = 'button';
    fsBtn.className = 'jts-fs-btn';
    fsBtn.setAttribute('aria-label', 'Entrar em tela cheia');
    fsBtn.textContent = '⛶ Tela cheia';
    fsBtn.addEventListener('click', () => {
      void enterImmersiveLandscape();
    });

    const footerVer = document.createElement('div');
    footerVer.className = 'jts-footer-ver';
    footerVer.textContent = 'Crônicas de Juno • Edição HD-2D';

    const versionBadge = document.createElement('div');
    versionBadge.className = 'jts-version-badge';
    versionBadge.setAttribute('aria-label', `Versão ${APP_VERSION}`);
    versionBadge.textContent = APP_VERSION;

    this.optionsDialog = this.buildOptionsDialog();
    this.creditsDialog = this.buildCreditsDialog();

    root.append(bg, vignette, particles, fsBtn, adminWrap, center, versionBadge, footerVer, this.optionsDialog, this.creditsDialog);
    return root;
  }

  private buildOptionsDialog(): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'jts-dialog';
    dlg.setAttribute('aria-labelledby', 'jtsOptionsTitle');

    const body = document.createElement('div');
    body.className = 'jts-dlg-body juno-scroll';

    const head = document.createElement('div');
    head.className = 'jts-dlg-head';
    const title = document.createElement('h1');
    title.id = 'jtsOptionsTitle';
    title.className = 'jts-dlg-title';
    title.textContent = 'Opções';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jts-dlg-close';
    closeBtn.setAttribute('aria-label', 'Fechar opções');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => dlg.close());
    head.append(title, closeBtn);

    const list = document.createElement('div');
    list.className = 'jts-opt-list';

    const musicRow = document.createElement('div');
    musicRow.className = 'jts-opt-row';
    const musicInfo = document.createElement('div');
    musicInfo.className = 'jts-opt-info';
    musicInfo.innerHTML = '<strong>♫ Música de Batalha</strong><span>Trilha orquestral sintetizada de Juno</span>';
    const musicCtrl = document.createElement('div');
    musicCtrl.className = 'jts-opt-ctrl';
    const musicVolWrap = document.createElement('label');
    musicVolWrap.className = 'jts-opt-vol';
    this.optMusicRange = document.createElement('input');
    this.optMusicRange.type = 'range';
    this.optMusicRange.min = '0';
    this.optMusicRange.max = '100';
    this.optMusicRange.value = String(Math.round((this.audioOpts.musicVolume ?? 0.78) * 100));
    this.optMusicRange.setAttribute('aria-label', 'Volume da música');
    this.optMusicPct = document.createElement('span');
    this.optMusicPct.textContent = `${this.optMusicRange.value}%`;
    this.optMusicRange.addEventListener('input', () => {
      const pct = Number(this.optMusicRange.value);
      this.optMusicPct.textContent = `${pct}%`;
      this.audioOpts.musicVolume = pct / 100;
      this.cb.onMusicVolumeChange?.(pct / 100);
    });
    musicVolWrap.append(this.optMusicRange, this.optMusicPct);
    this.optMusicBtn = document.createElement('button');
    this.optMusicBtn.type = 'button';
    this.optMusicBtn.className = 'jts-dlg-btn';
    this.optMusicBtn.addEventListener('click', () => this.cb.onToggleMusic());
    musicCtrl.append(musicVolWrap, this.optMusicBtn);
    musicRow.append(musicInfo, musicCtrl);

    const sfxRow = document.createElement('div');
    sfxRow.className = 'jts-opt-row';
    const sfxInfo = document.createElement('div');
    sfxInfo.className = 'jts-opt-info';
    sfxInfo.innerHTML = '<strong>🔊 Efeitos Sonoros (SFX)</strong><span>Golpes, elevação, passos e UI tática</span>';
    const sfxCtrl = document.createElement('div');
    sfxCtrl.className = 'jts-opt-ctrl';
    const sfxVolWrap = document.createElement('label');
    sfxVolWrap.className = 'jts-opt-vol';
    this.optSfxRange = document.createElement('input');
    this.optSfxRange.type = 'range';
    this.optSfxRange.min = '0';
    this.optSfxRange.max = '100';
    this.optSfxRange.value = String(Math.round((this.audioOpts.sfxVolume ?? 0.85) * 100));
    this.optSfxRange.setAttribute('aria-label', 'Volume dos efeitos sonoros');
    this.optSfxPct = document.createElement('span');
    this.optSfxPct.textContent = `${this.optSfxRange.value}%`;
    this.optSfxRange.addEventListener('input', () => {
      const pct = Number(this.optSfxRange.value);
      this.optSfxPct.textContent = `${pct}%`;
      this.audioOpts.sfxVolume = pct / 100;
      this.cb.onSfxVolumeChange?.(pct / 100);
    });
    sfxVolWrap.append(this.optSfxRange, this.optSfxPct);
    this.optSfxBtn = document.createElement('button');
    this.optSfxBtn.type = 'button';
    this.optSfxBtn.className = 'jts-dlg-btn';
    this.optSfxBtn.addEventListener('click', () => this.cb.onToggleMute());
    sfxCtrl.append(sfxVolWrap, this.optSfxBtn);
    sfxRow.append(sfxInfo, sfxCtrl);

    const spdRow = document.createElement('div');
    spdRow.className = 'jts-opt-row';
    const spdInfo = document.createElement('div');
    spdInfo.className = 'jts-opt-info';
    spdInfo.innerHTML = '<strong>⚡ Velocidade de Batalha</strong><span>Ritmo das animações e turnos da IA</span>';
    this.optSpeedBtn = document.createElement('button');
    this.optSpeedBtn.type = 'button';
    this.optSpeedBtn.className = 'jts-dlg-btn';
    this.optSpeedBtn.addEventListener('click', () => this.cb.onToggleSpeed());
    spdRow.append(spdInfo, this.optSpeedBtn);

    const qualRow = document.createElement('div');
    qualRow.className = 'jts-opt-row';
    const qualInfo = document.createElement('div');
    qualInfo.className = 'jts-opt-info';
    qualInfo.innerHTML =
      '<strong>🖼 Qualidade de Imagem</strong><span>Auto (Alta no PC/S26), Alta ou 4G (econômica)</span>';
    const qualBtn = createQualityCycleButton('jts-dlg-btn');
    qualRow.append(qualInfo, qualBtn);

    const guideRow = document.createElement('div');
    guideRow.className = 'jts-opt-row';
    const guideInfo = document.createElement('div');
    guideInfo.className = 'jts-opt-info';
    guideInfo.innerHTML = '<strong>? Guia Tático & Atalhos</strong><span>Elevação, Ring-Out, Fúria e teclas de batalha</span>';
    const guideBtn = document.createElement('button');
    guideBtn.type = 'button';
    guideBtn.className = 'jts-dlg-btn';
    guideBtn.textContent = 'Abrir Guia';
    guideBtn.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenGuide();
    });
    guideRow.append(guideInfo, guideBtn);

    list.append(musicRow, sfxRow, spdRow, qualRow, guideRow);

    const foot = document.createElement('div');
    foot.className = 'jts-dlg-foot';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'jts-dlg-btn primary';
    okBtn.textContent = 'Fechar';
    okBtn.addEventListener('click', () => dlg.close());
    foot.appendChild(okBtn);

    body.append(head, list, foot);
    dlg.appendChild(body);
    enableDialogLightDismiss(dlg);
    return dlg;
  }

  private buildCreditsDialog(): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'jts-dialog';
    dlg.setAttribute('aria-labelledby', 'jtsCreditsTitle');

    const body = document.createElement('div');
    body.className = 'jts-dlg-body juno-scroll';

    const head = document.createElement('div');
    head.className = 'jts-dlg-head';
    const title = document.createElement('h1');
    title.id = 'jtsCreditsTitle';
    title.className = 'jts-dlg-title';
    title.textContent = 'Créditos & Referências';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jts-dlg-close';
    closeBtn.setAttribute('aria-label', 'Fechar créditos');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => dlg.close());
    head.append(title, closeBtn);

    const content = document.createElement('div');
    content.className = 'jts-credits-block';
    content.innerHTML = `
      <div class="jts-credits-card">
        <h2>Crônicas de Juno — Arquipélago dos Ventos</h2>
        <p>RPG Tático HD-2D isométrico construído em TypeScript puro, Canvas 2D artesanal e áudio Web Audio.</p>
      </div>
      <div class="jts-credits-card">
        <h2>Inspirações Táticas & Visuais</h2>
        <p><strong>Sword of Convallaria:</strong> estética diorama HD-2D, empurrão/Ring-Out, barris explosivos e HUD em vidro ardósia com filetes dourados.</p>
        <p style="margin-top:5px"><strong>Tactics Ogre: Reborn:</strong> apresentação épica de capa e fluxo clássico de campanha.</p>
        <p style="margin-top:5px"><strong>Ragnarok Tactics (PSP):</strong> linha do tempo de iniciativa, Fúria compartilhada, atributos e evolução de classes.</p>
        <p style="margin-top:5px"><strong>Dofus:</strong> economia granular de PA/PM, linha de visão, colisão e previews táticos precisos.</p>
      </div>
    `;

    const foot = document.createElement('div');
    foot.className = 'jts-dlg-foot';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'jts-dlg-btn primary';
    okBtn.textContent = 'Fechar';
    okBtn.addEventListener('click', () => dlg.close());
    foot.appendChild(okBtn);

    body.append(head, content, foot);
    dlg.appendChild(body);
    enableDialogLightDismiss(dlg);
    return dlg;
  }

  private setAdminOpen(open: boolean): void {
    this.adminOpen = open;
    this.adminDrop.classList.toggle('hidden', !open);
    this.adminBtn.classList.toggle('open', open);
    this.adminBtn.setAttribute('aria-expanded', String(open));
  }

  private isActionDisabled(id: MenuActionId): boolean {
    return id === 'continue' && !this.hasSave;
  }

  private getEnabledActions(): MenuActionId[] {
    return this.orderedActions.filter((id) => !this.isActionDisabled(id));
  }

  private setFocusedAction(id: MenuActionId, moveDomFocus: boolean): void {
    const idx = this.orderedActions.indexOf(id);
    if (idx < 0) return;
    this.focusedIdx = idx;
    this.orderedActions.forEach((act) => {
      const btn = this.menuButtons.get(act);
      if (!btn) return;
      btn.classList.toggle('focused', act === id);
    });
    if (moveDomFocus) {
      this.menuButtons.get(id)?.focus({ preventScroll: true });
    }
  }

  private openNewGameConfirm(): void {
    this.confirmOpen = true;
    this.confirmBox.classList.remove('hidden');
    this.cancelConfirmBtn.focus({ preventScroll: true });
  }

  private closeNewGameConfirm(): void {
    this.confirmOpen = false;
    this.confirmBox.classList.add('hidden');
    this.menuButtons.get('newgame')?.focus({ preventScroll: true });
  }

  private activateAction(id: MenuActionId): void {
    if (this.isActionDisabled(id)) return;
    switch (id) {
      case 'continue':
        this.cb.onContinue();
        break;
      case 'newgame':
        if (this.hasSave) {
          this.openNewGameConfirm();
        } else {
          this.cb.onNewGame();
        }
        break;
      case 'options':
        this.syncOptionsButtons();
        if (!this.optionsDialog.open) this.optionsDialog.showModal();
        break;
      case 'credits':
        if (!this.creditsDialog.open) this.creditsDialog.showModal();
        break;
    }
  }

  private syncOptionsButtons(): void {
    const musicOn = !this.audioOpts.musicMuted;
    const sfxOn = !this.audioOpts.muted;
    const fast = this.audioOpts.fastMode;

    this.optMusicBtn.textContent = musicOn ? '♫ Ligada' : '🔇 Desligada';
    this.optMusicBtn.classList.toggle('on', musicOn);
    this.optMusicBtn.setAttribute('aria-pressed', String(musicOn));

    this.optSfxBtn.textContent = sfxOn ? '🔊 Ligado' : '🔇 Mudo';
    this.optSfxBtn.classList.toggle('on', sfxOn);
    this.optSfxBtn.setAttribute('aria-pressed', String(sfxOn));

    this.optSpeedBtn.textContent = fast ? '2× Rápido' : '1× Normal';
    this.optSpeedBtn.classList.toggle('on', fast);
    this.optSpeedBtn.setAttribute('aria-pressed', String(fast));

    const mPct = Math.round((this.audioOpts.musicVolume ?? 0.78) * 100);
    if (this.optMusicRange) {
      this.optMusicRange.value = String(mPct);
      this.optMusicPct.textContent = `${mPct}%`;
    }
    const sPct = Math.round((this.audioOpts.sfxVolume ?? 0.85) * 100);
    if (this.optSfxRange) {
      this.optSfxRange.value = String(sPct);
      this.optSfxPct.textContent = `${sPct}%`;
    }
  }

  private bindListeners(bind: boolean): void {
    if (bind && !this.keyBound) {
      window.addEventListener('keydown', this.onWindowKeyDown, true);
      document.addEventListener('click', this.onDocumentClick);
      this.keyBound = true;
    } else if (!bind && this.keyBound) {
      window.removeEventListener('keydown', this.onWindowKeyDown, true);
      document.removeEventListener('click', this.onDocumentClick);
      this.keyBound = false;
    }
  }

  show(opts: TitleScreenShowOptions): void {
    this.hasSave = opts.hasSave;
    this.audioOpts = {
      muted: opts.muted,
      musicMuted: opts.musicMuted,
      fastMode: opts.fastMode,
      musicVolume: opts.musicVolume ?? this.audioOpts.musicVolume ?? 0.78,
      sfxVolume: opts.sfxVolume ?? this.audioOpts.sfxVolume ?? 0.85,
    };

    const contBtn = this.menuButtons.get('continue');
    if (contBtn) {
      contBtn.setAttribute('aria-disabled', String(!this.hasSave));
      contBtn.removeAttribute('title');
    }

    this.confirmOpen = false;
    this.confirmBox.classList.add('hidden');
    this.setAdminOpen(false);
    this.syncOptionsButtons();

    this.visible = true;
    this.overlay.classList.remove('hidden');
    this.bindListeners(true);

    const initialAction: MenuActionId = this.hasSave ? 'continue' : 'newgame';
    this.setFocusedAction(initialAction, false);
    requestAnimationFrame(() => {
      if (this.visible) {
        this.menuButtons.get(initialAction)?.focus({ preventScroll: true });
      }
    });
  }

  hide(): void {
    this.visible = false;
    this.confirmOpen = false;
    this.confirmBox.classList.add('hidden');
    this.setAdminOpen(false);
    if (this.optionsDialog.open) this.optionsDialog.close();
    if (this.creditsDialog.open) this.creditsDialog.close();
    this.overlay.classList.add('hidden');
    this.bindListeners(false);
  }

  updateOptionsState(opts: TitleScreenAudioOptions): void {
    this.audioOpts = {
      muted: opts.muted,
      musicMuted: opts.musicMuted,
      fastMode: opts.fastMode,
      musicVolume: opts.musicVolume ?? this.audioOpts.musicVolume ?? 0.78,
      sfxVolume: opts.sfxVolume ?? this.audioOpts.sfxVolume ?? 0.85,
    };
    this.syncOptionsButtons();
  }

  isVisible(): boolean {
    return this.visible;
  }
}
