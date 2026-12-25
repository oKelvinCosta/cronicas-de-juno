import type { SpriteId } from '../core/types.ts';
import type { DialogueLine } from '../data/dialogue.ts';
import { isTouchMode } from '../platform/device.ts';

const STYLE_ID = 'juno-cinematic-css';
const TYPE_INTERVAL_MS = 26;
const CHAPTER_DURATION_MS = 2600;
const TURN_DURATION_MS = 1000;
const CUTIN_DURATION_MS = 1250;
const BOSS_KILL_DURATION_MS = 1700;

function portraitUrl(sprite: SpriteId): string {
  return `./assets/portraits/${sprite}.webp`;
}

function sanitizeColor(color: string, fallback = '#fde047'): string {
  const trimmed = color.trim();
  if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed;
  if (/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(trimmed)) return trimmed;
  return fallback;
}

const CINEMATIC_CSS = `
/* ── Crônicas de Juno: Cinematic Overlays ─────────────────────────── */
.jc-chapter-wrap {
  position: fixed;
  inset: 0;
  z-index: 72;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: min(36vh, 300px);
  pointer-events: auto;
  cursor: pointer;
  animation: jc-chapter-life ${CHAPTER_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.jc-chapter-band {
  position: relative;
  width: 100%;
  max-width: 100vw;
  padding: 20px 24px 18px;
  text-align: center;
  background: linear-gradient(
    90deg,
    rgba(10, 16, 30, 0) 0%,
    rgba(14, 22, 40, 0.78) 18%,
    rgba(20, 31, 54, 0.94) 50%,
    rgba(14, 22, 40, 0.78) 82%,
    rgba(10, 16, 30, 0) 100%
  );
  overflow: hidden;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.jc-chapter-band::before,
.jc-chapter-band::after {
  content: '';
  position: absolute;
  left: 10%;
  right: 10%;
  height: 1.5px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(223, 195, 125, 0.55) 18%,
    #fae3a2 50%,
    rgba(223, 195, 125, 0.55) 82%,
    transparent 100%
  );
  box-shadow: 0 0 12px rgba(250, 227, 162, 0.48);
  transform-origin: center;
  animation: jc-rail-expand 520ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-chapter-band::before { top: 0; }
.jc-chapter-band::after { bottom: 0; }

.jc-chapter-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    112deg,
    transparent 20%,
    rgba(255, 244, 200, 0.08) 44%,
    rgba(255, 244, 200, 0.24) 50%,
    rgba(255, 244, 200, 0.08) 56%,
    transparent 80%
  );
  transform: translateX(-110%);
  animation: jc-sheen-sweep 1150ms 240ms cubic-bezier(0.25, 0.9, 0.35, 1) forwards;
  pointer-events: none;
}

.jc-chapter-eyebrow {
  font-family: "Segoe UI", "Inter", system-ui, sans-serif;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: #f6dc8d;
  text-shadow: 0 1px 10px rgba(250, 204, 21, 0.45);
  margin-bottom: 5px;
}

.jc-chapter-title {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: clamp(24px, 3.8vw, 40px);
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #fff8e6;
  text-shadow:
    0 2px 14px rgba(0, 0, 0, 0.72),
    0 0 26px rgba(250, 224, 130, 0.32);
  margin: 0;
  line-height: 1.15;
}

.jc-chapter-ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 8px auto 7px;
  width: min(320px, 68vw);
}

.jc-chapter-ornament span {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(223, 195, 125, 0.75));
}

.jc-chapter-ornament span:last-child {
  background: linear-gradient(90deg, rgba(223, 195, 125, 0.75), transparent);
}

.jc-chapter-ornament i {
  width: 7px;
  height: 7px;
  background: #fde68a;
  transform: rotate(45deg);
  box-shadow: 0 0 10px rgba(253, 230, 138, 0.85);
  display: block;
}

.jc-chapter-obj {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #dce6f5;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.65);
}

@keyframes jc-chapter-life {
  0% { opacity: 0; transform: translateY(12px) scaleY(0.92); }
  14% { opacity: 1; transform: translateY(0) scaleY(1); }
  82% { opacity: 1; transform: translateY(0) scaleY(1); }
  100% { opacity: 0; transform: translateY(-6px) scaleY(0.96); }
}

@keyframes jc-rail-expand {
  0% { transform: scaleX(0); opacity: 0; }
  100% { transform: scaleX(1); opacity: 1; }
}

@keyframes jc-sheen-sweep {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(110%); }
}

/* ── Turn Ribbon ──────────────────────────────────────────────────── */
.jc-turn-wrap {
  position: fixed;
  top: clamp(220px, 42vh, 420px);
  left: 0;
  right: 0;
  z-index: 68;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.jc-turn-ribbon {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 7px 34px;
  border-radius: 999px;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #fff8e6;
  background: linear-gradient(
    90deg,
    rgba(16, 26, 46, 0.1) 0%,
    rgba(24, 40, 72, 0.92) 22%,
    rgba(24, 40, 72, 0.94) 78%,
    rgba(16, 26, 46, 0.1) 100%
  );
  border-top: 1px solid rgba(250, 227, 162, 0.85);
  border-bottom: 1px solid rgba(250, 227, 162, 0.85);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.44), 0 0 18px rgba(250, 204, 21, 0.24);
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.65);
  animation: jc-turn-glide ${TURN_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.jc-turn-ribbon.enemy {
  color: #ffe4e6;
  background: linear-gradient(
    90deg,
    rgba(36, 10, 18, 0.1) 0%,
    rgba(74, 18, 28, 0.92) 22%,
    rgba(74, 18, 28, 0.94) 78%,
    rgba(36, 10, 18, 0.1) 100%
  );
  border-top-color: rgba(251, 146, 155, 0.88);
  border-bottom-color: rgba(251, 146, 155, 0.88);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.48), 0 0 18px rgba(239, 68, 68, 0.3);
}

.jc-turn-gem {
  width: 6px;
  height: 6px;
  transform: rotate(45deg);
  background: #fde68a;
  box-shadow: 0 0 8px #fde68a;
  flex-shrink: 0;
}

.jc-turn-ribbon.enemy .jc-turn-gem {
  background: #fda4af;
  box-shadow: 0 0 8px #fb7185;
}

@keyframes jc-turn-glide {
  0% { opacity: 0; transform: translateX(-34px) scale(0.95); }
  20% { opacity: 1; transform: translateX(0) scale(1); }
  74% { opacity: 1; transform: translateX(0) scale(1); }
  100% { opacity: 0; transform: translateX(34px) scale(0.97); }
}

/* ── Bottom JRPG Dialogue Bar ─────────────────────────────────────── */
.jc-dialogue-scrim {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 80;
  padding: 58px 16px 18px;
  background: linear-gradient(180deg, rgba(8, 12, 22, 0) 0%, rgba(8, 12, 22, 0.56) 100%);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  pointer-events: auto;
}

.jc-dialogue-box {
  position: relative;
  width: min(860px, 100%);
  min-height: 112px;
  display: flex;
  align-items: flex-end;
  gap: 18px;
  padding: 16px 22px 15px;
  border-radius: 14px;
  background: linear-gradient(155deg, rgba(26, 38, 60, 0.96), rgba(13, 19, 34, 0.97));
  border: 1.5px solid rgba(223, 195, 125, 0.82);
  box-shadow:
    0 14px 36px rgba(0, 0, 0, 0.62),
    inset 0 1px 0 rgba(255, 245, 214, 0.24),
    inset 0 0 0 1px rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  cursor: pointer;
  animation: jc-dialogue-in 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-dialogue-box.side-right {
  flex-direction: row-reverse;
  border-color: rgba(244, 134, 146, 0.82);
  box-shadow:
    0 14px 36px rgba(0, 0, 0, 0.62),
    0 0 28px rgba(190, 40, 62, 0.18),
    inset 0 1px 0 rgba(255, 218, 224, 0.22);
}

@keyframes jc-dialogue-in {
  0% { opacity: 0; transform: translateY(18px); }
  100% { opacity: 1; transform: translateY(0); }
}

.jc-dialogue-portrait {
  position: relative;
  width: 132px;
  height: 132px;
  margin-top: -46px;
  margin-bottom: -2px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #ecd28e;
  background: #141d2e;
  box-shadow:
    0 10px 26px rgba(0, 0, 0, 0.65),
    0 0 20px rgba(250, 214, 118, 0.28),
    inset 0 0 0 1px rgba(255, 255, 255, 0.18);
  animation: jc-portrait-pop-left 280ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-dialogue-box.side-right .jc-dialogue-portrait {
  border-color: #f4a4b0;
  box-shadow:
    0 10px 26px rgba(0, 0, 0, 0.65),
    0 0 22px rgba(244, 63, 94, 0.34),
    inset 0 0 0 1px rgba(255, 232, 236, 0.18);
  animation-name: jc-portrait-pop-right;
}

.jc-dialogue-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
}

.jc-dialogue-portrait::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: linear-gradient(180deg, rgba(255, 248, 224, 0.14) 0%, transparent 32%, rgba(8, 12, 22, 0.32) 100%);
  pointer-events: none;
}

@keyframes jc-portrait-pop-left {
  0% { opacity: 0; transform: translateX(-16px) scale(0.95); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

@keyframes jc-portrait-pop-right {
  0% { opacity: 0; transform: translateX(16px) scale(0.95); }
  100% { opacity: 1; transform: translateX(0) scale(1); }
}

.jc-dialogue-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 2px;
}

.jc-dialogue-head {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
}

.jc-dialogue-box.side-right .jc-dialogue-head {
  flex-direction: row-reverse;
}

.jc-dialogue-speaker {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #fae3a2;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.6);
}

.jc-dialogue-box.side-right .jc-dialogue-speaker {
  color: #fecdd3;
}

.jc-dialogue-role {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 999px;
  color: #dce7f7;
  background: rgba(148, 163, 184, 0.16);
  border: 1px solid rgba(223, 195, 125, 0.34);
}

.jc-dialogue-box.side-right .jc-dialogue-role {
  border-color: rgba(244, 134, 146, 0.4);
  color: #ffe4e6;
  background: rgba(159, 18, 57, 0.28);
}

.jc-dialogue-text {
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  color: #f8f5ec;
  min-height: 45px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.55);
}

.jc-dialogue-box.side-right .jc-dialogue-text {
  text-align: right;
}

.jc-dialogue-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: rgba(235, 222, 182, 0.8);
}

.jc-dialogue-box.side-right .jc-dialogue-foot {
  justify-content: flex-start;
}

.jc-dialogue-next {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  opacity: 0;
  transition: opacity 0.18s;
}

.jc-dialogue-next.ready {
  opacity: 1;
}

.jc-dialogue-next-gem {
  width: 8px;
  height: 8px;
  background: #fde047;
  transform: rotate(45deg);
  box-shadow: 0 0 10px rgba(253, 224, 71, 0.85);
  animation: jc-gem-pulse 900ms ease-in-out infinite;
}

@keyframes jc-gem-pulse {
  0%, 100% { transform: rotate(45deg) scale(0.86); opacity: 0.72; }
  50% { transform: rotate(45deg) scale(1.18); opacity: 1; }
}

.jc-dialogue-skip {
  position: absolute;
  top: -14px;
  right: 16px;
  height: 26px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.72);
  background: rgba(16, 24, 40, 0.96);
  color: #f6e4ad;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: filter 0.12s, border-color 0.12s, transform 0.12s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
}

.jc-dialogue-box.side-right .jc-dialogue-skip {
  right: auto;
  left: 16px;
}

.jc-dialogue-skip:hover {
  filter: brightness(1.2);
  border-color: #fef08a;
  transform: translateY(-1px);
}

/* ── Ultimate Anime-JRPG Cut-In ───────────────────────────────────── */
.jc-cutin-root {
  --jc-accent: #fde047;
  position: fixed;
  inset: 0;
  z-index: 90;
  pointer-events: none;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.jc-cutin-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 38% 50%, rgba(255, 255, 255, 0.14), rgba(6, 10, 20, 0.72) 70%);
  animation: jc-cutin-bg ${CUTIN_DURATION_MS}ms ease-out forwards;
}

.jc-cutin-flash {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 36% 50%, #ffffff 0%, var(--jc-accent) 28%, transparent 66%);
  mix-blend-mode: screen;
  animation: jc-cutin-flash 420ms ease-out forwards;
}

.jc-cutin-band {
  position: relative;
  width: 128vw;
  height: clamp(185px, 30vh, 265px);
  transform: rotate(-6.5deg);
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(
      90deg,
      rgba(8, 12, 24, 0.96) 0%,
      rgba(16, 24, 44, 0.97) 36%,
      rgba(22, 30, 52, 0.96) 66%,
      rgba(8, 12, 24, 0.92) 100%
    );
  border-top: 3px solid var(--jc-accent);
  border-bottom: 3px solid var(--jc-accent);
  box-shadow:
    0 0 42px var(--jc-accent),
    0 0 90px rgba(0, 0, 0, 0.78),
    inset 0 0 34px rgba(255, 255, 255, 0.08);
  overflow: hidden;
  animation: jc-cutin-band-life ${CUTIN_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-cutin-tint {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 32% 50%, var(--jc-accent) 0%, transparent 52%),
    linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.09) 48%, transparent 100%);
  opacity: 0.34;
}

.jc-cutin-speedlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    90deg,
    transparent 0px,
    transparent 28px,
    rgba(255, 255, 255, 0.14) 28px,
    rgba(255, 255, 255, 0.14) 30px,
    transparent 30px,
    transparent 74px,
    rgba(255, 255, 255, 0.09) 74px,
    rgba(255, 255, 255, 0.09) 79px
  );
  animation: jc-speed-scroll 340ms linear infinite;
  opacity: 0.7;
}

.jc-cutin-burst {
  position: absolute;
  left: 24%;
  top: 50%;
  width: 440px;
  height: 440px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: repeating-conic-gradient(
    from 0deg,
    rgba(255, 255, 255, 0.24) 0deg 6deg,
    transparent 6deg 20deg
  );
  mask-image: radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 42%, transparent 70%);
  -webkit-mask-image: radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 42%, transparent 70%);
  animation: jc-burst-spin ${CUTIN_DURATION_MS}ms linear forwards;
  mix-blend-mode: screen;
}

.jc-cutin-content {
  position: relative;
  z-index: 2;
  width: min(980px, 84vw);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(18px, 3.5vw, 44px);
  transform: rotate(6.5deg);
  padding: 0 18px;
}

.jc-cutin-portrait-shell {
  position: relative;
  width: clamp(168px, 27vh, 248px);
  height: clamp(168px, 27vh, 248px);
  flex-shrink: 0;
  padding: 4px;
  background: linear-gradient(135deg, #ffffff 0%, var(--jc-accent) 46%, #fff4c2 100%);
  clip-path: polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%);
  filter: drop-shadow(0 0 22px var(--jc-accent)) drop-shadow(0 12px 26px rgba(0, 0, 0, 0.72));
  animation: jc-cutin-portrait-in ${CUTIN_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-cutin-portrait-inner {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #0d1526;
  clip-path: polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%);
}

.jc-cutin-portrait-inner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transform: scale(1.06);
  animation: jc-cutin-img-zoom ${CUTIN_DURATION_MS}ms ease-out forwards;
}

.jc-cutin-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  max-width: 540px;
  animation: jc-cutin-text-in ${CUTIN_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-cutin-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 3px 12px;
  border-radius: 999px;
  background: rgba(10, 16, 30, 0.85);
  border: 1px solid var(--jc-accent);
  box-shadow: 0 0 14px rgba(0, 0, 0, 0.55);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--jc-accent);
}

.jc-cutin-skill {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-style: italic;
  font-size: clamp(28px, 4.6vw, 52px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: 0.03em;
  color: #fffdf5;
  text-shadow:
    0 3px 0 rgba(12, 18, 32, 0.92),
    0 0 22px var(--jc-accent),
    0 10px 30px rgba(0, 0, 0, 0.82);
}

.jc-cutin-quote {
  margin: 0;
  padding: 5px 0 5px 14px;
  border-left: 3px solid var(--jc-accent);
  font-family: Georgia, "Times New Roman", serif;
  font-style: italic;
  font-size: clamp(14px, 1.8vw, 18px);
  line-height: 1.35;
  color: #f8f5ec;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85);
}

.jc-cutin-sweep {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    transparent 24%,
    rgba(255, 255, 255, 0.16) 47%,
    rgba(255, 255, 255, 0.52) 50%,
    rgba(255, 255, 255, 0.16) 53%,
    transparent 76%
  );
  transform: translateX(-115%);
  animation: jc-sheen-sweep 680ms 160ms ease-out forwards;
  mix-blend-mode: screen;
}

@keyframes jc-cutin-bg {
  0% { opacity: 0; }
  12% { opacity: 1; }
  78% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes jc-cutin-flash {
  0% { opacity: 0.92; transform: scale(0.9); }
  100% { opacity: 0; transform: scale(1.28); }
}

@keyframes jc-cutin-band-life {
  0% { opacity: 0; transform: rotate(-6.5deg) scaleY(0.18); }
  13% { opacity: 1; transform: rotate(-6.5deg) scaleY(1.04); }
  20% { transform: rotate(-6.5deg) scaleY(1); }
  80% { opacity: 1; transform: rotate(-6.5deg) scaleY(1); }
  100% { opacity: 0; transform: rotate(-6.5deg) scaleY(0.12); }
}

@keyframes jc-cutin-portrait-in {
  0% { opacity: 0; transform: translateX(-160px) scale(0.94); }
  18% { opacity: 1; transform: translateX(6px) scale(1.02); }
  80% { opacity: 1; transform: translateX(18px) scale(1.02); }
  100% { opacity: 0; transform: translateX(-90px) scale(0.96); }
}

@keyframes jc-cutin-img-zoom {
  0% { transform: scale(1.16); }
  100% { transform: scale(1.03); }
}

@keyframes jc-cutin-text-in {
  0% { opacity: 0; transform: translateX(140px); }
  20% { opacity: 1; transform: translateX(0); }
  80% { opacity: 1; transform: translateX(-10px); }
  100% { opacity: 0; transform: translateX(90px); }
}

@keyframes jc-speed-scroll {
  0% { background-position: 0 0; }
  100% { background-position: -148px 0; }
}

@keyframes jc-burst-spin {
  0% { transform: translate(-50%, -50%) rotate(0deg) scale(0.8); opacity: 0.9; }
  100% { transform: translate(-50%, -50%) rotate(32deg) scale(1.22); opacity: 0.35; }
}

/* ── Boss Kill Banner ─────────────────────────────────────────────── */
.jc-boss-wrap {
  position: fixed;
  inset: 0;
  z-index: 76;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: min(29vh, 240px);
  pointer-events: none;
}

.jc-boss-banner {
  position: relative;
  min-width: min(560px, 92vw);
  padding: 18px 44px;
  text-align: center;
  background: linear-gradient(
    90deg,
    rgba(28, 8, 14, 0) 0%,
    rgba(96, 18, 28, 0.92) 20%,
    rgba(130, 26, 30, 0.96) 50%,
    rgba(96, 18, 28, 0.92) 80%,
    rgba(28, 8, 14, 0) 100%
  );
  border-top: 2px solid #fde047;
  border-bottom: 2px solid #fde047;
  box-shadow:
    0 0 36px rgba(250, 204, 21, 0.42),
    0 12px 32px rgba(0, 0, 0, 0.58);
  animation: jc-boss-life ${BOSS_KILL_DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.jc-boss-banner.ringout {
  background: linear-gradient(
    90deg,
    rgba(20, 12, 34, 0) 0%,
    rgba(120, 53, 15, 0.94) 18%,
    rgba(153, 27, 27, 0.96) 50%,
    rgba(120, 53, 15, 0.94) 82%,
    rgba(20, 12, 34, 0) 100%
  );
  border-top-color: #fef08a;
  border-bottom-color: #fef08a;
  box-shadow:
    0 0 46px rgba(253, 224, 71, 0.58),
    0 12px 36px rgba(0, 0, 0, 0.65);
}

.jc-boss-kicker {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #fef08a;
  margin-bottom: 4px;
}

.jc-boss-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: clamp(24px, 4vw, 38px);
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #fffaf0;
  text-shadow: 0 2px 0 rgba(56, 8, 12, 0.9), 0 0 22px rgba(253, 224, 71, 0.65);
}

.jc-boss-name {
  margin-top: 5px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #fde68a;
  text-transform: uppercase;
}

@keyframes jc-boss-life {
  0% { opacity: 0; transform: scale(1.22); }
  14% { opacity: 1; transform: scale(0.98); }
  22% { transform: scale(1); }
  80% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: translateY(-10px) scale(0.96); }
}

/* ── Tactical Guide (?) Modal ─────────────────────────────────────── */
.jc-help-backdrop {
  position: fixed;
  inset: 0;
  z-index: 95;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(8, 12, 22, 0.62);
  backdrop-filter: blur(7px);
  -webkit-backdrop-filter: blur(7px);
  animation: jc-fade-in 180ms ease-out both;
}

@keyframes jc-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.jc-help-card {
  width: min(640px, 100%);
  max-height: calc(100vh - 36px);
  overflow-y: auto;
  border-radius: 16px;
  padding: 20px 22px 18px;
  background: linear-gradient(155deg, rgba(28, 41, 64, 0.96), rgba(14, 21, 36, 0.98));
  border: 1.5px solid rgba(229, 201, 132, 0.8);
  box-shadow:
    0 20px 54px rgba(0, 0, 0, 0.68),
    inset 0 1px 0 rgba(255, 245, 210, 0.22);
  color: #f8f5ec;
  animation: jc-dialogue-in 220ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.jc-help-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.3);
}

.jc-help-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fae3a2;
}

.jc-help-close {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(15, 23, 38, 0.88);
  color: #f8f5ec;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.12s, filter 0.12s;
}

.jc-help-close:hover {
  border-color: #fef08a;
  filter: brightness(1.2);
}

.jc-help-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
}

.jc-help-item {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(12, 18, 32, 0.68);
  border: 1px solid rgba(223, 195, 125, 0.25);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.jc-help-item-head {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  font-weight: 800;
  color: #fde68a;
}

.jc-help-item p {
  margin: 0;
  font-size: 12px;
  line-height: 1.42;
  color: #d8e2f1;
}

.jc-help-keys-wrap {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(10, 15, 26, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.24);
  margin-bottom: 14px;
}

.jc-help-keys-title {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #cbd5e1;
  margin-bottom: 8px;
}

.jc-help-keys {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  font-size: 11.5px;
  color: #e2e8f0;
}

.jc-help-key {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.jc-help-key kbd {
  font-family: ui-monospace, "Cascadia Mono", Consolas, monospace;
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  color: #fef08a;
  background: rgba(34, 48, 72, 0.95);
  border: 1px solid rgba(223, 195, 125, 0.52);
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.45);
}

.jc-help-foot {
  display: flex;
  justify-content: flex-end;
}

.jc-help-ok {
  height: 34px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid #fef08a;
  background: linear-gradient(135deg, #d4a13d, #9d6d19);
  color: #161107;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(212, 161, 61, 0.35);
  transition: filter 0.12s, transform 0.12s;
}

.jc-help-ok:hover {
  filter: brightness(1.12);
  transform: translateY(-1px);
}

@media (max-width: 640px) {
  .jc-dialogue-box {
    padding: 13px 14px 12px;
    gap: 12px;
  }
  .jc-dialogue-portrait {
    width: 92px;
    height: 92px;
    margin-top: -30px;
  }
  .jc-dialogue-text {
    font-size: 13.5px;
    min-height: 40px;
  }
  .jc-help-grid {
    grid-template-columns: 1fr;
  }
  .jc-cutin-content {
    flex-direction: column;
    text-align: center;
    gap: 14px;
  }
  .jc-cutin-text {
    align-items: center;
  }
  .jc-cutin-quote {
    border-left: none;
    border-top: 2px solid var(--jc-accent);
    padding: 6px 8px 0;
  }
}

.jc-help-touch-wrap {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(12, 22, 38, 0.86);
  border: 1px solid rgba(250, 227, 162, 0.48);
  margin-bottom: 12px;
}
.jc-help-touch-title {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #fde68a;
  margin-bottom: 7px;
}
.jc-help-touch-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 12px;
  line-height: 1.4;
  color: #f1f5f9;
}
.jc-help-touch-list li strong {
  color: #fef08a;
}
.jc-help-kbd-details {
  margin-bottom: 12px;
}
.jc-help-kbd-details summary {
  cursor: pointer;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 700;
  color: #9eb0c9;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.jc-help-kbd-details .jc-help-keys-wrap {
  margin-top: 6px;
  margin-bottom: 0;
}

/* Touch Targets */
html.is-touch .jc-dialogue-skip {
  min-height: 44px;
  min-width: 78px;
  top: -22px;
  padding: 0 18px;
  font-size: 12px;
}
html.is-touch .jc-help-close {
  width: 44px;
  height: 44px;
  font-size: 20px;
}
html.is-touch .jc-help-ok {
  min-height: 44px;
  padding: 0 26px;
  font-size: 12.5px;
}
html.is-touch .jc-help-card {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

@media (pointer: coarse) {
  .jc-dialogue-skip {
    min-height: 44px;
    min-width: 78px;
    top: -22px;
    padding: 0 18px;
    font-size: 12px;
  }
  .jc-help-close {
    width: 44px;
    height: 44px;
    font-size: 20px;
  }
  .jc-help-ok {
    min-height: 44px;
    padding: 0 26px;
    font-size: 12.5px;
  }
  .jc-help-card {
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short .jc-chapter-wrap {
  padding-top: min(24vh, 104px);
}
html.is-short .jc-chapter-band {
  padding: 12px 18px;
}
html.is-short .jc-turn-wrap {
  top: 38vh;
}
html.is-short .jc-boss-wrap {
  padding-top: min(22vh, 84px);
}
html.is-short .jc-boss-banner {
  padding: 12px 26px;
}
html.is-short .jc-dialogue-scrim {
  padding: 28px max(12px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
}
html.is-short .jc-dialogue-box {
  min-height: 88px;
  padding: 12px 16px 10px;
  gap: 12px;
}
html.is-short .jc-dialogue-portrait {
  width: 82px;
  height: 82px;
  margin-top: -24px;
}
html.is-short .jc-dialogue-speaker {
  font-size: 15px;
}
html.is-short .jc-dialogue-text {
  font-size: 13px;
  line-height: 1.38;
  min-height: 36px;
}
html.is-short .jc-dialogue-body {
  gap: 4px;
}
html.is-short .jc-cutin-band {
  height: clamp(142px, 52vh, 210px);
  transform: rotate(-4.5deg);
}
html.is-short .jc-cutin-content {
  flex-direction: row !important;
  text-align: left !important;
  gap: 20px;
  width: min(92vw, 760px);
  transform: rotate(4.5deg);
}
html.is-short .jc-cutin-portrait-shell {
  width: clamp(114px, 38vh, 168px);
  height: clamp(114px, 38vh, 168px);
}
html.is-short .jc-cutin-text {
  align-items: flex-start !important;
  gap: 5px;
}
html.is-short .jc-cutin-skill {
  font-size: clamp(22px, 4.4vw, 34px);
}
html.is-short .jc-cutin-quote {
  font-size: clamp(12px, 3.3vh, 14.5px);
  border-left: 3px solid var(--jc-accent) !important;
  border-top: none !important;
  padding: 3px 0 3px 10px !important;
}
html.is-short .jc-help-backdrop {
  padding: max(8px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
}
html.is-short .jc-help-card {
  width: min(700px, 100%);
  max-height: calc(var(--app-h, 100dvh) - 18px);
  padding: 12px 16px 14px;
}
html.is-short .jc-help-head {
  padding-bottom: 8px;
  margin-bottom: 10px;
}
html.is-short .jc-help-title {
  font-size: 16.5px;
}
html.is-short .jc-help-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 10px;
}
html.is-short .jc-help-item {
  padding: 8px 10px;
}
html.is-short .jc-help-item p {
  font-size: 11.5px;
}

@media (max-height: 500px) {
  .jc-chapter-wrap { padding-top: min(24vh, 104px); }
  .jc-chapter-band { padding: 12px 18px; }
  .jc-turn-wrap { top: 38vh; }
  .jc-boss-wrap { padding-top: min(22vh, 84px); }
  .jc-dialogue-scrim {
    padding: 28px max(12px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }
  .jc-dialogue-box { min-height: 88px; padding: 12px 16px 10px; gap: 12px; }
  .jc-dialogue-portrait { width: 82px; height: 82px; margin-top: -24px; }
  .jc-dialogue-text { font-size: 13px; min-height: 36px; }
  .jc-cutin-band { height: clamp(142px, 52vh, 210px); transform: rotate(-4.5deg); }
  .jc-cutin-content {
    flex-direction: row;
    text-align: left;
    gap: 20px;
    width: min(92vw, 760px);
    transform: rotate(4.5deg);
  }
  .jc-cutin-portrait-shell { width: clamp(114px, 38vh, 168px); height: clamp(114px, 38vh, 168px); }
  .jc-cutin-text { align-items: flex-start; gap: 5px; }
  .jc-cutin-skill { font-size: clamp(22px, 4.4vw, 34px); }
  .jc-cutin-quote {
    font-size: clamp(12px, 3.3vh, 14.5px);
    border-left: 3px solid var(--jc-accent);
    border-top: none;
    padding: 3px 0 3px 10px;
  }
  .jc-help-backdrop {
    padding: max(8px, env(safe-area-inset-top, 0px)) max(12px, env(safe-area-inset-right, 0px)) max(8px, env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }
  .jc-help-card {
    width: min(700px, 100%);
    max-height: calc(var(--app-h, 100dvh) - 18px);
    padding: 12px 16px 14px;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .jc-help-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
}

@media (orientation: portrait) {
  .jc-dialogue-scrim {
    padding: 36px max(10px, env(safe-area-inset-right, 0px)) max(14px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .jc-help-backdrop {
    padding: max(12px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) max(12px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .jc-help-card {
    max-height: calc(var(--app-h, 100dvh) - 24px);
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
}
`;

interface HelpEntry {
  icon: string;
  title: string;
  desc: string;
}

const HELP_ENTRIES: HelpEntry[] = [
  {
    icon: '⛰',
    title: 'Elevação',
    desc: 'Atacar do alto concede +15% de dano por nível (até +30%). De baixo, o dano cai 10%.',
  },
  {
    icon: '⚔',
    title: 'Costas e Flanco',
    desc: 'Golpear pelas costas dá +30% de dano e mais Fúria; pelo flanco, +15% bônus.',
  },
  {
    icon: '💥',
    title: 'Barril Explosivo',
    desc: 'Detona em cruz causando 28 de dano, Queimadura (2 turnos), empurrão e reação em cadeia.',
  },
  {
    icon: '🌀',
    title: 'Ring-Out no Abismo',
    desc: 'Empurrar qualquer inimigo para fora da borda causa abate imediato — inclusive Bosses!',
  },
  {
    icon: '🔥',
    title: 'Fúria & Arte Suprema',
    desc: 'Combates e jogadas táticas enchem a Fúria. Em 100%, libere a Suprema sem gastar PA.',
  },
  {
    icon: '✦',
    title: 'Luz vs Voadores',
    desc: 'Habilidades de Luz causam dano bônus contra Harpias e quebram a resistência aérea.',
  },
];

const HOTKEYS: Array<{ key: string; label: string }> = [
  { key: 'A', label: 'Ações' },
  { key: '1–5', label: 'Skills' },
  { key: 'U', label: 'Suprema (100%)' },
  { key: 'Z', label: 'Desfazer' },
  { key: 'Q / E', label: 'Girar câmera' },
  { key: 'R', label: 'Centralizar' },
  { key: 'Espaço / Enter', label: 'Passar turno / Avançar' },
  { key: 'H / ?', label: 'Guia Tático' },
  { key: 'Esc', label: 'Voltar / Fechar' },
];

const TOUCH_CONTROLS: Array<{ action: string; desc: string }> = [
  { action: 'Tocar numa casa', desc: 'pré-visualizar movimento/alvo; tocar de novo na mesma casa = confirmar.' },
  { action: 'Tocar no herói ativo', desc: 'abrir/fechar habilidades.' },
  { action: 'Arrastar com 1 dedo', desc: 'mover a câmera.' },
  { action: 'Pinça com 2 dedos', desc: 'zoom.' },
  { action: 'Toque longo numa unidade', desc: 'ver detalhes.' },
  { action: 'Botões na tela', desc: 'Ação, Suprema, Desfazer/Passar, Girar câmera ⟲ ⟳, Centralizar, Menu (☰).' },
];

export class CinematicUI {
  private chapterEl: HTMLElement | null = null;
  private chapterTimer: number | null = null;

  private turnEl: HTMLElement | null = null;
  private turnTimer: number | null = null;

  private bossEl: HTMLElement | null = null;
  private bossTimer: number | null = null;

  private cutinEl: HTMLElement | null = null;
  private cutinTimer: number | null = null;
  private cutinResolve: (() => void) | null = null;

  private dialogueEl: HTMLElement | null = null;
  private typeTimer: number | null = null;
  private dialogueLines: DialogueLine[] = [];
  private dialogueIdx = 0;
  private dialogueChars = 0;
  private dialogueDoneCb: (() => void) | null = null;
  private dialogueBlipCb: (() => void) | undefined;
  private dialogueTextEl: HTMLElement | null = null;
  private dialogueNextEl: HTMLElement | null = null;
  private dialogueFullText = '';

  private helpEl: HTMLElement | null = null;
  private keyListenerAttached = false;

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (this.helpEl) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.toggleHelpModal(false);
      }
      return;
    }
    if (this.dialogueEl) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        this.advanceDialogue();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.finishDialogue();
      }
    }
  };

  constructor() {
    this.ensureStyles();
  }

  private ensureStyles(): void {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CINEMATIC_CSS;
    document.head.appendChild(style);
  }

  private syncKeyListener(): void {
    const need = Boolean(this.dialogueEl || this.helpEl);
    if (need && !this.keyListenerAttached) {
      window.addEventListener('keydown', this.onKeyDown, true);
      this.keyListenerAttached = true;
    } else if (!need && this.keyListenerAttached) {
      window.removeEventListener('keydown', this.onKeyDown, true);
      this.keyListenerAttached = false;
    }
  }

  showChapterBanner(chapter: string, title: string, objective: string): void {
    this.ensureStyles();
    this.clearChapterBanner();

    const wrap = document.createElement('div');
    wrap.className = 'jc-chapter-wrap';
    wrap.setAttribute('role', 'status');

    const band = document.createElement('div');
    band.className = 'jc-chapter-band';

    const sheen = document.createElement('div');
    sheen.className = 'jc-chapter-sheen';
    band.appendChild(sheen);

    const eyebrow = document.createElement('div');
    eyebrow.className = 'jc-chapter-eyebrow';
    eyebrow.textContent = chapter;
    band.appendChild(eyebrow);

    const h = document.createElement('h2');
    h.className = 'jc-chapter-title';
    h.textContent = title;
    band.appendChild(h);

    const ornament = document.createElement('div');
    ornament.className = 'jc-chapter-ornament';
    ornament.append(
      document.createElement('span'),
      document.createElement('i'),
      document.createElement('span')
    );
    band.appendChild(ornament);

    const obj = document.createElement('div');
    obj.className = 'jc-chapter-obj';
    obj.textContent = objective;
    band.appendChild(obj);

    wrap.appendChild(band);
    wrap.addEventListener('click', () => this.clearChapterBanner());
    document.body.appendChild(wrap);

    this.chapterEl = wrap;
    this.chapterTimer = window.setTimeout(() => this.clearChapterBanner(), CHAPTER_DURATION_MS);
  }

  showTurnBanner(label: string, isEnemy: boolean): void {
    this.ensureStyles();
    this.clearTurnBanner();

    const wrap = document.createElement('div');
    wrap.className = 'jc-turn-wrap';
    wrap.setAttribute('aria-live', 'polite');

    const ribbon = document.createElement('div');
    ribbon.className = isEnemy ? 'jc-turn-ribbon enemy' : 'jc-turn-ribbon';

    const gemL = document.createElement('span');
    gemL.className = 'jc-turn-gem';
    const text = document.createElement('span');
    text.textContent = label;
    const gemR = document.createElement('span');
    gemR.className = 'jc-turn-gem';

    ribbon.append(gemL, text, gemR);
    wrap.appendChild(ribbon);
    document.body.appendChild(wrap);

    this.turnEl = wrap;
    this.turnTimer = window.setTimeout(() => this.clearTurnBanner(), TURN_DURATION_MS);
  }

  showDialogue(lines: DialogueLine[], onDone: () => void, onBlip?: () => void): void {
    this.ensureStyles();
    this.clearDialogueOnly();

    if (lines.length === 0) {
      onDone();
      return;
    }

    this.dialogueLines = lines;
    this.dialogueIdx = 0;
    this.dialogueDoneCb = onDone;
    this.dialogueBlipCb = onBlip;

    const scrim = document.createElement('div');
    scrim.className = 'jc-dialogue-scrim';
    scrim.addEventListener('click', (e) => {
      if (e.target === scrim) this.advanceDialogue();
    });
    document.body.appendChild(scrim);
    this.dialogueEl = scrim;
    this.syncKeyListener();

    this.renderDialogueLine();
  }

  private renderDialogueLine(): void {
    if (!this.dialogueEl) return;
    this.clearTypeTimer();

    const line = this.dialogueLines[this.dialogueIdx];
    if (!line) {
      this.finishDialogue();
      return;
    }

    this.dialogueEl.textContent = '';

    const box = document.createElement('div');
    box.className = `jc-dialogue-box ${line.side === 'right' ? 'side-right' : 'side-left'}`;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', line.speaker);

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'jc-dialogue-skip';
    skipBtn.textContent = 'Pular';
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.finishDialogue();
    });
    box.appendChild(skipBtn);

    const portrait = document.createElement('div');
    portrait.className = 'jc-dialogue-portrait';
    const img = document.createElement('img');
    img.src = portraitUrl(line.sprite);
    img.alt = line.speaker;
    img.draggable = false;
    portrait.appendChild(img);
    box.appendChild(portrait);

    const body = document.createElement('div');
    body.className = 'jc-dialogue-body';

    const head = document.createElement('div');
    head.className = 'jc-dialogue-head';
    const speaker = document.createElement('span');
    speaker.className = 'jc-dialogue-speaker';
    speaker.textContent = line.speaker;
    const role = document.createElement('span');
    role.className = 'jc-dialogue-role';
    role.textContent = line.role;
    head.append(speaker, role);

    const textEl = document.createElement('p');
    textEl.className = 'jc-dialogue-text';
    textEl.textContent = '';

    const foot = document.createElement('div');
    foot.className = 'jc-dialogue-foot';
    const next = document.createElement('span');
    next.className = 'jc-dialogue-next';
    const hint = document.createElement('span');
    hint.textContent =
      this.dialogueIdx < this.dialogueLines.length - 1 ? 'Avançar' : 'Iniciar';
    const gem = document.createElement('span');
    gem.className = 'jc-dialogue-next-gem';
    next.append(hint, gem);
    foot.appendChild(next);

    body.append(head, textEl, foot);
    box.appendChild(body);

    box.addEventListener('click', () => this.advanceDialogue());
    this.dialogueEl.appendChild(box);

    this.dialogueTextEl = textEl;
    this.dialogueNextEl = next;
    this.dialogueFullText = line.text;
    this.dialogueChars = 0;

    this.typeTimer = window.setInterval(() => {
      if (!this.dialogueTextEl) {
        this.clearTypeTimer();
        return;
      }
      this.dialogueChars++;
      const ch = this.dialogueFullText[this.dialogueChars - 1];
      this.dialogueTextEl.textContent = this.dialogueFullText.slice(0, this.dialogueChars);

      if (ch && ch.trim().length > 0 && this.dialogueChars % 3 === 1) {
        this.dialogueBlipCb?.();
      }

      if (this.dialogueChars >= this.dialogueFullText.length) {
        this.completeCurrentLine();
      }
    }, TYPE_INTERVAL_MS);
  }

  private completeCurrentLine(): void {
    this.clearTypeTimer();
    this.dialogueChars = this.dialogueFullText.length;
    if (this.dialogueTextEl) {
      this.dialogueTextEl.textContent = this.dialogueFullText;
    }
    this.dialogueNextEl?.classList.add('ready');
  }

  private advanceDialogue(): void {
    if (!this.dialogueEl) return;
    if (this.dialogueChars < this.dialogueFullText.length) {
      this.completeCurrentLine();
      return;
    }
    this.dialogueIdx++;
    if (this.dialogueIdx >= this.dialogueLines.length) {
      this.finishDialogue();
    } else {
      this.renderDialogueLine();
    }
  }

  private finishDialogue(): void {
    const cb = this.dialogueDoneCb;
    this.clearDialogueOnly();
    cb?.();
  }

  playUltimateCutIn(
    sprite: SpriteId,
    heroName: string,
    skillName: string,
    quote: string,
    accentColor: string
  ): Promise<void> {
    this.ensureStyles();
    this.clearCutIn();

    const safeAccent = sanitizeColor(accentColor);

    const root = document.createElement('div');
    root.className = 'jc-cutin-root';
    root.style.setProperty('--jc-accent', safeAccent);
    root.setAttribute('aria-live', 'assertive');

    const backdrop = document.createElement('div');
    backdrop.className = 'jc-cutin-backdrop';
    root.appendChild(backdrop);

    const flash = document.createElement('div');
    flash.className = 'jc-cutin-flash';
    root.appendChild(flash);

    const band = document.createElement('div');
    band.className = 'jc-cutin-band';

    const tint = document.createElement('div');
    tint.className = 'jc-cutin-tint';
    const lines = document.createElement('div');
    lines.className = 'jc-cutin-speedlines';
    const burst = document.createElement('div');
    burst.className = 'jc-cutin-burst';
    const sweep = document.createElement('div');
    sweep.className = 'jc-cutin-sweep';

    const content = document.createElement('div');
    content.className = 'jc-cutin-content';

    const shell = document.createElement('div');
    shell.className = 'jc-cutin-portrait-shell';
    const inner = document.createElement('div');
    inner.className = 'jc-cutin-portrait-inner';
    const img = document.createElement('img');
    img.src = portraitUrl(sprite);
    img.alt = heroName;
    img.draggable = false;
    inner.appendChild(img);
    shell.appendChild(inner);

    const textWrap = document.createElement('div');
    textWrap.className = 'jc-cutin-text';

    const eyebrow = document.createElement('div');
    eyebrow.className = 'jc-cutin-eyebrow';
    eyebrow.textContent = `Arte Suprema • ${heroName}`;

    const skillEl = document.createElement('h2');
    skillEl.className = 'jc-cutin-skill';
    skillEl.textContent = skillName;

    const quoteEl = document.createElement('p');
    quoteEl.className = 'jc-cutin-quote';
    quoteEl.textContent = `“${quote}”`;

    textWrap.append(eyebrow, skillEl, quoteEl);
    content.append(shell, textWrap);
    band.append(tint, lines, burst, content, sweep);
    root.appendChild(band);

    document.body.appendChild(root);
    this.cutinEl = root;

    return new Promise<void>((resolve) => {
      this.cutinResolve = resolve;
      this.cutinTimer = window.setTimeout(() => {
        this.clearCutIn();
      }, CUTIN_DURATION_MS);
    });
  }

  showBossKillBanner(bossName: string, ringout: boolean): void {
    this.ensureStyles();
    this.clearBossKillBanner();

    const wrap = document.createElement('div');
    wrap.className = 'jc-boss-wrap';
    wrap.setAttribute('aria-live', 'assertive');

    const banner = document.createElement('div');
    banner.className = ringout ? 'jc-boss-banner ringout' : 'jc-boss-banner';

    const kicker = document.createElement('div');
    kicker.className = 'jc-boss-kicker';
    kicker.textContent = ringout ? '✦ Golpe de Mestre ✦' : '✦ Vitória Decisiva ✦';

    const title = document.createElement('h2');
    title.className = 'jc-boss-title';
    title.textContent = ringout ? 'QUEDA REAL NO ABISMO!' : 'BOSS ABATIDO!';

    const sub = document.createElement('div');
    sub.className = 'jc-boss-name';
    sub.textContent = bossName;

    banner.append(kicker, title, sub);
    wrap.appendChild(banner);
    document.body.appendChild(wrap);

    this.bossEl = wrap;
    this.bossTimer = window.setTimeout(() => this.clearBossKillBanner(), BOSS_KILL_DURATION_MS);
  }

  toggleHelpModal(show?: boolean): void {
    this.ensureStyles();
    const shouldOpen = show ?? !this.helpEl;
    if (!shouldOpen) {
      this.clearHelpModal();
      return;
    }
    if (this.helpEl) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'jc-help-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Guia Tático');
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this.toggleHelpModal(false);
    });

    const card = document.createElement('div');
    card.className = 'jc-help-card';

    const head = document.createElement('div');
    head.className = 'jc-help-head';
    const title = document.createElement('h3');
    title.className = 'jc-help-title';
    title.textContent = 'Guia Tático — Crônicas de Juno';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jc-help-close';
    closeBtn.setAttribute('aria-label', 'Fechar guia');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => this.toggleHelpModal(false));
    head.append(title, closeBtn);

    const grid = document.createElement('div');
    grid.className = 'jc-help-grid';
    for (const entry of HELP_ENTRIES) {
      const item = document.createElement('div');
      item.className = 'jc-help-item';
      const iHead = document.createElement('div');
      iHead.className = 'jc-help-item-head';
      const icon = document.createElement('span');
      icon.textContent = entry.icon;
      const label = document.createElement('span');
      label.textContent = entry.title;
      iHead.append(icon, label);
      const p = document.createElement('p');
      p.textContent = entry.desc;
      item.append(iHead, p);
      grid.appendChild(item);
    }

    const keysWrap = document.createElement('div');
    keysWrap.className = 'jc-help-keys-wrap';
    const keysTitle = document.createElement('div');
    keysTitle.className = 'jc-help-keys-title';
    keysTitle.textContent = 'Atalhos de Batalha';
    const keysList = document.createElement('div');
    keysList.className = 'jc-help-keys';
    for (const hk of HOTKEYS) {
      const wrapKey = document.createElement('span');
      wrapKey.className = 'jc-help-key';
      const kbd = document.createElement('kbd');
      kbd.textContent = hk.key;
      const label = document.createElement('span');
      label.textContent = hk.label;
      wrapKey.append(kbd, label);
      keysList.appendChild(wrapKey);
    }
    keysWrap.append(keysTitle, keysList);

    const foot = document.createElement('div');
    foot.className = 'jc-help-foot';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'jc-help-ok';
    okBtn.textContent = 'Entendi';
    okBtn.addEventListener('click', () => this.toggleHelpModal(false));
    foot.appendChild(okBtn);

    if (isTouchMode()) {
      const touchWrap = document.createElement('div');
      touchWrap.className = 'jc-help-touch-wrap';
      const touchTitle = document.createElement('div');
      touchTitle.className = 'jc-help-touch-title';
      touchTitle.textContent = 'Controles de Toque';
      const touchList = document.createElement('ul');
      touchList.className = 'jc-help-touch-list';
      for (const tc of TOUCH_CONTROLS) {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = tc.action;
        li.append(strong, document.createTextNode(` = ${tc.desc}`));
        touchList.appendChild(li);
      }
      touchWrap.append(touchTitle, touchList);

      const kbdDetails = document.createElement('details');
      kbdDetails.className = 'jc-help-kbd-details';
      const summary = document.createElement('summary');
      summary.textContent = 'Atalhos de teclado (opcional)';
      kbdDetails.append(summary, keysWrap);

      card.append(head, touchWrap, grid, kbdDetails, foot);
    } else {
      card.append(head, grid, keysWrap, foot);
    }
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);

    this.helpEl = backdrop;
    this.syncKeyListener();
  }

  isBlocking(): boolean {
    return Boolean(this.dialogueEl || this.helpEl);
  }

  dismissAll(): void {
    this.clearChapterBanner();
    this.clearTurnBanner();
    this.clearBossKillBanner();
    this.clearCutIn();
    this.clearDialogueOnly();
    this.clearHelpModal();
  }

  private clearTypeTimer(): void {
    if (this.typeTimer !== null) {
      window.clearInterval(this.typeTimer);
      this.typeTimer = null;
    }
  }

  private clearChapterBanner(): void {
    if (this.chapterTimer !== null) {
      window.clearTimeout(this.chapterTimer);
      this.chapterTimer = null;
    }
    this.chapterEl?.remove();
    this.chapterEl = null;
  }

  private clearTurnBanner(): void {
    if (this.turnTimer !== null) {
      window.clearTimeout(this.turnTimer);
      this.turnTimer = null;
    }
    this.turnEl?.remove();
    this.turnEl = null;
  }

  private clearBossKillBanner(): void {
    if (this.bossTimer !== null) {
      window.clearTimeout(this.bossTimer);
      this.bossTimer = null;
    }
    this.bossEl?.remove();
    this.bossEl = null;
  }

  private clearCutIn(): void {
    if (this.cutinTimer !== null) {
      window.clearTimeout(this.cutinTimer);
      this.cutinTimer = null;
    }
    this.cutinEl?.remove();
    this.cutinEl = null;
    if (this.cutinResolve) {
      const done = this.cutinResolve;
      this.cutinResolve = null;
      done();
    }
  }

  private clearDialogueOnly(): void {
    this.clearTypeTimer();
    this.dialogueEl?.remove();
    this.dialogueEl = null;
    this.dialogueLines = [];
    this.dialogueIdx = 0;
    this.dialogueChars = 0;
    this.dialogueDoneCb = null;
    this.dialogueBlipCb = undefined;
    this.dialogueTextEl = null;
    this.dialogueNextEl = null;
    this.dialogueFullText = '';
    this.syncKeyListener();
  }

  private clearHelpModal(): void {
    this.helpEl?.remove();
    this.helpEl = null;
    this.syncKeyListener();
  }
}
