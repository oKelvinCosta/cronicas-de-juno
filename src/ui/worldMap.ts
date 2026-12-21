import type { EquipRarity, HeroStatBonuses, StageDef } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  EQUIPMENT,
  resolveEquipmentStats,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import { getCardEquippedCount, findEquipmentOwner } from '../core/progression.ts';
import { SPRITE_URLS } from '../render/assets.ts';

export interface WorldMapCallbacks {
  onSelectStage: (idx: number) => void;
  onStartStage: (idx: number) => void; // abre Preview da Fase!
  onOpenSquad?: () => void;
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

const OFFICIAL_COORDS_BY_ID: Record<string, { x: number; y: number; thumb: string; region: string }> = {
  'cliff-of-harpies': {
    x: 20,
    y: 63,
    thumb: './assets/bg/stage1-penhasco-clean.jpg',
    region: 'Borda Sul • Manhã',
  },
  'broken-wind-bridge': {
    x: 50,
    y: 31,
    thumb: './assets/bg/stage2-ponte-clean.jpg',
    region: 'Desfiladeiro • Vento',
  },
  'shattered-sky-altar': {
    x: 78,
    y: 40,
    thumb: './assets/bg/stage3-altar-clean.jpg',
    region: 'Cume Solar • Ocaso',
  },
};

const OFFICIAL_COORDS_FALLBACK = [
  OFFICIAL_COORDS_BY_ID['cliff-of-harpies'],
  OFFICIAL_COORDS_BY_ID['broken-wind-bridge'],
  OFFICIAL_COORDS_BY_ID['shattered-sky-altar'],
];

const SLOT_LABEL: Record<string, string> = {
  weapon1h: 'Arma 1M',
  weapon2h: 'Arma 2M',
  shield: 'Escudo',
  armor: 'Armadura',
};

function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-family: "Segoe UI", "Inter", system-ui, -apple-system, sans-serif;
  color: #f8f5ec;
  background: #131c2e;
  pointer-events: auto;
}
#${HUB_ID}.hidden {
  display: none !important;
}
.wmh-bg {
  position: absolute;
  inset: 0;
  background: url('./assets/bg/world-map-juno.jpg') center/cover no-repeat;
  pointer-events: none;
}
.wmh-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at center, rgba(16, 22, 34, 0) 42%, rgba(8, 13, 24, 0.56) 100%),
    linear-gradient(180deg, rgba(8, 13, 24, 0.62) 0%, rgba(8, 13, 24, 0) 24%, rgba(8, 13, 24, 0) 70%, rgba(7, 11, 20, 0.84) 100%);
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
  filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.88));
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
  gap: 7px;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
.wmh-node:hover {
  transform: translate(-50%, -54%) scale(1.06);
}
.wmh-node.active {
  transform: translate(-50%, -55%) scale(1.09);
  z-index: 8;
}
.wmh-node:focus-visible {
  outline: 2px solid #fef08a;
  outline-offset: 6px;
  border-radius: 14px;
}
.wmh-node-ring {
  position: relative;
  width: 82px;
  height: 82px;
  border-radius: 50%;
  padding: 3px;
  background: linear-gradient(145deg, #f3d98c, #8c6520);
  box-shadow:
    0 12px 26px rgba(0, 0, 0, 0.62),
    0 0 0 4px rgba(13, 20, 34, 0.56);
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
  box-shadow:
    0 14px 30px rgba(0, 0, 0, 0.72),
    0 0 26px rgba(250, 204, 21, 0.85),
    0 0 0 4px rgba(254, 240, 138, 0.28);
}
.wmh-node.done .wmh-node-ring {
  background: linear-gradient(145deg, #a7f3d0, #10b981 60%, #065f46);
}
.wmh-node.locked {
  cursor: not-allowed;
}
.wmh-node.locked .wmh-node-ring {
  background: linear-gradient(145deg, #94a3b8, #475569);
  filter: sepia(0.84) saturate(0.55) brightness(0.66);
  box-shadow:
    0 8px 18px rgba(0, 0, 0, 0.55),
    0 0 0 3px rgba(15, 23, 42, 0.62);
}
.wmh-node.locked.active .wmh-node-ring {
  filter: sepia(0.75) saturate(0.65) brightness(0.78);
  box-shadow:
    0 10px 22px rgba(0, 0, 0, 0.64),
    0 0 0 3px rgba(248, 113, 113, 0.55);
}
.wmh-pin {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Georgia, serif;
  font-size: 13px;
  font-weight: 900;
  border: 2px solid #fef08a;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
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
  font-size: 13px;
}

.wmh-leader-sprite {
  position: absolute;
  top: -50px;
  left: 50%;
  transform: translateX(-50%);
  width: 58px;
  height: 58px;
  object-fit: contain;
  pointer-events: none;
  filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.85)) drop-shadow(0 0 12px rgba(254, 240, 138, 0.52));
  animation: wmhLeaderBob 1.7s ease-in-out infinite;
}
@keyframes wmhLeaderBob {
  0%, 100% { transform: translate(-50%, 0); }
  50% { transform: translate(-50%, -6px); }
}

.wmh-node-label {
  padding: 5px 12px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(20, 30, 48, 0.94), rgba(11, 17, 30, 0.96));
  border: 1px solid rgba(223, 195, 125, 0.65);
  color: #fef8e8;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.55);
}
.wmh-node.locked .wmh-node-label {
  border-color: rgba(148, 163, 184, 0.45);
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.9);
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
  top: 76px;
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

/* Top HUD Row */
.wmh-top {
  position: relative;
  z-index: 10;
  padding: 14px 18px 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  pointer-events: none;
}
.wmh-stage-card {
  pointer-events: auto;
  max-width: min(490px, 100%);
  padding: 10px 15px;
  border-radius: 13px;
  background: linear-gradient(145deg, rgba(24, 35, 56, 0.92), rgba(12, 18, 32, 0.95));
  border: 1.5px solid rgba(229, 201, 132, 0.74);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.54), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.wmh-stage-kicker {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #bae6fd;
}
.wmh-status-pill {
  padding: 2px 7px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
}
.wmh-status-pill.done { background: rgba(16, 185, 129, 0.22); border: 1px solid rgba(52, 211, 153, 0.6); color: #a7f3d0; }
.wmh-status-pill.open { background: rgba(234, 179, 8, 0.2); border: 1px solid rgba(250, 204, 21, 0.6); color: #fef08a; }
.wmh-status-pill.locked { background: rgba(185, 28, 28, 0.28); border: 1px solid rgba(248, 113, 113, 0.6); color: #fecaca; }

.wmh-stage-title {
  margin: 4px 0 3px;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 20px;
  font-weight: 700;
  color: #fae3a2;
  line-height: 1.15;
}
.wmh-stage-meta {
  font-size: 11.5px;
  color: #d8e2f2;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 10px;
}
.wmh-stage-lock-hint {
  margin-top: 5px;
  font-size: 11px;
  font-weight: 700;
  color: #fca5a5;
}

.wmh-company-bar {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 7px 10px 7px 14px;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(24, 35, 56, 0.92), rgba(12, 18, 32, 0.95));
  border: 1.5px solid rgba(229, 201, 132, 0.72);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.52);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.wmh-company-name {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  padding-right: 10px;
  border-right: 1px solid rgba(223, 195, 125, 0.3);
}
.wmh-company-name strong {
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 11.5px;
  letter-spacing: 0.1em;
  color: #fae3a2;
}
.wmh-company-name span {
  font-size: 10.5px;
  color: #bae6fd;
  font-weight: 700;
  margin-top: 2px;
}
.wmh-gold-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(180, 120, 20, 0.22);
  border: 1px solid rgba(250, 204, 21, 0.52);
  font-size: 12px;
  font-weight: 800;
  color: #fef08a;
  font-variant-numeric: tabular-nums;
}
.wmh-help-btn {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.65);
  background: rgba(16, 24, 40, 0.92);
  color: #faeed0;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: filter 0.12s, border-color 0.12s;
}
.wmh-help-btn:hover { filter: brightness(1.18); border-color: #fef08a; }

/* Bottom Dock */
.wmh-dock-wrap {
  position: relative;
  z-index: 10;
  padding: 0 18px 16px;
  pointer-events: none;
}
.wmh-dock {
  pointer-events: auto;
  max-width: 1180px;
  margin: 0 auto;
  padding: 10px 14px;
  border-radius: 16px;
  background: linear-gradient(145deg, rgba(22, 33, 54, 0.93), rgba(11, 17, 30, 0.96));
  border: 1.5px solid rgba(229, 201, 132, 0.78);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.64), inset 0 1px 0 rgba(255, 245, 212, 0.16);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.wmh-dock-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.wmh-dock-btn {
  height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid rgba(223, 195, 125, 0.52);
  background: rgba(16, 24, 42, 0.9);
  color: #faeed0;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  transition: transform 0.12s, border-color 0.12s, filter 0.12s;
}
.wmh-dock-btn:hover {
  border-color: #fef08a;
  filter: brightness(1.14);
  transform: translateY(-1px);
}
.wmh-dock-btn.attention {
  border-color: rgba(52, 211, 153, 0.75);
  box-shadow: 0 0 14px rgba(52, 211, 153, 0.25);
}
.wmh-badge {
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: #f59e0b;
  color: #17141d;
  font-size: 10.5px;
  font-weight: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-variant-numeric: tabular-nums;
}
.wmh-badge.info {
  background: #38bdf8;
  color: #082f49;
}
.wmh-prep-btn {
  height: 44px;
  padding: 0 24px;
  border-radius: 11px;
  border: 1px solid #fef3c7;
  background: linear-gradient(110deg, #fae094 0%, #e2a732 45%, #fff5c8 55%, #bd7d14 100%);
  background-size: 220% 100%;
  color: #17141d;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(245, 158, 11, 0.42);
  transition: filter 0.12s, transform 0.12s;
}
.wmh-prep-btn:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}
.wmh-prep-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
  filter: grayscale(0.75);
  box-shadow: none;
  background: rgba(51, 65, 85, 0.8);
  border-color: rgba(148, 163, 184, 0.45);
  color: #cbd5e1;
}

.wmh-dock-btn:focus-visible,
.wmh-prep-btn:focus-visible,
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
  border-radius: 16px;
  border: 1.5px solid rgba(229, 201, 132, 0.84);
  background: linear-gradient(155deg, rgba(28, 41, 64, 0.98), rgba(13, 20, 35, 0.98));
  color: #f8f5ec;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 245, 212, 0.2);
  overflow: hidden;
}
dialog.wmh-dialog.narrow { width: min(470px, calc(100vw - 26px)); }
dialog.wmh-dialog:modal { overscroll-behavior: contain; }
dialog.wmh-dialog::backdrop {
  background: rgba(6, 10, 20, 0.72);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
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
  border-bottom: 1px solid rgba(223, 195, 125, 0.28);
}
.wmh-dlg-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 20px;
  color: #fae3a2;
}
.wmh-dlg-close {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.9);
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
  background: rgba(11, 17, 30, 0.76);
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
  color: #9eb0c9;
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
  background: rgba(11, 17, 30, 0.76);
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
  background: rgba(11, 17, 30, 0.72);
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

@media (max-width: 760px) {
  .wmh-node-ring { width: 64px; height: 64px; }
  .wmh-leader-sprite { width: 46px; height: 46px; top: -40px; }
  .wmh-dock { justify-content: center; }
  .wmh-prep-btn { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .wmh-leader-sprite { animation: none; }
}
`;

export class WorldMapUI {
  private hub: HTMLElement;
  private cb: WorldMapCallbacks;
  private selectedIdx = 0;
  private visible = false;

  private lastStages: StageDef[] = [];
  private lastEngine: TacticalEngine | null = null;
  private lastCustomFlags: boolean[] = [];

  private optionsState: WorldMapOptionsState = {
    muted: false,
    musicMuted: false,
    fastMode: false,
  };

  private warnTimer: number | null = null;
  private bagDialog: HTMLDialogElement | null = null;
  private customDialog: HTMLDialogElement | null = null;
  private optionsDialog: HTMLDialogElement | null = null;

  constructor(callbacks: WorldMapCallbacks) {
    this.cb = callbacks;
    this.ensureStyles();

    const existing = document.getElementById(HUB_ID);
    if (existing) existing.remove();

    const hub = document.createElement('div');
    hub.id = HUB_ID;

    const legacyLayer = document.getElementById('worldMapLayer');
    if (legacyLayer) {
      legacyLayer.innerHTML = '';
      legacyLayer.appendChild(hub);
    } else {
      hub.classList.add('hidden');
      document.body.appendChild(hub);
    }
    this.hub = hub;
  }

  private ensureStyles(): void {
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
      this.render(this.lastStages, this.selectedIdx, this.lastEngine, this.lastCustomFlags);
    }
  }

  hide(): void {
    this.visible = false;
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

  private enableLightDismiss(dlg: HTMLDialogElement): void {
    let pressedOutside = false;
    const outside = (e: PointerEvent): boolean => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dlg.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dlg.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dlg.close();
      pressedOutside = false;
    });
    dlg.addEventListener('close', () => {
      dlg.returnValue = '';
    });
  }

  private showLockWarning(msg = '🔒 Conclua a fase anterior para liberar'): void {
    const banner = this.hub.querySelector<HTMLElement>('.wmh-warn-banner');
    if (!banner) return;
    banner.textContent = msg;
    banner.classList.add('visible');
    if (this.warnTimer !== null) window.clearTimeout(this.warnTimer);
    this.warnTimer = window.setTimeout(() => {
      banner.classList.remove('visible');
    }, 2400);
  }

  render(
    stages: StageDef[],
    activeIdx: number,
    engine: TacticalEngine,
    customFlags: boolean[]
  ): void {
    this.lastStages = stages;
    this.lastEngine = engine;
    this.lastCustomFlags = customFlags;
    this.selectedIdx = Math.max(0, Math.min(stages.length - 1, activeIdx));

    const save = engine.save;
    const activeStage = stages[this.selectedIdx];
    if (!activeStage) return;

    const activeIsCustom = Boolean(customFlags[this.selectedIdx]);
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
    const leaderId = heroIds[0] ?? 'h1';
    const leaderClass = engine.getHeroClass(leaderId);

    const pendingCount = heroIds.reduce((acc, hid) => {
      const h = save.heroes[hid];
      if (!h) return acc;
      return acc + (h.statPoints ?? 0) + (h.skillPoints ?? 0) + (engine.canEvolve(hid) ? 1 : 0);
    }, 0);

    // Official campaign nodes on the illustrated map
    const officialNodes = stages
      .map((st, idx) => ({ st, idx, isCustom: Boolean(customFlags[idx]) }))
      .filter((item) => !item.isCustom)
      .slice(0, 3)
      .map((item, posIdx) => {
        const meta = OFFICIAL_COORDS_BY_ID[item.st.id] ?? OFFICIAL_COORDS_FALLBACK[posIdx];
        const unlocked = engine.isStageUnlocked(item.st.id);
        const done = save.completedStages.includes(item.st.id);
        const rank = save.bestRanks?.[item.st.id];
        return {
          idx: item.idx,
          st: item.st,
          x: meta.x,
          y: meta.y,
          thumb: item.st.paintedBackdrop?.imageUrl || meta.thumb,
          region: meta.region,
          unlocked,
          done,
          rank,
        };
      });

    const customStages = stages
      .map((st, idx) => ({ st, idx, isCustom: Boolean(customFlags[idx]) }))
      .filter((item) => item.isCustom);

    let routeSvg = '';
    for (let i = 0; i < officialNodes.length - 1; i++) {
      const a = officialNodes[i];
      const b = officialNodes[i + 1];
      const mx = (a.x + b.x) / 2;
      const my = Math.min(a.y, b.y) - 9;
      const lit = a.done && b.unlocked;
      routeSvg += `
        <path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" class="wmh-route-shadow" />
        <path d="M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" class="wmh-route-line ${lit ? 'lit' : 'locked'}" />
      `;
    }

    const activeCoordMeta =
      OFFICIAL_COORDS_BY_ID[activeStage.id] ??
      OFFICIAL_COORDS_FALLBACK[Math.min(2, Math.max(0, this.selectedIdx))];
    const activeChapterText = activeIsCustom
      ? 'Fase Customizada'
      : `Capítulo ${activeStage.number} • ${activeCoordMeta?.region ?? 'Arquipélago'}`;

    const statusBadge = !activeUnlocked
      ? '<span class="wmh-status-pill locked">🔒 Bloqueada</span>'
      : activeDone
      ? `<span class="wmh-status-pill done">✓ Concluída${activeRank ? ` • Rank ${esc(activeRank)}` : ''}</span>`
      : '<span class="wmh-status-pill open">✦ Liberada</span>';

    const wasBagOpen = Boolean(this.bagDialog?.open);
    const wasCustomOpen = Boolean(this.customDialog?.open);
    const wasOptionsOpen = Boolean(this.optionsDialog?.open);

    this.hub.innerHTML = `
      <div class="wmh-bg" aria-hidden="true"></div>
      <div class="wmh-vignette" aria-hidden="true"></div>

      <svg class="wmh-routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${routeSvg}
      </svg>

      <div class="wmh-warn-banner" role="status" aria-live="polite"></div>

      <div class="wmh-top">
        <section class="wmh-stage-card" aria-label="Fase selecionada">
          <div class="wmh-stage-kicker">
            <span>${esc(activeChapterText)}</span>
            ${statusBadge}
          </div>
          <h2 class="wmh-stage-title">${esc(activeStage.name)}</h2>
          <div class="wmh-stage-meta">
            <span>Máx. ${activeStage.maxDeploy ?? 3} Heróis</span>
            <span>• ${activeEnemies} Inimigos</span>
            <span>• Limite ${activeStage.turnLimit} turnos</span>
            ${activeBoss ? `<span>• Alvo: <strong>${esc(activeBoss.name)}</strong> (Nvl ${activeBoss.lvl})</span>` : ''}
          </div>
          ${!activeUnlocked ? '<div class="wmh-stage-lock-hint">🔒 Conclua a fase anterior para liberar</div>' : ''}
        </section>

        <div class="wmh-company-bar">
          <div class="wmh-company-name">
            <strong>UNIÃO DE JUNO</strong>
            <span>Nível Médio ${avgLevel} • ${heroIds.length} Heróis</span>
          </div>
          <div class="wmh-gold-pill" title="Ouro acumulado">
            <span>💰</span>
            <span>${save.gold}</span>
          </div>
          <button id="wmHelpBtn" type="button" class="wmh-help-btn" title="Guia Tático &amp; Atalhos (?)" aria-label="Guia Tático">?</button>
        </div>
      </div>

      <div class="wmh-nodes">
        ${officialNodes
          .map((n, posIdx) => {
            const isSelected = n.idx === this.selectedIdx;
            const pinHtml = !n.unlocked
              ? '<span class="wmh-pin lock" aria-hidden="true">🔒</span>'
              : n.rank
              ? `<span class="wmh-pin ${esc(n.rank)}" title="Melhor Rank: ${esc(n.rank)}">${esc(n.rank)}</span>`
              : n.done
              ? '<span class="wmh-pin done" title="Concluída">✓</span>'
              : '';
            const leaderHtml = isSelected
              ? `<img class="wmh-leader-sprite" src="${esc(SPRITE_URLS[leaderClass.sprite])}" alt="${esc(leaderClass.name)}" />`
              : '';
            const tip = n.unlocked
              ? `${n.st.name} (${n.region})`
              : 'Conclua a fase anterior para liberar';
            return `
              <button
                type="button"
                class="wmh-node ${isSelected ? 'active' : ''} ${n.done ? 'done' : ''} ${n.unlocked ? '' : 'locked'}"
                style="left:${n.x}%;top:${n.y}%"
                data-stage-idx="${n.idx}"
                data-unlocked="${n.unlocked ? '1' : '0'}"
                title="${esc(tip)}"
                aria-label="${esc(n.st.name)}${n.unlocked ? '' : ' — Bloqueada: conclua a fase anterior para liberar'}"
              >
                <div class="wmh-node-ring">
                  <img src="${esc(n.thumb)}" alt="${esc(n.st.name)}" />
                  ${pinHtml}
                  ${leaderHtml}
                </div>
                <div class="wmh-node-label">
                  <span class="wmh-node-roman">${'I'.repeat(posIdx + 1)}</span>
                  <span>${esc(n.st.name)}</span>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>

      <div class="wmh-dock-wrap">
        <nav class="wmh-dock" aria-label="Ações do Mapa">
          <div class="wmh-dock-left">
            <button id="wmSquadBtn" type="button" class="wmh-dock-btn ${pendingCount > 0 ? 'attention' : ''}">
              <span>⚔</span>
              <span>Equipe</span>
              ${pendingCount > 0 ? `<span class="wmh-badge">${pendingCount}</span>` : ''}
            </button>
            <button id="wmBagBtn" type="button" class="wmh-dock-btn">
              <span>🎒</span>
              <span>Baú / Itens</span>
            </button>
            <button id="wmCustomBtn" type="button" class="wmh-dock-btn">
              <span>🗺</span>
              <span>Fases Custom</span>
              ${customStages.length > 0 ? `<span class="wmh-badge info">${customStages.length}</span>` : ''}
            </button>
            <button id="wmOptionsBtn" type="button" class="wmh-dock-btn">
              <span>⚙</span>
              <span>Opções</span>
            </button>
            <button id="wmTitleBtn" type="button" class="wmh-dock-btn">
              <span>←</span>
              <span>Capa</span>
            </button>
          </div>

          <button
            id="wmPrepBattleBtn"
            type="button"
            class="wmh-prep-btn"
            ${activeUnlocked ? '' : 'disabled title="Conclua a fase anterior para liberar"'}
          >
            ▶ PREPARAR BATALHA
          </button>
        </nav>
      </div>
    `;

    // Build / attach native <dialog> modals
    this.bagDialog = this.buildBagDialog(engine);
    this.customDialog = this.buildCustomDialog(customStages);
    this.optionsDialog = this.buildOptionsDialog();
    this.hub.append(this.bagDialog, this.customDialog, this.optionsDialog);

    // Node listeners
    this.hub.querySelectorAll<HTMLButtonElement>('.wmh-node').forEach((btn) => {
      const idx = Number(btn.dataset.stageIdx);
      const unlocked = btn.dataset.unlocked === '1';

      btn.addEventListener('mouseenter', () => {
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        }
      });

      btn.addEventListener('click', () => {
        if (!Number.isFinite(idx)) return;
        if (!unlocked) {
          this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        }
        this.cb.onSelectStage(idx);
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

    // Top & Dock listeners
    this.hub.querySelector<HTMLButtonElement>('#wmHelpBtn')?.addEventListener('click', () => {
      this.cb.onOpenGuide?.();
    });
    this.hub.querySelector<HTMLButtonElement>('#wmSquadBtn')?.addEventListener('click', () => {
      if (this.cb.onOpenSquad) this.cb.onOpenSquad();
      else this.cb.onOpenClasses?.();
    });
    this.hub.querySelector<HTMLButtonElement>('#wmBagBtn')?.addEventListener('click', () => {
      if (this.bagDialog && !this.bagDialog.open) this.bagDialog.showModal();
    });
    this.hub.querySelector<HTMLButtonElement>('#wmCustomBtn')?.addEventListener('click', () => {
      if (this.customDialog && !this.customDialog.open) this.customDialog.showModal();
    });
    this.hub.querySelector<HTMLButtonElement>('#wmOptionsBtn')?.addEventListener('click', () => {
      this.syncOptionsDialogButtons();
      if (this.optionsDialog && !this.optionsDialog.open) this.optionsDialog.showModal();
    });
    this.hub.querySelector<HTMLButtonElement>('#wmTitleBtn')?.addEventListener('click', () => {
      this.cb.onOpenTitle?.();
    });
    this.hub.querySelector<HTMLButtonElement>('#wmPrepBattleBtn')?.addEventListener('click', () => {
      if (!activeUnlocked) {
        this.showLockWarning('🔒 Conclua a fase anterior para liberar');
        return;
      }
      this.cb.onStartStage(this.selectedIdx);
    });

    if (wasBagOpen && this.bagDialog) this.bagDialog.showModal();
    if (wasCustomOpen && this.customDialog) this.customDialog.showModal();
    if (wasOptionsOpen && this.optionsDialog) {
      this.syncOptionsDialogButtons();
      this.optionsDialog.showModal();
    }
  }

  private buildBagDialog(engine: TacticalEngine): HTMLDialogElement {
    const save = engine.save;
    const dlg = document.createElement('dialog');
    dlg.className = 'wmh-dialog';
    dlg.setAttribute('aria-labelledby', 'wmhBagTitle');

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
                ? `<span class="wmh-owner-tag">Com: ${esc(ownerName)}</span>`
                : '<span class="wmh-owner-tag free">No Baú</span>';
              const stats = formatStatBonuses(resolveEquipmentStats(def.id, rarity));
              return `
                <div class="wmh-inv-card" style="--rarity-col:${col}">
                  <div class="wmh-inv-ico">${esc(def.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${esc(def.name)}</div>
                    <div class="wmh-inv-sub">
                      <span>${esc(rLabel)} • ${esc(SLOT_LABEL[def.kind] ?? def.slot)}</span>
                      ${ownerBadge}
                    </div>
                    <div class="wmh-inv-stats">${esc(stats.join(' • ') || def.desc)}</div>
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
                  <div class="wmh-inv-ico">${esc(card.icon)}</div>
                  <div class="wmh-inv-meta">
                    <div class="wmh-inv-name">${esc(card.name)} <span style="color:#fef08a">×${qty}</span></div>
                    <div class="wmh-inv-sub">
                      <span>${esc(EQUIP_RARITY_LABEL[card.rarity])} • ${esc(card.subtitle)}</span>
                      <span class="wmh-owner-tag ${used === 0 ? 'free' : ''}">Em uso: ${used}/${qty}</span>
                    </div>
                    <div class="wmh-inv-stats">${esc(stats.join(' • ') || card.desc)}</div>
                  </div>
                </div>
              `;
            })
            .join('')}</div>`;

    dlg.innerHTML = `
      <div class="wmh-dlg-body">
        <div class="wmh-dlg-head">
          <h1 id="wmhBagTitle" class="wmh-dlg-title">🎒 Baú &amp; Cartas da Companhia</h1>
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
    this.enableLightDismiss(dlg);
    return dlg;
  }

  private buildCustomDialog(customStages: Array<{ st: StageDef; idx: number }>): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'wmh-dialog narrow';
    dlg.setAttribute('aria-labelledby', 'wmhCustomTitle');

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
                    <strong>${esc(st.name)}</strong>
                    <span>${esc(st.subtitle)} • ${st.gridSize}×${st.gridSize} • ${enemies} inimigos</span>
                  </div>
                  <button type="button" class="wmh-dlg-btn primary" data-play-custom="${idx}">▶ Jogar</button>
                </div>
              `;
            })
            .join('')}</div>`;

    dlg.innerHTML = `
      <div class="wmh-dlg-body">
        <div class="wmh-dlg-head">
          <h1 id="wmhCustomTitle" class="wmh-dlg-title">🗺 Fases Customizadas</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar fases custom">×</button>
        </div>

        ${listHtml}

        <div class="wmh-dlg-foot">
          <a href="./editor.html" class="wmh-dlg-btn">🗺 Abrir Editor de Fases</a>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.querySelectorAll<HTMLButtonElement>('[data-play-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.playCustom);
        dlg.close();
        if (Number.isFinite(idx)) {
          this.cb.onStartStage(idx);
        }
      });
    });
    this.enableLightDismiss(dlg);
    return dlg;
  }

  private buildOptionsDialog(): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'wmh-dialog narrow';
    dlg.setAttribute('aria-labelledby', 'wmhOptTitle');

    dlg.innerHTML = `
      <div class="wmh-dlg-body">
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

    this.enableLightDismiss(dlg);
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
