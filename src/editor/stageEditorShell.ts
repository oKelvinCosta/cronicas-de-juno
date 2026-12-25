import type { StageDef } from '../core/types.ts';
import { ensureSharedUiStyles } from '../ui/sharedStyles.ts';

export interface StageEditorMountOptions {
  root: HTMLElement;
  hostId?: string;
  initialStageId?: string;
  startBlank?: boolean;
  onBack?: () => void;
  onStageSaved?: (stage: StageDef, savedToDisk: boolean) => void;
  onStageDeleted?: (stageId: string) => void;
  onOpenCampaignFlow?: (stage: StageDef) => void;
  onTestStage?: (stage: StageDef, withFury: boolean) => void;
}

export interface StageEditorController {
  loadStageById: (stageId: string) => Promise<void>;
  createBlankStageNow: () => Promise<void>;
  setVisible: (visible: boolean) => void;
  resizeCanvas: () => void;
  dispose: () => void;
}

const STYLE_PREFIX = 'juno-stage-editor-css-';

export function ensureStageEditorStyles(hostId: string): void {
  ensureSharedUiStyles();
  const styleId = `${STYLE_PREFIX}${hostId}`;
  if (document.getElementById(styleId)) return;

  const s = `#${hostId}`;
  const css = `
${s} {
  --bg: #0b0f1b;
  --panel: #131929;
  --card: #182034;
  --card-2: #1e273d;
  --gold: #dfc37d;
  --gold-bright: #fae3a2;
  --border: rgba(223, 195, 125, 0.36);
  --border-soft: rgba(168, 182, 208, 0.22);
  --text: #f3ead8;
  --muted: #9aa7be;
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  color: var(--text);
  background: var(--bg);
}
${s} * { box-sizing: border-box; }
${s} .hidden { display: none !important; }
${s} .app {
  display: grid;
  grid-template-rows: 54px minmax(0, 1fr) 32px;
  grid-template-columns: 356px minmax(0, 1fr);
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--bg);
}

/* Top Bar (Tactics Ogre: Reborn Bronze & Slate Ribbon) */
${s} .topbar {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 0 8px;
  background: linear-gradient(180deg, rgba(27, 33, 52, 0.98), rgba(13, 17, 29, 0.98));
  border-bottom: 1.5px solid rgba(229, 201, 132, 0.68);
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 245, 212, 0.14);
  z-index: 6;
}
${s} .tb-group { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; min-width: 0; }
${s} .brand { display: flex; align-items: center; gap: 7px; padding-right: 4px; }
${s} .brand-mark {
  width: 24px; height: 24px; border-radius: 6px;
  background: linear-gradient(135deg, #fde68a, #b45309);
  color: #151218;
  font-family: Georgia, "Cinzel", serif; font-weight: 900; font-size: 13px;
  display: grid; place-items: center;
  box-shadow: 0 2px 8px rgba(217, 119, 6, 0.35);
}
${s} .brand h1 {
  margin: 0;
  font-family: Georgia, "Cinzel", serif;
  font-size: 12px;
  color: #fbe9bb;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

${s} .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border-radius: 8px; border: 1px solid var(--border);
  background: linear-gradient(155deg, rgba(30, 39, 60, 0.95), rgba(15, 20, 34, 0.98));
  color: var(--text);
  font-family: inherit; font-weight: 600; font-size: 11.4px;
  padding: 5px 10px; cursor: pointer; white-space: nowrap; text-decoration: none;
  transition: filter 0.12s, border-color 0.12s, transform 0.08s;
}
${s} .btn:hover { filter: brightness(1.14); border-color: var(--gold-bright); }
${s} .btn:active { transform: translateY(1px); }
${s} .btn-sm { padding: 4px 7px; font-size: 10.5px; }
${s} .btn-xs { padding: 3px 6.5px; font-size: 10.4px; border-radius: 6px; }
${s} .btn-gold {
  background: linear-gradient(110deg, #fae094 0%, #dca133 48%, #fff3c2 55%, #b87a14 100%);
  color: #16121a; border-color: #fef3c7; font-weight: 800;
}
${s} .btn-flow {
  border-color: rgba(56, 189, 248, 0.72);
  background: linear-gradient(145deg, rgba(14, 72, 112, 0.9), rgba(12, 29, 50, 0.96));
  color: #e0f2fe;
}
${s} .btn-danger {
  border-color: rgba(248, 113, 113, 0.45); color: #fecaca;
  background: linear-gradient(145deg, rgba(127, 29, 29, 0.56), rgba(69, 14, 14, 0.8));
}

${s} .coord-pill {
  padding: 2px 7px; border-radius: 999px; background: #0c1220;
  border: 1px solid var(--border); font-size: 10.5px; font-weight: 700;
  color: #fde68a; font-variant-numeric: tabular-nums;
  min-width: 72px; text-align: center; flex-shrink: 0;
}
${s} .disk-pill {
  padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 700;
  border: 1px solid var(--border-soft); background: #0c1220; white-space: nowrap;
  flex-shrink: 0;
}
${s} .disk-pill.online {
  border-color: rgba(52, 211, 153, 0.65); background: rgba(16, 185, 129, 0.14); color: #a7f3d0;
}
${s} .disk-pill.local {
  border-color: rgba(251, 191, 36, 0.52); background: rgba(245, 158, 11, 0.12); color: #fde68a;
}

/* Left Sidebar */
${s} .sidebar {
  grid-row: 2; grid-column: 1;
  background: var(--panel);
  border-right: 1px solid var(--border);
  display: flex; flex-direction: column;
  min-height: 0; overflow: hidden;
}
${s} .tabs {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px;
  padding: 6px 7px; background: #0c111e; border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}
${s} .tab-btn {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 6px 3px; border-radius: 8px;
  border: 1px solid transparent; background: transparent;
  color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
}
${s} .tab-btn .t-ico { font-size: 14px; line-height: 1; }
${s} .tab-btn:hover { background: rgba(255, 255, 255, 0.05); color: var(--text); }
${s} .tab-btn.active {
  background: linear-gradient(180deg, rgba(229, 195, 125, 0.2), rgba(229, 195, 125, 0.06));
  border-color: var(--gold); color: var(--gold-bright);
}

${s} .tab-scroll {
  flex: 1; min-height: 0; overflow-y: auto;
  padding: 9px; display: flex; flex-direction: column; gap: 9px;
}
${s} .tab-scroll::-webkit-scrollbar { width: 6px; }
${s} .tab-scroll::-webkit-scrollbar-thumb { background: rgba(223, 195, 125, 0.35); border-radius: 99px; }

${s} .card {
  background: var(--card); border: 1px solid var(--border-soft);
  border-radius: 10px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px;
}
${s} .card.highlight { border-color: var(--gold); background: var(--card-2); }
${s} .card-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${s} .card h3 {
  margin: 0; font-family: Georgia, serif; font-size: 10.6px; letter-spacing: 0.06em; text-transform: uppercase;
  color: #ebd091; font-weight: 800;
}
${s} .hint { font-size: 10.3px; color: var(--muted); line-height: 1.38; }

${s} .row { display: flex; align-items: center; gap: 6px; }
${s} .row-between { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
${s} .field { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
${s} .field label { font-size: 10.2px; color: var(--muted); font-weight: 600; }

${s} .txt-inp, ${s} .num-inp, ${s} .sel-inp {
  width: 100%; background: #0c1220; border: 1px solid var(--border-soft);
  border-radius: 6px; color: var(--text); padding: 5px 7px; font-size: 11.4px;
  font-family: inherit;
}
${s} .txt-inp:focus, ${s} .num-inp:focus, ${s} .sel-inp:focus { outline: none; border-color: var(--gold); }
${s} input[type="range"] { width: 100%; accent-color: #eab308; cursor: pointer; margin: 0; }

${s} .thumb-wrap {
  position: relative; height: 74px; border-radius: 8px; overflow: hidden;
  border: 1px solid var(--border-soft);
  background: repeating-conic-gradient(#1b2538 0% 25%, #121a28 0% 50%) 0 0 / 16px 16px;
}
${s} .thumb-wrap img { width: 100%; height: 100%; object-fit: contain; display: block; }
${s} .ro-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;
  background: #0d1322; border-radius: 7px; padding: 6px; text-align: center;
  font-size: 10.4px; font-variant-numeric: tabular-nums;
}
${s} .ro-grid span { display: block; font-size: 9.2px; color: var(--muted); }
${s} .ro-grid strong { color: #fef08a; font-size: 11.5px; }

/* Tools & Brush */
${s} .tool-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
${s} .tool-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; }
${s} .tool-btn {
  display: flex; align-items: center; justify-content: center; gap: 4px;
  padding: 6px 5px; border-radius: 7px; border: 1px solid var(--border-soft);
  background: #121a2a; color: #dbe7f5; font-size: 10.8px; font-weight: 600; cursor: pointer;
}
${s} .tool-btn:hover { border-color: var(--gold); }
${s} .tool-btn.active {
  background: linear-gradient(135deg, rgba(234, 179, 8, 0.25), rgba(180, 83, 9, 0.25));
  border-color: var(--gold-bright); color: #fef08a;
}

${s} .brush-chips { display: flex; gap: 4px; flex: 1; }
${s} .chip-btn {
  flex: 1; padding: 4px 4px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #121a2a; color: #cbd5e1;
  font-size: 10.5px; font-weight: 700; cursor: pointer; text-align: center;
}
${s} .chip-btn:hover { border-color: var(--gold); }
${s} .chip-btn.active { background: rgba(234, 179, 8, 0.22); border-color: #fef08a; color: #fef08a; }

/* Calibration Rows */
${s} .cal-row {
  display: grid; grid-template-columns: 72px minmax(0, 1fr) 74px 46px;
  align-items: center; gap: 5px; font-size: 10.6px;
}
${s} .cal-row .cal-lbl { color: #cbd5e1; font-weight: 600; }
${s} .cal-row .num-inp { padding: 3px 5px; font-size: 10.8px; font-variant-numeric: tabular-nums; }
${s} .nudge-pair { display: flex; gap: 2px; }
${s} .nudge-btn {
  width: 21px; height: 22px; padding: 0; border-radius: 5px;
  border: 1px solid var(--border-soft); background: #1c283e; color: var(--text);
  font-weight: 800; cursor: pointer; font-size: 11px;
}
${s} .nudge-btn:hover { border-color: var(--gold); color: var(--gold-bright); }

/* Layers */
${s} .layers-list { display: flex; flex-direction: column; gap: 5px; max-height: 230px; overflow-y: auto; }
${s} .layer-item {
  display: grid; grid-template-columns: 14px 12px minmax(0, 1fr) auto; align-items: center; gap: 6px;
  padding: 5px 6px; border-radius: 8px;
  border: 1px solid var(--border-soft); background: #121b2b; cursor: pointer;
  position: relative; transition: border-color 0.12s, background 0.12s, opacity 0.12s;
}
${s} .layer-item.dragging { opacity: 0.42; border-style: dashed; border-color: var(--gold-bright); }
${s} .layer-item.drop-above { box-shadow: 0 -2px 0 0 #fef08a; }
${s} .layer-item.drop-below { box-shadow: 0 2px 0 0 #fef08a; }
${s} .drag-grip { cursor: grab; color: rgba(236, 201, 116, 0.65); font-size: 12px; line-height: 1; text-align: center; user-select: none; }
${s} .layer-item.active { background: linear-gradient(90deg, rgba(236, 201, 116, 0.18), rgba(28, 40, 62, 0.96)); border-color: var(--gold-bright); }
${s} .layer-item.locked { opacity: 0.78; }
${s} .layer-item.hidden-layer { opacity: 0.50; }
${s} .layer-color { width: 12px; height: 28px; border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.28); }
${s} .layer-mid { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
${s} .layer-top { display: flex; align-items: center; gap: 5px; }
${s} .layer-lvl { font-size: 9.8px; font-weight: 800; color: #fde68a; background: rgba(15, 23, 42, 0.9); padding: 1px 5px; border-radius: 4px; flex-shrink: 0; }
${s} .layer-name-inp {
  background: transparent; border: 1px solid transparent; border-radius: 4px;
  color: var(--text); font-weight: 700; font-size: 11px; padding: 1px 3px; width: 100%; min-width: 0;
}
${s} .layer-name-inp:focus { outline: none; background: #0d1422; border-color: var(--gold); }
${s} .layer-sub { font-size: 9.8px; color: var(--muted); font-variant-numeric: tabular-nums; }
${s} .layer-actions { display: flex; align-items: center; gap: 3px; }
${s} .icon-btn {
  width: 24px; height: 24px; padding: 0; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #192438;
  color: #dbe7f5; font-size: 11.5px; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
}
${s} .icon-btn.on { background: rgba(234, 179, 8, 0.26); border-color: #fde047; color: #fef08a; }
${s} .icon-btn.off { opacity: 0.45; }
${s} .icon-btn.del:hover { border-color: #f87171; color: #fecaca; }

${s} .active-layer-bar {
  background: #101827; border: 1px solid rgba(223, 195, 125, 0.26);
  border-radius: 8px; padding: 7px 8px; display: flex; flex-direction: column; gap: 6px;
}
${s} .toggle-inline { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: #dbe7f5; cursor: pointer; }

/* Entity Filter & Search */
${s} .ent-search-row { display: flex; align-items: center; gap: 5px; }
${s} .ent-search-inp {
  flex: 1; min-width: 0; padding: 5px 8px; border-radius: 6px;
  border: 1px solid var(--border-soft); background: #0d1422; color: var(--text);
  font-size: 11px;
}
${s} .ent-search-inp:focus { outline: none; border-color: var(--gold); }
${s} .ent-filter-bar { display: flex; flex-wrap: wrap; gap: 4px; }
${s} .ent-chip {
  padding: 3px 7px; border-radius: 999px; border: 1px solid var(--border-soft);
  background: #121b2b; color: var(--muted); font-size: 10px; font-weight: 700; cursor: pointer;
  transition: border-color 0.12s, background 0.12s, color 0.12s;
}
${s} .ent-chip:hover { border-color: var(--gold); color: var(--text); }
${s} .ent-chip.active {
  background: rgba(236, 201, 116, 0.22); border-color: var(--gold-bright); color: #fef08a;
}
${s} .ent-filter-empty { font-size: 10.6px; color: var(--muted); margin: 4px 0 0; text-align: center; }

/* Spawns List */
${s} .spawns-list { display: flex; flex-direction: column; gap: 5px; max-height: 220px; overflow-y: auto; }
${s} .spawn-row {
  display: flex; align-items: center; gap: 7px; padding: 5px 7px;
  border-radius: 7px; background: #121b2b; border: 1px solid var(--border-soft); cursor: pointer;
}
${s} .spawn-row:hover { border-color: var(--gold); }
${s} .spawn-row.enemy { border-color: rgba(239, 68, 68, 0.36); }
${s} .spawn-row img { width: 26px; height: 26px; border-radius: 5px; object-fit: cover; }
${s} .sr-meta { flex: 1; display: flex; flex-direction: column; font-size: 10.4px; min-width: 0; }
${s} .sr-meta span { color: var(--muted); }
${s} .sr-del { border: none; background: transparent; color: #fca5a5; cursor: pointer; font-weight: 800; padding: 2px 5px; }

/* Canvas Center */
${s} .canvas-wrap { position: relative; overflow: hidden; background: #0c1220; grid-row: 2; grid-column: 2; }
${s} #editorCanvas { display: block; width: 100%; height: 100%; cursor: crosshair; touch-action: none; }
${s} .view-bar {
  position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%);
  display: flex; align-items: center; gap: 9px; flex-wrap: nowrap;
  padding: 6px 13px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.92); border: 1px solid var(--border);
  backdrop-filter: blur(8px); font-size: 10.8px; white-space: nowrap;
}
${s} .view-bar label { display: inline-flex; align-items: center; gap: 4px; cursor: pointer; color: #e2e8f0; }
${s} .canvas-badge {
  position: absolute; top: 12px; left: 12px;
  padding: 5px 11px; border-radius: 999px;
  background: rgba(14, 20, 34, 0.88); border: 1px solid var(--border);
  font-size: 10.8px; color: #fde68a; pointer-events: none;
}
${s} #editorToast {
  position: absolute; top: 12px; left: 50%; transform: translateX(-50%);
  padding: 6px 14px; border-radius: 999px; font-size: 11.4px; font-weight: 700;
  background: rgba(20, 29, 48, 0.96); border: 1px solid var(--gold); color: #fef08a;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45); z-index: 10; pointer-events: none; white-space: nowrap;
}
${s} #editorToast.err { border-color: #ef4444; color: #fecaca; }

/* Validation Footer */
${s} .footer {
  grid-column: 1 / -1; grid-row: 3;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 0 14px; background: #101626; border-top: 1px solid var(--border); font-size: 10.8px;
}
${s} .val-pills { display: flex; align-items: center; gap: 7px; flex-wrap: nowrap; overflow: hidden; }
${s} .val-pill { padding: 2px 9px; border-radius: 999px; background: #1e293b; color: #e2e8f0; border: 1px solid var(--border-soft); white-space: nowrap; }
${s} .val-pill.ok { background: rgba(16, 185, 129, 0.16); border-color: rgba(110, 231, 183, 0.6); color: #a7f3d0; }
${s} .val-pill.warn { background: rgba(245, 158, 11, 0.18); border-color: rgba(252, 211, 77, 0.65); color: #fde68a; }
${s} .val-pill.err { background: rgba(239, 68, 68, 0.2); border-color: rgba(248, 113, 113, 0.7); color: #fecaca; }

/* Layer move buttons (▲▼) */
${s} .icon-btn.move-btn { font-size: 9.5px; width: 20px; }
${s} .icon-btn:disabled { opacity: 0.28; cursor: not-allowed; }

/* Mobile-only elements hidden on desktop */
${s} .mobile-only,
${s} .drawer-backdrop,
${s} .mobile-drawer-head,
${s} .mobile-drawer-actions,
${s} .mobile-toolbar,
${s} #drawerToggleBtn,
${s} #fullscreenBtn,
${s} #viewToggleBtn,
${s} #mobileCoordPill {
  display: none;
}

/* ── MOBILE / TOUCH MODE (does NOT affect desktop) ───────────────────────── */
html.is-touch ${s} .app {
  --tb-h: 50px;
  position: relative;
  grid-template-rows: calc(var(--tb-h) + env(safe-area-inset-top)) minmax(0, 1fr);
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  height: 100vh;
  height: 100dvh;
  height: var(--app-h, 100dvh);
  overflow: hidden;
  overscroll-behavior: none;
}
html.is-touch.is-short ${s} .app {
  --tb-h: 48px;
}

html.is-touch ${s} .topbar {
  grid-column: 1 / -1;
  grid-row: 1;
  padding: env(safe-area-inset-top) max(8px, env(safe-area-inset-right)) 0 max(8px, env(safe-area-inset-left));
  gap: 6px;
  overflow: hidden;
}
html.is-touch ${s} .tb-group {
  gap: 4px;
  flex-shrink: 0;
}
html.is-touch ${s} .tb-group-left {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
}
html.is-touch ${s} .brand,
html.is-touch ${s} #diskBadge,
html.is-touch ${s} #newStageBtn,
html.is-touch ${s} #delStageBtn,
html.is-touch ${s} #sendToFlowBtn,
html.is-touch ${s} #importJsonBtn,
html.is-touch ${s} #exportJsonBtn,
html.is-touch ${s} #copyTsBtn,
html.is-touch ${s} #saveAndTestBtn,
html.is-touch ${s} #saveAndTestFuryBtn {
  display: none !important;
}
html.is-touch ${s} .tb-label {
  display: none;
}
html.is-touch ${s} #drawerToggleBtn,
html.is-touch ${s} #fullscreenBtn {
  display: inline-flex;
}
html.is-touch ${s} .topbar .btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 8px;
  font-size: 16px;
  border-radius: 10px;
}
html.is-touch ${s} #drawerToggleBtn.active {
  border-color: var(--gold-bright);
  background: rgba(234, 179, 8, 0.24);
  color: #fef08a;
}
html.is-touch ${s} #stagePicker {
  flex: 1 1 110px;
  min-width: 84px;
  max-width: 210px;
  min-height: 44px;
  height: 44px;
  font-size: 16px;
  padding: 0 8px;
  border-radius: 10px;
}
html.is-touch ${s} #cursorCoord {
  min-width: 82px;
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 4px 8px;
  font-size: 11px;
}
html.is-touch.is-narrow ${s} #cursorCoord,
html.is-touch.is-narrow ${s} .topbar #undoBtn,
html.is-touch.is-narrow ${s} .topbar #redoBtn {
  display: none !important;
}
html.is-touch.is-narrow ${s} #mobileCoordPill {
  display: inline-flex;
  align-items: center;
  position: absolute;
  top: 48px;
  left: max(8px, env(safe-area-inset-left));
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(12, 18, 32, 0.88);
  border: 1px solid var(--border);
  font-size: 11px;
  font-weight: 700;
  color: #fde68a;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  max-width: calc(100% - 76px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  z-index: 4;
}

/* Fullscreen canvas */
html.is-touch ${s} .canvas-wrap {
  grid-column: 1 / -1;
  grid-row: 2;
  position: relative;
  min-height: 0;
  min-width: 0;
}
html.is-touch ${s} .footer {
  display: none;
}

/* Backdrop & Collapsible Drawer (landscape: left drawer) */
html.is-touch ${s} .drawer-backdrop {
  position: absolute;
  top: calc(var(--tb-h) + env(safe-area-inset-top));
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(4, 7, 15, 0.56);
  backdrop-filter: blur(2px);
  z-index: 30;
  display: block;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}
html.is-touch ${s} .drawer-backdrop.open {
  opacity: 1;
  pointer-events: auto;
}
html.is-touch ${s} .sidebar {
  position: absolute;
  top: calc(var(--tb-h) + env(safe-area-inset-top));
  left: 0;
  bottom: 0;
  width: min(340px, 46vw);
  max-width: 92vw;
  min-width: 260px;
  z-index: 40;
  border-right: 1.5px solid var(--gold);
  box-shadow: 12px 0 36px rgba(0, 0, 0, 0.58);
  padding-left: env(safe-area-inset-left);
  padding-bottom: env(safe-area-inset-bottom);
  transform: translateX(-104%);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  grid-row: auto;
  grid-column: auto;
  will-change: transform;
}
html.is-touch ${s} .sidebar.open {
  transform: translateX(0);
}

/* Portrait: bottom sheet ~55% height */
html.is-touch.is-portrait ${s} .sidebar {
  top: auto;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  height: 55%;
  height: min(55dvh, calc(var(--app-h, 100dvh) * 0.55));
  border-right: none;
  border-top: 1.5px solid var(--gold);
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -12px 36px rgba(0, 0, 0, 0.62);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
  padding-bottom: env(safe-area-inset-bottom);
  transform: translateY(104%);
}
html.is-touch.is-portrait ${s} .sidebar.open {
  transform: translateY(0);
}

/* Mobile Drawer Header & Quick File Actions */
html.is-touch ${s} .mobile-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 8px 4px 12px;
  background: #0b101d;
  border-bottom: 1px solid var(--border-soft);
  flex-shrink: 0;
}
html.is-touch ${s} .mobile-drawer-head strong {
  font-family: Georgia, "Cinzel", serif;
  font-size: 12px;
  color: var(--gold-bright);
  letter-spacing: 0.04em;
}
html.is-touch ${s} #drawerCloseBtn {
  min-width: 44px;
  min-height: 44px;
  font-size: 16px;
}
html.is-touch ${s} .mobile-drawer-actions {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 8px;
  background: #0f1626;
  border-bottom: 1px solid var(--border-soft);
  overflow-x: auto;
  flex-shrink: 0;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
html.is-touch ${s} .mobile-drawer-actions::-webkit-scrollbar { display: none; }
html.is-touch ${s} .mobile-drawer-actions .btn {
  min-height: 40px;
  min-width: 40px;
  padding: 0 10px;
  font-size: 12px;
  flex-shrink: 0;
}

/* Tabs & scroll container inside drawer */
html.is-touch ${s} .tabs {
  padding: 4px 5px;
  gap: 3px;
}
html.is-touch ${s} .tab-btn {
  min-height: 46px;
  padding: 4px 2px;
  font-size: 9.5px;
  justify-content: center;
}
html.is-touch ${s} .tab-btn .t-ico {
  font-size: 16px;
}
html.is-touch ${s} .tab-scroll {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  padding: 9px 9px 18px;
}

/* Touch targets & iOS no-zoom inputs (>= 16px) */
html.is-touch ${s} .txt-inp,
html.is-touch ${s} .num-inp,
html.is-touch ${s} .sel-inp,
html.is-touch ${s} .ent-search-inp,
html.is-touch ${s} .layer-name-inp {
  font-size: 16px !important;
  min-height: 40px;
}
html.is-touch ${s} .btn,
html.is-touch ${s} .tool-btn,
html.is-touch ${s} .chip-btn,
html.is-touch ${s} .ent-chip,
html.is-touch ${s} .icon-btn,
html.is-touch ${s} .nudge-btn {
  min-height: 44px;
  min-width: 44px;
}
html.is-touch ${s} .tool-btn {
  font-size: 11.5px;
  padding: 6px 6px;
}
html.is-touch ${s} .chip-btn,
html.is-touch ${s} .ent-chip {
  padding: 6px 8px;
  font-size: 11.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
html.is-touch ${s} .toggle-inline {
  min-height: 36px;
  font-size: 12px;
  gap: 7px;
}
html.is-touch ${s} input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: #eab308;
  flex-shrink: 0;
}
html.is-touch ${s} input[type="range"] {
  min-height: 36px;
}
html.is-touch ${s} input[type="range"]::-webkit-slider-thumb {
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
html.is-touch ${s} .cal-row {
  grid-template-columns: 64px minmax(0, 1fr) 74px;
  gap: 6px;
}
html.is-touch ${s} .cal-row .nudge-pair {
  grid-column: 1 / -1;
  gap: 6px;
}
html.is-touch ${s} .cal-row .nudge-btn {
  flex: 1;
  min-height: 40px;
  font-size: 16px;
}

/* Layer items laid out cleanly in 2 rows for touch */
html.is-touch ${s} .layers-list {
  max-height: none;
}
html.is-touch ${s} .layer-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 8px;
}
html.is-touch ${s} .layer-item .drag-grip {
  display: none;
}
html.is-touch ${s} .layer-item .layer-color {
  height: 32px;
  flex-shrink: 0;
}
html.is-touch ${s} .layer-item .layer-mid {
  flex: 1 1 140px;
}
html.is-touch ${s} .layer-item .layer-actions {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 5px;
}
html.is-touch ${s} .layer-item .icon-btn {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  font-size: 15px;
}
html.is-touch ${s} .sr-del {
  min-width: 44px;
  min-height: 44px;
  font-size: 16px;
}

/* Canvas overlays & collapsible view popover */
html.is-touch ${s} .canvas-badge {
  top: 8px;
  left: max(8px, env(safe-area-inset-left));
  font-size: 10.5px;
  padding: 4px 9px;
}
html.is-touch ${s} #editorToast {
  top: 8px;
  max-width: calc(100% - 112px);
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 11.5px;
  padding: 6px 12px;
  z-index: 50;
}
html.is-touch ${s} #viewToggleBtn {
  display: inline-flex;
  position: absolute;
  top: 6px;
  right: max(8px, env(safe-area-inset-right));
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border-radius: 10px;
  background: rgba(14, 20, 34, 0.9);
  border: 1px solid var(--border);
  font-size: 18px;
  z-index: 8;
}
html.is-touch ${s} #viewToggleBtn.active {
  border-color: var(--gold-bright);
  background: rgba(234, 179, 8, 0.24);
  color: #fef08a;
}
html.is-touch ${s} .view-bar {
  display: none;
  position: absolute;
  top: 56px;
  right: max(8px, env(safe-area-inset-right));
  bottom: auto;
  left: auto;
  transform: none;
  flex-direction: column;
  align-items: stretch;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 12px;
  max-height: calc(100% - 126px);
  overflow-y: auto;
  z-index: 9;
  min-width: 184px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
}
html.is-touch ${s} .view-bar.open {
  display: flex;
}
html.is-touch ${s} .view-bar label {
  min-height: 36px;
  font-size: 12.5px;
  gap: 8px;
}
html.is-touch ${s} .view-bar input[type="range"] {
  width: 96px !important;
}

/* Floating Mobile Toolbar */
html.is-touch ${s} .mobile-toolbar {
  display: flex;
  align-items: center;
  gap: 4px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: max(6px, env(safe-area-inset-bottom));
  max-width: calc(100% - 12px - env(safe-area-inset-left) - env(safe-area-inset-right));
  padding: 4px 6px;
  border-radius: 14px;
  background: rgba(12, 18, 32, 0.92);
  border: 1px solid var(--border);
  backdrop-filter: blur(10px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  z-index: 12;
  touch-action: pan-x;
}
html.is-touch ${s} .mobile-toolbar::-webkit-scrollbar { display: none; }
html.is-touch ${s} .mt-sep {
  width: 1px;
  height: 28px;
  background: rgba(223, 195, 125, 0.25);
  margin: 0 2px;
  flex-shrink: 0;
}
html.is-touch ${s} .mobile-toolbar .mt-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 6px;
  border-radius: 10px;
  font-size: 16px;
  flex-shrink: 0;
}
html.is-touch ${s} .mobile-toolbar .mt-size {
  min-width: 40px;
  min-height: 44px;
  padding: 0 4px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 800;
  flex-shrink: 0;
}
`;

  const el = document.createElement('style');
  el.id = styleId;
  el.textContent = css;
  document.head.appendChild(el);
}

export function renderStageEditorMarkup(embeddedInGame: boolean): string {
  const backHtml = embeddedInGame
    ? '<button id="editorBackBtn" type="button" class="btn btn-sm" title="Voltar ao Jogo" aria-label="Voltar ao Jogo">← <span class="tb-label">Jogo</span></button>'
    : '<a id="editorBackLink" href="./index.html" class="btn btn-sm" aria-label="Voltar ao Jogo">← <span class="tb-label">Jogo</span></a>';

  const flowBtnHtml = embeddedInGame
    ? '<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">◈ Fluxo</button>'
    : '';

  const mFlowBtnHtml = embeddedInGame
    ? '<button id="mSendToFlowBtn" type="button" class="btn btn-flow btn-sm">◈ Fluxo</button>'
    : '';

  return `
  <div class="app">
    <header class="topbar">
      <div class="tb-group tb-group-left">
        ${backHtml}
        <button id="drawerToggleBtn" type="button" class="btn btn-sm" aria-label="Abrir painel de ferramentas" aria-expanded="false" title="Painel">☰</button>
        <div class="brand">
          <span class="brand-mark">J</span>
          <h1>Editor de Fases</h1>
        </div>
        <select id="stagePicker" class="sel-inp" title="Carregar fase" aria-label="Selecionar fase" style="max-width:155px;min-width:110px"></select>
        <button id="newStageBtn" type="button" class="btn btn-sm">+ Nova</button>
        <button id="delStageBtn" type="button" class="btn btn-sm btn-danger hidden" title="Excluir fase salva selecionada">🗑</button>
      </div>

      <div class="tb-group">
        <button id="undoBtn" type="button" class="btn btn-sm" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button id="redoBtn" type="button" class="btn btn-sm" title="Refazer (Ctrl+Y)" aria-label="Refazer">↷</button>
        <div id="cursorCoord" class="coord-pill">—</div>
        <span id="diskBadge" class="disk-pill local">● Local</span>
      </div>

      <div class="tb-group">
        <button id="saveStageBtn" type="button" class="btn btn-gold btn-sm" title="Salvar na pasta assets/stages/ (Ctrl+S)" aria-label="Salvar fase">💾 <span class="tb-label">Salvar</span></button>
        <button id="fullscreenBtn" type="button" class="btn btn-sm" title="Tela cheia" aria-label="Alternar tela cheia">⛶</button>
        ${flowBtnHtml}
        <button id="importJsonBtn" type="button" class="btn btn-sm">Importar</button>
        <input id="importJsonInput" type="file" accept=".json,application/json" class="hidden" />
        <button id="exportJsonBtn" type="button" class="btn btn-sm">Exportar</button>
        <button id="copyTsBtn" type="button" class="btn btn-sm">TS</button>
        <button id="saveAndTestBtn" type="button" class="btn btn-sm" style="border-color:#fef08a;color:#fef08a">▶ Testar</button>
        <button id="saveAndTestFuryBtn" type="button" class="btn btn-sm" style="border-color:#fb923c;color:#fed7aa" title="Testar com Fúria 100%">⚡ Fúria</button>
      </div>
    </header>

    <div id="drawerBackdrop" class="drawer-backdrop" aria-hidden="true"></div>

    <aside id="editorSidebar" class="sidebar">
      <div class="mobile-drawer-head">
        <strong>Painel do Editor</strong>
        <button id="drawerCloseBtn" type="button" class="btn btn-sm" aria-label="Fechar painel">✕</button>
      </div>
      <div class="mobile-drawer-actions">
        <span id="mDiskBadge" class="disk-pill local">● Local</span>
        <button id="mNewStageBtn" type="button" class="btn btn-sm">+ Nova</button>
        <button id="mDelStageBtn" type="button" class="btn btn-sm btn-danger hidden" aria-label="Excluir fase">🗑</button>
        <button id="mImportJsonBtn" type="button" class="btn btn-sm">Importar</button>
        <button id="mExportJsonBtn" type="button" class="btn btn-sm">Exportar</button>
        <button id="mSaveAndTestBtn" type="button" class="btn btn-sm" style="border-color:#fef08a;color:#fef08a">▶ Testar</button>
        <button id="mSaveAndTestFuryBtn" type="button" class="btn btn-sm" style="border-color:#fb923c;color:#fed7aa">⚡ Fúria</button>
        <button id="mCopyTsBtn" type="button" class="btn btn-sm">TS</button>
        ${mFlowBtnHtml}
      </div>
      <nav class="tabs" role="tablist">
        <button type="button" class="tab-btn active" data-tab="images" role="tab"><span class="t-ico">🖼</span>Imagens</button>
        <button type="button" class="tab-btn" data-tab="calibrate" role="tab"><span class="t-ico">📐</span>Calibrar</button>
        <button type="button" class="tab-btn" data-tab="tiles" role="tab"><span class="t-ico">🧱</span>Tiles</button>
        <button type="button" class="tab-btn" data-tab="terrain" role="tab"><span class="t-ico">⛰</span>Terreno</button>
        <button type="button" class="tab-btn" data-tab="entities" role="tab"><span class="t-ico">⚔</span>Entidades</button>
      </nav>

      <!-- TAB 1: IMAGENS & CONFIG -->
      <div id="panel-images" class="tab-scroll tab-panel">
        <div class="card">
          <h3>Metadados da Fase</h3>
          <div class="field"><label>Nome</label><input id="metaName" type="text" class="txt-inp" /></div>
          <div class="field"><label>Subtítulo</label><input id="metaSub" type="text" class="txt-inp" /></div>
          <div class="row">
            <div class="field"><label>ID do Arquivo (.json)</label><input id="metaId" type="text" class="txt-inp" /></div>
            <div class="field" style="flex:0 0 112px">
              <label>Tema</label>
              <select id="metaTheme" class="sel-inp">
                <option value="morning">Manhã</option>
                <option value="breezy">Vento</option>
                <option value="sunset">Ocaso</option>
              </select>
            </div>
          </div>
          <div class="row">
            <div class="field"><label>Turnos Limite</label><input id="metaTurnLimit" type="number" min="5" max="40" value="14" class="num-inp" /></div>
            <div class="field"><label>Máx. Heróis (Deploy)</label><input id="metaMaxDeploy" type="number" min="1" max="6" value="3" class="num-inp" /></div>
          </div>
          <div class="field">
            <label>Música de Batalha</label>
            <select id="metaMusicTrack" class="sel-inp">
              <option value="">Automática pelo Tema</option>
              <option value="battle_cliff">Batalha — Penhasco (128 BPM)</option>
              <option value="battle_bridge">Batalha — Ponte (134 BPM)</option>
              <option value="battle_altar">Batalha — Altar (138 BPM)</option>
              <option value="battle_boss">Batalha — Boss (144 BPM)</option>
              <option value="morning">Ambiente — Manhã</option>
              <option value="breezy">Ambiente — Vento</option>
              <option value="sunset">Ambiente — Ocaso</option>
            </select>
          </div>
        </div>

        <div class="card">
          <h3>Camada 1 — Fundo (Tela Inteira)</h3>
          <div class="thumb-wrap"><img id="bgThumb" alt="Fundo" /></div>
          <div class="row">
            <button id="bgUploadBtn" type="button" class="btn btn-gold btn-sm" style="flex:1">Subir Fundo</button>
            <button id="bgPresetBtn" type="button" class="btn btn-sm">Céu Juno</button>
            <input id="bgFileInput" type="file" accept="image/*" class="hidden" />
          </div>
          <div class="field"><label>Caminho / URL</label><input id="bgUrlInp" type="text" class="txt-inp" /></div>
        </div>

        <div class="card">
          <h3>Camada 2 — Chão / Ilha</h3>
          <div class="thumb-wrap"><img id="floorThumb" alt="Chão" /></div>
          <div class="row">
            <button id="floorUploadBtn" type="button" class="btn btn-gold btn-sm" style="flex:1">Subir PNG/JPG</button>
            <button id="floorPresetBtn" type="button" class="btn btn-sm">Fases 1–5</button>
            <button id="floorClearBtn" type="button" class="btn btn-sm btn-danger">Limpar</button>
            <input id="floorFileInput" type="file" accept="image/*" class="hidden" />
          </div>
          <div style="font-size:10.5px;color:var(--muted);margin-top:-2px">Tamanho padrão: <b>2688×1512 (16:9)</b> — trava zoom e câmera dentro da imagem.</div>
          <div class="field"><label>Caminho / URL</label><input id="floorUrlInp" type="text" class="txt-inp" /></div>
          <div class="row">
            <div class="field">
              <label>Encaixe</label>
              <select id="floorFit" class="sel-inp">
                <option value="contain">Contain (PNG ilha)</option>
                <option value="cover">Cover (16:9 cheio)</option>
              </select>
            </div>
            <div class="field" style="flex:0 0 120px">
              <label>Opacidade (%)</label>
              <div class="row"><input id="floorOpacity" type="range" min="0.1" max="1" step="0.05" value="1" /><input id="floorOpacityNum" type="number" class="num-inp" style="width:52px" /></div>
            </div>
          </div>
          <div class="row">
            <div class="field"><label>Escala (%)</label><div class="row"><input id="floorScale" type="range" min="0.2" max="2.2" step="0.01" value="1" /><input id="floorScaleNum" type="number" class="num-inp" style="width:56px" /></div></div>
          </div>
          <div class="row">
            <div class="field"><label>Offset X</label><div class="row"><input id="floorOffX" type="range" min="-0.5" max="0.5" step="0.002" value="0" /><input id="floorOffXNum" type="number" step="0.005" class="num-inp" style="width:58px" /></div></div>
            <div class="field"><label>Offset Y</label><div class="row"><input id="floorOffY" type="range" min="-0.5" max="0.5" step="0.002" value="0" /><input id="floorOffYNum" type="number" step="0.005" class="num-inp" style="width:58px" /></div></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: CALIBRAR -->
      <div id="panel-calibrate" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head">
            <h3>Calibração 3D dos Eixos</h3>
            <button id="snapIsoBtn" type="button" class="btn btn-xs">Iso 2:1 Exato</button>
          </div>
          <div class="ro-grid" style="margin-bottom:6px">
            <div><span>Tile W</span><strong id="roTileW">—</strong></div>
            <div><span>Tile H</span><strong id="roTileH">—</strong></div>
            <div><span>Elev H</span><strong id="roElevH">—</strong></div>
            <div><span>Proporção</span><strong id="roRatio">—</strong></div>
          </div>
          <div class="row">
            <div class="field"><label>Passo</label><select id="calStepSel" class="sel-inp"><option value="0.0002">Ultra Fino (0.0002)</option><option value="0.001" selected>Fino (0.001)</option><option value="0.005">Médio (0.005)</option><option value="0.02">Rápido (0.02)</option></select></div>
            <div class="field"><label>Eixos</label><select id="axisSpanSel" class="sel-inp"><option value="2">2 tiles</option><option value="4" selected>4 tiles</option><option value="8">8 tiles</option></select></div>
          </div>
          <div id="calControlsContainer" style="display:flex;flex-direction:column;gap:5px"></div>
          <div class="row" style="margin-top:4px">
            <button id="copyCalBtn" type="button" class="btn btn-xs btn-gold" style="flex:1">📋 Copiar Perspectiva</button>
            <button id="pasteCalBtn" type="button" class="btn btn-xs" style="flex:1">📥 Colar Perspectiva</button>
            <button id="resetCalBtn" type="button" class="btn btn-xs btn-danger">↺</button>
          </div>
          <div class="row" style="margin-top:4px;align-items:center">
            <span style="font-size:10px;color:var(--muted);white-space:nowrap">Copiar de:</span>
            <button type="button" class="btn btn-xs" data-persp-preset="cliff-of-harpies" style="flex:1">Fase 1</button>
            <button type="button" class="btn btn-xs" data-persp-preset="broken-wind-bridge" style="flex:1">Fase 2</button>
            <button type="button" class="btn btn-xs" data-persp-preset="shattered-sky-altar" style="flex:1">Fase 3</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Ajuste Fino por Andar</h3>
            <button id="resetAllElevOffBtn" type="button" class="btn btn-xs">Zerar</button>
          </div>
          <div id="elevOffsetsContainer" style="display:flex;flex-direction:column;gap:5px"></div>
        </div>

        <div id="calSelectedTileBox" class="card">
          <div class="card-head">
            <h3>Tile Selecionado</h3>
            <button id="clearAllTileOffBtn" type="button" class="btn btn-xs">Zerar Todos</button>
          </div>
          <div id="calSelTileTitle" class="hint">Nenhum tile selecionado</div>
          <div class="row">
            <input id="calSelTileOff" type="range" min="-0.3" max="0.3" step="0.001" value="0" disabled />
            <input id="calSelTileOffNum" type="number" step="0.001" value="0" class="num-inp" style="width:72px" disabled />
            <button id="calSelTileReset" type="button" class="btn btn-xs" disabled>0</button>
          </div>
        </div>
      </div>

      <!-- TAB 3: TILES & LAYERS -->
      <div id="panel-tiles" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head"><h3>Malha (Grid)</h3><div class="row"><button type="button" class="btn btn-xs" data-grid-preset="8">8</button><button type="button" class="btn btn-xs" data-grid-preset="10">10</button><button type="button" class="btn btn-xs" data-grid-preset="12">12</button><button type="button" class="btn btn-xs" data-grid-preset="16">16</button></div></div>
          <div class="row">
            <input id="gridSizeInput" type="number" min="4" max="24" value="10" class="num-inp" style="width:62px" />
            <button id="applyGridSizeBtn" type="button" class="btn btn-xs">Aplicar</button>
            <button id="makeIslandBtn" type="button" class="btn btn-xs">Ilha Base</button>
            <button id="clearAllTilesBtn" type="button" class="btn btn-xs btn-danger">Limpar Tudo</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>Pincel</h3><span id="brushBadge" style="font-size:10px;color:#fde68a;font-weight:700">1×1</span></div>
          <div class="row">
            <div class="brush-chips"><button type="button" class="chip-btn active" data-brush-size="1">1×1</button><button type="button" class="chip-btn" data-brush-size="2">2×2</button><button type="button" class="chip-btn" data-brush-size="3">3×3</button><button type="button" class="chip-btn" data-brush-size="5">5×5</button></div>
            <button type="button" class="chip-btn active" data-brush-shape="square" title="Quadrado">□</button>
            <button type="button" class="chip-btn" data-brush-shape="diamond" title="Losango">◆</button>
          </div>
          <div class="tool-grid">
            <button type="button" class="tool-btn active" data-tool="tile-add">＋ Tile</button>
            <button type="button" class="tool-btn" data-tool="tile-erase">✕ Apagar</button>
            <button type="button" class="tool-btn" data-tool="tile-fill">🪣 Balde</button>
            <button type="button" class="tool-btn" data-tool="elev-up">▲ Subir Z</button>
            <button type="button" class="tool-btn" data-tool="elev-down">▼ Descer Z</button>
            <button type="button" class="tool-btn" data-tool="tile-select">⌖ Selecionar</button>
            <button type="button" class="tool-btn" data-tool="pan">✋ Mover Câmera</button>
          </div>
          <div class="row-between">
            <label class="toggle-inline"><input id="togGhostGrid" type="checkbox" checked /> Grade Fantasma</label>
            <label class="toggle-inline"><input id="togSoloFloor" type="checkbox" /> Solo</label>
            <label class="toggle-inline"><input id="togDimInactive" type="checkbox" checked /> Esmaecer</label>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Andares (Layers)</h3>
            <div class="row">
              <button id="addFloorBtn" type="button" class="btn btn-xs btn-gold">+ Layer</button>
              <button id="showAllFloorsBtn" type="button" class="btn btn-xs">👁 All</button>
              <button id="unlockAllFloorsBtn" type="button" class="btn btn-xs">🔓 All</button>
            </div>
          </div>
          <div id="layersList" class="layers-list"></div>
          <div class="active-layer-bar">
            <div class="row-between">
              <strong id="activeLayerTitle" style="font-size:10.8px;color:#fef08a">Layer 0 ativa</strong>
              <div class="row" style="gap:5px">
                <span style="font-size:9.8px;color:var(--muted)">Base Z</span>
                <input id="activeLayerElevNum" type="number" step="1" min="0" max="15" class="num-inp" style="width:42px;padding:2px 4px" />
                <span style="font-size:9.8px;color:var(--muted)">Off Z</span>
                <input id="activeLayerZNum" type="number" step="0.002" min="-0.5" max="0.5" class="num-inp" style="width:62px;padding:2px 4px" />
              </div>
            </div>
            <div class="row">
              <button id="fillActiveFloorBtn" type="button" class="btn btn-xs" style="flex:1">Preencher</button>
              <button id="clearActiveFloorBtn" type="button" class="btn btn-xs btn-danger" style="flex:1">Limpar Layer</button>
            </div>
          </div>
        </div>

        <div id="tileInspectorCard" class="card">
          <h3>Inspetor do Tile</h3>
          <div id="tileInspTitle" style="font-weight:700;color:#fef08a">Clique com "⌖ Selecionar" no mapa</div>
          <div id="tileInspBody" class="hidden" style="display:flex;flex-direction:column;gap:6px">
            <div class="row-between" style="font-size:10.4px;color:#bae6fd">
              <span id="inspLayerBadge">Layer: —</span>
              <button id="inspActivateLayerBtn" type="button" class="btn btn-xs hidden">Ativar Layer</button>
            </div>
            <div class="row">
              <button id="inspElevDown" type="button" class="btn btn-sm" style="flex:1">▼ -1</button>
              <button id="inspElevUp" type="button" class="btn btn-sm" style="flex:1">▲ +1</button>
              <button id="inspAbyss" type="button" class="btn btn-sm btn-danger">Remover</button>
            </div>
            <div class="field">
              <label>Altura Individual (Offset Z)</label>
              <div class="row">
                <input id="inspOffRange" type="range" min="-0.4" max="0.4" step="0.001" value="0" />
                <input id="inspOffNum" type="number" min="-0.8" max="0.8" step="0.001" value="0" class="num-inp" style="width:74px" />
              </div>
            </div>
            <div class="row-between">
              <label class="toggle-inline"><input id="inspBlocked" type="checkbox" /> Tile Bloqueado</label>
              <button id="inspResetOff" type="button" class="btn btn-xs">Zerar Z</button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 4: TERRENO -->
      <div id="panel-terrain" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head">
            <h3>Brush de Terreno</h3>
            <span id="terrainBrushBadge" style="font-size:10px;color:#fde68a;font-weight:700">1×1</span>
          </div>
          <div class="row">
            <div class="brush-chips">
              <button type="button" class="chip-btn active" data-brush-size="1">1×1</button>
              <button type="button" class="chip-btn" data-brush-size="2">2×2</button>
              <button type="button" class="chip-btn" data-brush-size="3">3×3</button>
              <button type="button" class="chip-btn" data-brush-size="5">5×5</button>
            </div>
            <button type="button" class="tool-btn btn-xs" data-tool="pan">✋</button>
          </div>
        </div>
        <div class="card">
          <h3>Superfície</h3>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="terr-stone">Calcário</button>
            <button type="button" class="tool-btn" data-tool="terr-grass">Grama Dourada</button>
            <button type="button" class="tool-btn" data-tool="terr-sand">Lajota Antiga</button>
            <button type="button" class="tool-btn" data-tool="terr-water">Água (2 PM)</button>
          </div>
        </div>
        <div class="card">
          <h3>Pontes, Escadas &amp; Bloqueios</h3>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="bridge-wood">Ponte Madeira</button>
            <button type="button" class="tool-btn" data-tool="bridge-stone">Ponte Pedra</button>
            <button type="button" class="tool-btn" data-tool="blocked">⛔ Bloqueado</button>
            <button type="button" class="tool-btn" data-tool="clear-meta">Limpar Marca</button>
          </div>
          <div class="row" style="margin-top:4px;align-items:center">
            <span style="font-size:10px;color:var(--muted);white-space:nowrap">Eixo Ponte:</span>
            <select id="bridgeAxis" class="sel-inp" style="flex:1"><option value="y">N–S (Y)</option><option value="x">L–O (X)</option></select>
          </div>
          <div class="row" style="margin-top:4px">
            <button type="button" class="tool-btn" data-tool="stair" style="flex:1">↕ Escada</button>
            <select id="stairDir" class="sel-inp"><option value="N">Sobe N</option><option value="E">Sobe E</option><option value="S">Sobe S</option><option value="W">Sobe O</option></select>
          </div>
        </div>
      </div>

      <!-- TAB 5: ENTIDADES -->
      <div id="panel-entities" class="tab-scroll tab-panel hidden">
        <div class="card highlight">
          <h3>Alvo de Posicionamento</h3>
          <div class="row">
            <div class="field">
              <label>Modo de Clique no Mapa</label>
              <select id="entPlacementMode" class="sel-inp">
                <option value="exact">Exato sob o mouse (Qualquer andar)</option>
                <option value="active-layer">Somente na Layer Ativa</option>
              </select>
            </div>
          </div>
          <div id="entActiveLayerInfo" class="hint">Colocando no tile exato sob o mouse.</div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Área de Respawn dos Heróis</h3>
            <button id="clearDeployTilesBtn" type="button" class="btn btn-xs btn-danger">Limpar Azuis</button>
          </div>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="deploy-tile">🔵 Tile Respawn</button>
            <button type="button" class="tool-btn" data-tool="deploy-erase">✕ Apagar Respawn</button>
          </div>
          <div class="hint">Se não marcar tiles azuis, os heróis poderão entrar nos spawns iniciais definidos abaixo.</div>
        </div>

        <div class="card">
          <h3>Objetos / Props</h3>
          <div class="tool-grid">
            <button type="button" class="tool-btn" data-tool="prop-crate">Caixa</button>
            <button type="button" class="tool-btn" data-tool="prop-barrel">Barril</button>
            <button type="button" class="tool-btn" data-tool="prop-barrel-explosive">🔥 Explosivo</button>
            <button type="button" class="tool-btn" data-tool="prop-shrine">Santuário</button>
            <button type="button" class="tool-btn" data-tool="prop-pillar">Pilar</button>
            <button type="button" class="tool-btn" data-tool="prop-pillar-broken">Pilar Queb.</button>
            <button type="button" class="tool-btn" data-tool="prop-boulder">Pedra</button>
            <button type="button" class="tool-btn" data-tool="prop-grass-tuft">Tufo Grama</button>
            <button type="button" class="tool-btn" data-tool="prop-erase">Apagar Prop</button>
          </div>
        </div>

        <div class="card">
          <h3>Heróis &amp; Inimigos</h3>
          <div class="ent-search-row">
            <input id="entSearchInp" type="search" class="ent-search-inp" placeholder="🔍 Filtrar nome, papel ou classe..." />
            <button id="entSearchClear" type="button" class="icon-btn" title="Limpar filtro">✕</button>
          </div>
          <div class="ent-filter-bar">
            <button type="button" class="ent-chip active" data-ent-filter="all">Todos</button>
            <button type="button" class="ent-chip" data-ent-filter="hero">Heróis</button>
            <button type="button" class="ent-chip" data-ent-filter="enemy">Inimigos</button>
            <button type="button" class="ent-chip" data-ent-filter="ground">Terrestres</button>
            <button type="button" class="ent-chip" data-ent-filter="flying">Voadores</button>
            <button type="button" class="ent-chip" data-ent-filter="boss">Boss/Elite</button>
          </div>
          <div id="entToolGrid" class="tool-grid">
            <button type="button" class="tool-btn" data-tool="spawn-h1" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="cavaleiro sagrado paladino guardiao espada luz h1">🛡 Cavaleiro</button>
            <button type="button" class="tool-btn" data-tool="spawn-h2" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="arqueiro real cacador druida arco fera vento h2">🏹 Arqueiro</button>
            <button type="button" class="tool-btn" data-tool="spawn-h3" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="sacerdotisa cleriga monge cura luz celeste h3">✚ Sacerdotisa</button>
            <button type="button" class="tool-btn" data-tool="spawn-h4" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="gatuno assassino corsario ladino adaga arpão puxe h4">🗡 Gatuno</button>
            <button type="button" class="tool-btn" data-tool="spawn-h5" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="mago arcanista alquimista cajado fogo barril h5">🔮 Mago</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-wind" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="harpia vento voador agil inimigo">H. Vento</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-claw" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="harpia garra voador fera inimigo">H. Garra</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-storm" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-boss="elite" data-spawn-keywords="harpia tempestade elite raio voador inimigo">H. Tempest.</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-queen" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-boss="boss" data-spawn-keywords="harpia rainha boss chefe voador inimigo">👑 H. Rainha</button>
            <button type="button" class="tool-btn" data-tool="spawn-stone-golem" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-keywords="golem pedra tanque def resistencia kb sismo terrestre inimigo">🪨 Golem Pedra</button>
            <button type="button" class="tool-btn" data-tool="spawn-cloud-mage" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="mago nuvens flutuante voador raio alcance inimigo">⚡ Mago Nuvens</button>
            <button type="button" class="tool-btn" data-tool="spawn-shield-warden" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-boss="elite" data-spawn-keywords="sentinela blindado escudo elite kb guarda terrestre inimigo">🛡 Sentinela</button>
            <button type="button" class="tool-btn" data-tool="spawn-erase" data-spawn-keep="1">Apagar Unid.</button>
          </div>
          <p id="entFilterEmpty" class="ent-filter-empty hidden">Nenhuma entidade encontrada para este filtro.</p>
          <div class="row">
            <div class="field">
              <label>Direção</label>
              <select id="spawnFacing" class="sel-inp"><option value="W">Oeste (←)</option><option value="E">Leste (→)</option><option value="N">Norte (↑)</option><option value="S">Sul (↓)</option></select>
            </div>
            <div class="field"><label>Nível</label><input id="spawnLvl" type="number" min="1" max="20" value="2" class="num-inp" /></div>
            <div class="field"><label>Salto</label><input id="spawnJump" type="number" min="1" max="6" value="2" class="num-inp" /></div>
            <label class="toggle-inline" style="margin-top:15px"><input id="spawnBoss" type="checkbox" />Boss</label>
          </div>
        </div>

        <div class="card">
          <h3>Unidades na Fase</h3>
          <div id="spawnsList" class="spawns-list"></div>
        </div>
      </div>
    </aside>

    <main id="canvasWrap" class="canvas-wrap">
      <canvas id="editorCanvas"></canvas>
      <div id="canvasModeBadge" class="canvas-badge">🖼 Modo Imagens</div>
      <div id="mobileCoordPill">—</div>
      <div id="editorToast" class="hidden"></div>
      <button id="viewToggleBtn" type="button" class="btn btn-sm" aria-label="Opções de visualização" aria-expanded="false" title="Visualização">👁</button>
      <div id="editorViewBar" class="view-bar">
        <label><input id="togWire" type="checkbox" checked /> Wireframe</label>
        <label><input id="togColors" type="checkbox" checked /> Cores</label>
        <label><input id="togSkirts" type="checkbox" checked /> 3D</label>
        <label><input id="togBg" type="checkbox" checked /> Fundo</label>
        <label><input id="togEnt" type="checkbox" checked /> Entidades</label>
        <label><input id="togHandles" type="checkbox" /> Alças</label>
        <label>Opac. <input id="gridOpacity" type="range" min="0.15" max="1" step="0.05" value="0.78" style="width:62px" /></label>
        <button id="resetCamBtn" type="button" class="btn btn-xs">Centralizar</button>
      </div>
      <div id="mobileToolbar" class="mobile-toolbar" role="toolbar" aria-label="Ferramentas rápidas">
        <button type="button" class="tool-btn mt-btn active" data-tool="tile-add" aria-label="Pincel / Adicionar tile" title="Pincel">＋</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-erase" aria-label="Borracha / Apagar tile" title="Borracha">✕</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-fill" aria-label="Balde / Preencher" title="Balde">🪣</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-select" aria-label="Selecionar tile" title="Selecionar">⌖</button>
        <button type="button" class="tool-btn mt-btn" data-tool="pan" aria-label="Mover câmera" title="Mover câmera">✋</button>
        <button type="button" class="tool-btn mt-btn" data-tool="elev-up" aria-label="Elevar tile (+1)" title="Subir Z">▲</button>
        <button type="button" class="tool-btn mt-btn" data-tool="elev-down" aria-label="Rebaixar tile (-1)" title="Descer Z">▼</button>
        <span class="mt-sep" aria-hidden="true"></span>
        <button type="button" class="chip-btn mt-size active" data-brush-size="1" aria-label="Pincel 1 por 1">1×</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="2" aria-label="Pincel 2 por 2">2×</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="3" aria-label="Pincel 3 por 3">3×</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="5" aria-label="Pincel 5 por 5">5×</button>
        <span class="mt-sep" aria-hidden="true"></span>
        <button id="mobileUndoBtn" type="button" class="btn mt-btn" aria-label="Desfazer" title="Desfazer">↶</button>
        <button id="mobileRedoBtn" type="button" class="btn mt-btn" aria-label="Refazer" title="Refazer">↷</button>
      </div>
    </main>

    <footer class="footer">
      <div class="val-pills">
        <span id="valTiles" class="val-pill">0 tiles</span>
        <span id="valFloors" class="val-pill">0 andares</span>
        <span id="valRing" class="val-pill">0 bordas</span>
        <span id="valHeroes" class="val-pill">0 heróis</span>
        <span id="valEnemies" class="val-pill">0 inimigos</span>
        <span id="valBarrels" class="val-pill">0 barris</span>
        <span id="valStatus" class="val-pill ok">✓ Mapa válido</span>
      </div>
      <div style="color:var(--muted);display:flex;gap:12px;white-space:nowrap">
        <span>B: Pincel • E: Borracha • G: Balde • [ ]: Brush</span>
        <span id="autosaveStatus" style="color:#a7f3d0">Rascunho pronto</span>
      </div>
    </footer>
  </div>
  `;
}
