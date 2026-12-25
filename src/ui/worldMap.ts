import type { CampaignGraph, EquipRarity, HeroStatBonuses, StageDef } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import {
  createDefaultCampaignGraph,
  OFFICIAL_STAGE_META,
  resolveOrderedCampaignStages,
} from '../core/campaignGraph.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  EQUIPMENT,
  resolveEquipmentStats,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import { getCardEquippedCount, findEquipmentOwner } from '../core/progression.ts';
import { createQualityCycleButton } from './qualityToggle.ts';
import {
  cleanStageDisplayName,
  enableDialogLightDismiss,
  ensureSharedUiStyles,
  escapeHtml,
} from './sharedStyles.ts';
import { isTouchMode } from '../platform/device.ts';

export interface WorldMapCallbacks {
  onSelectStage: (idx: number) => void;
  onStartStage: (idx: number) => void; // abre Preview da Fase!
  onOpenSquad?: () => void;
  onOpenCampaignFlow?: () => void;
  onOpenEditor?: (stageId?: string) => void;
  onOpenTitle?: () => void;
  onOpenGuide?: () => void;
  onToggleMusic?: () => void;
  onToggleMute?: () => void;
  onToggleSpeed?: () => void;
  onOpenClasses?: () => void; // compatibilidade temporária com main.ts antes da Wave B
}

export interface WorldMapOptionsState {
  muted: boolean;
  musicMuted: boolean;
  fastMode: boolean;
}

const STYLE_ID = 'juno-world-map-css';
const HUB_ID = 'worldMapHub';

const OFFICIAL_THUMBS_BY_ID: Record<string, string> = {
  'cliff-of-harpies': './assets/bg/stage1-penhasco-clean.webp',
  'broken-wind-bridge': './assets/bg/stage2-ponte-clean.webp',
  'shattered-sky-altar': './assets/bg/stage3-altar-clean.webp',
  'stage4-cidadela': './assets/bg/stage4-cidadela-clean.webp',
  'stage5-santuario': './assets/bg/stage5-santuario-clean.webp',
};

const SLOT_LABEL: Record<string, string> = {
  weapon1h: 'Arma 1M',
  weapon2h: 'Arma 2M',
  shield: 'Escudo',
  armor: 'Armadura',
};

function formatStatBonuses(b: HeroStatBonuses): string[] {
  const out: string[] = [];
  if (b.maxHp) out.push(`+${b.maxHp} HP`);
  if (b.atk) out.push(`+${b.atk} ATK`);
  if (b.matk) out.push(`+${b.matk} MATK`);
  if (b.rangedAtk) out.push(`+${b.rangedAtk} DIST`);
  if (b.def) out.push(`+${b.def} DEF`);
  if (b.mdef) out.push(`+${b.mdef} DEFM`);
  if (b.spd) out.push(`+${b.spd} Vel`);
  if (b.jump) out.push(`+${b.jump} Salto`);
  if (b.maxPm) out.push(`+${b.maxPm} PM`);
  if (b.critPct) out.push(`+${b.critPct}% Crít`);
  if (b.evasionPct) out.push(`+${b.evasionPct}% Esq`);
  if (b.collisionBonusPct) out.push(`+${b.collisionBonusPct}% Colisão`);
  if (b.vsFlyingBonusPct) out.push(`+${b.vsFlyingBonusPct}% vs Voador`);
  if (b.elemDmgPct) out.push(`+${b.elemDmgPct}% Elem`);
  if (b.healBonusPct) out.push(`+${b.healBonusPct}% Cura`);
  if (b.furyGainPct) out.push(`+${b.furyGainPct}% Fúria`);
  if (b.startShield) out.push(`+${b.startShield} Escudo inicial`);
  if (b.regenPerTurn) out.push(`+${b.regenPerTurn} Regen/t`);
  if (b.kbBonus) out.push(`+${b.kbBonus} KB`);
  if (b.backstabBonusPct) out.push(`+${b.backstabBonusPct}% Costas`);
  if (b.highGroundBonusPct) out.push(`+${b.highGroundBonusPct}% Terreno Alto`);
  if (b.collisionDmgRedPct) out.push(`-${b.collisionDmgRedPct}% Colisão receb.`);
  if (b.turn1BonusPm) out.push(`+${b.turn1BonusPm} PM Turno 1`);
  return out;
}

const WORLD_MAP_CSS = `
/* ── Crônicas de Juno: World Map Hub ────────────────────────────────── */
#${HUB_ID} {
  position: fixed;
  inset: 0;
  z-index: 46;
  overflow: hidden;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  color: var(--juno-text, #f8f5ec);
  background: #131c2e;
  pointer-events: auto;
}
#${HUB_ID}.hidden {
  display: none !important;
}
.wmh-stage-layer {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.wmh-bg {
  position: absolute;
  inset: 0;
  background: url('./assets/bg/world-map-juno.webp') center/cover no-repeat;
  pointer-events: none;
}
html.quality-4g .wmh-bg {
  background-image: url('./assets-mobile/bg/world-map-juno.webp');
}
.wmh-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at center, rgba(16, 22, 34, 0) 44%, rgba(8, 13, 24, 0.52) 100%),
    linear-gradient(180deg, rgba(8, 13, 24, 0.5) 0%, rgba(8, 13, 24, 0) 20%, rgba(8, 13, 24, 0) 68%, rgba(7, 11, 20, 0.88) 100%);
  pointer-events: none;
}

/* SVG Routes */
.wmh-routes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.wmh-route-shadow {
  fill: none;
  stroke: rgba(12, 18, 30, 0.62);
  stroke-width: 7px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.wmh-route-line {
  fill: none;
  stroke-width: 3.4px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.wmh-route-line.lit {
  stroke: #fde047;
  filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.85));
}
.wmh-route-line.locked {
  stroke: rgba(148, 163, 184, 0.72);
  stroke-dasharray: 7 7;
}

/* Map Nodes */
.wmh-nodes {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
}
.wmh-node {
  position: absolute;
  transform: translate(-50%, -50%);
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
.wmh-node:hover {
  transform: translate(-50%, -54%) scale(1.06);
}
.wmh-node.active {
  transform: translate(-50%, -55%) scale(1.08);
  z-index: 8;
}
.wmh-node:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 6px;
  border-radius: 14px;
}
.wmh-node-ring {
  position: relative;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(145deg, #f3d98c, #8c6520);
  box-shadow:
    0 12px 24px rgba(0, 0, 0, 0.62),
    0 0 0 3px rgba(13, 20, 34, 0.68);
  transition: box-shadow 0.18s, filter 0.18s;
}
.wmh-node-ring img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background: #172133;
}
.wmh-node.active .wmh-node-ring {
  background: linear-gradient(145deg, #fffbeb, #facc15 55%, #b45309);
  animation: wmhRingPulse 2.1s ease-in-out infinite;
}
@keyframes wmhRingPulse {
  0%, 100% {
    box-shadow:
      0 12px 28px rgba(0, 0, 0, 0.72),
      0 0 20px rgba(250, 204, 21, 0.78),
      0 0 0 4px rgba(254, 240, 138, 0.3);
  }
  50% {
    box-shadow:
      0 12px 32px rgba(0, 0, 0, 0.75),
      0 0 30px rgba(253, 224, 71, 0.95),
      0 0 0 7px rgba(254, 240, 138, 0.16);
  }
}
.wmh-node.done:not(.active) .wmh-node-ring {
  background: linear-gradient(145deg, #a7f3d0, #10b981 60%, #065f46);
}
.wmh-node.locked {
  cursor: not-allowed;
}
.wmh-node.locked .wmh-node-ring {
  background: linear-gradient(145deg, #94a3b8, #475569);
  filter: sepia(0.84) saturate(0.55) brightness(0.66);
  animation: none;
  box-shadow:
    0 8px 18px rgba(0, 0, 0, 0.55),
    0 0 0 3px rgba(15, 23, 42, 0.65);
}
.wmh-node.locked.active .wmh-node-ring {
  filter: sepia(0.72) saturate(0.65) brightness(0.78);
  animation: none;
  box-shadow:
    0 10px 22px rgba(0, 0, 0, 0.64),
    0 0 0 3px rgba(248, 113, 113, 0.62);
}

/* Clean Top-Rim Banner Marker (never obscures node art) */
.wmh-banner-pin {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  min-width: 24px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: linear-gradient(145deg, #fffbeb, #eab308);
  border: 1.5px solid #92400e;
  color: #17141d;
  font-size: 11px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.68), 0 0 12px rgba(250, 204, 21, 0.72);
  pointer-events: none;
}

.wmh-pin {
  position: absolute;
  top: -4px;
  right: -5px;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Georgia, serif;
  font-size: 12px;
  font-weight: 900;
  border: 2px solid #fef08a;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.62);
  color: #17141d;
}
.wmh-pin.S { background: linear-gradient(145deg, #fffbeb, #facc15); }
.wmh-pin.A { background: linear-gradient(145deg, #f8fafc, #60a5fa); border-color: #dbeafe; }
.wmh-pin.B,
.wmh-pin.done { background: linear-gradient(145deg, #a7f3d0, #10b981); border-color: #ecfdf5; }
.wmh-pin.lock {
  background: linear-gradient(145deg, #334155, #0f172a);
  border-color: rgba(203, 213, 225, 0.65);
  color: #f1f5f9;
  font-size: 12px;
}

.wmh-node-label {
  padding: 5px 12px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(19, 28, 46, 0.95), rgba(10, 16, 28, 0.97));
  border: 1px solid rgba(223, 195, 125, 0.65);
  color: #fef8e8;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.56);
}
.wmh-node.active .wmh-node-label {
  border-color: #fde047;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.66), 0 0 12px rgba(250, 204, 21, 0.24);
}
.wmh-node.locked .wmh-node-label {
  border-color: rgba(148, 163, 184, 0.42);
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.92);
}
.wmh-node-roman {
  color: #fde047;
  font-family: Georgia, serif;
  font-size: 11px;
}
.wmh-node.locked .wmh-node-roman { color: #94a3b8; }

/* Lock Warning Toast */
.wmh-warn-banner {
  position: fixed;
  top: 68px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 12;
  padding: 7px 16px;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(88, 28, 36, 0.96), rgba(38, 14, 22, 0.98));
  border: 1px solid rgba(252, 165, 165, 0.72);
  color: #fee2e2;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.6);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.18s ease;
}
.wmh-warn-banner.visible { opacity: 1; }

/* Top-Right Compact Utility Bar */
.wmh-top {
  position: relative;
  z-index: 10;
  padding: 14px 18px 0;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  pointer-events: none;
}
.wmh-company-bar {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 6px 8px 6px 14px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(22, 33, 54, 0.95), rgba(11, 17, 30, 0.97));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.72));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.54), inset 0 1px 0 rgba(255, 245, 212, 0.12);
}
.wmh-company-name {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  padding-right: 10px;
  border-right: 1px solid rgba(223, 195, 125, 0.28);
}
.wmh-company-name strong {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--juno-gold-bright, #fae3a2);
}
.wmh-company-name span {
  font-size: 10px;
  color: #bae6fd;
  font-weight: 700;
  margin-top: 2px;
}
.wmh-gold-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 30px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(180, 120, 20, 0.22);
  border: 1px solid rgba(250, 204, 21, 0.5);
  font-size: 12px;
  font-weight: 800;
  color: #fef08a;
  font-variant-numeric: tabular-nums;
}
.wmh-top-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
}
.wmh-admin-wrap {
  position: relative;
}
.wmh-admin-drop {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  min-width: 170px;
  padding: 6px;
  border-radius: 10px;
  background: linear-gradient(160deg, rgba(22, 33, 54, 0.98), rgba(10, 15, 27, 0.99));
  border: 1px solid rgba(223, 195, 125, 0.65);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.72);
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 40;
}
.wmh-admin-drop.hidden { display: none; }
.wmh-admin-drop .wmh-util-btn { width: 100%; justify-content: flex-start; }
.wmh-util-btn {
  height: 30px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.45);
  background: rgba(15, 23, 40, 0.92);
  color: #faeed0;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: filter 0.12s, border-color 0.12s, background 0.12s;
}
.wmh-util-btn:hover {
  border-color: #fef08a;
  background: rgba(28, 42, 70, 0.96);
  filter: brightness(1.1);
}
.wmh-custom-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #38bdf8;
  box-shadow: 0 0 6px #38bdf8;
}
.wmh-help-btn {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.62);
  background: rgba(15, 23, 40, 0.94);
  color: #faeed0;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: filter 0.12s, border-color 0.12s;
}
.wmh-help-btn:hover { filter: brightness(1.18); border-color: #fef08a; }

/* Bottom Dock: Campaign Actions Left + Stage Briefing & Primary CTA Right */
.wmh-dock-wrap {
  position: relative;
  z-index: 10;
  padding: 0 18px 16px;
  pointer-events: none;
}
.wmh-dock {
  pointer-events: auto;
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 14px;
  border-radius: 15px;
  background: var(--juno-panel, linear-gradient(155deg, rgba(22, 33, 54, 0.96), rgba(11, 17, 30, 0.98)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.78));
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.wmh-dock-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.wmh-dock-btn {
  height: 44px;
  padding: 0 15px;
  font-size: 13px;
}
.wmh-dock-btn.attention {
  border-color: rgba(250, 204, 21, 0.72);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.38), 0 0 14px rgba(250, 204, 21, 0.16);
}
.wmh-squad-alert {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-left: 2px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(234, 179, 8, 0.14);
  border: 1px solid rgba(250, 204, 21, 0.42);
  color: #fde68a;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.02em;
}
.wmh-gold-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #fde047;
  box-shadow: 0 0 8px rgba(253, 224, 71, 0.9);
  animation: wmhDotPulse 1.6s ease-in-out infinite;
}
@keyframes wmhDotPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.32); opacity: 0.72; }
}

.wmh-dock-right {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  min-width: 0;
}
.wmh-briefing {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  gap: 3px;
  min-width: 0;
  padding-right: 14px;
  border-right: 1px solid rgba(223, 195, 125, 0.24);
}
.wmh-brief-head {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}
.wmh-brief-title-row {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 7px;
  flex-wrap: wrap;
}
.wmh-brief-chap {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #bae6fd;
}
.wmh-brief-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 16.5px;
  font-weight: 700;
  color: var(--juno-gold-bright, #fae3a2);
  line-height: 1.15;
}
.wmh-status-pill {
  padding: 1.5px 7px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
}
.wmh-status-pill.done { background: rgba(16, 185, 129, 0.2); border: 1px solid rgba(52, 211, 153, 0.58); color: #a7f3d0; }
.wmh-status-pill.open { background: rgba(234, 179, 8, 0.18); border: 1px solid rgba(250, 204, 21, 0.58); color: #fef08a; }
.wmh-status-pill.locked { background: rgba(185, 28, 28, 0.26); border: 1px solid rgba(248, 113, 113, 0.58); color: #fecaca; }

.wmh-brief-meta {
  font-size: 11.5px;
  color: #d8e2f2;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 5px 9px;
}
.wmh-brief-meta strong {
  color: #fff8e6;
}
.wmh-brief-lock {
  color: #fca5a5;
  font-weight: 700;
}

.wmh-prep-btn {
  height: 46px;
  padding: 0 24px;
  font-size: 13.5px;
  flex-shrink: 0;
}

.wmh-dock-btn:focus-visible,
.wmh-prep-btn:focus-visible,
.wmh-util-btn:focus-visible,
.wmh-help-btn:focus-visible,
.wmh-dlg-close:focus-visible,
.wmh-dlg-btn:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 2px;
}

/* Native <dialog> Modals inside World Map */
dialog.wmh-dialog {
  margin: auto;
  padding: 0;
  width: min(680px, calc(100vw - 26px));
  max-height: calc(100vh - 34px);
  border-radius: 15px;
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.84));
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(28, 41, 64, 0.98), rgba(13, 20, 35, 0.99)));
  color: var(--juno-text, #f8f5ec);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  overflow: hidden;
}
dialog.wmh-dialog.narrow { width: min(470px, calc(100vw - 26px)); }
dialog.wmh-dialog:modal { overscroll-behavior: contain; }
dialog.wmh-dialog::backdrop {
  background: rgba(5, 8, 16, 0.78);
  overflow: hidden;
  overscroll-behavior: contain;
}
.wmh-dlg-body {
  padding: 18px 20px;
  max-height: calc(100vh - 38px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.wmh-dlg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--juno-border-subtle, rgba(223, 195, 125, 0.28));
}
.wmh-dlg-title {
  margin: 0;
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 20px;
  color: var(--juno-gold-bright, #fae3a2);
}
.wmh-dlg-close {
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
.wmh-dlg-close:hover { border-color: #fef08a; filter: brightness(1.18); }

.wmh-sec-title {
  margin: 0 0 8px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #bae6fd;
}
.wmh-inv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 8px;
}
.wmh-inv-card {
  padding: 9px 11px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.28);
  display: flex;
  gap: 10px;
  align-items: flex-start;
}
.wmh-inv-ico {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: rgba(18, 28, 46, 0.92);
  border: 1.5px solid var(--rarity-col, #cbd5e1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}
.wmh-inv-meta { flex: 1; min-width: 0; }
.wmh-inv-name {
  font-size: 12.5px;
  font-weight: 800;
  color: var(--rarity-col, #f8f5ec);
  line-height: 1.2;
}
.wmh-inv-sub {
  margin-top: 2px;
  font-size: 10.5px;
  color: var(--juno-text-muted, #9eb0c9);
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.wmh-inv-stats {
  margin-top: 4px;
  font-size: 10.5px;
  color: #e2e8f0;
  line-height: 1.35;
}
.wmh-owner-tag {
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 800;
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.42);
  color: #bae6fd;
}
.wmh-owner-tag.free {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(52, 211, 153, 0.42);
  color: #a7f3d0;
}
.wmh-empty {
  padding: 14px;
  border-radius: 10px;
  background: rgba(11, 17, 30, 0.65);
  border: 1px dashed rgba(148, 163, 184, 0.35);
  color: #94a3b8;
  font-size: 12px;
  text-align: center;
}
.wmh-custom-row {
  padding: 10px 12px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(125, 211, 252, 0.35);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.wmh-custom-row strong { display: block; font-size: 13.5px; color: #fae3a2; }
.wmh-custom-row span { display: block; font-size: 11px; color: #cbd5e1; margin-top: 2px; }

.wmh-dlg-btn {
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(24, 34, 54, 0.94);
  color: #faeed0;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.wmh-dlg-btn:hover { filter: brightness(1.14); border-color: #fef08a; }
.wmh-dlg-btn.on {
  background: linear-gradient(135deg, rgba(164, 114, 24, 0.95), rgba(102, 66, 14, 0.96));
  border-color: #fde047;
  color: #fffbeb;
}
.wmh-dlg-btn.primary {
  background: linear-gradient(135deg, #d4a13d, #9d6d19);
  border-color: #fef08a;
  color: #17141d;
  font-weight: 800;
}
.wmh-opt-list { display: flex; flex-direction: column; gap: 9px; }
.wmh-opt-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 11px;
  background: rgba(11, 17, 30, 0.78);
  border: 1px solid rgba(223, 195, 125, 0.26);
}
.wmh-opt-row strong { display: block; font-size: 13px; color: #fef8e8; }
.wmh-opt-row span { display: block; font-size: 11px; color: #9eb0c9; margin-top: 2px; }
.wmh-dlg-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 960px) {
  .wmh-dock {
    justify-content: center;
  }
  .wmh-dock-right {
    justify-content: center;
  }
  .wmh-briefing {
    align-items: center;
    text-align: center;
    border-right: none;
    padding-right: 0;
  }
  .wmh-brief-head,
  .wmh-brief-meta {
    justify-content: center;
  }
}
@media (max-width: 760px) {
  .wmh-top { padding: 10px 12px 0; }
  .wmh-company-bar { border-radius: 14px; padding: 8px 10px; }
  .wmh-node-ring { width: 64px; height: 64px; }
  .wmh-prep-btn { width: 100%; }
}
.wmh-pan-surface {
  position: absolute;
  inset: 0;
  transform-origin: center center;
  touch-action: none;
  cursor: grab;
}
.wmh-pan-surface.is-dragging {
  cursor: grabbing;
}
.wmh-cam-controls {
  position: absolute;
  right: max(10px, env(safe-area-inset-right, 0px));
  bottom: max(62px, calc(env(safe-area-inset-bottom, 0px) + 56px));
  z-index: 25;
  display: flex;
  flex-direction: column;
  gap: 5px;
  pointer-events: auto;
}
.wmh-cam-btn {
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.68);
  background: rgba(14, 21, 36, 0.9);
  color: #fef3c7;
  font-size: 16px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 5px 14px rgba(0, 0, 0, 0.5);
  position: relative;
}
.wmh-cam-btn:hover { border-color: #fef08a; filter: brightness(1.16); }
.wmh-cam-btn.reset { font-size: 13px; color: #fde68a; }
.wmh-cam-btn.reset.dim { opacity: 0.5; }
.wmh-zoom-pct {
  text-align: center;
  font-size: 9px;
  font-weight: 800;
  color: #fef08a;
  background: rgba(10, 15, 28, 0.82);
  border: 1px solid rgba(223, 195, 125, 0.38);
  border-radius: 999px;
  padding: 1px 4px;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}
.wmh-zoom-reset {
  display: none;
}

/* Touch Targets */
html.is-touch .wmh-util-btn,
html.is-touch .wmh-dock-btn,
html.is-touch .wmh-prep-btn,
html.is-touch .wmh-dlg-btn {
  min-height: 44px;
}
html.is-touch .wmh-help-btn,
html.is-touch .wmh-dlg-close {
  width: 44px;
  height: 44px;
  font-size: 18px;
}
html.is-touch .wmh-node {
  min-width: 48px;
  min-height: 48px;
}
html.is-touch .wmh-cam-btn::after {
  content: "";
  position: absolute;
  inset: -6px;
}
html.is-touch .wmh-dlg-body {
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

@media (pointer: coarse) {
  .wmh-util-btn,
  .wmh-dock-btn,
  .wmh-prep-btn,
  .wmh-dlg-btn {
    min-height: 44px;
  }
  .wmh-help-btn,
  .wmh-dlg-close {
    width: 44px;
    height: 44px;
  }
  .wmh-node {
    min-width: 48px;
    min-height: 48px;
  }
  .wmh-cam-btn::after {
    content: "";
    position: absolute;
    inset: -6px;
  }
}

/* Compact Landscape Phones (740x360, 844x390, 915x412) */
html.is-short #${HUB_ID} {
  height: var(--app-h, 100dvh);
}
html.is-short .wmh-top {
  padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) 0 max(8px, env(safe-area-inset-left, 0px));
  gap: 6px;
  align-items: center;
}
html.is-short .wmh-company-bar {
  max-width: 100%;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scrollbar-width: none;
  padding: 3px 5px 3px 9px;
  gap: 5px;
  border-radius: 12px;
}
html.is-short .wmh-company-bar::-webkit-scrollbar {
  display: none;
}
html.is-short .wmh-company-name {
  flex-shrink: 0;
  padding-right: 6px;
}
html.is-short .wmh-company-name strong { font-size: 10px; }
html.is-short .wmh-company-name span { font-size: 9px; white-space: nowrap; }
html.is-short .wmh-gold-pill { flex-shrink: 0; height: 28px; padding: 0 8px; font-size: 10.5px; }
html.is-short .wmh-top-actions { flex-shrink: 0; gap: 4px; }
html.is-short .wmh-util-btn {
  flex-shrink: 0;
  height: 30px;
  min-height: 30px !important;
  padding: 0 8px;
  font-size: 10.5px;
  white-space: nowrap;
  position: relative;
}
html.is-short .wmh-util-btn::after { content: ""; position: absolute; inset: -6px -2px; }
html.is-short .wmh-help-btn { flex-shrink: 0; width: 30px; height: 30px; font-size: 13px; }
html.is-short .wmh-node-ring { width: 48px; height: 48px; padding: 2px; }
html.is-short .wmh-node { gap: 3px; }
html.is-short .wmh-node-label { padding: 2px 7px; font-size: 10px; }
html.is-short .wmh-pin { width: 19px; height: 19px; font-size: 9.5px; }
html.is-short .wmh-banner-pin { top: -11px; height: 17px; font-size: 9px; }
html.is-short .wmh-warn-banner { top: max(42px, calc(env(safe-area-inset-top, 0px) + 38px)); font-size: 11px; max-width: calc(100vw - 24px); text-align: center; }
html.is-short .wmh-cam-controls {
  right: max(8px, env(safe-area-inset-right, 0px));
  bottom: max(54px, calc(env(safe-area-inset-bottom, 0px) + 48px));
  gap: 4px;
}
html.is-short .wmh-cam-btn { width: 32px; height: 32px; font-size: 15px; }
html.is-short .wmh-dock-wrap {
  padding: 0 max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
}
html.is-short .wmh-dock {
  flex-wrap: nowrap;
  padding: 4px 7px;
  gap: 6px;
  border-radius: 10px;
}
html.is-short .wmh-dock-left {
  flex-wrap: nowrap;
  gap: 5px;
  flex-shrink: 0;
}
html.is-short .wmh-dock-btn {
  height: 34px;
  min-height: 34px !important;
  padding: 0 9px;
  font-size: 11px;
  white-space: nowrap;
  position: relative;
}
html.is-short .wmh-dock-btn::after { content: ""; position: absolute; inset: -5px -2px; }
html.is-short .wmh-squad-alert { display: none; }
html.is-short .wmh-dock-right {
  flex-wrap: nowrap;
  gap: 7px;
  justify-content: flex-end;
  min-width: 0;
}
html.is-short .wmh-briefing {
  align-items: flex-end;
  text-align: right;
  padding-right: 8px;
  border-right: 1px solid rgba(223, 195, 125, 0.24);
  overflow: hidden;
}
html.is-short .wmh-brief-chap { display: none; }
html.is-short .wmh-brief-title { font-size: 12px; white-space: nowrap; }
html.is-short .wmh-brief-title-row { flex-wrap: nowrap; gap: 5px; }
html.is-short .wmh-status-pill { font-size: 9px; padding: 1px 6px; }
html.is-short .wmh-brief-meta { display: none; }
html.is-short .wmh-prep-btn {
  width: auto !important;
  height: 36px;
  min-height: 36px !important;
  padding: 0 12px;
  font-size: 11px;
  white-space: nowrap;
  position: relative;
}
html.is-short .wmh-prep-btn::after { content: ""; position: absolute; inset: -4px 0; }
html.is-short dialog.wmh-dialog {
  max-height: calc(var(--app-h, 100dvh) - 18px);
  width: min(640px, calc(100vw - 24px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
}
html.is-short .wmh-dlg-body {
  max-height: calc(var(--app-h, 100dvh) - 22px);
  padding: 12px 16px;
  gap: 10px;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

@media (max-height: 500px) {
  #${HUB_ID} { height: var(--app-h, 100dvh); }
  .wmh-top {
    padding: max(4px, env(safe-area-inset-top, 0px)) max(8px, env(safe-area-inset-right, 0px)) 0 max(8px, env(safe-area-inset-left, 0px));
    align-items: center;
  }
  .wmh-company-bar {
    max-width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding: 3px 5px 3px 9px;
    gap: 5px;
    border-radius: 12px;
  }
  .wmh-node-ring { width: 48px; height: 48px; }
  .wmh-dock-wrap {
    padding: 0 max(8px, env(safe-area-inset-right, 0px)) max(4px, env(safe-area-inset-bottom, 0px)) max(8px, env(safe-area-inset-left, 0px));
  }
  .wmh-dock { flex-wrap: nowrap; padding: 4px 7px; gap: 6px; border-radius: 10px; }
  .wmh-dock-left, .wmh-dock-right { flex-wrap: nowrap; gap: 5px; }
  .wmh-brief-chap, .wmh-brief-meta { display: none; }
  .wmh-prep-btn { width: auto; height: 36px; min-height: 36px; padding: 0 12px; font-size: 11px; white-space: nowrap; }
  dialog.wmh-dialog { max-height: calc(var(--app-h, 100dvh) - 18px); }
  .wmh-dlg-body { max-height: calc(var(--app-h, 100dvh) - 22px); padding: 12px 16px; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
}

@media (orientation: portrait) {
  .wmh-top {
    padding: max(10px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) 0 max(10px, env(safe-area-inset-left, 0px));
  }
  .wmh-company-bar {
    max-width: 100%;
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    border-radius: 14px;
  }
  .wmh-dock-wrap {
    padding: 0 max(10px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
  }
  .wmh-node-label { font-size: 10.5px; padding: 3px 8px; }
  dialog.wmh-dialog { max-height: calc(var(--app-h, 100dvh) - 24px); }
  .wmh-dlg-body { max-height: calc(var(--app-h, 100dvh) - 28px); overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
  .wmh-inv-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .wmh-node.active .wmh-node-ring,
  .wmh-gold-dot {
    animation: none !important;
  }
}
`;

export class WorldMapUI {
  private hub: HTMLElement;
  private stageLayer: HTMLElement;
  private cb: WorldMapCallbacks;
  private selectedIdx = 0;
  private visible = false;

  private lastStages: StageDef[] = [];
  private lastEngine: TacticalEngine | null = null;
  private lastCustomFlags: boolean[] = [];
  private lastGraph: CampaignGraph | undefined;

  private optionsState: WorldMapOptionsState = {
    muted: false,
    musicMuted: false,
    fastMode: false,
  };

  private warnTimer: number | null = null;
  private bagDialog: HTMLDialogElement | null = null;
  private customDialog: HTMLDialogElement | null = null;
  private optionsDialog: HTMLDialogElement | null = null;

  // Touch pan & zoom state for the map surface
  private mapZoom = 1;
  private mapPanX = 0;
  private mapPanY = 0;

  constructor(callbacks: WorldMapCallbacks) {
    this.cb = callbacks;
    this.ensureStyles();

    const existing = document.getElementById(HUB_ID);
    if (existing) existing.remove();

    const hub = document.createElement('div');
    hub.id = HUB_ID;

    const stageLayer = document.createElement('div');
    stageLayer.className = 'wmh-stage-layer';
    hub.appendChild(stageLayer);

    const legacyLayer = document.getElementById('worldMapLayer');
    if (legacyLayer) {
      legacyLayer.innerHTML = '';
      legacyLayer.appendChild(hub);
    } else {
      hub.classList.add('hidden');
      document.body.appendChild(hub);
    }
    this.hub = hub;
    this.stageLayer = stageLayer;
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = WORLD_MAP_CSS;
    document.head.appendChild(style);
  }

  private hasHiddenAncestor(): boolean {
    let cur: HTMLElement | null = this.hub.parentElement;
    while (cur && cur !== document.body) {
      if (cur.classList.contains('hidden')) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  show(): void {
    this.visible = true;
    if (this.hub.parentElement !== document.body) {
      document.body.appendChild(this.hub);
    }
    this.hub.classList.remove('hidden');
    if (this.lastEngine && this.lastStages.length > 0) {
      this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
    }
  }

  hide(): void {
    this.visible = false;
    this.mapZoom = 1;
    this.mapPanX = 0;
    this.mapPanY = 0;
    this.closeAllDialogs();
    this.hub.classList.add('hidden');
  }

  isVisible(): boolean {
    return this.visible && !this.hub.classList.contains('hidden') && !this.hasHiddenAncestor();
  }

  setOptionsState(opts: WorldMapOptionsState): void {
    this.optionsState = { ...opts };
    this.syncOptionsDialogButtons();
  }

  private closeAllDialogs(): void {
    if (this.bagDialog?.open) this.bagDialog.close();
    if (this.customDialog?.open) this.customDialog.close();
    if (this.optionsDialog?.open) this.optionsDialog.close();
  }

  private showLockWarning(msg = '🔒 Conclua a fase anterior para liberar'): void {
    const banner = this.stageLayer.querySelector<HTMLElement>('.wmh-warn-banner');
    if (!banner) return;
    banner.textContent = msg;
    banner.classList.add('visible');
    if (this.warnTimer !== null) window.clearTimeout(this.warnTimer);
    this.warnTimer = window.setTimeout(() => {
      banner.classList.remove('visible');
    }, 2400);
  }

  private getCustomStages(): Array<{ st: StageDef; idx: number }> {
    return this.lastStages
      .map((st, idx) => ({ st, idx, isCustom: Boolean(this.lastCustomFlags[idx]) }))
      .filter((item) => item.isCustom);
  }

  private openBagModal(): void {
    if (!this.lastEngine) return;
    if (!this.bagDialog) {
      this.bagDialog = document.createElement('dialog');
      this.bagDialog.className = 'wmh-dialog';
      this.bagDialog.setAttribute('aria-labelledby', 'wmhBagTitle');
      enableDialogLightDismiss(this.bagDialog);
      this.hub.appendChild(this.bagDialog);
    }
    this.populateBagDialog(this.bagDialog, this.lastEngine);
    if (!this.bagDialog.open) this.bagDialog.showModal();
  }

  private openCustomModal(): void {
    if (!this.customDialog) {
      this.customDialog = document.createElement('dialog');
      this.customDialog.className = 'wmh-dialog narrow';
      this.customDialog.setAttribute('aria-labelledby', 'wmhCustomTitle');
      enableDialogLightDismiss(this.customDialog);
      this.hub.appendChild(this.customDialog);
    }
    this.populateCustomDialog(this.customDialog, this.getCustomStages());
    if (!this.customDialog.open) this.customDialog.showModal();
  }

  private openOptionsModal(): void {
    if (!this.optionsDialog) {
      this.optionsDialog = this.buildOptionsDialog();
      this.hub.appendChild(this.optionsDialog);
    }
    this.syncOptionsDialogButtons();
    if (!this.optionsDialog.open) this.optionsDialog.showModal();
  }

  render(
    stages: StageDef[],
    activeIdx: number,
    engine: TacticalEngine,
    customFlags: boolean[],
    campaignGraph?: CampaignGraph
  ): void {
    this.lastStages = stages;
    this.lastEngine = engine;
    this.lastCustomFlags = customFlags;
    this.lastGraph = campaignGraph ?? engine.campaignGraph ?? this.lastGraph;
    this.selectedIdx = Math.max(0, Math.min(stages.length - 1, activeIdx));

    const save = engine.save;
    const activeStage = stages[this.selectedIdx];
    if (!activeStage) return;

    const activeDisplayName = cleanStageDisplayName(activeStage.name);
    const graphToRender = this.lastGraph ?? createDefaultCampaignGraph(stages);
    const orderedCampaign = resolveOrderedCampaignStages(graphToRender, stages);
    const campaignEntryById = new Map(orderedCampaign.map((e) => [e.stage.id, e]));
    const activeCampaignEntry = campaignEntryById.get(activeStage.id);
    const activeIsCustom = Boolean(customFlags[this.selectedIdx]) && !activeCampaignEntry;
    const activeUnlocked = activeIsCustom || engine.isStageUnlocked(activeStage.id);
    const activeDone = save.completedStages.includes(activeStage.id);
    const activeRank = save.bestRanks?.[activeStage.id];
    const activeEnemies = activeStage.spawns.filter((s) => s.team === 'enemy').length;
    const activeBoss =
      activeStage.spawns.find((s) => s.isBoss) ??
      activeStage.spawns.find((s) => s.team === 'enemy');

    const heroIds = Object.keys(save.heroes);
    const avgLevel =
      heroIds.length > 0
        ? Math.round(
            heroIds.reduce((sum, hid) => sum + (save.heroes[hid]?.level ?? 1), 0) / heroIds.length
          )
        : 1;

    const hasPendingPoints = heroIds.some((hid) => {
      const h = save.heroes[hid];
      if (!h) return false;
      return (h.statPoints ?? 0) > 0 || (h.skillPoints ?? 0) > 0 || engine.canEvolve(hid);
    });

    const stageIdxById = new Map<string, number>();
    stages.forEach((st, idx) => stageIdxById.set(st.id, idx));

    const mapNodes = orderedCampaign.map((entry) => {
      const idx = stageIdxById.get(entry.stage.id) ?? 0;
      const st = entry.stage;
      const unlocked = engine.isStageUnlocked(st.id);
      const done = save.completedStages.includes(st.id);
      const rank = save.bestRanks?.[st.id];
      const metaRegion = entry.node.region || OFFICIAL_STAGE_META[st.id]?.region || st.subtitle;
      const thumb =
        st.paintedBackdrop?.imageUrl ||
        OFFICIAL_THUMBS_BY_ID[st.id] ||
        './assets/bg/stage1-penhasco-clean.webp';
      return {
        idx,
        st,
        node: entry.node,
        roman: entry.roman,
        displayName: cleanStageDisplayName(st.name),
        x: entry.node.mapX,
        y: entry.node.mapY,
        thumb,
        region: metaRegion,
        unlocked,
        done,
        rank,
      };
    });
    const nodeById = new Map(mapNodes.map((n) => [n.st.id, n]));

    const customStages = this.getCustomStages();

    let routeSvg = '';
    for (const fromNode of mapNodes) {
      for (const nextId of fromNode.node.nextIds) {
        const toNode = nodeById.get(nextId);
        if (!toNode) continue;
        const mx = (fromNode.x + toNode.x) / 2;
        const my = Math.min(fromNode.y, toNode.y) - 9;
        const lit = fromNode.done && toNode.unlocked;
        routeSvg += `
          <path d="M ${fromNode.x} ${fromNode.y} Q ${mx} ${my} ${toNode.x} ${toNode.y}" class="wmh-route-shadow" />
          <path d="M ${fromNode.x} ${fromNode.y} Q ${mx} ${my} ${toNode.x} ${toNode.y}" class="wmh-route-line ${lit ? 'lit' : 'locked'}" />
        `;
      }
    }

    const activeRegion =
      activeCampaignEntry?.node.region ||
      OFFICIAL_STAGE_META[activeStage.id]?.region ||
      activeStage.subtitle;
    const activeChapterText = activeIsCustom
      ? 'Fase Customizada'
      : `Capítulo ${activeCampaignEntry?.roman ?? activeStage.number}${activeRegion ? ` • ${activeRegion}` : ''}`;

    const statusBadge = !activeUnlocked
      ? '<span class="wmh-status-pill locked">🔒 Bloqueada</span>'
      : activeDone
      ? `<span class="wmh-status-pill done">✓ Concluída${activeRank ? ` • Rank ${escapeHtml(activeRank)}` : ''}</span>`
      : '<span class="wmh-status-pill open">✦ Liberada</span>';

    this.stageLayer.innerHTML = `
      <div class="wmh-pan-surface" id="wmPanSurface">
        <div class="wmh-bg" aria-hidden="true"></div>
        <div class="wmh-vignette" aria-hidden="true"></div>

        <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${routeSvg}
        </svg>

        <div class="wmh-nodes">
          ${mapNodes
            .map((n) => {
              const isSelected = n.idx === this.selectedIdx;
              const pinHtml = !n.unlocked
                ? '<span class="wmh-pin lock" aria-hidden="true">🔒</span>'
                : n.rank
                ? `<span class="wmh-pin ${escapeHtml(n.rank)}" title="Melhor Rank: ${escapeHtml(n.rank)}">${escapeHtml(n.rank)}</span>`
                : n.done
                ? '<span class="wmh-pin done" title="Concluída">✓</span>'
                : '';
              const bannerPin = isSelected
                ? '<span class="wmh-banner-pin" aria-hidden="true">⚔</span>'
                : '';
              const tip = n.unlocked
                ? `${n.displayName} (${n.region})`
                : 'Conclua a fase anterior para liberar';
              return `
                <button
                  type="button"
                  class="wmh-node ${isSelected ? 'active' : ''} ${n.done ? 'done' : ''} ${n.unlocked ? '' : 'locked'}"
                  style="left:${n.x}%;top:${n.y}%"
                  data-stage-idx="${n.idx}"
                  data-unlocked="${n.unlocked ? '1' : '0'}"
                  title="${escapeHtml(tip)}"
                  aria-label="${escapeHtml(n.displayName)}${n.unlocked ? '' : ' — Bloqueada: conclua a fase anterior para liberar'}"
                >
                  <div class="wmh-node-ring">
                    <img src="${escapeHtml(n.thumb)}" alt="${escapeHtml(n.displayName)}" />
                    ${bannerPin}
                    ${pinHtml}
                  </div>
                  <div class="wmh-node-label">
                    <span class="wmh-node-roman">${escapeHtml(n.roman)}</span>
                    <span>${escapeHtml(n.displayName)}</span>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="wmh-warn-banner" role="status" aria-live="polite"></div>

      <div class="wmh-cam-controls" aria-label="Controles de zoom do mapa">
        <button id="wmZoomInBtn" type="button" class="wmh-cam-btn" aria-label="Aproximar mapa">+</button>
        <span id="wmZoomPct" class="wmh-zoom-pct">100%</span>
        <button id="wmZoomOutBtn" type="button" class="wmh-cam-btn" aria-label="Afastar mapa">−</button>
        <button id="wmZoomResetBtn" type="button" class="wmh-cam-btn reset" aria-label="Centralizar mapa">⟲</button>
      </div>

      <div class="wmh-top">
        <div class="wmh-company-bar">
          <div class="wmh-company-name">
            <strong>UNIÃO DE JUNO</strong>
            <span>Nvl Médio ${avgLevel} • ${heroIds.length} Heróis</span>
          </div>
          <div class="wmh-gold-pill" title="Ouro acumulado">
            <span>💰</span>
            <span>${save.gold}</span>
          </div>
          <div class="wmh-top-actions">
            <div class="wmh-admin-wrap">
              <button id="wmAdminBtn" type="button" class="wmh-util-btn" aria-haspopup="menu" aria-expanded="false" title="Ferramentas de Administração">
                <span>⚙</span>
                <span>Admin ▾</span>
                ${customStages.length > 0 ? '<span class="wmh-custom-dot" aria-hidden="true"></span>' : ''}
              </button>
              <div id="wmAdminDrop" class="wmh-admin-drop hidden" role="menu">
                <button id="wmFlowBtn" type="button" class="wmh-util-btn" title="Fluxograma da Campanha &amp; Mapa">
                  <span>◈</span>
                  <span>Fluxograma</span>
                </button>
                <button id="wmEditorBtn" type="button" class="wmh-util-btn" title="Editor de Fases">
                  <span>🛠</span>
                  <span>Editor</span>
                </button>
                <button id="wmCustomBtn" type="button" class="wmh-util-btn" title="Fases Customizadas">
                  <span>🗺</span>
                  <span>Custom</span>
                  ${customStages.length > 0 ? '<span class="wmh-custom-dot" aria-hidden="true"></span>' : ''}
                </button>
              </div>
            </div>
            <button id="wmOptionsBtn" type="button" class="wmh-util-btn" title="Opções de Áudio &amp; Velocidade">
              <span>♫</span>
              <span>Opções</span>
            </button>
            <button id="wmTitleBtn" type="button" class="wmh-util-btn" title="Voltar para a Capa">
              <span>←</span>
              <span>Capa</span>
            </button>
            <button id="wmHelpBtn" type="button" class="wmh-help-btn" title="Guia Tático &amp; Atalhos (?)" aria-label="Guia Tático">?</button>
          </div>
        </div>
      </div>

      <div class="wmh-dock-wrap">
        <nav class="wmh-dock" aria-label="Ações do Mapa">
          <div class="wmh-dock-left">
            <button
              id="wmSquadBtn"
              type="button"
              class="wmh-dock-btn juno-btn-glass ${hasPendingPoints ? 'attention' : ''}"
              title="${hasPendingPoints ? 'Pontos de atributo, habilidade ou evolução disponíveis' : 'Gerenciar Equipe'}"
            >
              <span>⚔</span>
              <span>Equipe</span>
              ${
                hasPendingPoints
                  ? '<span class="wmh-squad-alert"><span class="wmh-gold-dot" aria-hidden="true"></span><span>✦ Pontos</span></span>'
                  : ''
              }
            </button>
            <button id="wmBagBtn" type="button" class="wmh-dock-btn juno-btn-glass">
              <span>❖</span>
              <span>Baú</span>
            </button>
          </div>

          <div class="wmh-dock-right">
            <section class="wmh-briefing" aria-label="Briefing da fase selecionada">
              <div class="wmh-brief-head">
                <span class="wmh-brief-chap">${escapeHtml(activeChapterText)}</span>
                <div class="wmh-brief-title-row">
                  <h2 class="wmh-brief-title">${escapeHtml(activeDisplayName)}</h2>
                  ${statusBadge}
                </div>
              </div>
              <div class="wmh-brief-meta">
                <span>${activeEnemies} Inimigos</span>
                ${activeBoss ? `<span>• Alvo: <strong>${escapeHtml(activeBoss.name)}</strong> (Nvl ${activeBoss.lvl})</span>` : ''}
                <span>• Limite ${activeStage.turnLimit} turnos</span>
                ${!activeUnlocked ? '<span class="wmh-brief-lock">• 🔒 Conclua a fase anterior</span>' : ''}
              </div>
            </section>

            <button
              id="wmPrepBattleBtn"
              type="button"
              class="wmh-prep-btn juno-btn-gold"
              ${activeUnlocked ? '' : 'disabled title="Conclua a fase anterior para liberar"'}
            >
              ▶ PREPARAR BATALHA
            </button>
          </div>
        </nav>
      </div>
    `;

    // Node listeners
    let suppressNodeClick = false;
    this.stageLayer.querySelectorAll<HTMLButtonElement>('.wmh-node').forEach((btn) => {
      const idx = Number(btn.dataset.stageIdx);
      const unlocked = btn.dataset.unlocked === '1';

      btn.addEventListener('mouseenter', () => {
        if (isTouchMode()) return;
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        }
      });

      btn.addEventListener('click', (e) => {
        if (suppressNodeClick) {
          e.preventDefault();
          e.stopPropagation();
          suppressNodeClick = false;
          return;
        }
        if (!Number.isFinite(idx)) return;
        this.cb.onSelectStage(idx);
        if (this.lastEngine && this.lastStages.length > 0) {
          this.render(this.lastStages, idx, this.lastEngine, this.lastCustomFlags, this.lastGraph);
        }
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        }
      });

      btn.addEventListener('dblclick', () => {
        if (!Number.isFinite(idx)) return;
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
          return;
        }
        this.cb.onStartStage(idx);
      });
    });

    // Pan & zoom on map surface (works with 1-finger touch drag, mouse drag, 2-finger pinch, wheel, and +/−/⟲ buttons).
    const panSurface = this.stageLayer.querySelector<HTMLElement>('#wmPanSurface');
    const zoomResetBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomResetBtn');
    const zoomInBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomInBtn');
    const zoomOutBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmZoomOutBtn');
    const zoomPctEl = this.stageLayer.querySelector<HTMLElement>('#wmZoomPct');
    const MAP_MIN_ZOOM = 0.65;
    const MAP_MAX_ZOOM = 2.5;
    const applyPanTransform = (): void => {
      if (!panSurface) return;
      const vw = this.stageLayer.clientWidth || window.innerWidth || 1;
      const vh = this.stageLayer.clientHeight || window.innerHeight || 1;
      const maxX = Math.max(vw * 0.45, (vw * Math.max(0, this.mapZoom - 1)) / 2 + vw * 0.25);
      const maxY = Math.max(vh * 0.45, (vh * Math.max(0, this.mapZoom - 1)) / 2 + vh * 0.25);
      this.mapPanX = Math.max(-maxX, Math.min(maxX, this.mapPanX));
      this.mapPanY = Math.max(-maxY, Math.min(maxY, this.mapPanY));
      const isDefault = Math.abs(this.mapZoom - 1) < 0.005 && Math.abs(this.mapPanX) < 1 && Math.abs(this.mapPanY) < 1;
      panSurface.style.transform = isDefault
        ? ''
        : `translate3d(${Math.round(this.mapPanX)}px, ${Math.round(this.mapPanY)}px, 0) scale(${this.mapZoom.toFixed(3)})`;
      if (zoomPctEl) zoomPctEl.textContent = `${Math.round(this.mapZoom * 100)}%`;
      zoomResetBtn?.classList.toggle('dim', isDefault);
    };
    applyPanTransform();

    zoomInBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.mapZoom = Math.min(MAP_MAX_ZOOM, +(this.mapZoom + 0.25).toFixed(2));
      applyPanTransform();
    });
    zoomOutBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.mapZoom = Math.max(MAP_MIN_ZOOM, +(this.mapZoom - 0.2).toFixed(2));
      applyPanTransform();
    });
    zoomResetBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.mapZoom = 1;
      this.mapPanX = 0;
      this.mapPanY = 0;
      applyPanTransform();
    });

    if (panSurface) {
      const activePts = new Map<number, { x: number; y: number }>();
      let prevDist = 0;
      let prevCx = 0;
      let prevCy = 0;
      let dragMoved = false;
      let startX = 0;
      let startY = 0;

      panSurface.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        activePts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePts.size === 1) {
          startX = e.clientX;
          startY = e.clientY;
          dragMoved = false;
        } else if (activePts.size === 2) {
          const [a, b] = Array.from(activePts.values());
          prevDist = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
          prevCx = (a.x + b.x) / 2;
          prevCy = (a.y + b.y) / 2;
          dragMoved = true;
        }
      });

      panSurface.addEventListener('pointermove', (e) => {
        if (!activePts.has(e.pointerId)) return;
        const prev = activePts.get(e.pointerId)!;
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        activePts.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePts.size === 2) {
          const [a, b] = Array.from(activePts.values());
          const dist = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
          const cx = (a.x + b.x) / 2;
          const cy = (a.y + b.y) / 2;
          const scale = dist / Math.max(1, prevDist);
          this.mapZoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, this.mapZoom * scale));
          this.mapPanX += cx - prevCx;
          this.mapPanY += cy - prevCy;
          prevDist = dist;
          prevCx = cx;
          prevCy = cy;
          dragMoved = true;
          panSurface.classList.add('is-dragging');
          applyPanTransform();
        } else if (activePts.size === 1) {
          if (!dragMoved && Math.hypot(e.clientX - startX, e.clientY - startY) > 8) {
            dragMoved = true;
            panSurface.classList.add('is-dragging');
          }
          if (dragMoved) {
            this.mapPanX += dx;
            this.mapPanY += dy;
            applyPanTransform();
          }
        }
      });

      const endPt = (e: PointerEvent) => {
        if (!activePts.has(e.pointerId)) return;
        activePts.delete(e.pointerId);
        if (dragMoved && activePts.size === 0) {
          suppressNodeClick = true;
          window.setTimeout(() => {
            suppressNodeClick = false;
          }, 90);
        }
        if (activePts.size === 0) panSurface.classList.remove('is-dragging');
        if (activePts.size < 2) prevDist = 0;
      };
      panSurface.addEventListener('pointerup', endPt);
      panSurface.addEventListener('pointercancel', endPt);
      panSurface.addEventListener('pointerleave', endPt);
      panSurface.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.14 : -0.14;
          this.mapZoom = Math.max(MAP_MIN_ZOOM, Math.min(MAP_MAX_ZOOM, +(this.mapZoom + delta).toFixed(3)));
          applyPanTransform();
        },
        { passive: false }
      );
    }

    // Top & Dock listeners
    this.stageLayer.querySelector<HTMLButtonElement>('#wmHelpBtn')?.addEventListener('click', () => {
      this.cb.onOpenGuide?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmSquadBtn')?.addEventListener('click', () => {
      if (this.cb.onOpenSquad) this.cb.onOpenSquad();
      else this.cb.onOpenClasses?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmBagBtn')?.addEventListener('click', () => {
      this.openBagModal();
    });
    const wmAdminBtn = this.stageLayer.querySelector<HTMLButtonElement>('#wmAdminBtn');
    const wmAdminDrop = this.stageLayer.querySelector<HTMLElement>('#wmAdminDrop');
    wmAdminBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = wmAdminDrop?.classList.toggle('hidden') === false;
      wmAdminBtn.setAttribute('aria-expanded', String(open));
    });
    const closeAdmin = () => {
      wmAdminDrop?.classList.add('hidden');
      wmAdminBtn?.setAttribute('aria-expanded', 'false');
    };
    this.stageLayer.querySelector<HTMLButtonElement>('#wmFlowBtn')?.addEventListener('click', () => {
      closeAdmin();
      this.cb.onOpenCampaignFlow?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmEditorBtn')?.addEventListener('click', () => {
      closeAdmin();
      this.cb.onOpenEditor?.(activeStage.id);
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmCustomBtn')?.addEventListener('click', () => {
      closeAdmin();
      this.openCustomModal();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmOptionsBtn')?.addEventListener('click', () => {
      this.openOptionsModal();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmTitleBtn')?.addEventListener('click', () => {
      this.cb.onOpenTitle?.();
    });
    this.stageLayer.querySelector<HTMLButtonElement>('#wmPrepBattleBtn')?.addEventListener('click', () => {
      if (!activeUnlocked) {
        this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        return;
      }
      this.cb.onStartStage(this.selectedIdx);
    });

    // Only refresh dialogs if currently open (avoid rebuilding closed <dialog> DOM on every render).
    if (this.bagDialog?.open) {
      this.populateBagDialog(this.bagDialog, engine);
    }
    if (this.customDialog?.open) {
      this.populateCustomDialog(this.customDialog, customStages);
    }
    if (this.optionsDialog?.open) {
      this.syncOptionsDialogButtons();
    }
  }

  private populateBagDialog(dlg: HTMLDialogElement, engine: TacticalEngine): void {
    const save = engine.save;

    const equipCardsHtml =
      save.ownedEquipment.length === 0
        ? '<div class="wmh-empty">Nenhum equipamento no baú.</div>'
        : `<div class="wmh-inv-grid">${save.ownedEquipment
            .map((owned) => {
              const def = EQUIPMENT[owned.defId];
              if (!def) return '';
              const rarity: EquipRarity = owned.rarity;
              const col = EQUIP_RARITY_COLOR[rarity] ?? '#cbd5e1';
              const rLabel = EQUIP_RARITY_LABEL[rarity] ?? 'Comum';
              const owner = findEquipmentOwner(save, owned.instanceId);
              const ownerName = owner ? engine.getHeroClass(owner.heroId).shortName : null;
              const ownerBadge = ownerName
                ? `<span class="wmh-owner-tag">Com: ${escapeHtml(ownerName)}</span>`
                : '<span class="wmh-owner-tag free">No Baú</span>';
              const stats = formatStatBonuses(resolveEquipmentStats(def.id, rarity));
              return `
                <div class="wmh-inv-card" style="--rarity-col:${col}">
                  <div class="wmh-inv-ico">${escapeHtml(def.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${escapeHtml(def.name)}</div>
                    <div class="wmh-inv-sub">
                      <span>${escapeHtml(rLabel)} • ${escapeHtml(SLOT_LABEL[def.kind] ?? def.slot)}</span>
                      ${ownerBadge}
                    </div>
                    <div class="wmh-inv-stats">${escapeHtml(stats.join(' • ') || def.desc)}</div>
                  </div>
                </div>
              `;
            })
            .join('')}</div>`;

    const validCards = Object.entries(save.ownedCards ?? {}).filter(
      ([cid, qty]) => qty > 0 && Boolean(CARDS[cid])
    );
    const cardsHtml =
      validCards.length === 0
        ? '<div class="wmh-empty">Nenhuma carta de monstro encontrada ainda.</div>'
        : `<div class="wmh-inv-grid">${validCards
            .map(([cid, qty]) => {
              const card = CARDS[cid];
              const col = EQUIP_RARITY_COLOR[card.rarity] ?? card.accent;
              const used = getCardEquippedCount(save, cid);
              const stats = formatStatBonuses(card.effects);
              return `
                <div class="wmh-inv-card" style="--rarity-col:${col}">
                  <div class="wmh-inv-ico">${escapeHtml(card.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${escapeHtml(card.name)} <span style="color:#fef08a">×${qty}</span></div>
                    <div class="wmh-inv-sub">
                      <span>${escapeHtml(EQUIP_RARITY_LABEL[card.rarity])} • ${escapeHtml(card.subtitle)}</span>
                      <span class="wmh-owner-tag ${used === 0 ? 'free' : ''}">Em uso: ${used}/${qty}</span>
                    </div>
                    <div class="wmh-inv-stats">${escapeHtml(stats.join(' • ') || card.desc)}</div>
                  </div>
                </div>
              `;
            })
            .join('')}</div>`;

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhBagTitle" class="wmh-dlg-title">❖ Baú &amp; Cartas da Companhia</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar baú">×</button>
        </div>

        <div>
          <h2 class="wmh-sec-title">Equipamentos (${save.ownedEquipment.length})</h2>
          ${equipCardsHtml}
        </div>

        <div>
          <h2 class="wmh-sec-title">Cartas Táticas (${validCards.reduce((a, [, q]) => a + q, 0)} unid.)</h2>
          ${cardsHtml}
        </div>

        <div class="wmh-dlg-foot">
          <span style="font-size:11.5px;color:#fde68a;font-weight:700">💰 Ouro: ${save.gold}</span>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
  }

  private populateCustomDialog(
    dlg: HTMLDialogElement,
    customStages: Array<{ st: StageDef; idx: number }>
  ): void {
    const listHtml =
      customStages.length === 0
        ? `<div class="wmh-empty">
             Nenhuma fase customizada encontrada.<br/>
             Crie arenas no Editor de Fases ou importe um JSON na Capa!
           </div>`
        : `<div style="display:flex;flex-direction:column;gap:8px">${customStages
            .map(({ st, idx }) => {
              const enemies = st.spawns.filter((s) => s.team === 'enemy').length;
              return `
                <div class="wmh-custom-row">
                  <div>
                    <strong>${escapeHtml(cleanStageDisplayName(st.name))}</strong>
                    <span>${escapeHtml(st.subtitle)} • ${st.gridSize}×${st.gridSize} • ${enemies} inimigos</span>
                  </div>
                  <button type="button" class="wmh-dlg-btn primary" data-play-custom="${idx}">▶ Jogar</button>
                </div>
              `;
            })
            .join('')}</div>`;

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhCustomTitle" class="wmh-dlg-title">🗺 Fases Customizadas</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar fases custom">×</button>
        </div>

        ${listHtml}

        <div class="wmh-dlg-foot">
          <button type="button" class="wmh-dlg-btn" data-open-flow>◈ Fluxograma &amp; Mapa</button>
          <button type="button" class="wmh-dlg-btn" data-open-editor>🛠 Abrir Editor de Fases</button>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-open-flow]')?.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenCampaignFlow?.();
    });
    dlg.querySelector('[data-open-editor]')?.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenEditor?.();
    });
    dlg.querySelectorAll<HTMLButtonElement>('[data-play-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.playCustom);
        dlg.close();
        if (Number.isFinite(idx)) {
          this.cb.onStartStage(idx);
        }
      });
    });
  }

  private buildOptionsDialog(): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'wmh-dialog narrow';
    dlg.setAttribute('aria-labelledby', 'wmhOptTitle');

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhOptTitle" class="wmh-dlg-title">⚙ Opções</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar opções">×</button>
        </div>

        <div class="wmh-opt-list">
          <div class="wmh-opt-row">
            <div><strong>♫ Música Ambiente</strong><span>Trilha atmosférica sintetizada</span></div>
            <button id="wmhOptMusic" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>🔊 Efeitos Sonoros (SFX)</strong><span>Feedback tático e impactos</span></div>
            <button id="wmhOptSfx" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>⚡ Velocidade de Batalha</strong><span>Ritmo de IA e animações</span></div>
            <button id="wmhOptSpeed" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row" id="wmhOptQualityRow">
            <div><strong>🖼 Qualidade de Imagem</strong><span>Auto (Alta no PC/S26), Alta ou 4G</span></div>
          </div>
          <div class="wmh-opt-row">
            <div><strong>? Guia Tático &amp; Atalhos</strong><span>Regras e teclas de combate</span></div>
            <button id="wmhOptGuide" type="button" class="wmh-dlg-btn">Abrir Guia</button>
          </div>
        </div>

        <div class="wmh-dlg-foot" style="justify-content:flex-end">
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    const qualRow = dlg.querySelector('#wmhOptQualityRow');
    if (qualRow) {
      qualRow.appendChild(createQualityCycleButton('wmh-dlg-btn'));
    }

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('#wmhOptMusic')?.addEventListener('click', () => {
      this.optionsState.musicMuted = !this.optionsState.musicMuted;
      this.syncOptionsDialogButtons();
      this.cb.onToggleMusic?.();
    });
    dlg.querySelector('#wmhOptSfx')?.addEventListener('click', () => {
      this.optionsState.muted = !this.optionsState.muted;
      this.syncOptionsDialogButtons();
      this.cb.onToggleMute?.();
    });
    dlg.querySelector('#wmhOptSpeed')?.addEventListener('click', () => {
      this.optionsState.fastMode = !this.optionsState.fastMode;
      this.syncOptionsDialogButtons();
      this.cb.onToggleSpeed?.();
    });
    dlg.querySelector('#wmhOptGuide')?.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenGuide?.();
    });

    enableDialogLightDismiss(dlg);
    return dlg;
  }

  private syncOptionsDialogButtons(): void {
    if (!this.optionsDialog) return;
    const mBtn = this.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptMusic');
    const sBtn = this.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptSfx');
    const spBtn = this.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptSpeed');

    if (mBtn) {
      const on = !this.optionsState.musicMuted;
      mBtn.textContent = on ? '♫ Ligada' : '🔇 Desligada';
      mBtn.classList.toggle('on', on);
      mBtn.setAttribute('aria-pressed', String(on));
    }
    if (sBtn) {
      const on = !this.optionsState.muted;
      sBtn.textContent = on ? '🔊 Ligado' : '🔇 Mudo';
      sBtn.classList.toggle('on', on);
      sBtn.setAttribute('aria-pressed', String(on));
    }
    if (spBtn) {
      const fast = this.optionsState.fastMode;
      spBtn.textContent = fast ? '2× Rápido' : '1× Normal';
      spBtn.classList.toggle('on', fast);
      spBtn.setAttribute('aria-pressed', String(fast));
    }
  }
}
