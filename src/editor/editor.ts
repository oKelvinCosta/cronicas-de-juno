import type {
  Coord,
  Direction,
  PropType,
  SpriteId,
  StageDef,
  StageTheme,
  StageUnitSpawn,
} from '../core/types.ts';
import {
  cloneStage,
  createBlankStage,
  downloadStageJson,
  loadCustomStages,
  loadDraftStage,
  parseStageJson,
  saveDraftStage,
  serializeStageToTS,
  upsertCustomStage,
  validateStage,
} from '../core/customStages.ts';
import { STAGES } from '../data/stages.ts';
import { ensureStageImage, loadAssetBank, type AssetBank } from '../render/assets.ts';
import {
  type CameraState,
  getPaintedRect,
  paintedProject,
  paintedScreenToTile,
  paintedTileCorners,
} from '../render/iso.ts';

type EditorTab = 'images' | 'calibrate' | 'tiles' | 'terrain' | 'entities';

type PaintTool =
  | 'pan'
  | 'tile-select'
  | 'tile-add'
  | 'tile-erase'
  | 'tile-fill'
  | 'elev-up'
  | 'elev-down'
  | 'terr-stone' | 'terr-grass' | 'terr-sand' | 'terr-water'
  | 'bridge-wood' | 'bridge-stone' | 'stair' | 'blocked' | 'clear-meta'
  | 'prop-crate' | 'prop-barrel' | 'prop-barrel-explosive' | 'prop-shrine'
  | 'prop-pillar' | 'prop-pillar-broken' | 'prop-boulder' | 'prop-grass-tuft' | 'prop-erase'
  | 'spawn-h1' | 'spawn-h2' | 'spawn-h3'
  | 'spawn-harpy-wind' | 'spawn-harpy-claw' | 'spawn-harpy-storm' | 'spawn-harpy-queen'
  | 'spawn-erase';

type HandleId = 'origin' | 'x' | 'y' | 'z';
type BrushShape = 'square' | 'diamond';
type CalKey = 'originU' | 'originV' | 'vxU' | 'vxV' | 'vyU' | 'vyV' | 'dzV' | 'imageAspect';

const MAX_FLOOR_LIMIT = 15;

const BASE_FLOOR_COLORS: Array<[number, number, number]> = [
  [248, 206, 76],  // 0: Gold
  [76, 204, 250],  // 1: Cyan
  [108, 232, 134], // 2: Emerald
  [244, 152, 86],  // 3: Amber-Orange
  [224, 124, 240], // 4: Violet
  [248, 113, 133], // 5: Rose
  [129, 140, 248], // 6: Indigo
  [45, 212, 191],  // 7: Teal
];

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = ((h % 360) + 360) % 360 / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0, g = 0, b = 0;
  if (hp < 1) { r = c; g = x; }
  else if (hp < 2) { r = x; g = c; }
  else if (hp < 3) { g = c; b = x; }
  else if (hp < 4) { g = x; b = c; }
  else if (hp < 5) { r = x; b = c; }
  else { r = c; b = x; }
  const m = l - c / 2;
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

function getFloorColor(elev: number): [number, number, number] {
  if (elev >= 0 && elev < BASE_FLOOR_COLORS.length) return BASE_FLOOR_COLORS[elev];
  return hslToRgb(elev * 137.5, 0.78, 0.64);
}

function rgbCss(rgb: [number, number, number], a = 1): string {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
}

function el<T extends HTMLElement = HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

function syncNumInput(inp: HTMLInputElement, val: number, digits: number): void {
  if (document.activeElement === inp) return;
  inp.value = String(Number(val.toFixed(digits)));
}

function defaultBackdropForStage(stage: StageDef): void {
  if (!stage.paintedBackdrop) {
    stage.paintedBackdrop = {
      imageUrl: '',
      imageAspect: 16 / 9,
      originU: 0.5,
      originV: 0.25,
      vxU: 0.042,
      vxV: 0.028,
      vyU: -0.042,
      vyV: 0.028,
      dzV: -0.075,
      fitMode: 'contain',
      floorScale: 0.92,
      floorOffsetX: 0,
      floorOffsetY: 0,
      floorOpacity: 1,
      elevOffsets: {},
      tileHeightOffsets: {},
    };
  } else {
    stage.paintedBackdrop.elevOffsets = stage.paintedBackdrop.elevOffsets ?? {};
    stage.paintedBackdrop.tileHeightOffsets = stage.paintedBackdrop.tileHeightOffsets ?? {};
    stage.paintedBackdrop.fitMode = stage.paintedBackdrop.fitMode ?? 'cover';
    stage.paintedBackdrop.floorScale = stage.paintedBackdrop.floorScale ?? 1.0;
    stage.paintedBackdrop.floorOffsetX = stage.paintedBackdrop.floorOffsetX ?? 0;
    stage.paintedBackdrop.floorOffsetY = stage.paintedBackdrop.floorOffsetY ?? 0;
    stage.paintedBackdrop.floorOpacity = stage.paintedBackdrop.floorOpacity ?? 1.0;
  }
  if (!stage.skyBackgroundUrl) stage.skyBackgroundUrl = './assets/bg/sky-clouds-juno.jpg';
  if (!stage.blockedTiles) stage.blockedTiles = [];
  if (!stage.floorNames) stage.floorNames = {};
}

function readFileAsResizedDataUrl(file: File, maxDim = 1600, keepAlpha = true): Promise<{ dataUrl: string; aspect: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler arquivo.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Imagem inválida.'));
      img.onload = () => {
        const ratio = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * ratio));
        const h = Math.max(1, Math.round(img.naturalHeight * ratio));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const g = c.getContext('2d');
        if (!g) {
          resolve({ dataUrl: String(reader.result), aspect: img.naturalWidth / img.naturalHeight });
          return;
        }
        g.drawImage(img, 0, 0, w, h);
        const mime = keepAlpha || file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const dataUrl = mime === 'image/png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.88);
        resolve({ dataUrl, aspect: w / h });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

const CAL_SPECS: Array<{ key: CalKey; label: string; min: number; max: number; step: number; digits: number }> = [
  { key: 'originU', label: 'Origem U', min: -0.2, max: 1.2, step: 0.0005, digits: 4 },
  { key: 'originV', label: 'Origem V', min: -0.2, max: 1.2, step: 0.0005, digits: 4 },
  { key: 'vxU', label: 'Eixo X.u', min: 0.005, max: 0.16, step: 0.0002, digits: 4 },
  { key: 'vxV', label: 'Eixo X.v', min: -0.1, max: 0.1, step: 0.0002, digits: 4 },
  { key: 'vyU', label: 'Eixo Y.u', min: -0.16, max: 0.04, step: 0.0002, digits: 4 },
  { key: 'vyV', label: 'Eixo Y.v', min: -0.1, max: 0.1, step: 0.0002, digits: 4 },
  { key: 'dzV', label: 'Altura Z', min: -0.3, max: -0.005, step: 0.0005, digits: 4 },
  { key: 'imageAspect', label: 'Aspect', min: 0.4, max: 3.2, step: 0.001, digits: 3 },
];

const TAB_LABELS: Record<EditorTab, string> = {
  images: '🖼 Modo Imagens',
  calibrate: '📐 Modo Calibração 3D',
  tiles: '🧱 Modo Tiles & Layers',
  terrain: '⛰ Modo Terreno',
  entities: '⚔ Modo Entidades',
};

const DEFAULT_TOOL_BY_TAB: Partial<Record<EditorTab, PaintTool>> = {
  calibrate: 'tile-select',
  tiles: 'tile-add',
  terrain: 'terr-stone',
  entities: 'prop-crate',
};

async function runEditor(): Promise<void> {
  const canvas = el<HTMLCanvasElement>('editorCanvas');
  const ctx = canvas.getContext('2d')!;
  const bank: AssetBank = await loadAssetBank();

  let stage: StageDef = cloneStage(loadDraftStage() ?? STAGES[0]);
  defaultBackdropForStage(stage);

  let undoStack: string[] = [];
  let redoStack: string[] = [];
  let activeTab: EditorTab = 'images';
  let tool: PaintTool = 'tile-add';
  let activeFloor = 0;
  let brushSize = 1;
  let brushShape: BrushShape = 'square';
  let calStep = 0.001;
  let stairDir: Direction = 'N';
  let spawnFacing: Direction = 'W';
  let spawnLvl = 2;
  let spawnBoss = false;
  let selectedTile: Coord | null = null;
  let hoverTile: Coord | null = null;
  let lockToastAt = 0;
  let clipboardCal: string | null = null;
  let deleteArmedFloor: number | null = null;

  // Dynamic Floor Layers state
  const extraFloors = new Set<number>();
  const hiddenFloors = new Set<number>();
  const lockedFloors = new Set<number>();

  // View toggles
  const view = {
    wireframe: true,
    elevColors: true,
    skirts3D: true,
    showBg: true,
    showEntities: true,
    showHandles: false,
    ghostGrid: true,
    soloFloor: false,
    dimInactive: true,
    gridOpacity: 0.78,
    axisSpan: 4,
  };

  const cam: CameraState = {
    zoom: 1.0,
    panX: 0,
    panY: 0,
    rotation: 0,
    tileW: 64,
    tileH: 32,
    elevH: 20,
  };

  let dpr = 1;
  let viewW = 900;
  let viewH = 600;
  let toastTimer: number | null = null;

  function toast(msg: string, isErr = false): void {
    const t = el('editorToast');
    t.textContent = msg;
    t.classList.toggle('err', isErr);
    t.classList.remove('hidden');
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => t.classList.add('hidden'), 2600);
  }

  function warnLocked(floor: number): void {
    const now = performance.now();
    if (now - lockToastAt < 900) return;
    lockToastAt = now;
    toast(`Andar ${floor} está travado 🔒`, true);
  }

  function resize(): void {
    const wrap = el('canvasWrap');
    dpr = Math.min(2, window.devicePixelRatio || 1);
    viewW = wrap.clientWidth || 800;
    viewH = wrap.clientHeight || 600;
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function pushUndo(): void {
    undoStack.push(JSON.stringify(stage));
    if (undoStack.length > 50) undoStack.shift();
    redoStack = [];
  }

  function autoSave(): void {
    const res = saveDraftStage(stage);
    el('autosaveStatus').textContent = res.ok ? 'Rascunho salvo' : '⚠ Exporte JSON (imagem grande)';
  }

  async function refreshStageImages(): Promise<void> {
    if (stage.skyBackgroundUrl) await ensureStageImage(bank, stage.skyBackgroundUrl).catch(() => null);
    if (stage.paintedBackdrop?.imageUrl) await ensureStageImage(bank, stage.paintedBackdrop.imageUrl).catch(() => null);
  }

  function populateStagePicker(): void {
    const sel = el<HTMLSelectElement>('stagePicker');
    sel.innerHTML = '';
    const addOpt = (value: string, label: string) => {
      const o = document.createElement('option');
      o.value = value;
      o.textContent = label;
      sel.appendChild(o);
    };
    addOpt('draft', '📝 Rascunho Atual');
    STAGES.forEach((s, i) => addOpt(`builtin:${i}`, `Fase ${s.number}: ${s.name}`));
    loadCustomStages().forEach((s) => addOpt(`custom:${s.id}`, `★ ${s.name}`));
  }

  function getElev(x: number, y: number): number {
    if (x < 0 || y < 0 || x >= stage.gridSize || y >= stage.gridSize) return -1;
    return stage.elevMap[y]?.[x] ?? -1;
  }

  function setTileElev(x: number, y: number, elev: number): void {
    if (x < 0 || y < 0 || x >= stage.gridSize || y >= stage.gridSize) return;
    stage.elevMap[y][x] = Math.max(-1, Math.min(MAX_FLOOR_LIMIT, elev));
  }

  function getFloorCounts(): Map<number, number> {
    const map = new Map<number, number>();
    for (let y = 0; y < stage.gridSize; y++) {
      for (let x = 0; x < stage.gridSize; x++) {
        const e = getElev(x, y);
        if (e >= 0) map.set(e, (map.get(e) ?? 0) + 1);
      }
    }
    return map;
  }

  function getFloorList(): number[] {
    const set = new Set<number>([0]);
    for (let y = 0; y < stage.gridSize; y++) {
      for (let x = 0; x < stage.gridSize; x++) {
        const e = getElev(x, y);
        if (e >= 0) set.add(e);
      }
    }
    extraFloors.forEach((f) => set.add(f));
    Object.keys(stage.paintedBackdrop?.elevOffsets ?? {}).forEach((k) => {
      const n = Number(k);
      if (Number.isInteger(n) && n >= 0 && n <= MAX_FLOOR_LIMIT) set.add(n);
    });
    return Array.from(set).sort((a, b) => a - b);
  }

  function isFloorVisible(elev: number): boolean {
    if (view.soloFloor) return elev === activeFloor;
    return !hiddenFloors.has(elev);
  }

  function getFloorLabel(elev: number): string {
    return stage.floorNames?.[elev]?.trim() || `Andar ${elev}`;
  }

  function getBrushCells(cx: number, cy: number): Coord[] {
    const size = stage.gridSize;
    const out: Coord[] = [];
    if (brushSize === 1) {
      if (cx >= 0 && cy >= 0 && cx < size && cy < size) out.push({ x: cx, y: cy });
      return out;
    }
    if (brushSize === 2) {
      for (let dy = 0; dy <= 1; dy++) {
        for (let dx = 0; dx <= 1; dx++) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx >= 0 && ny >= 0 && nx < size && ny < size) out.push({ x: nx, y: ny });
        }
      }
      return out;
    }
    const r = Math.floor(brushSize / 2);
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (brushShape === 'diamond' && Math.abs(dx) + Math.abs(dy) > r) continue;
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx >= 0 && ny >= 0 && nx < size && ny < size) out.push({ x: nx, y: ny });
      }
    }
    return out;
  }

  function pickEditorTile(px: number, py: number): Coord | null {
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const getVisibleElev = (x: number, y: number): number => {
      const e = getElev(x, y);
      if (e < 0 || !isFloorVisible(e)) return -1;
      return e;
    };

    if (activeTab === 'tiles' && view.soloFloor) {
      return (
        paintedScreenToTile(px, py, stage.gridSize, cfg, rect, getVisibleElev) ??
        paintedScreenToTile(px, py, stage.gridSize, cfg, rect, () => activeFloor)
      );
    }

    const hitVisible = paintedScreenToTile(px, py, stage.gridSize, cfg, rect, getVisibleElev);
    if (hitVisible) return hitVisible;
    if (activeTab === 'tiles' || activeTab === 'terrain' || view.ghostGrid) {
      const planeZ = activeTab === 'tiles' ? activeFloor : 0;
      return paintedScreenToTile(px, py, stage.gridSize, cfg, rect, () => planeZ);
    }
    return null;
  }

  // ── BUILD DYNAMIC CALIBRATION NUMERIC CONTROLS ───────────────────────
  function buildCalControls(): void {
    const container = el('calControlsContainer');
    container.innerHTML = '';
    for (const spec of CAL_SPECS) {
      const row = document.createElement('div');
      row.className = 'cal-row';
      row.innerHTML = `
        <span class="cal-lbl">${spec.label}</span>
        <input id="calR_${spec.key}" type="range" min="${spec.min}" max="${spec.max}" step="${spec.step}" />
        <input id="calN_${spec.key}" type="number" min="${spec.min - 0.5}" max="${spec.max + 0.5}" step="${spec.step}" class="num-inp" />
        <div class="nudge-pair">
          <button type="button" class="nudge-btn" data-dir="-1">−</button>
          <button type="button" class="nudge-btn" data-dir="1">+</button>
        </div>
      `;
      const rangeInp = row.querySelector(`#calR_${spec.key}`) as HTMLInputElement;
      const numInp = row.querySelector(`#calN_${spec.key}`) as HTMLInputElement;

      const applyVal = (v: number) => {
        if (!Number.isFinite(v)) return;
        const clamped = spec.key === 'imageAspect' ? Math.max(0.2, Math.min(5, v)) : v;
        stage.paintedBackdrop![spec.key] = clamped;
        rangeInp.value = String(Math.max(spec.min, Math.min(spec.max, clamped)));
        syncNumInput(numInp, clamped, spec.digits);
        updateScaleReadout();
        autoSave();
      };

      rangeInp.oninput = () => applyVal(Number(rangeInp.value));
      numInp.oninput = () => {
        const v = Number(numInp.value);
        if (Number.isFinite(v)) applyVal(v);
      };
      row.querySelectorAll<HTMLButtonElement>('.nudge-btn').forEach((btn) => {
        btn.onclick = () => {
          pushUndo();
          const dir = Number(btn.dataset.dir);
          applyVal(stage.paintedBackdrop![spec.key] + dir * calStep);
          syncCalControls();
        };
      });
      container.appendChild(row);
    }
  }

  function syncCalControls(): void {
    const cfg = stage.paintedBackdrop!;
    for (const spec of CAL_SPECS) {
      const r = document.getElementById(`calR_${spec.key}`) as HTMLInputElement | null;
      const n = document.getElementById(`calN_${spec.key}`) as HTMLInputElement | null;
      if (r) r.value = String(Math.max(spec.min, Math.min(spec.max, cfg[spec.key])));
      if (n) syncNumInput(n, cfg[spec.key], spec.digits);
    }
    updateScaleReadout();
  }

  function updateScaleReadout(): void {
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const p = paintedProject(0, 0, 0, cfg, rect, false);
    el('roTileW').textContent = `${p.tw.toFixed(1)}px`;
    el('roTileH').textContent = `${p.th.toFixed(1)}px`;
    el('roElevH').textContent = `${p.eh.toFixed(1)}px`;
    el('roRatio').textContent = p.th > 0.1 ? (p.tw / p.th).toFixed(2) : '—';
  }

  function renderElevOffsetsList(): void {
    const box = el('elevOffsetsContainer');
    box.innerHTML = '';
    const cfg = stage.paintedBackdrop!;
    cfg.elevOffsets = cfg.elevOffsets ?? {};
    const floors = getFloorList();
    for (const lv of floors) {
      const rgb = getFloorColor(lv);
      const val = cfg.elevOffsets[lv] ?? 0;
      const row = document.createElement('div');
      row.className = 'elev-off-row';
      row.innerHTML = `
        <span class="elev-badge"><i class="swatch" style="background:${rgbCss(rgb)}"></i>Elev ${lv}</span>
        <input type="range" min="-0.25" max="0.25" step="0.001" value="${val}" />
        <input type="number" min="-0.5" max="0.5" step="0.001" value="${Number(val.toFixed(3))}" class="num-inp" />
      `;
      const [rng, num] = Array.from(row.querySelectorAll('input')) as [HTMLInputElement, HTMLInputElement];
      const setV = (v: number) => {
        if (!Number.isFinite(v)) return;
        if (Math.abs(v) < 0.0001) delete cfg.elevOffsets![lv];
        else cfg.elevOffsets![lv] = v;
        rng.value = String(Math.max(-0.25, Math.min(0.25, v)));
        syncNumInput(num, v, 3);
        if (lv === activeFloor) syncNumInput(el<HTMLInputElement>('activeLayerZNum'), v, 3);
        autoSave();
      };
      rng.oninput = () => setV(Number(rng.value));
      num.oninput = () => setV(Number(num.value));
      box.appendChild(row);
    }
  }

  // ── FLOOR LAYERS PANEL ──────────────────────────────────────────────
  function renderLayersPanel(): void {
    const list = el('layersList');
    list.innerHTML = '';
    const floors = getFloorList();
    if (!floors.includes(activeFloor)) activeFloor = floors[floors.length - 1] ?? 0;
    const counts = getFloorCounts();

    // Render top-to-bottom (highest floor at top, Photoshop style!)
    for (const lv of [...floors].reverse()) {
      const rgb = getFloorColor(lv);
      const count = counts.get(lv) ?? 0;
      const isActive = lv === activeFloor;
      const isHidden = hiddenFloors.has(lv);
      const isLocked = lockedFloors.has(lv);

      const item = document.createElement('div');
      item.className = `layer-item ${isActive ? 'active' : ''} ${isLocked ? 'locked' : ''} ${isHidden ? 'hidden-layer' : ''}`;
      item.innerHTML = `
        <div class="layer-color" style="background:${rgbCss(rgb)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${lv}</span>
            <input type="text" class="layer-name-inp" value="${getFloorLabel(lv).replace(/"/g, '&quot;')}" />
          </div>
          <span class="layer-sub">${count} tile${count === 1 ? '' : 's'}${isLocked ? ' • travado' : ''}${isHidden ? ' • oculto' : ''}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn eye-btn ${isHidden ? 'off' : 'on'}" title="${isHidden ? 'Mostrar andar' : 'Ocultar andar'}">${isHidden ? '🚫' : '👁'}</button>
          <button type="button" class="icon-btn lock-btn ${isLocked ? 'on' : ''}" title="${isLocked ? 'Destravar andar' : 'Travar andar'}">${isLocked ? '🔒' : '🔓'}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir andar">${deleteArmedFloor === lv ? '?' : '🗑'}</button>
        </div>
      `;

      const nameInp = item.querySelector('.layer-name-inp') as HTMLInputElement;
      nameInp.onclick = (e) => e.stopPropagation();
      nameInp.oninput = () => {
        stage.floorNames = stage.floorNames ?? {};
        stage.floorNames[lv] = nameInp.value;
        if (lv === activeFloor) el('activeLayerTitle').textContent = `${getFloorLabel(lv)} (Z${lv}) ativo`;
        autoSave();
      };

      (item.querySelector('.eye-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        if (hiddenFloors.has(lv)) hiddenFloors.delete(lv);
        else hiddenFloors.add(lv);
        renderLayersPanel();
      };

      (item.querySelector('.lock-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        if (lockedFloors.has(lv)) lockedFloors.delete(lv);
        else lockedFloors.add(lv);
        renderLayersPanel();
      };

      (item.querySelector('.del-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        if (floors.length <= 1) {
          toast('Mantenha pelo menos 1 andar.', true);
          return;
        }
        if (lockedFloors.has(lv)) {
          warnLocked(lv);
          return;
        }
        if (deleteArmedFloor !== lv) {
          deleteArmedFloor = lv;
          renderLayersPanel();
          toast(`Clique novamente para excluir Andar ${lv} (tiles viram abismo).`);
          window.setTimeout(() => {
            if (deleteArmedFloor === lv) {
              deleteArmedFloor = null;
              renderLayersPanel();
            }
          }, 3000);
          return;
        }
        deleteArmedFloor = null;
        pushUndo();
        for (let y = 0; y < stage.gridSize; y++) {
          for (let x = 0; x < stage.gridSize; x++) {
            if (stage.elevMap[y][x] === lv) {
              stage.elevMap[y][x] = -1;
              delete stage.props[`${x},${y}`];
            }
          }
        }
        stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => getElev(b.x, b.y) >= 0);
        extraFloors.delete(lv);
        hiddenFloors.delete(lv);
        lockedFloors.delete(lv);
        delete stage.paintedBackdrop?.elevOffsets?.[lv];
        delete stage.floorNames?.[lv];
        const remaining = getFloorList();
        activeFloor = remaining.includes(lv - 1) ? lv - 1 : remaining[0] ?? 0;
        renderLayersPanel();
        renderElevOffsetsList();
        updateValidationBar();
        autoSave();
        toast(`Andar ${lv} removido.`);
      };

      item.onclick = () => {
        activeFloor = lv;
        renderLayersPanel();
      };

      list.appendChild(item);
    }

    el('activeLayerTitle').textContent = `${getFloorLabel(activeFloor)} (Z${activeFloor}) ativo`;
    const activeZ = stage.paintedBackdrop?.elevOffsets?.[activeFloor] ?? 0;
    syncNumInput(el<HTMLInputElement>('activeLayerZNum'), activeZ, 3);
    el('valFloors').textContent = `${floors.length} andar${floors.length === 1 ? '' : 'es'}`;
  }

  function syncFormsFromStage(): void {
    defaultBackdropForStage(stage);
    const cfg = stage.paintedBackdrop!;

    el<HTMLInputElement>('metaName').value = stage.name;
    el<HTMLInputElement>('metaSub').value = stage.subtitle;
    el<HTMLInputElement>('metaId').value = stage.id;
    el<HTMLSelectElement>('metaTheme').value = stage.theme;
    el<HTMLInputElement>('metaTurnLimit').value = String(stage.turnLimit);
    el<HTMLInputElement>('gridSizeInput').value = String(stage.gridSize);

    // Layer 1 & 2 images
    el<HTMLImageElement>('bgThumb').src = stage.skyBackgroundUrl || '';
    el<HTMLInputElement>('bgUrlInp').value = stage.skyBackgroundUrl?.startsWith('data:') ? '(upload local)' : (stage.skyBackgroundUrl ?? '');
    el<HTMLImageElement>('floorThumb').src = cfg.imageUrl || '';
    el<HTMLInputElement>('floorUrlInp').value = cfg.imageUrl?.startsWith('data:') ? '(upload local)' : (cfg.imageUrl ?? '');

    el<HTMLSelectElement>('floorFit').value = cfg.fitMode ?? 'cover';
    const scale = cfg.floorScale ?? 1;
    const offX = cfg.floorOffsetX ?? 0;
    const offY = cfg.floorOffsetY ?? 0;
    const op = cfg.floorOpacity ?? 1;
    el<HTMLInputElement>('floorScale').value = String(Math.max(0.2, Math.min(2.2, scale)));
    syncNumInput(el<HTMLInputElement>('floorScaleNum'), scale * 100, 1);
    el<HTMLInputElement>('floorOffX').value = String(Math.max(-0.5, Math.min(0.5, offX)));
    syncNumInput(el<HTMLInputElement>('floorOffXNum'), offX, 3);
    el<HTMLInputElement>('floorOffY').value = String(Math.max(-0.5, Math.min(0.5, offY)));
    syncNumInput(el<HTMLInputElement>('floorOffYNum'), offY, 3);
    el<HTMLInputElement>('floorOpacity').value = String(op);
    syncNumInput(el<HTMLInputElement>('floorOpacityNum'), op * 100, 0);

    document.querySelectorAll<HTMLButtonElement>('[data-grid-preset]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.gridPreset) === stage.gridSize);
    });

    syncCalControls();
    renderLayersPanel();
    renderElevOffsetsList();
    syncSelectedTilePanel();
    syncSpawnsList();
    updateValidationBar();
  }

  function syncSelectedTilePanel(): void {
    const cfg = stage.paintedBackdrop!;
    const calBox = el('calSelectedTileBox');
    const inspBody = el('tileInspBody');

    if (!selectedTile || selectedTile.x >= stage.gridSize || selectedTile.y >= stage.gridSize) {
      el('calSelTileTitle').textContent = 'Nenhum tile selecionado';
      el<HTMLInputElement>('calSelTileOff').disabled = true;
      el<HTMLInputElement>('calSelTileOffNum').disabled = true;
      el<HTMLButtonElement>('calSelTileReset').disabled = true;
      calBox.classList.remove('highlight');

      el('tileInspTitle').textContent = 'Clique com "⌖ Selecionar" no mapa';
      inspBody.classList.add('hidden');
      return;
    }

    const { x, y } = selectedTile;
    const e = getElev(x, y);
    const k = `${x},${y}`;
    const v = cfg.tileHeightOffsets?.[k] ?? 0;
    const label = `Tile (${x}, ${y}) • ${e < 0 ? 'Abismo' : `Andar ${e}`}`;

    el('calSelTileTitle').textContent = label;
    const rng = el<HTMLInputElement>('calSelTileOff');
    const num = el<HTMLInputElement>('calSelTileOffNum');
    rng.disabled = e < 0;
    num.disabled = e < 0;
    rng.value = String(Math.max(-0.3, Math.min(0.3, v)));
    syncNumInput(num, v, 3);
    el<HTMLButtonElement>('calSelTileReset').disabled = false;
    calBox.classList.add('highlight');

    el('tileInspTitle').textContent = label;
    inspBody.classList.remove('hidden');
    el<HTMLInputElement>('inspOffRange').disabled = e < 0;
    el<HTMLInputElement>('inspOffNum').disabled = e < 0;
    el<HTMLInputElement>('inspOffRange').value = String(Math.max(-0.3, Math.min(0.3, v)));
    syncNumInput(el<HTMLInputElement>('inspOffNum'), v, 3);
    el<HTMLInputElement>('inspBlocked').checked = Boolean(stage.blockedTiles?.some((b) => b.x === x && b.y === y));
    el<HTMLInputElement>('inspBlocked').disabled = e < 0;
  }

  function syncSpawnsList(): void {
    const box = el('spawnsList');
    box.innerHTML = '';
    for (const s of stage.spawns) {
      const row = document.createElement('div');
      row.className = `spawn-row ${s.team}`;
      row.innerHTML = `
        <img src="./assets/portraits/${s.sprite}.png" alt="${s.name}" />
        <div class="sr-meta">
          <strong>${s.name}${s.isBoss ? ' 👑' : ''}</strong>
          <span>(${s.x}, ${s.y}) • Andar ${getElev(s.x, s.y)} • ${s.facing}</span>
        </div>
        <button type="button" class="sr-del" title="Remover">✕</button>
      `;
      row.onclick = () => {
        selectedTile = { x: s.x, y: s.y };
        syncSelectedTilePanel();
      };
      (row.querySelector('.sr-del') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        pushUndo();
        stage.spawns = stage.spawns.filter((u) => u.id !== s.id);
        syncSpawnsList();
        updateValidationBar();
        autoSave();
      };
      box.appendChild(row);
    }
  }

  function updateValidationBar(): void {
    const rep = validateStage(stage);
    el('valTiles').textContent = `${rep.walkableTiles} tiles`;
    el('valFloors').textContent = `${getFloorList().length} andares`;
    el('valRing').textContent = `${rep.ringoutEdgeTiles} bordas`;
    el('valHeroes').textContent = `${rep.heroCount} heróis`;
    el('valEnemies').textContent = `${rep.enemyCount} inimigos`;
    el('valBarrels').textContent = `${rep.barrelCount} ${rep.barrelCount === 1 ? 'barril' : 'barris'}`;

    const msgBox = el('valStatus');
    const msgs = [...rep.errors.map((e) => `⛔ ${e}`), ...rep.warnings.map((w) => `⚠ ${w}`)];
    if (msgs.length === 0) {
      msgBox.className = 'val-pill ok';
      msgBox.textContent = '✓ Mapa válido';
      msgBox.title = 'Sem erros ou avisos.';
    } else {
      msgBox.className = rep.errors.length > 0 ? 'val-pill err' : 'val-pill warn';
      msgBox.textContent = `${rep.errors.length > 0 ? '⛔' : '⚠'} ${msgs.length} aviso(s)`;
      msgBox.title = msgs.join('\n');
    }
  }

  function getHandlePositions(): Record<HandleId, Coord> {
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const span = view.axisSpan;
    const o = paintedProject(0, 0, 0, cfg, rect, false);
    const hx = paintedProject(span, 0, 0, cfg, rect, false);
    const hy = paintedProject(0, span, 0, cfg, rect, false);
    const hz = paintedProject(0, 0, 1, cfg, rect, false);
    return {
      origin: { x: o.sx, y: o.sy },
      x: { x: hx.sx, y: hx.sy },
      y: { x: hy.sx, y: hy.sy },
      z: { x: hz.sx, y: hz.sy },
    };
  }

  // ── PAINTING / BRUSH / FLOOD FILL ───────────────────────────────────
  function applySingleCell(x: number, y: number): boolean {
    const k = `${x},${y}`;
    const cur = getElev(x, y);

    if (tool === 'tile-add') {
      if (lockedFloors.has(activeFloor)) { warnLocked(activeFloor); return false; }
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      if (cur === activeFloor) return false;
      setTileElev(x, y, activeFloor);
      return true;
    }

    if (tool === 'tile-erase') {
      if (cur < 0) return false;
      if (lockedFloors.has(cur)) { warnLocked(cur); return false; }
      if (view.soloFloor && cur !== activeFloor) return false;
      setTileElev(x, y, -1);
      delete stage.props[k];
      stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
      return true;
    }

    if (tool === 'elev-up') {
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      const next = cur < 0 ? activeFloor : Math.min(MAX_FLOOR_LIMIT, cur + 1);
      if (lockedFloors.has(next)) { warnLocked(next); return false; }
      if (next === cur) return false;
      const existed = getFloorList().includes(next);
      setTileElev(x, y, next);
      if (!existed) {
        extraFloors.add(next);
        toast(`Andar ${next} criado!`);
      }
      return true;
    }

    if (tool === 'elev-down') {
      if (cur <= 0) return false;
      if (lockedFloors.has(cur)) { warnLocked(cur); return false; }
      const next = cur - 1;
      if (lockedFloors.has(next)) { warnLocked(next); return false; }
      setTileElev(x, y, next);
      return true;
    }

    // Terrain tools respect locked floors!
    if (tool === 'terr-stone' || tool === 'terr-grass' || tool === 'terr-sand' || tool === 'terr-water') {
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      if (cur < 0) {
        if (lockedFloors.has(activeFloor)) { warnLocked(activeFloor); return false; }
        setTileElev(x, y, activeFloor);
      }
      stage.waterTiles = stage.waterTiles.filter((t) => t.x !== x || t.y !== y);
      stage.stoneTiles = (stage.stoneTiles ?? []).filter((t) => t.x !== x || t.y !== y);
      stage.grassTiles = (stage.grassTiles ?? []).filter((t) => t.x !== x || t.y !== y);
      stage.sandTiles = (stage.sandTiles ?? []).filter((t) => t.x !== x || t.y !== y);
      stage.bridges = stage.bridges.filter((t) => t.x !== x || t.y !== y);
      if (tool === 'terr-water') stage.waterTiles.push({ x, y });
      if (tool === 'terr-stone') stage.stoneTiles!.push({ x, y });
      if (tool === 'terr-grass') stage.grassTiles!.push({ x, y });
      if (tool === 'terr-sand') stage.sandTiles!.push({ x, y });
      return true;
    }

    if (tool === 'bridge-wood' || tool === 'bridge-stone') {
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      if (cur < 0) {
        if (lockedFloors.has(activeFloor)) { warnLocked(activeFloor); return false; }
        setTileElev(x, y, activeFloor);
      }
      stage.bridges = stage.bridges.filter((b) => b.x !== x || b.y !== y);
      stage.bridges.push({ x, y, axis: 'y', style: tool === 'bridge-wood' ? 'wood' : 'stone' });
      return true;
    }

    if (tool === 'stair') {
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      if (cur < 0) setTileElev(x, y, activeFloor);
      stage.stairs = stage.stairs.filter((s) => s.x !== x || s.y !== y);
      stage.stairs.push({ x, y, dir: stairDir });
      return true;
    }

    if (tool === 'blocked') {
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      if (cur < 0) setTileElev(x, y, activeFloor);
      if (!(stage.blockedTiles ?? []).some((b) => b.x === x && b.y === y)) {
        stage.blockedTiles = [...(stage.blockedTiles ?? []), { x, y }];
      }
      return true;
    }

    if (tool === 'clear-meta') {
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
      stage.stairs = stage.stairs.filter((s) => s.x !== x || s.y !== y);
      stage.bridges = stage.bridges.filter((b) => b.x !== x || b.y !== y);
      stage.waterTiles = stage.waterTiles.filter((w) => w.x !== x || w.y !== y);
      return true;
    }

    if (tool.startsWith('prop-')) {
      if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return false; }
      if (tool === 'prop-erase') delete stage.props[k];
      else {
        if (cur < 0) setTileElev(x, y, activeFloor);
        stage.props[k] = tool.replace('prop-', '') as PropType;
      }
      return true;
    }

    if (tool === 'spawn-erase') {
      stage.spawns = stage.spawns.filter((s) => s.x !== x || s.y !== y);
      syncSpawnsList();
      return true;
    }

    if (tool.startsWith('spawn-')) {
      if (cur < 0) setTileElev(x, y, activeFloor);
      placeSpawn(tool, x, y);
      syncSpawnsList();
      return true;
    }

    return false;
  }

  function applyFloodFill(sx: number, sy: number): void {
    if (lockedFloors.has(activeFloor)) { warnLocked(activeFloor); return; }
    const target = getElev(sx, sy);
    if (target >= 0 && lockedFloors.has(target)) { warnLocked(target); return; }
    if (target === activeFloor) return;
    const size = stage.gridSize;
    const q: Coord[] = [{ x: sx, y: sy }];
    const seen = new Set<string>([`${sx},${sy}`]);
    let changed = 0;
    while (q.length > 0) {
      const cur = q.shift()!;
      setTileElev(cur.x, cur.y, activeFloor);
      changed++;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
        const nk = `${nx},${ny}`;
        if (seen.has(nk)) continue;
        if (getElev(nx, ny) === target) {
          seen.add(nk);
          q.push({ x: nx, y: ny });
        }
      }
    }
    if (changed > 0) {
      toast(`${changed} tile(s) preenchidos no Andar ${activeFloor}.`);
    }
  }

  function applyToolAt(cx: number, cy: number): void {
    if (tool === 'tile-select') {
      selectedTile = { x: cx, y: cy };
      syncSelectedTilePanel();
      return;
    }
    if (tool === 'tile-fill') {
      applyFloodFill(cx, cy);
      renderLayersPanel();
      renderElevOffsetsList();
      updateValidationBar();
      autoSave();
      return;
    }
    const usesBrush =
      tool === 'tile-add' ||
      tool === 'tile-erase' ||
      tool === 'elev-up' ||
      tool === 'elev-down' ||
      tool.startsWith('terr-') ||
      tool.startsWith('bridge-') ||
      tool === 'blocked' ||
      tool === 'clear-meta';

    const cells = usesBrush ? getBrushCells(cx, cy) : [{ x: cx, y: cy }];
    let changed = false;
    for (const c of cells) {
      if (applySingleCell(c.x, c.y)) changed = true;
    }
    if (changed) {
      renderLayersPanel();
      renderElevOffsetsList();
      syncSelectedTilePanel();
      updateValidationBar();
      const hv = getElev(cx, cy);
      el('cursorCoord').textContent = `(${cx}, ${cy}) • ${hv < 0 ? 'Abismo' : `Z${hv}`}`;
      autoSave();
    }
  }

  function placeSpawn(toolId: string, x: number, y: number): void {
    const heroDefs: Record<string, StageUnitSpawn> = {
      'spawn-h1': {
        id: 'h1', name: 'Cavaleiro Sagrado', lvl: 1, team: 'hero', role: 'Guardião • Luz',
        emblem: '🛡', emblemBg: '#0369a1', sprite: 'knight', x, y, facing: spawnFacing,
        maxHp: 145, maxPa: 3, maxPm: 4, spd: 13, jump: 1, flying: false,
        skills: ['estocada', 'impacto', 'investida_solar', 'bastiao'], passiveId: 'baluarte_juno',
      },
      'spawn-h2': {
        id: 'h2', name: 'Arqueiro Real', lvl: 1, team: 'hero', role: 'Atirador • Vento',
        emblem: '🏹', emblemBg: '#15803d', sprite: 'archer', x, y, facing: spawnFacing,
        maxHp: 105, maxPa: 3, maxPm: 4, spd: 16, jump: 1, flying: false,
        skills: ['flecha_alta', 'tiro_repulsor', 'chuva_flechas', 'salto_acrobatico'], passiveId: 'olho_altitude',
      },
      'spawn-h3': {
        id: 'h3', name: 'Sacerdotisa', lvl: 1, team: 'hero', role: 'Celeste • Luz',
        emblem: '✚', emblemBg: '#a16207', sprite: 'priestess', x, y, facing: spawnFacing,
        maxHp: 100, maxPa: 3, maxPm: 4, spd: 14, jump: 1, flying: false,
        skills: ['onda_solar', 'luz_curativa', 'julgamento_juno', 'bencao_celeste'], passiveId: 'aura_celestial',
      },
    };
    if (heroDefs[toolId]) {
      stage.spawns = stage.spawns.filter((s) => s.id !== heroDefs[toolId].id && !(s.x === x && s.y === y));
      stage.spawns.push(heroDefs[toolId]);
      return;
    }

    const enemyMap: Record<string, { name: string; sprite: SpriteId; role: string; hp: number; bg: string; spd: number; skills: string[]; boss?: boolean }> = {
      'spawn-harpy-wind': { name: 'Harpia Vento', sprite: 'harpy-wind', role: 'Voador • Vento', hp: 82, bg: '#7e22ce', spd: 12, skills: ['garras', 'rajada_vento'] },
      'spawn-harpy-claw': { name: 'Harpia Garra', sprite: 'harpy-claw', role: 'Voador • Fera', hp: 88, bg: '#9a3412', spd: 15, skills: ['garras', 'rajada_vento'] },
      'spawn-harpy-storm': { name: 'Harpia Tempestade', sprite: 'harpy-storm', role: 'Elite • Raio', hp: 112, bg: '#1d4ed8', spd: 16, skills: ['raio_borrasca', 'garras'] },
      'spawn-harpy-queen': { name: 'Harpia Rainha', sprite: 'harpy-queen', role: 'Mini-Boss • Voador', hp: 138, bg: '#991b1b', spd: 10, skills: ['rajada_real', 'garras'], boss: true },
    };
    const e = enemyMap[toolId];
    if (!e) return;
    stage.spawns = stage.spawns.filter((s) => !(s.x === x && s.y === y));
    let n = 1;
    while (stage.spawns.some((s) => s.id === `e${n}`)) n++;
    stage.spawns.push({
      id: `e${n}`,
      name: e.name,
      lvl: spawnLvl,
      team: 'enemy',
      role: e.role,
      emblem: spawnBoss || e.boss ? '👑' : '🪶',
      emblemBg: e.bg,
      sprite: e.sprite,
      x,
      y,
      facing: spawnFacing,
      maxHp: e.hp,
      maxPa: 2,
      maxPm: 3,
      spd: e.spd,
      jump: 2,
      flying: true,
      isBoss: spawnBoss || e.boss,
      skills: [...e.skills],
    });
  }

  function resizeGrid(nextSize: number): void {
    const size = Math.max(4, Math.min(24, Math.floor(nextSize)));
    if (size === stage.gridSize) return;
    pushUndo();
    const nextMap: number[][] = [];
    for (let y = 0; y < size; y++) {
      const row: number[] = [];
      for (let x = 0; x < size; x++) row.push(stage.elevMap[y]?.[x] ?? -1);
      nextMap.push(row);
    }
    const inBounds = (c: Coord) => c.x >= 0 && c.y >= 0 && c.x < size && c.y < size;
    stage.gridSize = size;
    stage.elevMap = nextMap;
    stage.waterTiles = stage.waterTiles.filter(inBounds);
    stage.stoneTiles = (stage.stoneTiles ?? []).filter(inBounds);
    stage.grassTiles = (stage.grassTiles ?? []).filter(inBounds);
    stage.sandTiles = (stage.sandTiles ?? []).filter(inBounds);
    stage.stairs = stage.stairs.filter(inBounds);
    stage.bridges = stage.bridges.filter(inBounds);
    stage.walls = stage.walls.filter(inBounds);
    stage.vines = stage.vines.filter(inBounds);
    stage.waterfallEdges = stage.waterfallEdges.filter(inBounds);
    stage.blockedTiles = (stage.blockedTiles ?? []).filter(inBounds);
    stage.spawns = stage.spawns.filter((s) => inBounds(s));

    const nextProps: Record<string, PropType> = {};
    for (const [k, v] of Object.entries(stage.props)) {
      const [px, py] = k.split(',').map(Number);
      if (px >= 0 && py >= 0 && px < size && py < size) nextProps[k] = v;
    }
    stage.props = nextProps;

    if (stage.paintedBackdrop?.tileHeightOffsets) {
      const nextOff: Record<string, number> = {};
      for (const [k, v] of Object.entries(stage.paintedBackdrop.tileHeightOffsets)) {
        const [px, py] = k.split(',').map(Number);
        if (px >= 0 && py >= 0 && px < size && py < size) nextOff[k] = v;
      }
      stage.paintedBackdrop.tileHeightOffsets = nextOff;
    }

    syncFormsFromStage();
    autoSave();
    toast(`Malha redimensionada para ${size}×${size}.`);
  }

  // ── RENDER LOOP ──────────────────────────────────────────────────────
  function render(): void {
    const cfg = stage.paintedBackdrop!;
    ctx.clearRect(0, 0, viewW, viewH);

    // Checkerboard base (makes PNG transparency crystal clear!)
    const sz = 20;
    for (let y = 0; y < viewH; y += sz) {
      for (let x = 0; x < viewW; x += sz) {
        ctx.fillStyle = ((x / sz) + (y / sz)) % 2 === 0 ? '#182132' : '#202b40';
        ctx.fillRect(x, y, sz, sz);
      }
    }

    // Layer 1: Full-screen background
    if (view.showBg && stage.skyBackgroundUrl) {
      const bgImg = bank.stageBgs[stage.skyBackgroundUrl] ?? bank.bg;
      if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
        const sc = Math.max(viewW / bgImg.naturalWidth, viewH / bgImg.naturalHeight) * 1.06;
        const dw = bgImg.naturalWidth * sc;
        const dh = bgImg.naturalHeight * sc;
        ctx.drawImage(bgImg, (viewW - dw) / 2 + cam.panX * 0.08, (viewH - dh) / 2 + cam.panY * 0.06, dw, dh);
      }
    }

    // Layer 2: Floor / transparent PNG island
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const floorImg = cfg.imageUrl ? bank.stageBgs[cfg.imageUrl] : null;
    if (floorImg && floorImg.complete && floorImg.naturalWidth > 0) {
      ctx.save();
      ctx.globalAlpha = cfg.floorOpacity ?? 1;
      ctx.drawImage(floorImg, rect.x, rect.y, rect.w, rect.h);
      ctx.restore();
    }

    const size = stage.gridSize;
    const blockedSet = new Set((stage.blockedTiles ?? []).map((b) => `${b.x},${b.y}`));
    const waterSet = new Set(stage.waterTiles.map((w) => `${w.x},${w.y}`));
    const bridgeSet = new Set(stage.bridges.map((b) => `${b.x},${b.y}`));
    const stoneSet = new Set((stage.stoneTiles ?? []).map((t) => `${t.x},${t.y}`));
    const grassSet = new Set((stage.grassTiles ?? []).map((t) => `${t.x},${t.y}`));
    const sandSet = new Set((stage.sandTiles ?? []).map((t) => `${t.x},${t.y}`));

    // Ghost empty grid on activeFloor plane so user can paint new tiles anywhere!
    const showGhost = activeTab === 'tiles' && view.ghostGrid;
    const brushPreviewSet = new Set<string>();
    if (hoverTile && tool !== 'pan' && tool !== 'tile-select' && tool !== 'tile-fill' && !tool.startsWith('prop-') && !tool.startsWith('spawn-')) {
      for (const c of getBrushCells(hoverTile.x, hoverTile.y)) brushPreviewSet.add(`${c.x},${c.y}`);
    }

    if (showGhost) {
      ctx.save();
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const e = getElev(x, y);
          const k = `${x},${y}`;
          if (e >= 0 && isFloorVisible(e) && !view.soloFloor) continue;
          const q = paintedTileCorners(x, y, activeFloor, cfg, rect);
          ctx.beginPath();
          ctx.moveTo(q[0].x, q[0].y); ctx.lineTo(q[1].x, q[1].y); ctx.lineTo(q[2].x, q[2].y); ctx.lineTo(q[3].x, q[3].y);
          ctx.closePath();
          if (brushPreviewSet.has(k)) {
            ctx.fillStyle = rgbCss(getFloorColor(activeFloor), 0.28);
            ctx.fill();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          } else {
            ctx.strokeStyle = 'rgba(220, 232, 248, 0.22)';
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // Back-to-front tiles
    for (let sum = 0; sum <= (size - 1) * 2; sum++) {
      for (let x = 0; x < size; x++) {
        const y = sum - x;
        if (y < 0 || y >= size) continue;
        const elev = getElev(x, y);
        if (elev < 0 || !isFloorVisible(elev)) continue;
        const k = `${x},${y}`;

        const q = paintedTileCorners(x, y, elev, cfg, rect);
        const c = paintedProject(x, y, elev, cfg, rect);
        const rgb = getFloorColor(elev);
        const isLocked = lockedFloors.has(elev);
        const isDimmed = (activeTab === 'tiles' && view.dimInactive && elev !== activeFloor && !view.soloFloor);
        const opMult = isDimmed ? 0.34 : 1.0;

        // 3D side skirts
        if (view.skirts3D && elev > 0) {
          const sh = Math.min(24, 11 * cam.zoom);
          const drawSk = (a: Coord, b: Coord, col: string) => {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.lineTo(b.x, b.y + sh); ctx.lineTo(a.x, a.y + sh);
            ctx.closePath();
            ctx.fillStyle = col;
            ctx.fill();
          };
          drawSk(q[3], q[2], `rgba(${Math.round(rgb[0] * 0.6)}, ${Math.round(rgb[1] * 0.6)}, ${Math.round(rgb[2] * 0.6)}, ${0.38 * view.gridOpacity * opMult})`);
          drawSk(q[2], q[1], `rgba(${Math.round(rgb[0] * 0.35)}, ${Math.round(rgb[1] * 0.35)}, ${Math.round(rgb[2] * 0.35)}, ${0.46 * view.gridOpacity * opMult})`);
        }

        ctx.beginPath();
        ctx.moveTo(q[0].x, q[0].y); ctx.lineTo(q[1].x, q[1].y); ctx.lineTo(q[2].x, q[2].y); ctx.lineTo(q[3].x, q[3].y);
        ctx.closePath();

        if (view.elevColors) {
          let fillA = 0.30 * view.gridOpacity * opMult;
          let r = rgb[0], g = rgb[1], b = rgb[2];
          if (activeTab === 'terrain') {
            if (stoneSet.has(k)) { r = 203; g = 213; b = 225; fillA = 0.42 * view.gridOpacity; }
            if (grassSet.has(k)) { r = 132; g = 204; b = 22; fillA = 0.42 * view.gridOpacity; }
            if (sandSet.has(k)) { r = 234; g = 197; b = 132; fillA = 0.42 * view.gridOpacity; }
          }
          if (waterSet.has(k) && !bridgeSet.has(k)) { r = 56; g = 189; b = 248; fillA = 0.44 * view.gridOpacity * opMult; }
          if (bridgeSet.has(k)) { r = 217; g = 152; b = 78; fillA = 0.44 * view.gridOpacity * opMult; }
          if (blockedSet.has(k)) { r = 239; g = 68; b = 68; fillA = 0.46 * view.gridOpacity * opMult; }
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillA})`;
          ctx.fill();
        }

        if (view.wireframe) {
          ctx.save();
          if (isLocked && activeTab === 'tiles') ctx.setLineDash([4, 3]);
          ctx.strokeStyle =
            selectedTile?.x === x && selectedTile?.y === y
              ? '#fef08a'
              : blockedSet.has(k)
              ? `rgba(254, 150, 150, ${0.88 * view.gridOpacity * opMult})`
              : isLocked && activeTab === 'tiles'
              ? `rgba(248, 250, 252, ${0.52 * view.gridOpacity})`
              : `rgba(255, 250, 224, ${0.78 * view.gridOpacity * opMult})`;
          ctx.lineWidth = (selectedTile?.x === x && selectedTile?.y === y) ? 2.8 : 1.15;
          ctx.stroke();
          ctx.restore();
        }

        // Brush footprint preview
        if (brushPreviewSet.has(k)) {
          ctx.fillStyle = isLocked ? 'rgba(239, 68, 68, 0.34)' : 'rgba(255, 250, 200, 0.28)';
          ctx.fill();
          ctx.strokeStyle = isLocked ? '#fca5a5' : '#ffffff';
          ctx.lineWidth = 2.0;
          ctx.stroke();
        } else if (hoverTile?.x === x && hoverTile?.y === y) {
          ctx.fillStyle = 'rgba(255, 255, 220, 0.22)';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }

        // Compact tile label
        if (view.gridOpacity > 0.3 && c.tw > 38) {
          ctx.font = '700 9.5px Inter, sans-serif';
          ctx.textAlign = 'center';
          const tag = isLocked && activeTab === 'tiles'
            ? `🔒${elev}`
            : blockedSet.has(k)
            ? 'BLK'
            : stage.stairs.some((st) => st.x === x && st.y === y)
            ? `↕${elev}`
            : cfg.tileHeightOffsets?.[k]
            ? `${elev}*`
            : `${elev}`;
          ctx.fillStyle = `rgba(10, 14, 24, ${0.75 * opMult})`;
          ctx.fillText(tag, c.sx + 0.7, c.sy + 3.7);
          ctx.fillStyle = blockedSet.has(k) ? '#fecaca' : `rgba(255, 253, 244, ${opMult})`;
          ctx.fillText(tag, c.sx, c.sy + 3);
        }

        // Props
        if (view.showEntities) {
          const prop = stage.props[k];
          if (prop && bank.props[prop]) {
            ctx.save();
            ctx.globalAlpha = isDimmed ? 0.4 : 1;
            const pImg = bank.props[prop];
            const s = c.tw * (prop === 'pillar' ? 1.0 : prop === 'pillar-broken' ? 0.9 : 0.72);
            ctx.drawImage(pImg, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.14, s, s);
            ctx.restore();
          }
        }
      }

      // Units on slice
      if (view.showEntities) {
        for (const u of stage.spawns) {
          if (u.x + u.y !== sum) continue;
          const e = getElev(u.x, u.y);
          if (e >= 0 && !isFloorVisible(e)) continue;
          const c = paintedProject(u.x, u.y, Math.max(0, e), cfg, rect);
          const spr = bank.sprites[u.sprite];
          if (!spr) continue;
          const isDimmed = (activeTab === 'tiles' && view.dimInactive && e !== activeFloor && !view.soloFloor);
          ctx.save();
          ctx.globalAlpha = isDimmed ? 0.4 : 1;
          const s = c.tw * (u.isBoss ? 1.15 : u.flying ? 1.06 : 0.95);
          ctx.fillStyle = 'rgba(16, 22, 36, 0.32)';
          ctx.beginPath();
          ctx.ellipse(c.sx, c.sy + 2, c.tw * 0.25, c.th * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.drawImage(spr, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.12 - (u.flying ? 8 * cam.zoom : 0), s, s);
          ctx.restore();
        }
      }
    }

    // Draggable 3D Calibration handles
    if (view.showHandles) {
      const handles = getHandlePositions();
      const lines: Array<[Coord, Coord, string]> = [
        [handles.origin, handles.x, '#f87171'],
        [handles.origin, handles.y, '#60a5fa'],
        [handles.origin, handles.z, '#4ade80'],
      ];
      ctx.save();
      for (const [a, b, col] of lines) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      const defs: Array<[HandleId, string, string]> = [
        ['origin', '#facc15', 'O'],
        ['x', '#ef4444', 'X'],
        ['y', '#3b82f6', 'Y'],
        ['z', '#22c55e', 'Z'],
      ];
      for (const [id, col, lbl] of defs) {
        const pt = handles[id];
        ctx.fillStyle = col;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 11.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = '800 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0f172a';
        ctx.fillText(lbl, pt.x, pt.y + 4);
      }
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  // ── UI WIRING ────────────────────────────────────────────────────────
  function setActiveTool(t: PaintTool): void {
    tool = t;
    document.querySelectorAll<HTMLButtonElement>('.tool-btn').forEach((x) => {
      x.classList.toggle('active', x.dataset.tool === t);
    });
  }

  function setBrushSize(sz: number): void {
    brushSize = sz;
    document.querySelectorAll<HTMLButtonElement>('[data-brush-size]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.brushSize) === sz);
    });
    const txt = `${sz}×${sz}${sz >= 3 && brushShape === 'diamond' ? ' ◆' : ''}`;
    el('brushBadge').textContent = txt;
    el('terrainBrushBadge').textContent = txt;
  }

  function setTab(t: EditorTab): void {
    activeTab = t;
    document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    document.querySelectorAll<HTMLElement>('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== `panel-${t}`));
    view.showHandles = t === 'calibrate';
    el<HTMLInputElement>('togHandles').checked = view.showHandles;
    el('canvasModeBadge').textContent = TAB_LABELS[t];
    const defaultTool = DEFAULT_TOOL_BY_TAB[t];
    if (defaultTool) setActiveTool(defaultTool);
    if (t === 'calibrate') syncCalControls();
    if (t === 'tiles') renderLayersPanel();
  }

  document.querySelectorAll<HTMLButtonElement>('.tab-btn').forEach((b) => {
    b.onclick = () => setTab(b.dataset.tab as EditorTab);
  });

  document.querySelectorAll<HTMLButtonElement>('.tool-btn').forEach((b) => {
    b.onclick = () => setActiveTool(b.dataset.tool as PaintTool);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-brush-size]').forEach((b) => {
    b.onclick = () => setBrushSize(Number(b.dataset.brushSize));
  });

  document.querySelectorAll<HTMLButtonElement>('[data-brush-shape]').forEach((b) => {
    b.onclick = () => {
      brushShape = b.dataset.brushShape as BrushShape;
      document.querySelectorAll<HTMLButtonElement>('[data-brush-shape]').forEach((x) => x.classList.toggle('active', x === b));
      setBrushSize(brushSize);
    };
  });

  // Top bar actions
  el<HTMLSelectElement>('stagePicker').onchange = async (e) => {
    const val = (e.target as HTMLSelectElement).value;
    pushUndo();
    if (val === 'draft') stage = cloneStage(loadDraftStage() ?? STAGES[0]);
    else if (val.startsWith('builtin:')) stage = cloneStage(STAGES[Number(val.split(':')[1])]);
    else if (val.startsWith('custom:')) {
      const id = val.replace('custom:', '');
      const found = loadCustomStages().find((s) => s.id === id);
      if (found) stage = cloneStage(found);
    }
    extraFloors.clear();
    hiddenFloors.clear();
    lockedFloors.clear();
    activeFloor = 0;
    selectedTile = null;
    defaultBackdropForStage(stage);
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast(`Carregado: ${stage.name}`);
  };

  el('newStageBtn').onclick = async () => {
    pushUndo();
    stage = createBlankStage(10);
    extraFloors.clear();
    hiddenFloors.clear();
    lockedFloors.clear();
    activeFloor = 0;
    selectedTile = null;
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast('Nova fase em branco criada!');
  };

  const doUndo = () => {
    const prev = undoStack.pop();
    if (!prev) return;
    redoStack.push(JSON.stringify(stage));
    stage = JSON.parse(prev) as StageDef;
    defaultBackdropForStage(stage);
    syncFormsFromStage();
    autoSave();
  };
  const doRedo = () => {
    const next = redoStack.pop();
    if (!next) return;
    undoStack.push(JSON.stringify(stage));
    stage = JSON.parse(next) as StageDef;
    defaultBackdropForStage(stage);
    syncFormsFromStage();
    autoSave();
  };
  el('undoBtn').onclick = doUndo;
  el('redoBtn').onclick = doRedo;

  el('exportJsonBtn').onclick = () => {
    downloadStageJson(stage);
    toast(`JSON exportado: ${stage.id}.json`);
  };

  el('copyTsBtn').onclick = async () => {
    try {
      await navigator.clipboard.writeText(serializeStageToTS(stage));
      toast('TypeScript copiado!');
    } catch {
      toast('Não foi possível copiar — use Exportar JSON.', true);
    }
  };

  el('importJsonBtn').onclick = () => el<HTMLInputElement>('importJsonInput').click();
  el<HTMLInputElement>('importJsonInput').onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const res = parseStageJson(await file.text());
    if (!res.stage) { toast(res.error ?? 'JSON inválido.', true); return; }
    pushUndo();
    stage = res.stage;
    extraFloors.clear(); hiddenFloors.clear(); lockedFloors.clear();
    defaultBackdropForStage(stage);
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast(`Fase importada: ${stage.name}`);
  };

  el('saveAndTestBtn').onclick = () => {
    const res = saveDraftStage(stage);
    upsertCustomStage(stage);
    if (!res.ok) { toast(res.error ?? 'Erro ao salvar rascunho.', true); return; }
    window.location.href = './index.html?stage=draft';
  };

  // Image Layer 1 & 2 controls
  el('bgUploadBtn').onclick = () => el<HTMLInputElement>('bgFileInput').click();
  el<HTMLInputElement>('bgFileInput').onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const { dataUrl } = await readFileAsResizedDataUrl(file, 1600, false);
    pushUndo();
    stage.skyBackgroundUrl = dataUrl;
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast('Fundo em tela inteira carregado!');
  };
  el('bgPresetBtn').onclick = async () => {
    pushUndo();
    stage.skyBackgroundUrl = './assets/bg/sky-clouds-juno.jpg';
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
  };
  el<HTMLInputElement>('bgUrlInp').onchange = async (e) => {
    const v = (e.target as HTMLInputElement).value.trim();
    if (!v || v === '(upload local)') return;
    stage.skyBackgroundUrl = v;
    await refreshStageImages();
    el<HTMLImageElement>('bgThumb').src = v;
    autoSave();
  };

  el('floorUploadBtn').onclick = () => el<HTMLInputElement>('floorFileInput').click();
  el<HTMLInputElement>('floorFileInput').onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const { dataUrl, aspect } = await readFileAsResizedDataUrl(file, 1500, true);
    pushUndo();
    stage.paintedBackdrop!.imageUrl = dataUrl;
    stage.paintedBackdrop!.imageAspect = aspect;
    stage.paintedBackdrop!.fitMode = 'contain';
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast('PNG / Imagem do chão carregada!');
  };
  el('floorPresetBtn').onclick = async () => {
    pushUndo();
    stage.paintedBackdrop!.imageUrl = './assets/bg/stage1-penhasco-clean.jpg';
    stage.paintedBackdrop!.imageAspect = 16 / 9;
    stage.paintedBackdrop!.fitMode = 'cover';
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
  };
  el('floorClearBtn').onclick = () => {
    pushUndo();
    stage.paintedBackdrop!.imageUrl = '';
    syncFormsFromStage();
    autoSave();
    toast('Imagem do chão removida (modo grade pura).');
  };
  el<HTMLInputElement>('floorUrlInp').onchange = async (e) => {
    const v = (e.target as HTMLInputElement).value.trim();
    if (v === '(upload local)') return;
    stage.paintedBackdrop!.imageUrl = v;
    await refreshStageImages();
    el<HTMLImageElement>('floorThumb').src = v;
    autoSave();
  };

  el<HTMLSelectElement>('floorFit').onchange = (e) => {
    stage.paintedBackdrop!.fitMode = (e.target as HTMLSelectElement).value as 'contain' | 'cover';
    updateScaleReadout();
    autoSave();
  };

  const bindPairedFloor = (
    rangeId: string,
    numId: string,
    key: 'floorScale' | 'floorOffsetX' | 'floorOffsetY' | 'floorOpacity',
    mult: number,
    digits: number
  ) => {
    const r = el<HTMLInputElement>(rangeId);
    const n = el<HTMLInputElement>(numId);
    r.oninput = () => {
      const v = Number(r.value);
      stage.paintedBackdrop![key] = v;
      syncNumInput(n, v * mult, digits);
      updateScaleReadout();
      autoSave();
    };
    n.oninput = () => {
      const raw = Number(n.value);
      if (!Number.isFinite(raw)) return;
      const v = raw / mult;
      stage.paintedBackdrop![key] = v;
      r.value = String(v);
      updateScaleReadout();
      autoSave();
    };
  };
  bindPairedFloor('floorScale', 'floorScaleNum', 'floorScale', 100, 1);
  bindPairedFloor('floorOffX', 'floorOffXNum', 'floorOffsetX', 1, 3);
  bindPairedFloor('floorOffY', 'floorOffYNum', 'floorOffsetY', 1, 3);
  bindPairedFloor('floorOpacity', 'floorOpacityNum', 'floorOpacity', 100, 0);

  // Meta bindings
  el<HTMLInputElement>('metaName').oninput = (e) => { stage.name = (e.target as HTMLInputElement).value; autoSave(); };
  el<HTMLInputElement>('metaSub').oninput = (e) => { stage.subtitle = (e.target as HTMLInputElement).value; autoSave(); };
  el<HTMLInputElement>('metaId').oninput = (e) => { stage.id = (e.target as HTMLInputElement).value.trim() || 'custom-stage'; autoSave(); };
  el<HTMLSelectElement>('metaTheme').onchange = (e) => { stage.theme = (e.target as HTMLSelectElement).value as StageTheme; autoSave(); };
  el<HTMLInputElement>('metaTurnLimit').onchange = (e) => { stage.turnLimit = Math.max(5, Number((e.target as HTMLInputElement).value) || 15); autoSave(); };

  // Calibration extra actions
  el<HTMLSelectElement>('axisSpanSel').onchange = (e) => { view.axisSpan = Number((e.target as HTMLSelectElement).value) || 4; };
  el<HTMLSelectElement>('calStepSel').onchange = (e) => { calStep = Number((e.target as HTMLSelectElement).value) || 0.001; };
  el('snapIsoBtn').onclick = () => {
    pushUndo();
    const cfg = stage.paintedBackdrop!;
    const mag = Math.max(0.015, Math.abs(cfg.vxU));
    cfg.vxU = mag;
    cfg.vxV = mag * 0.5;
    cfg.vyU = -mag;
    cfg.vyV = mag * 0.5;
    syncCalControls();
    autoSave();
    toast('Eixos alinhados em proporção isométrica 2:1 exata!');
  };
  el('copyCalBtn').onclick = async () => {
    const cfg = stage.paintedBackdrop!;
    const payload = JSON.stringify({
      originU: cfg.originU, originV: cfg.originV,
      vxU: cfg.vxU, vxV: cfg.vxV,
      vyU: cfg.vyU, vyV: cfg.vyV,
      dzV: cfg.dzV, imageAspect: cfg.imageAspect,
      floorScale: cfg.floorScale, floorOffsetX: cfg.floorOffsetX, floorOffsetY: cfg.floorOffsetY,
    }, null, 2);
    clipboardCal = payload;
    try { await navigator.clipboard.writeText(payload); } catch { /* fallback to memory */ }
    toast('Calibração copiada!');
  };
  el('pasteCalBtn').onclick = async () => {
    let raw = clipboardCal;
    try { raw = (await navigator.clipboard.readText()) || raw; } catch { /* ignore */ }
    if (!raw) { toast('Nenhuma calibração copiada.', true); return; }
    try {
      const obj = JSON.parse(raw);
      pushUndo();
      for (const spec of CAL_SPECS) {
        if (typeof obj[spec.key] === 'number') stage.paintedBackdrop![spec.key] = obj[spec.key];
      }
      syncFormsFromStage();
      autoSave();
      toast('Calibração colada!');
    } catch {
      toast('Formato de calibração inválido.', true);
    }
  };
  el('resetCalBtn').onclick = () => {
    pushUndo();
    Object.assign(stage.paintedBackdrop!, {
      originU: 0.5, originV: 0.25, vxU: 0.04, vxV: 0.028, vyU: -0.04, vyV: 0.028, dzV: -0.075, elevOffsets: {}, tileHeightOffsets: {},
    });
    syncFormsFromStage();
    autoSave();
  };
  el('resetAllElevOffBtn').onclick = () => {
    pushUndo();
    stage.paintedBackdrop!.elevOffsets = {};
    renderElevOffsetsList();
    renderLayersPanel();
    autoSave();
  };

  // Shared per-tile height offset setter
  const setSelectedTileOffset = (v: number) => {
    if (!selectedTile || !Number.isFinite(v)) return;
    const k = `${selectedTile.x},${selectedTile.y}`;
    stage.paintedBackdrop!.tileHeightOffsets = stage.paintedBackdrop!.tileHeightOffsets ?? {};
    if (Math.abs(v) < 0.0004) delete stage.paintedBackdrop!.tileHeightOffsets[k];
    else stage.paintedBackdrop!.tileHeightOffsets[k] = v;
    syncSelectedTilePanel();
    autoSave();
  };
  el<HTMLInputElement>('calSelTileOff').oninput = (e) => setSelectedTileOffset(Number((e.target as HTMLInputElement).value));
  el<HTMLInputElement>('calSelTileOffNum').oninput = (e) => setSelectedTileOffset(Number((e.target as HTMLInputElement).value));
  el<HTMLInputElement>('inspOffRange').oninput = (e) => setSelectedTileOffset(Number((e.target as HTMLInputElement).value));
  el<HTMLInputElement>('inspOffNum').oninput = (e) => setSelectedTileOffset(Number((e.target as HTMLInputElement).value));
  el('calSelTileReset').onclick = () => setSelectedTileOffset(0);
  el('inspResetOff').onclick = () => setSelectedTileOffset(0);
  el('clearAllTileOffBtn').onclick = () => {
    pushUndo();
    stage.paintedBackdrop!.tileHeightOffsets = {};
    syncSelectedTilePanel();
    autoSave();
    toast('Offsets individuais zerados.');
  };

  // Tile Inspector quick actions
  el('inspElevUp').onclick = () => {
    if (!selectedTile) return;
    const { x, y } = selectedTile;
    const cur = getElev(x, y);
    if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return; }
    pushUndo();
    const next = cur < 0 ? activeFloor : Math.min(MAX_FLOOR_LIMIT, cur + 1);
    setTileElev(x, y, next);
    extraFloors.add(next);
    renderLayersPanel(); renderElevOffsetsList(); syncSelectedTilePanel(); updateValidationBar(); autoSave();
  };
  el('inspElevDown').onclick = () => {
    if (!selectedTile) return;
    const { x, y } = selectedTile;
    const cur = getElev(x, y);
    if (cur <= 0) return;
    if (lockedFloors.has(cur)) { warnLocked(cur); return; }
    pushUndo();
    setTileElev(x, y, cur - 1);
    renderLayersPanel(); renderElevOffsetsList(); syncSelectedTilePanel(); updateValidationBar(); autoSave();
  };
  el('inspAbyss').onclick = () => {
    if (!selectedTile) return;
    const { x, y } = selectedTile;
    const cur = getElev(x, y);
    if (cur >= 0 && lockedFloors.has(cur)) { warnLocked(cur); return; }
    pushUndo();
    setTileElev(x, y, -1);
    delete stage.props[`${x},${y}`];
    stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
    renderLayersPanel(); syncSelectedTilePanel(); updateValidationBar(); autoSave();
  };
  el<HTMLInputElement>('inspBlocked').onchange = (e) => {
    if (!selectedTile) return;
    const { x, y } = selectedTile;
    const chk = (e.target as HTMLInputElement).checked;
    pushUndo();
    stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => b.x !== x || b.y !== y);
    if (chk && getElev(x, y) >= 0) stage.blockedTiles.push({ x, y });
    updateValidationBar(); autoSave();
  };

  // Grid & Floor Layer controls
  el('applyGridSizeBtn').onclick = () => resizeGrid(Number(el<HTMLInputElement>('gridSizeInput').value) || 10);
  document.querySelectorAll<HTMLButtonElement>('[data-grid-preset]').forEach((b) => {
    b.onclick = () => resizeGrid(Number(b.dataset.gridPreset));
  });
  el('makeIslandBtn').onclick = () => {
    if (lockedFloors.size > 0) { toast('Destrave os andares para gerar uma ilha base.', true); return; }
    pushUndo();
    const s = stage.gridSize;
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const edge = x === 0 || y === 0 || x === s - 1 || y === s - 1;
        stage.elevMap[y][x] = edge ? -1 : activeFloor;
      }
    }
    syncFormsFromStage(); autoSave();
    toast(`Ilha base gerada no Andar ${activeFloor}!`);
  };
  el('clearAllTilesBtn').onclick = () => {
    pushUndo();
    for (let y = 0; y < stage.gridSize; y++) {
      for (let x = 0; x < stage.gridSize; x++) {
        const e = stage.elevMap[y][x];
        if (e >= 0 && !lockedFloors.has(e)) {
          stage.elevMap[y][x] = -1;
          delete stage.props[`${x},${y}`];
        }
      }
    }
    stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => getElev(b.x, b.y) >= 0);
    syncFormsFromStage(); autoSave();
    toast('Tiles destravados limpos.');
  };

  el('addFloorBtn').onclick = () => {
    const floors = getFloorList();
    const next = Math.max(...floors) + 1;
    if (next > MAX_FLOOR_LIMIT) { toast(`Limite máximo de ${MAX_FLOOR_LIMIT + 1} andares.`, true); return; }
    extraFloors.add(next);
    activeFloor = next;
    hiddenFloors.delete(next);
    renderLayersPanel();
    renderElevOffsetsList();
    toast(`Andar ${next} adicionado e ativado!`);
  };
  el('showAllFloorsBtn').onclick = () => {
    hiddenFloors.clear();
    view.soloFloor = false;
    el<HTMLInputElement>('togSoloFloor').checked = false;
    renderLayersPanel();
  };
  el('unlockAllFloorsBtn').onclick = () => {
    lockedFloors.clear();
    renderLayersPanel();
  };
  el<HTMLInputElement>('togSoloFloor').onchange = (e) => {
    view.soloFloor = (e.target as HTMLInputElement).checked;
    renderLayersPanel();
  };
  el<HTMLInputElement>('togDimInactive').onchange = (e) => { view.dimInactive = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togGhostGrid').onchange = (e) => { view.ghostGrid = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('activeLayerZNum').oninput = (e) => {
    const v = Number((e.target as HTMLInputElement).value);
    if (!Number.isFinite(v)) return;
    stage.paintedBackdrop!.elevOffsets = stage.paintedBackdrop!.elevOffsets ?? {};
    if (Math.abs(v) < 0.0001) delete stage.paintedBackdrop!.elevOffsets[activeFloor];
    else stage.paintedBackdrop!.elevOffsets[activeFloor] = v;
    renderElevOffsetsList();
    autoSave();
  };
  el('fillActiveFloorBtn').onclick = () => {
    if (lockedFloors.has(activeFloor)) { warnLocked(activeFloor); return; }
    pushUndo();
    for (let y = 0; y < stage.gridSize; y++) {
      for (let x = 0; x < stage.gridSize; x++) {
        const cur = stage.elevMap[y][x];
        if (cur >= 0 && lockedFloors.has(cur)) continue;
        stage.elevMap[y][x] = activeFloor;
      }
    }
    syncFormsFromStage(); autoSave();
    toast(`Malha preenchida no Andar ${activeFloor}.`);
  };
  el('clearActiveFloorBtn').onclick = () => {
    if (lockedFloors.has(activeFloor)) { warnLocked(activeFloor); return; }
    pushUndo();
    let removed = 0;
    for (let y = 0; y < stage.gridSize; y++) {
      for (let x = 0; x < stage.gridSize; x++) {
        if (stage.elevMap[y][x] === activeFloor) {
          stage.elevMap[y][x] = -1;
          delete stage.props[`${x},${y}`];
          removed++;
        }
      }
    }
    stage.blockedTiles = (stage.blockedTiles ?? []).filter((b) => getElev(b.x, b.y) >= 0);
    syncFormsFromStage(); autoSave();
    toast(`${removed} tile(s) removidos do Andar ${activeFloor}.`);
  };

  // Terrain & Entity extra options
  el<HTMLSelectElement>('stairDir').onchange = (e) => { stairDir = (e.target as HTMLSelectElement).value as Direction; };
  el<HTMLSelectElement>('spawnFacing').onchange = (e) => { spawnFacing = (e.target as HTMLSelectElement).value as Direction; };
  el<HTMLInputElement>('spawnLvl').onchange = (e) => { spawnLvl = Math.max(1, Number((e.target as HTMLInputElement).value) || 1); };
  el<HTMLInputElement>('spawnBoss').onchange = (e) => { spawnBoss = (e.target as HTMLInputElement).checked; };

  // View bar toggles
  el<HTMLInputElement>('togWire').onchange = (e) => { view.wireframe = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togColors').onchange = (e) => { view.elevColors = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togSkirts').onchange = (e) => { view.skirts3D = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togBg').onchange = (e) => { view.showBg = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togEnt').onchange = (e) => { view.showEntities = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togHandles').onchange = (e) => { view.showHandles = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('gridOpacity').oninput = (e) => { view.gridOpacity = Number((e.target as HTMLInputElement).value); };
  el('resetCamBtn').onclick = () => { cam.zoom = 1.0; cam.panX = 0; cam.panY = 0; updateScaleReadout(); };

  // ── POINTER INTERACTIONS ─────────────────────────────────────────────
  let draggingHandle: HandleId | null = null;
  let panning = false;
  let painting = false;
  let lastPaintedKey = '';
  let lastX = 0;
  let lastY = 0;
  let spaceHeld = false;

  const getLocal = (e: PointerEvent | WheelEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('pointerdown', (e) => {
    const pt = getLocal(e);
    lastX = pt.x; lastY = pt.y;

    if (e.button === 1 || e.button === 2 || spaceHeld || tool === 'pan') {
      panning = true;
      return;
    }

    if (view.showHandles) {
      const handles = getHandlePositions();
      for (const id of ['origin', 'x', 'y', 'z'] as HandleId[]) {
        if (Math.hypot(pt.x - handles[id].x, pt.y - handles[id].y) <= 15) {
          pushUndo();
          draggingHandle = id;
          return;
        }
      }
    }

    const tile = pickEditorTile(pt.x, pt.y);
    if (!tile) return;
    if (tool !== 'tile-select') pushUndo();
    painting = tool !== 'tile-fill' && tool !== 'tile-select';
    lastPaintedKey = `${tile.x},${tile.y}`;
    applyToolAt(tile.x, tile.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    const pt = getLocal(e);
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);

    if (panning) {
      cam.panX += pt.x - lastX;
      cam.panY += pt.y - lastY;
      lastX = pt.x; lastY = pt.y;
      return;
    }

    if (draggingHandle) {
      const u = (pt.x - rect.x) / rect.w;
      const v = (pt.y - rect.y) / rect.h;
      const span = view.axisSpan;
      if (draggingHandle === 'origin') { cfg.originU = u; cfg.originV = v; }
      else if (draggingHandle === 'x') { cfg.vxU = (u - cfg.originU) / span; cfg.vxV = (v - cfg.originV) / span; }
      else if (draggingHandle === 'y') { cfg.vyU = (u - cfg.originU) / span; cfg.vyV = (v - cfg.originV) / span; }
      else if (draggingHandle === 'z') { cfg.dzV = Math.min(-0.005, v - cfg.originV); }
      syncCalControls();
      autoSave();
      return;
    }

    hoverTile = pickEditorTile(pt.x, pt.y);
    if (hoverTile) {
      const hv = getElev(hoverTile.x, hoverTile.y);
      el('cursorCoord').textContent = `(${hoverTile.x}, ${hoverTile.y}) • ${hv < 0 ? 'Abismo' : `Z${hv}`}`;
    } else {
      el('cursorCoord').textContent = '—';
    }

    if (painting && hoverTile && !tool.startsWith('spawn-') && tool !== 'elev-up' && tool !== 'elev-down') {
      const k = `${hoverTile.x},${hoverTile.y}`;
      if (k !== lastPaintedKey) {
        lastPaintedKey = k;
        applyToolAt(hoverTile.x, hoverTile.y);
      }
    }
  });

  window.addEventListener('pointerup', () => {
    panning = false;
    draggingHandle = null;
    painting = false;
    lastPaintedKey = '';
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      cam.zoom = Math.max(0.45, Math.min(2.8, cam.zoom - e.deltaY * 0.001));
      updateScaleReadout();
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.code === 'Space') { spaceHeld = true; return; }
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); doUndo(); }
    else if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); doRedo(); }
    else if (k === 'b') { if (activeTab !== 'tiles') setTab('tiles'); setActiveTool('tile-add'); }
    else if (k === 'e') { if (activeTab !== 'tiles') setTab('tiles'); setActiveTool('tile-erase'); }
    else if (k === 'g') { if (activeTab !== 'tiles') setTab('tiles'); setActiveTool('tile-fill'); }
    else if (k === 's') { setActiveTool('tile-select'); }
    else if (k === 'v') { setActiveTool('pan'); }
    else if (e.key === '[') {
      const sizes = [1, 2, 3, 5];
      const idx = Math.max(0, sizes.indexOf(brushSize) - 1);
      setBrushSize(sizes[idx]);
    } else if (e.key === ']') {
      const sizes = [1, 2, 3, 5];
      const idx = Math.min(sizes.length - 1, sizes.indexOf(brushSize) + 1);
      setBrushSize(sizes[idx]);
    }
  });
  window.addEventListener('keyup', (e) => { if (e.code === 'Space') spaceHeld = false; });
  window.addEventListener('resize', () => { resize(); updateScaleReadout(); });

  buildCalControls();
  populateStagePicker();
  await refreshStageImages();
  resize();
  syncFormsFromStage();
  setTab('images');
  requestAnimationFrame(render);
}

window.addEventListener('DOMContentLoaded', () => {
  void runEditor();
});
