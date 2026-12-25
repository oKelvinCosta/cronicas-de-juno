import type { CampaignGraph, CampaignNode, StageDef } from '../core/types.ts';
import {
  addStageToCampaignGraph,
  autoLayoutCampaignFlow,
  cloneCampaignGraph,
  createDefaultCampaignGraph,
  getOrderedCampaignNodes,
  getPreviousCampaignStageIds,
  linkCampaignNodes,
  OFFICIAL_STAGE_META,
  removeStageFromCampaignGraph,
  toRoman,
  unlinkCampaignNodes,
  wouldCreateCycle,
} from '../core/campaignGraph.ts';
import { saveCampaignGraph } from '../core/campaignStorage.ts';
import { cleanStageDisplayName, ensureSharedUiStyles, escapeHtml } from './sharedStyles.ts';

export interface CampaignFlowCallbacks {
  onBack: () => void;
  onGraphSaved: (graph: CampaignGraph) => void;
  onOpenEditor: (stageId?: string) => void;
  onCreateNewStage: () => void;
  onOpenStagePreview: (stageId: string) => void;
  onToast?: (msg: string, ms?: number) => void;
  onPlaySfx?: (kind: 'click' | 'equip' | 'undo') => void;
}

type StudioViewMode = 'flow' | 'map';

const STYLE_ID = 'juno-campaign-flow-css';
const SCREEN_ID = 'campaignFlowOverlay';
const CARD_W = 224;
const CARD_H = 128;
const PORT_OFFSET_Y = 72;

const CAMPAIGN_FLOW_CSS = `
/* ── Tactics Ogre: Reborn Inspired Warren Report & Cartography Studio ── */
#${SCREEN_ID} {
  position: fixed;
  inset: 0;
  z-index: 64;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(190, 146, 62, 0.14), transparent 55%),
    linear-gradient(180deg, #0d111c 0%, #111828 50%, #090d16 100%);
  color: #f3ead8;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  pointer-events: auto;
  overflow: hidden;
}
#${SCREEN_ID}.hidden {
  display: none !important;
}

.cfs-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Ornate Top Ribbon (Tactics Ogre Chronicle Frame) */
.cfs-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  background: linear-gradient(180deg, rgba(28, 34, 52, 0.98), rgba(14, 18, 30, 0.98));
  border-bottom: 1.5px solid rgba(223, 195, 125, 0.65);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  flex-shrink: 0;
  flex-wrap: wrap;
}
.cfs-top-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.cfs-title-block {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.cfs-kicker {
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #cbb078;
}
.cfs-title {
  margin: 0;
  font-family: Georgia, "Cinzel", "Times New Roman", serif;
  font-size: 16.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #fbe9bb;
}

.cfs-tabs {
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: rgba(8, 11, 20, 0.85);
  border: 1px solid rgba(223, 195, 125, 0.42);
  gap: 3px;
}
.cfs-tab {
  height: 34px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: #cbd5e1;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: background 0.14s, color 0.14s, border-color 0.14s;
}
.cfs-tab:hover {
  color: #fffbeb;
  background: rgba(255, 255, 255, 0.06);
}
.cfs-tab.active {
  background: linear-gradient(145deg, rgba(168, 122, 42, 0.34), rgba(74, 52, 18, 0.56));
  border-color: rgba(244, 208, 122, 0.78);
  color: #fef3c7;
  box-shadow: inset 0 1px 0 rgba(255, 248, 220, 0.18);
}

.cfs-top-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.cfs-status-pill {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  border: 1px solid rgba(223, 195, 125, 0.38);
  background: rgba(15, 22, 38, 0.85);
  color: #e2d4b5;
}
.cfs-status-pill.dirty {
  border-color: rgba(250, 204, 21, 0.75);
  background: rgba(120, 74, 16, 0.42);
  color: #fef08a;
}

.cfs-btn {
  height: 36px;
  padding: 0 13px;
  border-radius: 9px;
  border: 1px solid rgba(223, 195, 125, 0.48);
  background: linear-gradient(145deg, rgba(30, 39, 60, 0.92), rgba(14, 19, 32, 0.96));
  color: #f4ebd8;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.14s, transform 0.1s, border-color 0.14s;
}
.cfs-btn:hover:not(:disabled) {
  filter: brightness(1.12);
  border-color: #fde68a;
}
.cfs-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.cfs-btn.primary {
  border-color: #fef3c7;
  background: linear-gradient(110deg, #fae094 0%, #dca133 48%, #fff3c2 55%, #b87a14 100%);
  background-size: 210% 100%;
  color: #16121a;
  font-family: Georgia, "Cinzel", serif;
  font-weight: 800;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 16px rgba(234, 179, 8, 0.34);
}
.cfs-btn.danger {
  border-color: rgba(248, 113, 113, 0.56);
  background: linear-gradient(145deg, rgba(127, 29, 29, 0.58), rgba(69, 14, 14, 0.8));
  color: #fee2e2;
}
.cfs-btn.small {
  height: 29px;
  padding: 0 10px;
  font-size: 11px;
  border-radius: 7px;
}

/* Main 3-Column Studio Body */
.cfs-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 274px minmax(0, 1fr) 294px;
}

/* Left Library & Right Inspector Sidebars */
.cfs-side {
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: linear-gradient(180deg, rgba(20, 26, 42, 0.96), rgba(11, 15, 26, 0.98));
  border-right: 1px solid rgba(223, 195, 125, 0.28);
}
.cfs-side.right {
  border-right: none;
  border-left: 1px solid rgba(223, 195, 125, 0.28);
}
.cfs-side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
  background: rgba(12, 16, 27, 0.72);
}
.cfs-side-head h2 {
  margin: 0;
  font-family: Georgia, "Cinzel", serif;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f4d898;
}
.cfs-side-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Library Stage Items */
.cfs-lib-card {
  padding: 10px;
  border-radius: 10px;
  background: linear-gradient(155deg, rgba(30, 39, 60, 0.88), rgba(15, 20, 34, 0.95));
  border: 1px solid rgba(223, 195, 125, 0.34);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.14s, transform 0.12s;
}
.cfs-lib-card.selected {
  border-color: #fde047;
  box-shadow: 0 0 14px rgba(250, 204, 21, 0.2);
}
.cfs-lib-top {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cfs-lib-thumb {
  width: 48px;
  height: 36px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: #0d1320;
  flex-shrink: 0;
}
.cfs-lib-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.cfs-lib-name {
  font-family: Georgia, serif;
  font-size: 12.5px;
  font-weight: 700;
  color: #fef3c7;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cfs-lib-sub {
  font-size: 10.5px;
  color: #94a3b8;
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.cfs-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  border: 1px solid rgba(148, 163, 184, 0.4);
  background: rgba(15, 23, 42, 0.9);
  color: #cbd5e1;
}
.cfs-badge.in-flow {
  border-color: rgba(250, 204, 21, 0.65);
  background: rgba(133, 94, 22, 0.36);
  color: #fef08a;
}
.cfs-badge.off-flow {
  border-color: rgba(56, 189, 248, 0.48);
  background: rgba(14, 74, 110, 0.35);
  color: #bae6fd;
}
.cfs-lib-actions {
  display: flex;
  gap: 6px;
}
.cfs-lib-actions .cfs-btn {
  flex: 1;
  justify-content: center;
}

/* Center Workspace */
.cfs-stage-area {
  position: relative;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #0a0e18;
  overflow: hidden;
}
.cfs-canvas-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 14px;
  background: rgba(13, 18, 30, 0.92);
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
  font-size: 11.5px;
  color: #d6cbb3;
  flex-wrap: wrap;
}
.cfs-canvas-bar strong {
  color: #fde68a;
}

/* Flowchart Board (Warren Report Style) */
.cfs-flow-scroll {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: auto;
  background-color: #101624;
  background-image:
    radial-gradient(circle at 25% 20%, rgba(212, 169, 86, 0.08), transparent 45%),
    linear-gradient(rgba(223, 195, 125, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(223, 195, 125, 0.06) 1px, transparent 1px);
  background-size: 100% 100%, 44px 44px, 44px 44px;
}
.cfs-flow-board {
  position: relative;
  width: 1520px;
  height: 760px;
  margin: 0;
}
.cfs-edges-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.cfs-edge-group {
  pointer-events: auto;
  cursor: pointer;
}
.cfs-edge-hit {
  fill: none;
  stroke: transparent;
  stroke-width: 16px;
}
.cfs-edge-shadow {
  fill: none;
  stroke: rgba(4, 7, 14, 0.78);
  stroke-width: 6px;
}
.cfs-edge-path {
  fill: none;
  stroke: rgba(229, 191, 108, 0.88);
  stroke-width: 2.6px;
  transition: stroke 0.14s, stroke-width 0.14s;
}
.cfs-edge-group:hover .cfs-edge-path,
.cfs-edge-group.selected .cfs-edge-path {
  stroke: #fef08a;
  stroke-width: 3.4px;
}
.cfs-edge-del-bg {
  fill: rgba(24, 14, 18, 0.94);
  stroke: rgba(248, 113, 113, 0.82);
  stroke-width: 1.5px;
  opacity: 0;
  transition: opacity 0.14s;
}
.cfs-edge-del-txt {
  fill: #fecaca;
  font-size: 11px;
  font-weight: 800;
  text-anchor: middle;
  dominant-baseline: central;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.14s;
}
.cfs-edge-group:hover .cfs-edge-del-bg,
.cfs-edge-group:hover .cfs-edge-del-txt {
  opacity: 1;
}
.cfs-wire-draft {
  fill: none;
  stroke: #38bdf8;
  stroke-width: 2.6px;
  stroke-dasharray: 7 5;
}

/* Warren Report Parchment/Brass Node Cards */
.cfs-node-card {
  position: absolute;
  width: ${CARD_W}px;
  height: ${CARD_H}px;
  border-radius: 10px;
  background: linear-gradient(165deg, #27221d 0%, #171a24 100%);
  border: 1.5px solid rgba(223, 195, 125, 0.62);
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 240, 200, 0.18);
  z-index: 4;
  display: flex;
  flex-direction: column;
  overflow: visible;
  -webkit-user-select: none;
  user-select: none;
  touch-action: none;
  cursor: grab;
  transition: border-color 0.14s, box-shadow 0.14s;
}
.cfs-node-card:hover {
  border-color: #fbe9bb;
}
.cfs-node-card.selected {
  border-color: #fde047;
  box-shadow: 0 0 0 2px rgba(250, 204, 21, 0.32), 0 14px 32px rgba(0, 0, 0, 0.68);
  z-index: 8;
}
.cfs-node-card.linking-target {
  border-color: #38bdf8;
  box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.45), 0 14px 30px rgba(0, 0, 0, 0.66);
  cursor: crosshair;
}
.cfs-node-card.dragging {
  cursor: grabbing;
  z-index: 12;
  opacity: 0.96;
}

.cfs-node-ribbon {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 9px;
  background: linear-gradient(90deg, rgba(164, 122, 42, 0.42), rgba(40, 32, 24, 0.85));
  border-bottom: 1px solid rgba(223, 195, 125, 0.36);
  border-radius: 8px 8px 0 0;
}
.cfs-node-roman {
  font-family: Georgia, "Cinzel", serif;
  font-size: 11px;
  font-weight: 800;
  color: #fde68a;
  letter-spacing: 0.08em;
}
.cfs-node-tags {
  display: flex;
  align-items: center;
  gap: 4px;
}
.cfs-start-seal {
  font-size: 9px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(185, 28, 28, 0.72);
  border: 1px solid rgba(252, 165, 165, 0.65);
  color: #fef2f2;
  text-transform: uppercase;
}

.cfs-node-mid {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 10px;
  min-height: 0;
}
.cfs-node-thumb {
  width: 52px;
  height: 46px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid rgba(223, 195, 125, 0.56);
  background: #0d1320;
  flex-shrink: 0;
  pointer-events: none;
}
.cfs-node-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.cfs-node-title {
  font-family: Georgia, serif;
  font-size: 12.5px;
  font-weight: 700;
  color: #fff6dc;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cfs-node-sub {
  font-size: 10px;
  color: #cbd5e1;
}

.cfs-node-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 9px 7px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.cfs-micro-btn {
  height: 22px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid rgba(223, 195, 125, 0.42);
  background: rgba(15, 21, 35, 0.9);
  color: #e2e8f0;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
}
.cfs-micro-btn:hover {
  border-color: #fde047;
  color: #fef08a;
}
.cfs-micro-btn.active {
  border-color: #38bdf8;
  background: rgba(14, 116, 144, 0.55);
  color: #e0f2fe;
}

/* Input & Output Brass Ports */
.cfs-port {
  position: absolute;
  top: ${PORT_OFFSET_Y - 9}px;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  border: 2px solid #f7d98b;
  background: #1a2236;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.72);
  padding: 0;
  cursor: crosshair;
  z-index: 6;
  transition: transform 0.12s, background 0.12s;
}
.cfs-port.in {
  left: -9px;
}
.cfs-port.out {
  right: -9px;
  background: radial-gradient(circle, #fde047 0%, #a16207 75%);
}
.cfs-port:hover {
  transform: scale(1.24);
}
.cfs-port.in.highlight {
  background: #38bdf8;
  border-color: #e0f2fe;
  transform: scale(1.3);
}

/* World Map Placement View (WYSIWYG matching 16:9 WorldMapUI) */
.cfs-map-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background: #090d16;
  overflow: hidden;
}
.cfs-map-stage {
  position: relative;
  aspect-ratio: 16 / 9;
  width: min(100%, calc((100vh - 150px) * 16 / 9));
  max-height: 100%;
  border-radius: 12px;
  border: 1.5px solid rgba(223, 195, 125, 0.65);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.75);
  overflow: hidden;
  background: #131c2e url('./assets/bg/world-map-juno.webp') center/cover no-repeat;
}
html.quality-4g .cfs-map-stage {
  background-image: url('./assets-mobile/bg/world-map-juno.webp');
}
.cfs-map-routes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;
}
.cfs-map-line-bg {
  fill: none;
  stroke: rgba(10, 15, 28, 0.68);
  stroke-width: 7px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.cfs-map-line {
  fill: none;
  stroke: #fde047;
  stroke-width: 3.4px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.cfs-map-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  cursor: grab;
  z-index: 5;
  -webkit-user-select: none;
  user-select: none;
  touch-action: none;
}
.cfs-map-pin.dragging {
  cursor: grabbing;
  z-index: 12;
}
.cfs-map-pin.selected .cfs-map-ring {
  border-color: #fde047;
  box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.42), 0 8px 22px rgba(0, 0, 0, 0.75);
}
.cfs-map-ring {
  width: 56px;
  height: 56px;
  border-radius: 999px;
  border: 2.5px solid rgba(223, 195, 125, 0.85);
  overflow: hidden;
  background: #0f172a;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.65);
  pointer-events: none;
}
.cfs-map-ring img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.cfs-map-label {
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(14, 20, 34, 0.94);
  border: 1px solid rgba(223, 195, 125, 0.72);
  color: #fef8e8;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  pointer-events: none;
}
.cfs-map-label strong {
  font-family: Georgia, serif;
  color: #fde047;
}

/* Right Inspector Form */
.cfs-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  border-radius: 9px;
  background: rgba(14, 19, 32, 0.72);
  border: 1px solid rgba(223, 195, 125, 0.24);
}
.cfs-label {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #d4b97c;
}
.cfs-input,
.cfs-select {
  width: 100%;
  height: 32px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid rgba(223, 195, 125, 0.42);
  background: rgba(8, 12, 22, 0.92);
  color: #f8f5ec;
  font-size: 12px;
}
.cfs-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #f3ead8;
  cursor: pointer;
}
.cfs-route-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 7px;
  background: rgba(24, 34, 54, 0.9);
  border: 1px solid rgba(223, 195, 125, 0.36);
  font-size: 11.5px;
}
.cfs-route-chip button {
  border: none;
  background: transparent;
  color: #fca5a5;
  cursor: pointer;
  font-weight: 800;
}
.cfs-nudge-grid {
  display: grid;
  grid-template-columns: repeat(3, 32px);
  gap: 4px;
  justify-content: center;
}
.cfs-nudge-grid button {
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(223, 195, 125, 0.42);
  background: rgba(20, 29, 48, 0.92);
  color: #fef3c7;
  cursor: pointer;
}
.cfs-nudge-grid button:hover {
  border-color: #fde047;
}
.cfs-coords-readout {
  text-align: center;
  font-size: 11px;
  color: #bae6fd;
  font-variant-numeric: tabular-nums;
}

/* Mobile drawer toggle & close controls (hidden on desktop) */
.cfs-mob-toggle,
.cfs-mob-close {
  display: none;
}
.cfs-drawer-scrim {
  display: none;
  position: absolute;
  inset: 0;
  z-index: 18;
  background: rgba(5, 8, 16, 0.62);
}

/* Smooth touch scroll defaults */
.cfs-flow-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  touch-action: pan-x pan-y;
}
.cfs-side-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

/* Touch hit areas & targets */
html.is-touch .cfs-btn,
html.is-touch .cfs-tab,
html.is-touch .cfs-btn.small,
html.is-touch .cfs-input,
html.is-touch .cfs-select {
  min-height: 44px;
}
html.is-touch .cfs-micro-btn {
  min-height: 36px;
  padding: 0 10px;
  font-size: 11px;
}
html.is-touch .cfs-nudge-grid {
  grid-template-columns: repeat(3, 44px);
  gap: 6px;
}
html.is-touch .cfs-nudge-grid button {
  height: 44px;
  font-size: 16px;
}
html.is-touch .cfs-route-chip button {
  min-width: 36px;
  min-height: 36px;
}
html.is-touch .cfs-port::after {
  content: "";
  position: absolute;
  inset: -13px;
}
html.is-touch .cfs-edge-hit {
  stroke-width: 28px;
}
html.is-touch .cfs-edge-del-bg,
html.is-touch .cfs-edge-del-txt {
  opacity: 0.78;
}

@media (pointer: coarse) {
  .cfs-btn,
  .cfs-tab,
  .cfs-btn.small,
  .cfs-input,
  .cfs-select {
    min-height: 44px;
  }
  .cfs-nudge-grid {
    grid-template-columns: repeat(3, 44px);
    gap: 6px;
  }
  .cfs-nudge-grid button {
    height: 44px;
    font-size: 16px;
  }
  .cfs-port::after {
    content: "";
    position: absolute;
    inset: -13px;
  }
  .cfs-edge-hit {
    stroke-width: 28px;
  }
  .cfs-edge-del-bg,
  .cfs-edge-del-txt {
    opacity: 0.78;
  }
}

/* Compact / Drawer layout for phones (landscape & portrait) and narrow viewports */
html.is-short #${SCREEN_ID} {
  height: var(--app-h, 100dvh);
}
html.is-short .cfs-top {
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  scrollbar-width: none;
  padding: max(6px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) 6px max(10px, env(safe-area-inset-left, 0px));
  gap: 8px;
}
html.is-short .cfs-top::-webkit-scrollbar {
  display: none;
}
html.is-short .cfs-top-left,
html.is-short .cfs-top-right,
html.is-short .cfs-tabs {
  flex-wrap: nowrap;
  flex-shrink: 0;
  gap: 6px;
}
html.is-short .cfs-title-block {
  display: none;
}
html.is-short .cfs-btn,
html.is-short .cfs-tab {
  min-height: 44px;
  height: 44px;
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 11.5px;
  padding: 0 11px;
}
html.is-short .cfs-status-pill {
  flex-shrink: 0;
  white-space: nowrap;
}
html.is-short .cfs-body {
  position: relative;
  grid-template-columns: minmax(0, 1fr);
}
html.is-short .cfs-mob-toggle,
html.is-short .cfs-mob-close {
  display: inline-flex;
}
html.is-short .cfs-mob-close {
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.94);
  color: #f8f5ec;
  font-size: 18px;
  cursor: pointer;
}
html.is-short .cfs-side {
  display: none;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: min(300px, 84vw);
  z-index: 22;
  padding-left: env(safe-area-inset-left, 0px);
  box-shadow: 12px 0 36px rgba(0, 0, 0, 0.72);
}
html.is-short .cfs-side.right {
  left: auto;
  right: 0;
  padding-left: 0;
  padding-right: env(safe-area-inset-right, 0px);
  box-shadow: -12px 0 36px rgba(0, 0, 0, 0.72);
}
html.is-short .cfs-side.open {
  display: flex;
}
html.is-short .cfs-drawer-scrim.open {
  display: block;
}
html.is-short .cfs-canvas-bar {
  padding: 5px 10px;
  font-size: 10.5px;
  gap: 6px;
}
html.is-short .cfs-map-wrap {
  padding: 6px max(10px, env(safe-area-inset-right, 0px)) max(6px, env(safe-area-inset-bottom, 0px)) max(10px, env(safe-area-inset-left, 0px));
}
html.is-short .cfs-map-stage {
  width: min(100%, calc((var(--app-h, 100dvh) - 108px) * 16 / 9));
}
html.is-short .cfs-map-ring {
  width: 44px;
  height: 44px;
}
html.is-short .cfs-map-label {
  font-size: 10.5px;
  padding: 2px 7px;
}

@media (max-width: 960px), (max-height: 500px) {
  #${SCREEN_ID} {
    height: var(--app-h, 100dvh);
  }
  .cfs-top {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding: max(6px, env(safe-area-inset-top, 0px)) max(10px, env(safe-area-inset-right, 0px)) 6px max(10px, env(safe-area-inset-left, 0px));
    gap: 8px;
  }
  .cfs-top-left, .cfs-top-right, .cfs-tabs {
    flex-wrap: nowrap;
    flex-shrink: 0;
    gap: 6px;
  }
  .cfs-title-block { display: none; }
  .cfs-btn, .cfs-tab { white-space: nowrap; flex-shrink: 0; }
  .cfs-body {
    position: relative;
    grid-template-columns: minmax(0, 1fr);
  }
  .cfs-mob-toggle, .cfs-mob-close { display: inline-flex; }
  .cfs-mob-close {
    min-width: 44px;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    border: 1px solid rgba(223, 195, 125, 0.55);
    background: rgba(14, 21, 36, 0.94);
    color: #f8f5ec;
    font-size: 18px;
    cursor: pointer;
  }
  .cfs-side {
    display: none;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: min(300px, 84vw);
    z-index: 22;
    padding-left: env(safe-area-inset-left, 0px);
    box-shadow: 12px 0 36px rgba(0, 0, 0, 0.72);
  }
  .cfs-side.right {
    left: auto;
    right: 0;
    padding-left: 0;
    padding-right: env(safe-area-inset-right, 0px);
    box-shadow: -12px 0 36px rgba(0, 0, 0, 0.72);
  }
  .cfs-side.open { display: flex; }
  .cfs-drawer-scrim.open { display: block; }
  .cfs-map-stage {
    width: min(100%, calc((var(--app-h, 100dvh) - 110px) * 16 / 9));
  }
  .cfs-map-ring { width: 44px; height: 44px; }
}
`;

export class CampaignFlowScreenUI {
  private cb: CampaignFlowCallbacks;
  private root: HTMLElement;
  private visible = false;
  private stages: StageDef[] = [];
  private projectStageIds = new Set<string>();
  private graph: CampaignGraph = createDefaultCampaignGraph();
  private viewMode: StudioViewMode = 'flow';
  private selectedId: string | null = null;
  private linkingFromId: string | null = null;
  private dirty = false;
  private saving = false;
  private mobilePanel: 'none' | 'library' | 'inspector' = 'none';

  // Dragging state (node in flow or pin on map, or connection wire)
  private dragNodeId: string | null = null;
  private dragStartMouseX = 0;
  private dragStartMouseY = 0;
  private dragOrigX = 0;
  private dragOrigY = 0;
  private dragMoved = false;

  private wireStartId: string | null = null;
  private wirePointerX = 0;
  private wirePointerY = 0;

  private mapDragId: string | null = null;
  private mapDragMoved = false;

  constructor(cb: CampaignFlowCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.root = this.buildRoot();
    document.body.appendChild(this.root);
    window.addEventListener('pointermove', this.onGlobalPointerMove);
    window.addEventListener('pointerup', this.onGlobalPointerUp);
    window.addEventListener('pointercancel', this.onGlobalPointerUp);
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
    if (document.getElementById(STYLE_ID)) return;
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = CAMPAIGN_FLOW_CSS;
    document.head.appendChild(st);
  }

  private buildRoot(): HTMLElement {
    const existing = document.getElementById(SCREEN_ID);
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = SCREEN_ID;
    el.className = 'hidden';
    return el;
  }

  show(opts: {
    stages: StageDef[];
    graph: CampaignGraph;
    projectStageIds?: Set<string>;
    focusStageId?: string;
    initialView?: StudioViewMode;
  }): void {
    this.stages = [...opts.stages];
    this.projectStageIds = new Set(opts.projectStageIds ?? []);
    this.graph = cloneCampaignGraph(opts.graph);
    this.viewMode = opts.initialView ?? this.viewMode;
    if (opts.focusStageId && this.graph.nodes.some((n) => n.stageId === opts.focusStageId)) {
      this.selectedId = opts.focusStageId;
    } else if (!this.selectedId || !this.graph.nodes.some((n) => n.stageId === this.selectedId)) {
      const ordered = getOrderedCampaignNodes(this.graph);
      this.selectedId = ordered[0]?.stageId ?? null;
    }
    this.linkingFromId = null;
    this.dirty = false;
    this.visible = true;
    this.root.classList.remove('hidden');
    this.render();
  }

  updateData(opts: {
    stages: StageDef[];
    graph?: CampaignGraph;
    projectStageIds?: Set<string>;
    focusStageId?: string;
  }): void {
    this.stages = [...opts.stages];
    if (opts.projectStageIds) this.projectStageIds = new Set(opts.projectStageIds);
    if (opts.graph) this.graph = cloneCampaignGraph(opts.graph);
    if (opts.focusStageId) this.selectedId = opts.focusStageId;
    if (this.visible) this.render();
  }

  hide(): void {
    this.visible = false;
    this.mobilePanel = 'none';
    this.linkingFromId = null;
    this.dragNodeId = null;
    this.wireStartId = null;
    this.mapDragId = null;
    this.root.classList.add('hidden');
  }

  isVisible(): boolean {
    return this.visible;
  }

  private getStageById(stageId: string): StageDef | undefined {
    return this.stages.find((s) => s.id === stageId);
  }

  private getThumb(stage?: StageDef): string {
    if (stage?.paintedBackdrop?.imageUrl) return stage.paintedBackdrop.imageUrl;
    if (stage && OFFICIAL_STAGE_META[stage.id]) {
      if (stage.id === 'cliff-of-harpies') return './assets/bg/stage1-penhasco-clean.webp';
      if (stage.id === 'broken-wind-bridge') return './assets/bg/stage2-ponte-clean.webp';
      if (stage.id === 'shattered-sky-altar') return './assets/bg/stage3-altar-clean.webp';
    }
    return './assets/bg/stage1-penhasco-clean.webp';
  }

  private announce(msg: string): void {
    const el = this.root.querySelector<HTMLElement>('.cfs-sr-live');
    if (el) el.textContent = msg;
  }

  private markDirty(skipRender = false): void {
    this.dirty = true;
    const pill = this.root.querySelector<HTMLElement>('#cfsDirtyPill');
    if (pill) {
      pill.textContent = '● Alterações não salvas';
      pill.classList.add('dirty');
    }
    if (!skipRender) this.render();
  }

  private async handleSave(): Promise<void> {
    if (this.saving) return;
    this.saving = true;
    this.cb.onPlaySfx?.('equip');
    const res = await saveCampaignGraph(this.graph);
    this.saving = false;
    if (res.ok) {
      this.dirty = false;
      this.cb.onGraphSaved(cloneCampaignGraph(this.graph));
      this.cb.onToast?.(
        res.savedToDisk
          ? '💾 Fluxograma e mapa salvos em assets/stages/campaign.json!'
          : '💾 Fluxograma salvo localmente no navegador!',
        3200
      );
      this.render();
    } else {
      this.cb.onToast?.(`Falha ao salvar campanha: ${res.error ?? 'erro desconhecido'}`, 3500);
    }
  }

  private buildBezier(x1: number, y1: number, x2: number, y2: number): { d: string; mx: number; my: number } {
    const dx = Math.max(55, Math.abs(x2 - x1) * 0.45);
    const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    return { d, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
  }

  private updateFlowEdgesInDom(): void {
    const svg = this.root.querySelector<SVGSVGElement>('#cfsEdgesSvg');
    if (!svg) return;
    const byId = new Map(this.graph.nodes.map((n) => [n.stageId, n]));
    let html = `
      <defs>
        <marker id="cfsArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f7d98b" />
        </marker>
      </defs>
    `;
    for (const from of this.graph.nodes) {
      for (const toId of from.nextIds) {
        const to = byId.get(toId);
        if (!to) continue;
        const x1 = from.flowX + CARD_W;
        const y1 = from.flowY + PORT_OFFSET_Y;
        const x2 = to.flowX;
        const y2 = to.flowY + PORT_OFFSET_Y;
        const { d, mx, my } = this.buildBezier(x1, y1, x2, y2);
        html += `
          <g class="cfs-edge-group" data-edge-from="${escapeHtml(from.stageId)}" data-edge-to="${escapeHtml(toId)}">
            <path d="${d}" class="cfs-edge-hit" />
            <path d="${d}" class="cfs-edge-shadow" />
            <path d="${d}" class="cfs-edge-path" marker-end="url(#cfsArrow)" />
            <circle cx="${mx}" cy="${my}" r="9.5" class="cfs-edge-del-bg" />
            <text x="${mx}" y="${my}" class="cfs-edge-del-txt">×</text>
          </g>
        `;
      }
    }
    if (this.wireStartId) {
      const src = byId.get(this.wireStartId);
      if (src) {
        const { d } = this.buildBezier(
          src.flowX + CARD_W,
          src.flowY + PORT_OFFSET_Y,
          this.wirePointerX,
          this.wirePointerY
        );
        html += `<path d="${d}" class="cfs-wire-draft" />`;
      }
    }
    svg.innerHTML = html;
    svg.querySelectorAll<SVGGElement>('.cfs-edge-group').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        const fromId = g.dataset.edgeFrom;
        const toId = g.dataset.edgeTo;
        if (!fromId || !toId) return;
        this.cb.onPlaySfx?.('undo');
        this.graph = unlinkCampaignNodes(this.graph, fromId, toId);
        this.markDirty();
      });
    });
  }

  private updateMapRoutesInDom(): void {
    const svg = this.root.querySelector<SVGSVGElement>('#cfsMapRoutesSvg');
    if (!svg) return;
    const byId = new Map(this.graph.nodes.map((n) => [n.stageId, n]));
    let html = '';
    for (const a of this.graph.nodes) {
      for (const nxtId of a.nextIds) {
        const b = byId.get(nxtId);
        if (!b) continue;
        const mx = (a.mapX + b.mapX) / 2;
        const my = Math.min(a.mapY, b.mapY) - 9;
        html += `
          <path d="M ${a.mapX} ${a.mapY} Q ${mx} ${my} ${b.mapX} ${b.mapY}" class="cfs-map-line-bg" />
          <path d="M ${a.mapX} ${a.mapY} Q ${mx} ${my} ${b.mapX} ${b.mapY}" class="cfs-map-line" />
        `;
      }
    }
    svg.innerHTML = html;
  }

  private readonly onGlobalPointerMove = (e: PointerEvent): void => {
    if (!this.visible) return;

    if (this.dragNodeId) {
      const dx = e.clientX - this.dragStartMouseX;
      const dy = e.clientY - this.dragStartMouseY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) this.dragMoved = true;
      const node = this.graph.nodes.find((n) => n.stageId === this.dragNodeId);
      if (node) {
        node.flowX = Math.max(16, Math.min(1520 - CARD_W - 16, Math.round(this.dragOrigX + dx)));
        node.flowY = Math.max(16, Math.min(760 - CARD_H - 16, Math.round(this.dragOrigY + dy)));
        const card = this.root.querySelector<HTMLElement>(
          `.cfs-node-card[data-node-id="${CSS.escape(node.stageId)}"]`
        );
        if (card) {
          card.style.left = `${node.flowX}px`;
          card.style.top = `${node.flowY}px`;
          card.classList.add('dragging');
        }
        this.updateFlowEdgesInDom();
      }
      return;
    }

    if (this.wireStartId) {
      const board = this.root.querySelector<HTMLElement>('#cfsFlowBoard');
      if (board) {
        const rect = board.getBoundingClientRect();
        this.wirePointerX = e.clientX - rect.left;
        this.wirePointerY = e.clientY - rect.top;
        this.updateFlowEdgesInDom();
      }
      return;
    }

    if (this.mapDragId) {
      const mapEl = this.root.querySelector<HTMLElement>('#cfsMapStage');
      const node = this.graph.nodes.find((n) => n.stageId === this.mapDragId);
      if (mapEl && node) {
        const rect = mapEl.getBoundingClientRect();
        const xPct = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const yPct = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        node.mapX = Math.max(4, Math.min(96, Math.round(xPct * 10) / 10));
        node.mapY = Math.max(8, Math.min(90, Math.round(yPct * 10) / 10));
        this.mapDragMoved = true;
        const pin = this.root.querySelector<HTMLElement>(
          `.cfs-map-pin[data-map-id="${CSS.escape(node.stageId)}"]`
        );
        if (pin) {
          pin.style.left = `${node.mapX}%`;
          pin.style.top = `${node.mapY}%`;
          pin.classList.add('dragging');
        }
        this.updateMapRoutesInDom();
        const readout = this.root.querySelector<HTMLElement>('#cfsCoordsReadout');
        if (readout) {
          readout.textContent = `X ${node.mapX.toFixed(1)}% • Y ${node.mapY.toFixed(1)}%`;
        }
      }
    }
  };

  private readonly onGlobalPointerUp = (e: PointerEvent): void => {
    if (!this.visible) return;

    if (this.dragNodeId) {
      const moved = this.dragMoved;
      const nid = this.dragNodeId;
      this.dragNodeId = null;
      this.dragMoved = false;
      this.root.querySelectorAll('.cfs-node-card.dragging').forEach((el) => el.classList.remove('dragging'));
      if (moved) {
        this.markDirty(true);
        this.render();
        this.announce(`Nó ${nid} reposicionado.`);
      }
      return;
    }

    if (this.wireStartId) {
      const srcId = this.wireStartId;
      this.wireStartId = null;
      const elUnder = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const targetCard = elUnder?.closest<HTMLElement>('[data-node-id]');
      const targetId = targetCard?.dataset.nodeId ?? null;
      if (targetId && targetId !== srcId) {
        const res = linkCampaignNodes(this.graph, srcId, targetId);
        if (res.ok) {
          this.graph = res.graph;
          this.cb.onPlaySfx?.('equip');
          this.markDirty();
          this.announce(`Rota conectada.`);
        } else {
          this.cb.onToast?.(res.reason ?? 'Não foi possível ligar estas fases.', 2800);
          this.render();
        }
      } else {
        this.updateFlowEdgesInDom();
      }
      return;
    }

    if (this.mapDragId) {
      const moved = this.mapDragMoved;
      const nid = this.mapDragId;
      this.mapDragId = null;
      this.mapDragMoved = false;
      this.root.querySelectorAll('.cfs-map-pin.dragging').forEach((el) => el.classList.remove('dragging'));
      if (moved) {
        this.markDirty(true);
        this.render();
        this.announce(`Posição no mapa de ${nid} atualizada.`);
      }
    }
  };

  private render(): void {
    const orderedNodes = getOrderedCampaignNodes(this.graph);
    const orderById = new Map<string, { order: number; roman: string }>();
    orderedNodes.forEach((n, idx) => {
      orderById.set(n.stageId, { order: idx + 1, roman: toRoman(idx + 1) });
    });

    const nodeSet = new Set(this.graph.nodes.map((n) => n.stageId));
    const selectedNode = this.selectedId
      ? this.graph.nodes.find((n) => n.stageId === this.selectedId) ?? null
      : null;
    const selectedStage = selectedNode ? this.getStageById(selectedNode.stageId) : undefined;

    // 1. Left Library HTML
    const libraryHtml = this.stages
      .map((st) => {
        const inFlow = nodeSet.has(st.id);
        const ord = orderById.get(st.id);
        const isOfficial = Boolean(OFFICIAL_STAGE_META[st.id]);
        const onDisk = this.projectStageIds.has(st.id);
        const originLabel = onDisk ? 'Pasta' : isOfficial ? 'Oficial' : 'Custom';
        const enemyCount = st.spawns.filter((s) => s.team === 'enemy').length;
        const selectedCls = this.selectedId === st.id ? 'selected' : '';
        return `
          <div class="cfs-lib-card ${selectedCls}">
            <div class="cfs-lib-top">
              <img class="cfs-lib-thumb" src="${escapeHtml(this.getThumb(st))}" alt="" />
              <div class="cfs-lib-meta">
                <span class="cfs-lib-name">${escapeHtml(cleanStageDisplayName(st.name))}</span>
                <div class="cfs-lib-sub">
                  <span>${st.gridSize}×${st.gridSize} • ${enemyCount} in.</span>
                  <span class="cfs-badge ${inFlow ? 'in-flow' : 'off-flow'}">${
                    inFlow && ord ? `Cap. ${ord.roman}` : originLabel
                  }</span>
                </div>
              </div>
            </div>
            <div class="cfs-lib-actions">
              ${
                inFlow
                  ? `<button type="button" class="cfs-btn small" data-lib-select="${escapeHtml(st.id)}">Focar</button>`
                  : `<button type="button" class="cfs-btn small primary" data-lib-add="${escapeHtml(st.id)}">+ No Mapa</button>`
              }
              <button type="button" class="cfs-btn small" data-lib-edit="${escapeHtml(st.id)}">✎ Editar</button>
            </div>
          </div>
        `;
      })
      .join('');

    // 2. Center Workspace HTML
    let centerHtml = '';
    if (this.viewMode === 'flow') {
      const cardsHtml = this.graph.nodes
        .map((node) => {
          const st = this.getStageById(node.stageId);
          const ord = orderById.get(node.stageId);
          const displayName = st ? cleanStageDisplayName(st.name) : node.stageId;
          const enemies = st ? st.spawns.filter((s) => s.team === 'enemy').length : 0;
          const maxDep = st?.maxDeploy ?? 3;
          const isSelected = this.selectedId === node.stageId;
          const isLinkingTarget =
            Boolean(this.linkingFromId) &&
            this.linkingFromId !== node.stageId &&
            !wouldCreateCycle(this.graph, this.linkingFromId!, node.stageId);
          const isLinkingSource = this.linkingFromId === node.stageId;

          return `
            <article
              class="cfs-node-card ${isSelected ? 'selected' : ''} ${isLinkingTarget ? 'linking-target' : ''}"
              style="left:${node.flowX}px;top:${node.flowY}px"
              data-node-id="${escapeHtml(node.stageId)}"
              tabindex="0"
              aria-label="Capítulo ${ord?.roman ?? '?'} ${escapeHtml(displayName)}"
            >
              <button
                type="button"
                class="cfs-port in"
                data-port-in="${escapeHtml(node.stageId)}"
                title="Entrada de rota"
                aria-label="Entrada de rota de ${escapeHtml(displayName)}"
              ></button>
              <button
                type="button"
                class="cfs-port out"
                data-port-out="${escapeHtml(node.stageId)}"
                title="Arraste até outra fase para criar ligação"
                aria-label="Saída de rota de ${escapeHtml(displayName)}"
              ></button>

              <div class="cfs-node-ribbon">
                <span class="cfs-node-roman">CAP. ${ord?.roman ?? '?'}</span>
                <div class="cfs-node-tags">
                  ${node.isStart ? '<span class="cfs-start-seal">Início</span>' : ''}
                </div>
              </div>

              <div class="cfs-node-mid">
                <img class="cfs-node-thumb" src="${escapeHtml(this.getThumb(st))}" alt="" draggable="false" />
                <div class="cfs-node-text">
                  <div class="cfs-node-title">${escapeHtml(displayName)}</div>
                  <div class="cfs-node-sub">${st ? `${st.gridSize}×${st.gridSize} • ${enemies} in. • Máx ${maxDep}` : 'JSON ausente'}</div>
                </div>
              </div>

              <div class="cfs-node-foot">
                <button type="button" class="cfs-micro-btn" data-node-edit="${escapeHtml(node.stageId)}">✎ Editar</button>
                <button type="button" class="cfs-micro-btn ${isLinkingSource ? 'active' : ''}" data-node-link="${escapeHtml(node.stageId)}">
                  ${isLinkingSource ? 'Clique no destino...' : 'Ligar →'}
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      centerHtml = `
        <div class="cfs-canvas-bar">
          <span>
            <strong>Fluxograma de Rotas:</strong> Arraste os cards para ordenar • Arraste da bolinha dourada <strong>Saída</strong> para conectar • Clique em uma linha para remover
          </span>
          <span>${this.graph.nodes.length} fases no fluxo</span>
        </div>
        <div class="cfs-flow-scroll juno-scroll">
          <div id="cfsFlowBoard" class="cfs-flow-board">
            <svg id="cfsEdgesSvg" class="cfs-edges-svg" viewBox="0 0 1520 760"></svg>
            ${cardsHtml}
          </div>
        </div>
      `;
    } else {
      const pinsHtml = orderedNodes
        .map((node, idx) => {
          const st = this.getStageById(node.stageId);
          const displayName = st ? cleanStageDisplayName(st.name) : node.stageId;
          const isSelected = this.selectedId === node.stageId;
          return `
            <button
              type="button"
              class="cfs-map-pin ${isSelected ? 'selected' : ''}"
              style="left:${node.mapX}%;top:${node.mapY}%"
              data-map-id="${escapeHtml(node.stageId)}"
              aria-label="Mover ${escapeHtml(displayName)} no mapa"
            >
              <div class="cfs-map-ring">
                <img src="${escapeHtml(this.getThumb(st))}" alt="" draggable="false" />
              </div>
              <div class="cfs-map-label">
                <strong>${toRoman(idx + 1)}</strong>
                <span>${escapeHtml(displayName)}</span>
              </div>
            </button>
          `;
        })
        .join('');

      centerHtml = `
        <div class="cfs-canvas-bar">
          <span>
            <strong>Cartografia de Juno:</strong> Arraste os medalhões sobre o continente para escolher onde cada fase aparece no Mapa do Jogo
          </span>
          <span>${orderedNodes.length} marcadores ativos</span>
        </div>
        <div class="cfs-map-wrap">
          <div id="cfsMapStage" class="cfs-map-stage">
            <svg id="cfsMapRoutesSvg" class="cfs-map-routes" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
            ${pinsHtml}
          </div>
        </div>
      `;
    }

    // 3. Right Inspector HTML
    let inspectorHtml = '';
    if (!selectedNode) {
      inspectorHtml = `
        <div class="cfs-field" style="color:#94a3b8;font-size:12px;line-height:1.5">
          Selecione uma fase no fluxograma ou no mapa ao lado para configurar conexões, região, fase inicial e coordenadas no continente.
        </div>
      `;
    } else {
      const ord = orderById.get(selectedNode.stageId);
      const parents = getPreviousCampaignStageIds(this.graph, selectedNode.stageId);
      const linkCandidates = this.graph.nodes.filter(
        (n) =>
          n.stageId !== selectedNode.stageId &&
          !selectedNode.nextIds.includes(n.stageId) &&
          !wouldCreateCycle(this.graph, selectedNode.stageId, n.stageId)
      );

      inspectorHtml = `
        <div class="cfs-field">
          <span class="cfs-label">Capítulo ${ord?.roman ?? '?'}</span>
          <strong style="font-family:Georgia,serif;font-size:14.5px;color:#fff8e6">${escapeHtml(
            selectedStage ? cleanStageDisplayName(selectedStage.name) : selectedNode.stageId
          )}</strong>
          <div style="display:flex;gap:6px;margin-top:4px">
            <button id="cfsInspEditBtn" type="button" class="cfs-btn small" style="flex:1;justify-content:center">✎ Abrir Editor</button>
            <button id="cfsInspPreviewBtn" type="button" class="cfs-btn small primary" style="flex:1;justify-content:center">▶ Testar Fase</button>
          </div>
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Progressão &amp; Região</span>
          <label class="cfs-check">
            <input id="cfsInspStartCheck" type="checkbox" ${selectedNode.isStart ? 'checked' : ''} />
            <span>Liberada desde o início (Ponto Inicial)</span>
          </label>
          <input
            id="cfsInspRegionInput"
            type="text"
            class="cfs-input"
            placeholder="Ex: Borda Sul • Manhã"
            value="${escapeHtml(selectedNode.region ?? selectedStage?.subtitle ?? '')}"
          />
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Entradas (Desbloqueada por)</span>
          ${
            parents.length === 0
              ? '<span style="font-size:11px;color:#94a3b8">Nenhuma fase anterior (raiz).</span>'
              : parents
                  .map((pid) => {
                    const pStage = this.getStageById(pid);
                    const pOrd = orderById.get(pid);
                    return `<div class="cfs-route-chip"><span>${pOrd ? `Cap. ${pOrd.roman} — ` : ''}${escapeHtml(pStage ? cleanStageDisplayName(pStage.name) : pid)}</span></div>`;
                  })
                  .join('')
          }
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Saídas (Libera ao vencer)</span>
          ${
            selectedNode.nextIds.length === 0
              ? '<span style="font-size:11px;color:#94a3b8">Fim de rota. Escolha abaixo ou puxe a linha no fluxograma.</span>'
              : selectedNode.nextIds
                  .map((nid) => {
                    const nStage = this.getStageById(nid);
                    const nOrd = orderById.get(nid);
                    return `
                      <div class="cfs-route-chip">
                        <span>→ ${nOrd ? `Cap. ${nOrd.roman} — ` : ''}${escapeHtml(nStage ? cleanStageDisplayName(nStage.name) : nid)}</span>
                        <button type="button" data-unlink-to="${escapeHtml(nid)}" title="Remover ligação">×</button>
                      </div>
                    `;
                  })
                  .join('')
          }
          ${
            linkCandidates.length > 0
              ? `<div style="display:flex;gap:6px;margin-top:4px">
                   <select id="cfsAddNextSelect" class="cfs-select">
                     ${linkCandidates
                       .map((c) => {
                         const st = this.getStageById(c.stageId);
                         const cOrd = orderById.get(c.stageId);
                         return `<option value="${escapeHtml(c.stageId)}">${cOrd ? `Cap. ${cOrd.roman}: ` : ''}${escapeHtml(st ? cleanStageDisplayName(st.name) : c.stageId)}</option>`;
                       })
                       .join('')}
                   </select>
                   <button id="cfsAddNextBtn" type="button" class="cfs-btn small">+ Ligar</button>
                 </div>`
              : ''
          }
        </div>

        <div class="cfs-field">
          <span class="cfs-label">Coordenada no Mapa</span>
          <div id="cfsCoordsReadout" class="cfs-coords-readout">
            X ${selectedNode.mapX.toFixed(1)}% • Y ${selectedNode.mapY.toFixed(1)}%
          </div>
          <div class="cfs-nudge-grid" role="group" aria-label="Ajuste fino no mapa">
            <span></span>
            <button type="button" data-nudge="0,-1.5" aria-label="Mover para cima">↑</button>
            <span></span>
            <button type="button" data-nudge="-1.5,0" aria-label="Mover para esquerda">←</button>
            <button type="button" id="cfsShowOnMapBtn" title="Ir para aba Mapa">📍</button>
            <button type="button" data-nudge="1.5,0" aria-label="Mover para direita">→</button>
            <span></span>
            <button type="button" data-nudge="0,1.5" aria-label="Mover para baixo">↓</button>
            <span></span>
          </div>
        </div>

        <button id="cfsRemoveNodeBtn" type="button" class="cfs-btn danger small" style="justify-content:center">
          ✕ Remover do Fluxo da Campanha
        </button>
      `;
    }

    this.root.innerHTML = `
      <div class="cfs-sr-live cfs-visually-hidden" aria-live="polite"></div>

      <header class="cfs-top">
        <div class="cfs-top-left">
          <button id="cfsBackBtn" type="button" class="cfs-btn">← Voltar ao Mapa</button>
          <div class="cfs-title-block">
            <span class="cfs-kicker">Warren Report • Cartografia</span>
            <h1 class="cfs-title">FLUXOGRAMA DE CAMPANHA</h1>
          </div>
          <div class="cfs-tabs" role="tablist" aria-label="Modo de edição da campanha">
            <button type="button" role="tab" aria-selected="${this.viewMode === 'flow'}" class="cfs-tab ${this.viewMode === 'flow' ? 'active' : ''}" data-view="flow">
              ◈ Fluxograma
            </button>
            <button type="button" role="tab" aria-selected="${this.viewMode === 'map'}" class="cfs-tab ${this.viewMode === 'map' ? 'active' : ''}" data-view="map">
              🗺 Mapa do Continente
            </button>
          </div>
        </div>

        <div class="cfs-top-right">
          <span id="cfsDirtyPill" class="cfs-status-pill ${this.dirty ? 'dirty' : ''}">
            ${this.dirty ? '● Alterações não salvas' : '✓ Sincronizado'}
          </span>
          <button id="cfsAutoLayoutBtn" type="button" class="cfs-btn" title="Reorganizar fluxograma automaticamente">
            ✦ Auto-Organizar
          </button>
          <button id="cfsResetGraphBtn" type="button" class="cfs-btn" title="Restaurar campanha oficial (I, II, III)">
            ↺ Padrão
          </button>
          <button id="cfsOpenEditorBtn" type="button" class="cfs-btn">
            ⚔ Editor de Fases
          </button>
          <button id="cfsSaveBtn" type="button" class="cfs-btn primary">
            💾 Salvar Campanha
          </button>
          <button id="cfsMobLibBtn" type="button" class="cfs-btn cfs-mob-toggle" aria-expanded="${this.mobilePanel === 'library'}">
            ☰ Fases
          </button>
          <button id="cfsMobInspBtn" type="button" class="cfs-btn cfs-mob-toggle" aria-expanded="${this.mobilePanel === 'inspector'}">
            ⚙ Inspetor
          </button>
        </div>
      </header>

      <div class="cfs-body">
        <div id="cfsDrawerScrim" class="cfs-drawer-scrim ${this.mobilePanel !== 'none' ? 'open' : ''}"></div>

        <aside class="cfs-side ${this.mobilePanel === 'library' ? 'open' : ''}" aria-label="Biblioteca de fases">
          <div class="cfs-side-head">
            <h2>Fases (${this.stages.length})</h2>
            <div style="display:flex;align-items:center;gap:6px">
              <button id="cfsNewStageBtn" type="button" class="cfs-btn small primary">+ Nova Fase</button>
              <button type="button" class="cfs-mob-close" data-close-drawer aria-label="Fechar biblioteca">×</button>
            </div>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${libraryHtml}
          </div>
        </aside>

        <main class="cfs-stage-area">
          ${centerHtml}
        </main>

        <aside class="cfs-side right ${this.mobilePanel === 'inspector' ? 'open' : ''}" aria-label="Propriedades do capítulo">
          <div class="cfs-side-head">
            <h2>Inspetor</h2>
            <button type="button" class="cfs-mob-close" data-close-drawer aria-label="Fechar inspetor">×</button>
          </div>
          <div class="cfs-side-scroll juno-scroll">
            ${inspectorHtml}
          </div>
        </aside>
      </div>
    `;

    this.updateFlowEdgesInDom();
    this.updateMapRoutesInDom();
    this.bindEvents();
  }

  private bindEvents(): void {
    this.root.querySelector('#cfsBackBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      if (this.dirty) {
        // Auto-apply to live session cleanly while noting disk save hasn't run if not saved
        this.cb.onGraphSaved(cloneCampaignGraph(this.graph));
      }
      this.cb.onBack();
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.view as StudioViewMode;
        if (v && v !== this.viewMode) {
          this.cb.onPlaySfx?.('click');
          this.viewMode = v;
          this.linkingFromId = null;
          this.render();
        }
      });
    });

    this.root.querySelector('#cfsAutoLayoutBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.graph = autoLayoutCampaignFlow(this.graph);
      this.markDirty();
    });

    this.root.querySelector('#cfsResetGraphBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('undo');
      this.graph = createDefaultCampaignGraph(this.stages);
      this.selectedId = this.graph.nodes[0]?.stageId ?? null;
      this.linkingFromId = null;
      this.markDirty();
    });

    this.root.querySelector('#cfsOpenEditorBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onOpenEditor(this.selectedId ?? undefined);
    });

    this.root.querySelector('#cfsNewStageBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.cb.onCreateNewStage();
    });

    this.root.querySelector('#cfsSaveBtn')?.addEventListener('click', () => {
      void this.handleSave();
    });

    this.root.querySelector('#cfsMobLibBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.mobilePanel = this.mobilePanel === 'library' ? 'none' : 'library';
      this.render();
    });
    this.root.querySelector('#cfsMobInspBtn')?.addEventListener('click', () => {
      this.cb.onPlaySfx?.('click');
      this.mobilePanel = this.mobilePanel === 'inspector' ? 'none' : 'inspector';
      this.render();
    });
    this.root.querySelector('#cfsDrawerScrim')?.addEventListener('click', () => {
      this.mobilePanel = 'none';
      this.render();
    });
    this.root.querySelectorAll('[data-close-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mobilePanel = 'none';
        this.render();
      });
    });

    // Library actions
    this.root.querySelectorAll<HTMLButtonElement>('[data-lib-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedId = btn.dataset.libSelect ?? null;
        this.cb.onPlaySfx?.('click');
        this.render();
      });
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-lib-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.libAdd;
        const st = sid ? this.getStageById(sid) : undefined;
        if (!st) return;
        this.cb.onPlaySfx?.('equip');
        this.graph = addStageToCampaignGraph(this.graph, st, {
          afterStageId: this.selectedId ?? undefined,
        });
        this.selectedId = st.id;
        this.markDirty();
      });
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-lib-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.dataset.libEdit;
        this.cb.onPlaySfx?.('click');
        this.cb.onOpenEditor(sid);
      });
    });

    // Flow node dragging & linking
    this.root.querySelectorAll<HTMLElement>('.cfs-node-card').forEach((card) => {
      const nid = card.dataset.nodeId!;
      card.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const target = e.target as HTMLElement;
        if (target.closest('button')) return;

        if (this.linkingFromId && this.linkingFromId !== nid) {
          const res = linkCampaignNodes(this.graph, this.linkingFromId, nid);
          this.linkingFromId = null;
          if (res.ok) {
            this.graph = res.graph;
            this.cb.onPlaySfx?.('equip');
            this.markDirty();
          } else {
            this.cb.onToast?.(res.reason ?? 'Ligação recusada.', 2600);
            this.render();
          }
          return;
        }

        const node = this.graph.nodes.find((n) => n.stageId === nid);
        if (!node) return;
        this.selectedId = nid;
        this.dragNodeId = nid;
        this.dragStartMouseX = e.clientX;
        this.dragStartMouseY = e.clientY;
        this.dragOrigX = node.flowX;
        this.dragOrigY = node.flowY;
        this.dragMoved = false;
        this.root.querySelectorAll('.cfs-node-card').forEach((el) => {
          el.classList.toggle('selected', (el as HTMLElement).dataset.nodeId === nid);
        });
      });

      card.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        if (!this.dragMoved) {
          this.selectedId = nid;
          this.render();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-port-out]').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        const nid = btn.dataset.portOut!;
        this.wireStartId = nid;
        this.selectedId = nid;
        const board = this.root.querySelector<HTMLElement>('#cfsFlowBoard');
        if (board) {
          const rect = board.getBoundingClientRect();
          this.wirePointerX = e.clientX - rect.left;
          this.wirePointerY = e.clientY - rect.top;
          this.updateFlowEdgesInDom();
        }
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-node-edit]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cb.onPlaySfx?.('click');
        this.cb.onOpenEditor(btn.dataset.nodeEdit);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-node-link]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nid = btn.dataset.nodeLink!;
        this.linkingFromId = this.linkingFromId === nid ? null : nid;
        this.selectedId = nid;
        this.cb.onPlaySfx?.('click');
        this.render();
      });
    });

    // Map pin dragging + keyboard arrow nudge
    this.root.querySelectorAll<HTMLButtonElement>('.cfs-map-pin').forEach((pin) => {
      const nid = pin.dataset.mapId!;
      pin.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        this.selectedId = nid;
        this.mapDragId = nid;
        this.mapDragMoved = false;
        this.root.querySelectorAll('.cfs-map-pin').forEach((el) => {
          el.classList.toggle('selected', (el as HTMLElement).dataset.mapId === nid);
        });
      });

      pin.addEventListener('keydown', (e) => {
        const node = this.graph.nodes.find((n) => n.stageId === nid);
        if (!node) return;
        let dx = 0;
        let dy = 0;
        if (e.key === 'ArrowLeft') dx = -1.5;
        else if (e.key === 'ArrowRight') dx = 1.5;
        else if (e.key === 'ArrowUp') dy = -1.5;
        else if (e.key === 'ArrowDown') dy = 1.5;
        if (dx === 0 && dy === 0) return;
        e.preventDefault();
        node.mapX = Math.max(4, Math.min(96, Math.round((node.mapX + dx) * 10) / 10));
        node.mapY = Math.max(8, Math.min(90, Math.round((node.mapY + dy) * 10) / 10));
        this.markDirty();
      });
    });

    // Inspector bindings
    this.root.querySelector('#cfsInspEditBtn')?.addEventListener('click', () => {
      if (this.selectedId) this.cb.onOpenEditor(this.selectedId);
    });
    this.root.querySelector('#cfsInspPreviewBtn')?.addEventListener('click', () => {
      if (this.selectedId) {
        if (this.dirty) this.cb.onGraphSaved(cloneCampaignGraph(this.graph));
        this.cb.onOpenStagePreview(this.selectedId);
      }
    });
    this.root.querySelector<HTMLInputElement>('#cfsInspStartCheck')?.addEventListener('change', (e) => {
      const node = this.graph.nodes.find((n) => n.stageId === this.selectedId);
      if (!node) return;
      node.isStart = (e.target as HTMLInputElement).checked || undefined;
      if (!node.isStart && !this.graph.nodes.some((n) => n.isStart)) {
        node.isStart = true;
        (e.target as HTMLInputElement).checked = true;
        this.cb.onToast?.('Pelo menos uma fase precisa ser Ponto Inicial.', 2200);
      }
      this.markDirty();
    });
    this.root.querySelector<HTMLInputElement>('#cfsInspRegionInput')?.addEventListener('change', (e) => {
      const node = this.graph.nodes.find((n) => n.stageId === this.selectedId);
      if (!node) return;
      const val = (e.target as HTMLInputElement).value.trim();
      node.region = val || undefined;
      this.markDirty(true);
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-unlink-to]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.selectedId || !btn.dataset.unlinkTo) return;
        this.cb.onPlaySfx?.('undo');
        this.graph = unlinkCampaignNodes(this.graph, this.selectedId, btn.dataset.unlinkTo);
        this.markDirty();
      });
    });
    this.root.querySelector('#cfsAddNextBtn')?.addEventListener('click', () => {
      const sel = this.root.querySelector<HTMLSelectElement>('#cfsAddNextSelect');
      if (!this.selectedId || !sel?.value) return;
      const res = linkCampaignNodes(this.graph, this.selectedId, sel.value);
      if (res.ok) {
        this.graph = res.graph;
        this.cb.onPlaySfx?.('equip');
        this.markDirty();
      } else {
        this.cb.onToast?.(res.reason ?? 'Não foi possível ligar.', 2500);
      }
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-nudge]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const node = this.graph.nodes.find((n) => n.stageId === this.selectedId);
        if (!node || !btn.dataset.nudge) return;
        const [dx, dy] = btn.dataset.nudge.split(',').map(Number);
        node.mapX = Math.max(4, Math.min(96, Math.round((node.mapX + dx) * 10) / 10));
        node.mapY = Math.max(8, Math.min(90, Math.round((node.mapY + dy) * 10) / 10));
        this.markDirty();
      });
    });
    this.root.querySelector('#cfsShowOnMapBtn')?.addEventListener('click', () => {
      this.viewMode = 'map';
      this.render();
    });
    this.root.querySelector('#cfsRemoveNodeBtn')?.addEventListener('click', () => {
      if (!this.selectedId) return;
      if (this.graph.nodes.length <= 1) {
        this.cb.onToast?.('Mantenha pelo menos 1 fase na campanha.', 2200);
        return;
      }
      this.cb.onPlaySfx?.('undo');
      this.graph = removeStageFromCampaignGraph(this.graph, this.selectedId);
      const ordered = getOrderedCampaignNodes(this.graph);
      this.selectedId = ordered[0]?.stageId ?? null;
      this.markDirty();
    });
  }
}
