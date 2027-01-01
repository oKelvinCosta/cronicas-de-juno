import '../styles/editor-base.css';
import '../ui/sharedStyles.css';
import type {
  Coord,
  Direction,
  MusicTrackId,
  PropType,
  SpriteId,
  StageDef,
  StageLayerDef,
  StageLayerTile,
  StageTheme,
  StageUnitSpawn,
} from '../core/types.ts';
import { DEFAULT_HERO_SPAWN_BASE } from '../core/stats.ts';
import { HERO_CLASSES } from '../data/classes.ts';
import {
  CUSTOM_STAGES_KEY,
  cloneStage,
  createBlankStage,
  createLayer,
  deleteLayerProp,
  downloadStageJson,
  ensureStageLayers,
  ensureUniqueLayerMesh,
  getLayerProp,
  getLayerTileElev,
  getLayerTileOffsetZ,
  getLayerTileScore,
  loadCustomStages,
  loadDraftStage,
  loadSelectedStageRef,
  parsePropKey,
  parseStageJson,
  reindexLayersAsFloors,
  resolveStageTile,
  saveDraftStage,
  saveSelectedStageRef,
  serializeStageToTS,
  setLayerProp,
  syncElevMapFromLayers,
  tileKey,
  upsertCustomStage,
  validateStage,
} from '../core/customStages.ts';
import {
  deleteStageFromProject,
  loadProjectStages,
  saveStageToProject,
} from '../core/stageStorage.ts';
import { hasGitHubSyncConfigured } from '../core/githubSync.ts';
import { openGitHubSyncModal } from './githubSyncModal.ts';
import { STAGES } from '../data/stages.ts';
import { ensureStageImage, loadAssetBank, type AssetBank } from '../render/assets.ts';
import {
  type CameraState,
  STANDARD_BOARD_IMAGE_ASPECT,
  STANDARD_BOARD_IMAGE_HEIGHT,
  STANDARD_BOARD_IMAGE_WIDTH,
  getPaintedRect,
  paintedProject,
  paintedScreenToTile,
  paintedTileCorners,
} from '../render/iso.ts';
import {
  attachGestures,
  zoomAroundPoint,
} from '../input/gestures.ts';
import {
  enterImmersiveLandscape,
  exitImmersive,
  haptic,
  initDevice,
  isTouchMode,
} from '../platform/device.ts';
import {
  ensureStageEditorStyles,
  renderStageEditorMarkup,
  type StageEditorController,
  type StageEditorMountOptions,
} from './stageEditorShell.ts';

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
  | 'spawn-h1' | 'spawn-h2' | 'spawn-h3' | 'spawn-h4' | 'spawn-h5'
  | 'spawn-harpy-wind' | 'spawn-harpy-claw' | 'spawn-harpy-storm' | 'spawn-harpy-queen'
  | 'spawn-stone-golem' | 'spawn-cloud-mage' | 'spawn-shield-warden'
  | 'spawn-sewer-rat' | 'spawn-sludge-slime' | 'spawn-sewer-goblin' | 'spawn-rat-king'
  | 'spawn-erase'
  | 'deploy-tile'
  | 'deploy-erase';

type HandleId = 'origin' | 'x' | 'y' | 'z';
type BrushShape = 'square' | 'diamond';
type CalKey = 'originU' | 'originV' | 'vxU' | 'vxV' | 'vyU' | 'vyV' | 'dzV' | 'imageAspect';

interface SelectedTileRef {
  layerId: string;
  x: number;
  y: number;
}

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

function getColorForIndex(idx: number): [number, number, number] {
  if (idx >= 0 && idx < BASE_FLOOR_COLORS.length) return BASE_FLOOR_COLORS[idx];
  return hslToRgb(idx * 137.5, 0.78, 0.64);
}

function rgbCss(rgb: [number, number, number], a = 1): string {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a})`;
}

function pointInQuad(px: number, py: number, q: [Coord, Coord, Coord, Coord]): boolean {
  let pos = 0;
  let neg = 0;
  for (let i = 0; i < 4; i++) {
    const a = q[i];
    const b = q[(i + 1) % 4];
    const cross = (b.x - a.x) * (py - a.y) - (b.y - a.y) * (px - a.x);
    if (cross >= 0) pos++;
    if (cross <= 0) neg++;
  }
  return pos === 4 || neg === 4;
}

function traceRoundedQuad(ctx: CanvasRenderingContext2D, q: [Coord, Coord, Coord, Coord], radiusRatio = 0.14): void {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const prev = q[(i + 3) % 4];
    const curr = q[i];
    const next = q[(i + 1) % 4];
    const sx = curr.x + (prev.x - curr.x) * radiusRatio;
    const sy = curr.y + (prev.y - curr.y) * radiusRatio;
    const ex = curr.x + (next.x - curr.x) * radiusRatio;
    const ey = curr.y + (next.y - curr.y) * radiusRatio;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
    ctx.quadraticCurveTo(curr.x, curr.y, ex, ey);
  }
  ctx.closePath();
}

function escHtml(raw: string): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanStageForOutput(src: StageDef): StageDef {
  const copy = cloneStage(src);
  if (copy.paintedBackdrop && !copy.paintedBackdrop.imageUrl?.trim()) {
    delete copy.paintedBackdrop;
  }
  return copy;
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
  if (!stage.skyBackgroundUrl) stage.skyBackgroundUrl = './assets/bg/sky-clouds-juno.webp';
  if (!stage.blockedTiles) stage.blockedTiles = [];
  if (!stage.floorNames) stage.floorNames = {};
  ensureStageLayers(stage);
  ensureUniqueLayerMesh(stage);
  syncElevMapFromLayers(stage);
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
  tiles: '🧱 Modo Layers Independentes',
  terrain: '⛰ Modo Terreno',
  entities: '⚔ Modo Entidades',
};

const DEFAULT_TOOL_BY_TAB: Partial<Record<EditorTab, PaintTool>> = {
  calibrate: 'tile-select',
  tiles: 'tile-add',
  terrain: 'terr-stone',
  entities: 'prop-crate',
};

export async function mountStageEditor(
  options?: StageEditorMountOptions
): Promise<StageEditorController> {
  initDevice();
  const rootEl = options?.root ?? document.body;
  const hostId = options?.hostId || rootEl.id || 'junoStageEditorRoot';
  if (!rootEl.id) rootEl.id = hostId;
  rootEl.classList.add('jse-host');
  ensureStageEditorStyles(hostId);
  rootEl.innerHTML = renderStageEditorMarkup(Boolean(options?.onBack));

  const el = <T extends HTMLElement = HTMLElement>(id: string): T =>
    (rootEl.querySelector(`#${id}`) ?? document.getElementById(id)) as T;
  const qsa = <T extends Element = HTMLElement>(selector: string): NodeListOf<T> =>
    rootEl.querySelectorAll<T>(selector);

  const setCursorCoordText = (txt: string): void => {
    el('cursorCoord').textContent = txt;
    const mp = rootEl.querySelector('#mobileCoordPill');
    if (mp) mp.textContent = txt;
  };

  let isVisible = true;
  let disposed = false;
  let isDirty = false;
  let rafId = 0;

  const canvas = el<HTMLCanvasElement>('editorCanvas');
  const ctx = canvas.getContext('2d')!;
  const bank: AssetBank = await loadAssetBank();

  // Load project stages from assets/stages/ (API or static index.json)
  let projectStages: StageDef[] = [];
  let diskAvailable = false;
  const projLoad = await loadProjectStages();
  projectStages = projLoad.stages;
  diskAvailable = projLoad.diskAvailable;

  let currentStageRef = 'builtin:0';
  let stage: StageDef = cloneStage(STAGES[0]);

  function updateDiskBadge(): void {
    const b = el('diskBadge');
    const mb = rootEl.querySelector<HTMLElement>('#mDiskBadge');
    if (diskAvailable) {
      b.className = 'disk-pill online';
      b.textContent = '● Projeto';
      b.title = 'Conectado ao servidor local — "Salvar" grava diretamente em assets/stages/*.json (clique para configurar GitHub)';
      if (mb) { mb.className = 'disk-pill online'; mb.textContent = '● Projeto'; }
    } else if (hasGitHubSyncConfigured()) {
      b.className = 'disk-pill github';
      b.textContent = '● GitHub';
      b.title = 'Conectado ao GitHub — "Salvar" faz commit direto em assets/stages/*.json (clique para configurar)';
      if (mb) { mb.className = 'disk-pill github'; mb.textContent = '● GitHub'; }
    } else {
      b.className = 'disk-pill local';
      b.textContent = '● Local';
      b.title = 'Modo navegador (localStorage). Clique para conectar ao GitHub e salvar fases online';
      if (mb) { mb.className = 'disk-pill local'; mb.textContent = '● Local'; }
    }
  }
  const openGhModal = () => openGitHubSyncModal(() => updateDiskBadge(), toast);
  el('diskBadge').addEventListener('click', openGhModal);
  rootEl.querySelector<HTMLElement>('#mDiskBadge')?.addEventListener('click', openGhModal);
  updateDiskBadge();

  function resolveInitialStage(): { stage: StageDef; ref: string } {
    const savedRef = loadSelectedStageRef();
    if (savedRef) {
      if (savedRef.startsWith('project:')) {
        const id = savedRef.slice('project:'.length);
        const found = projectStages.find((s) => s.id === id);
        if (found) return { stage: cloneStage(found), ref: savedRef };
      } else if (savedRef.startsWith('custom:')) {
        const id = savedRef.slice('custom:'.length);
        const found = loadCustomStages().find((s) => s.id === id);
        if (found) return { stage: cloneStage(found), ref: savedRef };
      } else if (savedRef.startsWith('builtin:')) {
        const idx = Number(savedRef.slice('builtin:'.length));
        if (STAGES[idx]) return { stage: cloneStage(STAGES[idx]), ref: savedRef };
      } else if (savedRef === 'draft') {
        const d = loadDraftStage();
        if (d) return { stage: cloneStage(d), ref: 'draft' };
      }
    }
    const draft = loadDraftStage();
    if (draft) return { stage: cloneStage(draft), ref: 'draft' };
    if (projectStages.length > 0) return { stage: cloneStage(projectStages[0]), ref: `project:${projectStages[0].id}` };
    return { stage: cloneStage(STAGES[0]), ref: 'builtin:0' };
  }

  const init = resolveInitialStage();
  stage = init.stage;
  currentStageRef = init.ref;
  defaultBackdropForStage(stage);

  let undoStack: string[] = [];
  let redoStack: string[] = [];
  let activeTab: EditorTab = 'images';
  let tool: PaintTool = 'tile-add';
  let activeLayerId: string = stage.layers![stage.layers!.length - 1]?.id ?? stage.layers![0].id;
  let brushSize = 1;
  let brushShape: BrushShape = 'square';
  let calStep = 0.001;
  let stairDir: Direction = 'N';
  let spawnFacing: Direction = 'W';
  let spawnLvl = 2;
  let spawnJump = 2;
  let spawnBoss = false;
  let entPlacementMode: 'exact' | 'active-layer' = 'exact';
  let selectedTile: SelectedTileRef | null = null;
  let hoverTile: Coord | null = null;
  let hoverRef: SelectedTileRef | null = null;
  let dragLayerId: string | null = null;
  let lockToastAt = 0;
  const PERSPECTIVE_CLIP_KEY = 'cronicas-de-juno-perspective-clipboard-v1';
  let clipboardCal: string | null = null;
  try { clipboardCal = localStorage.getItem(PERSPECTIVE_CLIP_KEY); } catch { /* ignore */ }
  let autoSaveTimer: number | null = null;
  let deleteArmedLayerId: string | null = null;
  let deleteStageArmed = false;
  let draggingHandle: HandleId | null = null;
  let touchDraggingHandle: HandleId | null = null;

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
    toastTimer = window.setTimeout(() => t.classList.add('hidden'), 2800);
  }

  function warnLocked(name: string): void {
    const now = performance.now();
    if (now - lockToastAt < 900) return;
    lockToastAt = now;
    toast(`"${name}" está travada 🔒`, true);
  }

  function getLayers(): StageLayerDef[] {
    return ensureStageLayers(stage);
  }

  function getActiveLayer(): StageLayerDef {
    const layers = getLayers();
    let found = layers.find((l) => l.id === activeLayerId);
    if (!found) {
      found = layers[0];
      activeLayerId = found.id;
    }
    return found;
  }

  function getLayerById(id: string): StageLayerDef | undefined {
    return getLayers().find((l) => l.id === id);
  }

  function getLayerColor(layer: StageLayerDef): [number, number, number] {
    const idx = Math.max(0, getLayers().indexOf(layer));
    return getColorForIndex(layer.elev >= 0 && idx < BASE_FLOOR_COLORS.length ? layer.elev : idx);
  }

  function getVisualScore(layer: StageLayerDef, tile: StageLayerTile, layerIdx: number): number {
    return getLayerTileScore(
      getLayerTileElev(layer, tile),
      getLayerTileOffsetZ(layer, tile),
      stage.paintedBackdrop?.dzV,
      layerIdx
    );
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
    isDirty = true;
    syncElevMapFromLayers(stage);
    const res = saveDraftStage(stage);
    el('autosaveStatus').textContent = res.ok ? 'Rascunho salvo' : '⚠ Exporte ou salve em disco';
  }

  function autoSaveDebounced(ms = 140): void {
    isDirty = true;
    if (autoSaveTimer !== null) window.clearTimeout(autoSaveTimer);
    autoSaveTimer = window.setTimeout(() => {
      autoSaveTimer = null;
      autoSave();
    }, ms);
  }

  async function refreshStageImages(): Promise<void> {
    if (stage.skyBackgroundUrl) await ensureStageImage(bank, stage.skyBackgroundUrl).catch(() => null);
    if (stage.paintedBackdrop?.imageUrl) await ensureStageImage(bank, stage.paintedBackdrop.imageUrl).catch(() => null);
  }

  function populateStagePicker(): void {
    const sel = el<HTMLSelectElement>('stagePicker');
    sel.innerHTML = '';

    const makeGroup = (label: string, items: Array<{ value: string; text: string }>) => {
      if (items.length === 0) return;
      const g = document.createElement('optgroup');
      g.label = label;
      for (const it of items) {
        const o = document.createElement('option');
        o.value = it.value;
        o.textContent = it.text;
        g.appendChild(o);
      }
      sel.appendChild(g);
    };

    makeGroup(
      'Salvas no Projeto (assets/stages/)',
      projectStages.map((s) => ({ value: `project:${s.id}`, text: `💾 ${s.name}` }))
    );

    const projectIds = new Set(projectStages.map((s) => s.id));
    const localOnly = loadCustomStages().filter((s) => !projectIds.has(s.id));
    makeGroup(
      'Salvas no Navegador',
      localOnly.map((s) => ({ value: `custom:${s.id}`, text: `★ ${s.name}` }))
    );

    makeGroup(
      'Fases do Jogo',
      STAGES.map((s, i) => ({ value: `builtin:${i}`, text: `Fase ${s.number}: ${s.name}` }))
    );

    makeGroup('Rascunho', [{ value: 'draft', text: '📝 Rascunho Atual' }]);

    if (Array.from(sel.options).some((o) => o.value === currentStageRef)) {
      sel.value = currentStageRef;
    }

    const canDelete = currentStageRef.startsWith('project:') || currentStageRef.startsWith('custom:');
    el('delStageBtn').classList.toggle('hidden', !canDelete);
    const mDel = rootEl.querySelector('#mDelStageBtn');
    if (mDel) mDel.classList.toggle('hidden', !canDelete);
  }

  function getElev(x: number, y: number): number {
    if (x < 0 || y < 0 || x >= stage.gridSize || y >= stage.gridSize) return -1;
    return stage.elevMap[y]?.[x] ?? -1;
  }

  function isLayerVisible(layer: StageLayerDef): boolean {
    if (view.soloFloor) return layer.id === activeLayerId;
    return layer.visible !== false;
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

  /**
   * Pixel-accurate painter's-order hit testing matching the EXACT draw order of render()!
   * Iterates front-to-back diagonal slices (highest x+y first) and within each slice
   * highest visual height first — fixing the bug where aiming at Z3 selected a Z4 tile behind it!
   */
  function pickRenderedTile(px: number, py: number, restrictLayerId?: string): SelectedTileRef | null {
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const layers = getLayers();
    const size = stage.gridSize;
    interface Cand { layer: StageLayerDef; tile: StageLayerTile; score: number }
    const buckets = new Map<number, Cand[]>();

    layers.forEach((layer, layerIdx) => {
      if (restrictLayerId) {
        if (layer.id !== restrictLayerId) return;
      } else if (!isLayerVisible(layer)) {
        return;
      }
      for (const tile of Object.values(layer.tiles)) {
        const s = tile.x + tile.y;
        if (!buckets.has(s)) buckets.set(s, []);
        buckets.get(s)!.push({ layer, tile, score: getVisualScore(layer, tile, layerIdx) });
      }
    });

    for (let sum = (size - 1) * 2; sum >= 0; sum--) {
      const slice = buckets.get(sum);
      if (!slice) continue;
      slice.sort((a, b) => b.score - a.score);
      for (const item of slice) {
        const effElev = getLayerTileElev(item.layer, item.tile);
        const offZ = getLayerTileOffsetZ(item.layer, item.tile);
        const quad = paintedTileCorners(item.tile.x, item.tile.y, effElev, cfg, rect, offZ);
        if (pointInQuad(px, py, quad)) {
          return { layerId: item.layer.id, x: item.tile.x, y: item.tile.y };
        }
      }
    }
    return null;
  }

  /** Picks a grid coord strictly on the ACTIVE layer when editing tiles (so layers stay independent!). */
  function pickActiveLayerCoord(px: number, py: number): Coord | null {
    const active = getActiveLayer();
    const hitActive = pickRenderedTile(px, py, active.id);
    if (hitActive) return { x: hitActive.x, y: hitActive.y };

    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const planeOff = active.offsetZ ?? 0;
    const size = stage.gridSize;
    for (let sum = (size - 1) * 2; sum >= 0; sum--) {
      for (let x = size - 1; x >= 0; x--) {
        const y = sum - x;
        if (y < 0 || y >= size) continue;
        const q = paintedTileCorners(x, y, active.elev, cfg, rect, planeOff);
        if (pointInQuad(px, py, q)) return { x, y };
      }
    }
    return null;
  }

  function pickEditorRef(px: number, py: number): { coord: Coord | null; ref: SelectedTileRef | null } {
    const isEntityTool =
      activeTab === 'entities' &&
      (tool.startsWith('prop-') || tool.startsWith('spawn-') || tool.startsWith('deploy-'));
    if (isEntityTool) {
      if (entPlacementMode === 'active-layer') {
        const ref = pickRenderedTile(px, py, getActiveLayer().id);
        return { coord: ref ? { x: ref.x, y: ref.y } : null, ref };
      }
      const ref = pickRenderedTile(px, py);
      return { coord: ref ? { x: ref.x, y: ref.y } : null, ref };
    }
    if (activeTab === 'tiles' && tool !== 'tile-select') {
      const coord = pickActiveLayerCoord(px, py);
      const active = getActiveLayer();
      const ref = coord && active.tiles[`${coord.x},${coord.y}`] ? { layerId: active.id, x: coord.x, y: coord.y } : null;
      return { coord, ref };
    }
    const ref = pickRenderedTile(px, py);
    if (ref) return { coord: { x: ref.x, y: ref.y }, ref };
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const fallback = paintedScreenToTile(px, py, stage.gridSize, cfg, rect, getElev);
    return { coord: fallback, ref: null };
  }

  // ── CALIBRATION NUMERIC CONTROLS ─────────────────────────────────────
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
          applyVal(stage.paintedBackdrop![spec.key] + Number(btn.dataset.dir) * calStep);
          syncCalControls();
        };
      });
      container.appendChild(row);
    }
  }

  function syncCalControls(): void {
    const cfg = stage.paintedBackdrop!;
    for (const spec of CAL_SPECS) {
      const r = rootEl.querySelector(`#calR_${spec.key}`) as HTMLInputElement | null;
      const n = rootEl.querySelector(`#calN_${spec.key}`) as HTMLInputElement | null;
      if (r) r.value = String(Math.max(spec.min, Math.min(spec.max, cfg[spec.key])));
      if (n) syncNumInput(n, cfg[spec.key], spec.digits);
    }
    updateScaleReadout();
  }

  function updateScaleReadout(): void {
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const p = paintedProject(0, 0, 0, cfg, rect, false, 0);
    el('roTileW').textContent = `${p.tw.toFixed(1)}px`;
    el('roTileH').textContent = `${p.th.toFixed(1)}px`;
    el('roElevH').textContent = `${p.eh.toFixed(1)}px`;
    el('roRatio').textContent = p.th > 0.1 ? (p.tw / p.th).toFixed(2) : '—';
  }

  function renderElevOffsetsList(): void {
    const box = el('elevOffsetsContainer');
    box.innerHTML = '';
    for (const layer of getLayers()) {
      const rgb = getLayerColor(layer);
      const val = layer.offsetZ ?? 0;
      const row = document.createElement('div');
      row.className = 'elev-off-row';
      row.innerHTML = `
        <span class="elev-badge" title="${escHtml(layer.name)}"><i class="swatch" style="background:${rgbCss(rgb)}"></i>Z${layer.elev}</span>
        <input type="range" min="-0.3" max="0.3" step="0.001" value="${val}" />
        <input type="number" min="-0.6" max="0.6" step="0.001" value="${Number(val.toFixed(3))}" class="num-inp" />
      `;
      const [rng, num] = Array.from(row.querySelectorAll('input')) as [HTMLInputElement, HTMLInputElement];
      const setV = (v: number) => {
        if (!Number.isFinite(v)) return;
        layer.offsetZ = v;
        rng.value = String(Math.max(-0.3, Math.min(0.3, v)));
        syncNumInput(num, v, 3);
        if (layer.id === activeLayerId) syncNumInput(el<HTMLInputElement>('activeLayerZNum'), v, 3);
        autoSave();
      };
      rng.oninput = () => setV(Number(rng.value));
      num.oninput = () => setV(Number(num.value));
      box.appendChild(row);
    }
  }

  // ── INDEPENDENT LAYERS PANEL ────────────────────────────────────────
  function renderLayersPanel(): void {
    const list = el('layersList');
    list.innerHTML = '';
    const layers = getLayers();
    const active = getActiveLayer();

    // Count overlapping coordinates across layers
    const coordCount = new Map<string, number>();
    for (const l of layers) {
      for (const k of Object.keys(l.tiles)) coordCount.set(k, (coordCount.get(k) ?? 0) + 1);
    }

    const moveLayerBy = (layerId: string, delta: number) => {
      const curLayers = getLayers();
      const fromIdx = curLayers.findIndex((l) => l.id === layerId);
      if (fromIdx < 0) return;
      const toIdx = fromIdx + delta;
      if (toIdx < 0 || toIdx >= curLayers.length) return;
      pushUndo();
      const [moved] = curLayers.splice(fromIdx, 1);
      curLayers.splice(toIdx, 0, moved);
      reindexLayersAsFloors(stage);
      activeLayerId = moved.id;
      renderLayersPanel();
      renderElevOffsetsList();
      syncSelectedTilePanel();
      syncSpawnsList();
      updateValidationBar();
      autoSave();
      haptic(8);
      toast(`"${moved.name}" movida para o Andar Z${moved.elev}!`);
    };

    // Display highest floor at top (array index N-1 down to 0)
    // Drag-and-drop and ▲▼ buttons reorder the array and call reindexLayersAsFloors so layer order = floor level!
    const sorted = [...layers].reverse();
    for (const layer of sorted) {
      const layerIdx = layers.indexOf(layer);
      const canMoveUp = layerIdx < layers.length - 1;
      const canMoveDown = layerIdx > 0;
      const rgb = getLayerColor(layer);
      const count = Object.keys(layer.tiles).length;
      const overlaps = Object.keys(layer.tiles).filter((k) => (coordCount.get(k) ?? 0) > 1).length;
      const isActive = layer.id === active.id;
      const isHidden = layer.visible === false;
      const isLocked = Boolean(layer.locked);

      const item = document.createElement('div');
      item.className = `layer-item ${isActive ? 'active' : ''} ${isLocked ? 'locked' : ''} ${isHidden ? 'hidden-layer' : ''} ${overlaps > 0 ? 'overlapping-hint' : ''}`;
      item.draggable = true;
      item.dataset.layerId = layer.id;
      item.innerHTML = `
        <span class="drag-grip" title="Arraste para reordenar andar">⋮⋮</span>
        <div class="layer-color" style="background:${rgbCss(rgb)}"></div>
        <div class="layer-mid">
          <div class="layer-top">
            <span class="layer-lvl">Z${layer.elev}</span>
            <input type="text" class="layer-name-inp" value="${escHtml(layer.name)}" />
          </div>
          <span class="layer-sub">${count} tile${count === 1 ? '' : 's'}${overlaps > 0 ? ` • ${overlaps} sobrep.` : ''}${isLocked ? ' • travada' : ''}${isHidden ? ' • oculta' : ''}</span>
        </div>
        <div class="layer-actions">
          <button type="button" class="icon-btn move-btn move-up-btn" title="Subir andar" aria-label="Subir andar" ${canMoveUp ? '' : 'disabled'}>▲</button>
          <button type="button" class="icon-btn move-btn move-down-btn" title="Descer andar" aria-label="Descer andar" ${canMoveDown ? '' : 'disabled'}>▼</button>
          <button type="button" class="icon-btn eye-btn ${isHidden ? 'off' : 'on'}" title="${isHidden ? 'Mostrar layer' : 'Ocultar layer'}" aria-label="${isHidden ? 'Mostrar layer' : 'Ocultar layer'}">${isHidden ? '🚫' : '👁'}</button>
          <button type="button" class="icon-btn lock-btn ${isLocked ? 'on' : ''}" title="${isLocked ? 'Destravar layer' : 'Travar layer'}" aria-label="${isLocked ? 'Destravar layer' : 'Travar layer'}">${isLocked ? '🔒' : '🔓'}</button>
          <button type="button" class="icon-btn del del-btn" title="Excluir layer" aria-label="Excluir layer">${deleteArmedLayerId === layer.id ? '?' : '🗑'}</button>
        </div>
      `;

      (item.querySelector('.move-up-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        moveLayerBy(layer.id, 1);
      };
      (item.querySelector('.move-down-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        moveLayerBy(layer.id, -1);
      };

      // Drag-and-drop reorder handlers
      item.addEventListener('dragstart', (e) => {
        dragLayerId = layer.id;
        item.classList.add('dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', layer.id);
        }
      });
      item.addEventListener('dragend', () => {
        dragLayerId = null;
        list.querySelectorAll('.layer-item').forEach((elItem) => {
          elItem.classList.remove('dragging', 'drop-above', 'drop-below');
        });
      });
      item.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (!dragLayerId || dragLayerId === layer.id) return;
        const rect = item.getBoundingClientRect();
        const isAbove = e.clientY < rect.top + rect.height / 2;
        item.classList.toggle('drop-above', isAbove);
        item.classList.toggle('drop-below', !isAbove);
      });
      item.addEventListener('dragleave', () => {
        item.classList.remove('drop-above', 'drop-below');
      });
      item.addEventListener('drop', (e) => {
        e.preventDefault();
        const sourceId = dragLayerId || e.dataTransfer?.getData('text/plain');
        item.classList.remove('drop-above', 'drop-below');
        if (!sourceId || sourceId === layer.id) return;

        const rect = item.getBoundingClientRect();
        const dropAbove = e.clientY < rect.top + rect.height / 2;

        pushUndo();
        const curLayers = getLayers();
        const fromIdx = curLayers.findIndex((l) => l.id === sourceId);
        const targetIdx = curLayers.findIndex((l) => l.id === layer.id);
        if (fromIdx < 0 || targetIdx < 0) return;

        const [moved] = curLayers.splice(fromIdx, 1);
        const adjTarget = curLayers.findIndex((l) => l.id === layer.id);
        // Remember UI displays REVERSED (top card = highest index!), so dropAbove -> higher index (adjTarget + 1)!
        const insertIdx = dropAbove ? adjTarget + 1 : adjTarget;
        curLayers.splice(insertIdx, 0, moved);
        reindexLayersAsFloors(stage);
        activeLayerId = moved.id;
        renderLayersPanel();
        renderElevOffsetsList();
        syncSelectedTilePanel();
        syncSpawnsList();
        updateValidationBar();
        autoSave();
        toast(`"${moved.name}" movida para o Andar Z${moved.elev}!`);
      });

      const nameInp = item.querySelector('.layer-name-inp') as HTMLInputElement;
      nameInp.onclick = (e) => e.stopPropagation();
      nameInp.oninput = () => {
        layer.name = nameInp.value;
        if (layer.id === activeLayerId) el('activeLayerTitle').textContent = `${layer.name} ativa`;
        autoSave();
      };

      (item.querySelector('.eye-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        layer.visible = isHidden;
        renderLayersPanel();
        autoSave();
      };

      (item.querySelector('.lock-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        layer.locked = !isLocked;
        renderLayersPanel();
        autoSave();
      };

      (item.querySelector('.del-btn') as HTMLButtonElement).onclick = (e) => {
        e.stopPropagation();
        if (layers.length <= 1) { toast('Mantenha pelo menos 1 layer.', true); return; }
        if (isLocked) { warnLocked(layer.name); return; }
        if (deleteArmedLayerId !== layer.id) {
          deleteArmedLayerId = layer.id;
          renderLayersPanel();
          toast(`Clique novamente para excluir "${layer.name}".`);
          window.setTimeout(() => {
            if (deleteArmedLayerId === layer.id) {
              deleteArmedLayerId = null;
              renderLayersPanel();
            }
          }, 3000);
          return;
        }
        deleteArmedLayerId = null;
        pushUndo();
        stage.layers = layers.filter((l) => l.id !== layer.id);
        for (const k of Object.keys(stage.props)) {
          if (parsePropKey(k)?.layerId === layer.id) delete stage.props[k];
        }
        for (const s of stage.spawns) {
          if (s.layerId === layer.id) s.layerId = undefined;
        }
        reindexLayersAsFloors(stage);
        if (selectedTile?.layerId === layer.id) selectedTile = null;
        if (activeLayerId === layer.id) activeLayerId = stage.layers[0].id;
        renderLayersPanel();
        renderElevOffsetsList();
        syncSelectedTilePanel();
        syncSpawnsList();
        updateValidationBar();
        autoSave();
        toast(`Layer "${layer.name}" removida — andares reindexados.`);
      };

      item.onclick = () => {
        activeLayerId = layer.id;
        renderLayersPanel();
      };

      list.appendChild(item);
    }

    el('activeLayerTitle').textContent = `${active.name} ativa`;
    const entInfo = rootEl.querySelector('#entActiveLayerInfo');
    if (entInfo) {
      entInfo.textContent = entPlacementMode === 'active-layer'
        ? `Colocando exclusivamente em "${active.name}" (Z${active.elev}).`
        : 'Colocando no tile exato sob o mouse (qualquer andar visível).';
    }
    syncNumInput(el<HTMLInputElement>('activeLayerElevNum'), active.elev, 0);
    syncNumInput(el<HTMLInputElement>('activeLayerZNum'), active.offsetZ ?? 0, 3);
    el('valFloors').textContent = `${layers.length} layer${layers.length === 1 ? '' : 's'}`;
  }

  function syncFormsFromStage(): void {
    defaultBackdropForStage(stage);
    const cfg = stage.paintedBackdrop!;

    el<HTMLInputElement>('metaName').value = stage.name;
    el<HTMLInputElement>('metaSub').value = stage.subtitle;
    el<HTMLInputElement>('metaId').value = stage.id;
    el<HTMLSelectElement>('metaTheme').value = stage.theme;
    const musicSel = document.getElementById('metaMusicTrack') as HTMLSelectElement | null;
    if (musicSel) musicSel.value = stage.musicTrack ?? '';
    el<HTMLInputElement>('metaTurnLimit').value = String(stage.turnLimit);
    el<HTMLInputElement>('metaMaxDeploy').value = String(stage.maxDeploy ?? 3);
    el<HTMLInputElement>('gridSizeInput').value = String(stage.gridSize);

    const bgThumb = el<HTMLImageElement>('bgThumb');
    if (stage.skyBackgroundUrl) {
      bgThumb.src = stage.skyBackgroundUrl;
      bgThumb.style.visibility = 'visible';
    } else {
      bgThumb.removeAttribute('src');
      bgThumb.style.visibility = 'hidden';
    }
    el<HTMLInputElement>('bgUrlInp').value = stage.skyBackgroundUrl?.startsWith('data:') ? '(upload local)' : (stage.skyBackgroundUrl ?? '');
    const floorThumb = el<HTMLImageElement>('floorThumb');
    if (cfg.imageUrl) {
      floorThumb.src = cfg.imageUrl;
      floorThumb.style.visibility = 'visible';
    } else {
      floorThumb.removeAttribute('src');
      floorThumb.style.visibility = 'hidden';
    }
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

    qsa<HTMLButtonElement>('[data-grid-preset]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.gridPreset) === stage.gridSize);
    });

    syncCalControls();
    renderLayersPanel();
    renderElevOffsetsList();
    syncSelectedTilePanel();
    syncSpawnsList();
    updateValidationBar();
    populateStagePicker();
  }

  function syncSelectedTilePanel(): void {
    const calBox = el('calSelectedTileBox');
    const inspBody = el('tileInspBody');

    const layer = selectedTile ? getLayerById(selectedTile.layerId) : undefined;
    const tile = selectedTile && layer ? layer.tiles[`${selectedTile.x},${selectedTile.y}`] : undefined;

    if (!selectedTile || !layer || !tile) {
      el('calSelTileTitle').textContent = 'Nenhum tile selecionado';
      el<HTMLInputElement>('calSelTileOff').disabled = true;
      el<HTMLInputElement>('calSelTileOffNum').disabled = true;
      el<HTMLButtonElement>('calSelTileReset').disabled = true;
      calBox.classList.remove('highlight');

      el('tileInspTitle').textContent = 'Clique com "⌖ Selecionar" no mapa';
      inspBody.classList.add('hidden');
      return;
    }

    const effElev = getLayerTileElev(layer, tile);
    const v = tile.offsetZ ?? 0;
    const label = `(${tile.x}, ${tile.y}) • Z${effElev}`;

    el('calSelTileTitle').textContent = `${layer.name} — ${label}`;
    const rng = el<HTMLInputElement>('calSelTileOff');
    const num = el<HTMLInputElement>('calSelTileOffNum');
    rng.disabled = false;
    num.disabled = false;
    rng.value = String(Math.max(-0.3, Math.min(0.3, v)));
    syncNumInput(num, v, 3);
    el<HTMLButtonElement>('calSelTileReset').disabled = false;
    calBox.classList.add('highlight');

    el('tileInspTitle').textContent = label;
    el('inspLayerBadge').textContent = `Layer: ${layer.name} (Z${layer.elev})`;
    el('inspActivateLayerBtn').classList.toggle('hidden', layer.id === activeLayerId);
    inspBody.classList.remove('hidden');
    el<HTMLInputElement>('inspOffRange').disabled = false;
    el<HTMLInputElement>('inspOffNum').disabled = false;
    el<HTMLInputElement>('inspOffRange').value = String(Math.max(-0.4, Math.min(0.4, v)));
    syncNumInput(el<HTMLInputElement>('inspOffNum'), v, 3);
    el<HTMLInputElement>('inspBlocked').checked = Boolean(tile.blocked);
    el<HTMLInputElement>('inspBlocked').disabled = false;
  }

  function syncSpawnsList(): void {
    const box = el('spawnsList');
    box.innerHTML = '';
    for (const s of stage.spawns) {
      const resolved = resolveStageTile(stage, s.x, s.y, s.layerId);
      const effZ = resolved ? resolved.elev : getElev(s.x, s.y);
      const layerTag = resolved?.layerName ? ` • ${resolved.layerName}` : '';
      const row = document.createElement('div');
      row.className = `spawn-row ${s.team}`;
      row.innerHTML = `
        <img src="./assets/portraits/${s.sprite}.webp" alt="${escHtml(s.name)}" />
        <div class="sr-meta">
          <strong>${escHtml(s.name)}${s.isBoss ? ' 👑' : ''} <span style="font-size:9.5px;color:#fde047">Nv ${s.lvl}</span></strong>
          <span>(${s.x}, ${s.y}) • Z${effZ}${layerTag} • Salto ${s.jump} • ${s.facing}</span>
        </div>
        <button type="button" class="sr-lvl" data-op="-" title="Diminuir nível" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">−</button>
        <button type="button" class="sr-lvl" data-op="+" title="Aumentar nível" style="background:#1c283e;border:1px solid rgba(223,195,125,0.3);color:#fae3a2;border-radius:4px;padding:1px 5px;cursor:pointer">+</button>
        <button type="button" class="sr-del" title="Remover">✕</button>
      `;
      row.querySelectorAll<HTMLButtonElement>('.sr-lvl').forEach((lb) => {
        lb.onclick = (e) => {
          e.stopPropagation();
          pushUndo();
          const delta = lb.dataset.op === '+' ? 1 : -1;
          s.lvl = Math.max(1, Math.min(20, s.lvl + delta));
          if (s.team === 'enemy') {
            s.maxHp = Math.max(30, s.maxHp + delta * 14);
            if (typeof s.atk === 'number') s.atk = Math.max(1, s.atk + delta * 2);
            if (typeof s.matk === 'number') s.matk = Math.max(1, s.matk + delta * 2);
            if (typeof s.def === 'number') s.def = Math.max(0, s.def + delta);
            if (typeof s.mdef === 'number') s.mdef = Math.max(0, s.mdef + delta);
          }
          syncSpawnsList();
          autoSave();
        };
      });
      row.onclick = () => {
        if (resolved?.layerId) {
          selectedTile = { layerId: resolved.layerId, x: s.x, y: s.y };
        }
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
    syncElevMapFromLayers(stage);
    const rep = validateStage(stage);
    el('valTiles').textContent = `${rep.walkableTiles} tiles`;
    el('valFloors').textContent = `${getLayers().length} layer${getLayers().length === 1 ? '' : 's'}`;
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
    const o = paintedProject(0, 0, 0, cfg, rect, false, 0);
    const hx = paintedProject(span, 0, 0, cfg, rect, false, 0);
    const hy = paintedProject(0, span, 0, cfg, rect, false, 0);
    const hz = paintedProject(0, 0, 1, cfg, rect, false, 0);
    return {
      origin: { x: o.sx, y: o.sy },
      x: { x: hx.sx, y: hx.sy },
      y: { x: hy.sx, y: hy.sy },
      z: { x: hz.sx, y: hz.sy },
    };
  }

  // ── INDEPENDENT LAYER PAINTING ──────────────────────────────────────
  function applySingleCell(x: number, y: number, targetLayerId?: string): boolean {
    const k = `${x},${y}`;
    const layer = (targetLayerId ? getLayerById(targetLayerId) : undefined) ?? getActiveLayer();

    if (tool === 'tile-add') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (layer.tiles[k]) return false;
      layer.tiles[k] = { x, y };
      return true;
    }

    if (tool === 'tile-erase') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (!layer.tiles[k]) return false;
      delete layer.tiles[k];
      deleteLayerProp(stage, x, y, layer.id);
      if (selectedTile?.layerId === layer.id && selectedTile.x === x && selectedTile.y === y) {
        selectedTile = null;
      }
      return true;
    }

    if (tool === 'elev-up') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      const existing = layer.tiles[k];
      if (!existing) {
        layer.tiles[k] = { x, y, elev: layer.elev };
        return true;
      }
      const next = Math.min(MAX_FLOOR_LIMIT, getLayerTileElev(layer, existing) + 1);
      if (next === getLayerTileElev(layer, existing)) return false;
      existing.elev = next;
      return true;
    }

    if (tool === 'elev-down') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      const existing = layer.tiles[k];
      if (!existing) return false;
      const cur = getLayerTileElev(layer, existing);
      if (cur <= 0) return false;
      existing.elev = cur - 1;
      return true;
    }

    // Terrain tools (strictly scoped to this layer's tile mesh!)
    if (tool === 'terr-stone' || tool === 'terr-grass' || tool === 'terr-sand' || tool === 'terr-water') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (!layer.tiles[k]) layer.tiles[k] = { x, y };
      const t = layer.tiles[k];
      delete t.bridge;
      t.terrain = tool === 'terr-water' ? 'water' : tool === 'terr-stone' ? 'stone' : tool === 'terr-grass' ? 'grass' : 'sand';
      return true;
    }

    if (tool === 'bridge-wood' || tool === 'bridge-stone') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (!layer.tiles[k]) layer.tiles[k] = { x, y };
      const bAxisSel = document.getElementById('bridgeAxis') as HTMLSelectElement | null;
      const axis: 'x' | 'y' = bAxisSel?.value === 'x' ? 'x' : 'y';
      layer.tiles[k].bridge = { axis, style: tool === 'bridge-wood' ? 'wood' : 'stone' };
      return true;
    }

    if (tool === 'stair') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (!layer.tiles[k]) layer.tiles[k] = { x, y };
      layer.tiles[k].stair = stairDir;
      return true;
    }

    if (tool === 'blocked') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (!layer.tiles[k]) layer.tiles[k] = { x, y };
      layer.tiles[k].blocked = true;
      return true;
    }

    if (tool === 'clear-meta') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      const t = layer.tiles[k];
      if (!t) return false;
      t.blocked = false;
      delete t.terrain;
      delete t.bridge;
      delete t.stair;
      return true;
    }

    if (tool.startsWith('prop-')) {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (tool === 'prop-erase') {
        return deleteLayerProp(stage, x, y, layer.id);
      }
      if (!layer.tiles[k]) layer.tiles[k] = { x, y };
      setLayerProp(stage, x, y, layer.id, tool.replace('prop-', '') as PropType);
      return true;
    }

    if (tool === 'deploy-tile' || tool === 'deploy-erase') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (!layer.tiles[k]) {
        if (tool === 'deploy-erase') return false;
        layer.tiles[k] = { x, y };
      }
      if (!stage.deployTiles) stage.deployTiles = [];
      const idx = stage.deployTiles.findIndex(
        (dt) => dt.x === x && dt.y === y && (!dt.layerId || dt.layerId === layer.id)
      );
      if (tool === 'deploy-erase') {
        if (idx < 0) return false;
        stage.deployTiles.splice(idx, 1);
        return true;
      }
      if (idx >= 0) return false;
      stage.deployTiles.push({ x, y, layerId: layer.id });
      return true;
    }

    if (tool === 'spawn-erase') {
      if (layer.locked) { warnLocked(layer.name); return false; }
      const before = stage.spawns.length;
      stage.spawns = stage.spawns.filter((s) => !spawnOccupiesLayerTile(s, x, y, layer.id));
      syncSpawnsList();
      return stage.spawns.length !== before;
    }

    if (tool.startsWith('spawn-')) {
      if (layer.locked) { warnLocked(layer.name); return false; }
      if (!layer.tiles[k]) layer.tiles[k] = { x, y };
      placeSpawn(tool, x, y, layer.id);
      syncSpawnsList();
      return true;
    }

    return false;
  }

  function applyFloodFill(sx: number, sy: number): void {
    const layer = getActiveLayer();
    if (layer.locked) { warnLocked(layer.name); return; }
    if (layer.tiles[`${sx},${sy}`]) return;
    const size = stage.gridSize;
    const q: Coord[] = [{ x: sx, y: sy }];
    const seen = new Set<string>([`${sx},${sy}`]);
    let changed = 0;
    while (q.length > 0) {
      const cur = q.shift()!;
      const k = `${cur.x},${cur.y}`;
      if (!layer.tiles[k]) {
        layer.tiles[k] = { x: cur.x, y: cur.y };
        changed++;
      }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cur.x + dx;
        const ny = cur.y + dy;
        if (nx < 0 || ny < 0 || nx >= size || ny >= size) continue;
        const nk = `${nx},${ny}`;
        if (seen.has(nk) || layer.tiles[nk]) continue;
        seen.add(nk);
        q.push({ x: nx, y: ny });
      }
    }
    if (changed > 0) toast(`${changed} tile(s) preenchidos em "${layer.name}".`);
  }

  function applyToolAt(cx: number, cy: number, px?: number, py?: number): void {
    if (tool === 'tile-select') {
      const top = px !== undefined && py !== undefined ? pickRenderedTile(px, py) : null;
      if (top) selectedTile = top;
      else {
        const active = getActiveLayer();
        selectedTile = active.tiles[`${cx},${cy}`] ? { layerId: active.id, x: cx, y: cy } : null;
      }
      syncSelectedTilePanel();
      return;
    }
    if (tool === 'tile-fill') {
      applyFloodFill(cx, cy);
      renderLayersPanel();
      updateValidationBar();
      autoSave();
      return;
    }
    const isEntTool = tool.startsWith('prop-') || tool.startsWith('spawn-') || tool.startsWith('deploy-');
    let targetLayerId: string | undefined;
    if (isEntTool) {
      if (entPlacementMode === 'active-layer') {
        targetLayerId = getActiveLayer().id;
      } else if (px !== undefined && py !== undefined) {
        const picked = pickEditorRef(px, py);
        targetLayerId = picked.ref?.layerId ?? getActiveLayer().id;
        if (picked.ref) { cx = picked.ref.x; cy = picked.ref.y; }
      }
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
      if (applySingleCell(c.x, c.y, targetLayerId)) changed = true;
    }
    if (changed) {
      syncElevMapFromLayers(stage);
      renderLayersPanel();
      syncSelectedTilePanel();
      updateValidationBar();
      const targetLayer = targetLayerId ? getLayerById(targetLayerId) : getActiveLayer();
      const lt = targetLayer?.tiles[`${cx},${cy}`];
      const hv = lt && targetLayer ? getLayerTileElev(targetLayer, lt) : getElev(cx, cy);
      setCursorCoordText(`(${cx}, ${cy}) • ${hv < 0 ? 'Vazio' : `Z${hv}`}`);
      autoSave();
    }
  }

  function spawnOccupiesLayerTile(s: StageUnitSpawn, x: number, y: number, layerId?: string): boolean {
    if (s.x !== x || s.y !== y) return false;
    if (!layerId) return true;
    const resolved = resolveStageTile(stage, s.x, s.y, s.layerId)?.layerId ?? s.layerId;
    return resolved === layerId;
  }

  function placeSpawn(toolId: string, x: number, y: number, layerId?: string): void {
    const makeHeroSpawn = (hid: 'h1' | 'h2' | 'h3' | 'h4' | 'h5', cid: keyof typeof HERO_CLASSES): StageUnitSpawn => {
      const cls = HERO_CLASSES[cid];
      const base = DEFAULT_HERO_SPAWN_BASE[hid];
      return {
        id: hid, name: cls.name, lvl: 1, team: 'hero', role: cls.role,
        emblem: cls.emblem, emblemBg: cls.emblemBg, sprite: cls.sprite, x, y, facing: spawnFacing,
        maxHp: base.maxHp, maxPa: base.maxPa, maxPm: base.maxPm, spd: base.spd,
        jump: Math.max(base.jump, spawnJump), flying: false, layerId,
        skills: [...cls.skills], passiveId: cls.passiveId, ultimateId: cls.ultimateId,
      };
    };
    const heroDefs: Record<string, StageUnitSpawn> = {
      'spawn-h1': makeHeroSpawn('h1', 'swordsman'),
      'spawn-h2': makeHeroSpawn('h2', 'archer_novice'),
      'spawn-h3': makeHeroSpawn('h3', 'acolyte'),
      'spawn-h4': makeHeroSpawn('h4', 'thief'),
      'spawn-h5': makeHeroSpawn('h5', 'mage'),
    };
    if (heroDefs[toolId]) {
      stage.spawns = stage.spawns.filter(
        (s) => s.id !== heroDefs[toolId].id && !spawnOccupiesLayerTile(s, x, y, layerId)
      );
      stage.spawns.push(heroDefs[toolId]);
      return;
    }

    const enemyMap: Record<string, {
      name: string;
      sprite: SpriteId;
      role: string;
      hp: number;
      bg: string;
      spd: number;
      skills: string[];
      flying?: boolean;
      emblem?: string;
      atk?: number;
      matk?: number;
      def?: number;
      mdef?: number;
      kbResist?: number;
      boss?: boolean;
    }> = {
      'spawn-harpy-wind': { name: 'Harpia Vento', sprite: 'harpy-wind', role: 'Voador • Vento', hp: 82, bg: '#7e22ce', spd: 12, skills: ['garras', 'rajada_vento'], flying: true, emblem: '🪶' },
      'spawn-harpy-claw': { name: 'Harpia Garra', sprite: 'harpy-claw', role: 'Voador • Fera', hp: 88, bg: '#9a3412', spd: 15, skills: ['garras', 'rajada_vento'], flying: true, emblem: '🪶' },
      'spawn-harpy-storm': { name: 'Harpia Tempestade', sprite: 'harpy-storm', role: 'Elite • Raio', hp: 112, bg: '#1d4ed8', spd: 16, skills: ['raio_borrasca', 'garras'], flying: true, emblem: '🪶' },
      'spawn-harpy-queen': { name: 'Harpia Rainha', sprite: 'harpy-queen', role: 'Mini-Boss • Voador', hp: 138, bg: '#991b1b', spd: 10, skills: ['rajada_real', 'garras'], flying: true, emblem: '👑', boss: true },
      'spawn-stone-golem': { name: 'Golem de Pedra', sprite: 'stone-golem', role: 'Terrestre • Tanque', hp: 175, bg: '#475569', spd: 8, skills: ['esmagamento_sismico'], flying: false, emblem: '🪨', atk: 24, def: 16, mdef: 8, kbResist: 1 },
      'spawn-cloud-mage': { name: 'Mago das Nuvens', sprite: 'cloud-mage', role: 'Flutuante • Raio', hp: 96, bg: '#0284c7', spd: 14, skills: ['relampago_nuvem', 'rajada_vento'], flying: true, emblem: '⚡', matk: 26, def: 7, mdef: 14 },
      'spawn-shield-warden': { name: 'Sentinela Blindado', sprite: 'shield-warden', role: 'Elite • Escudo', hp: 148, bg: '#991b1b', spd: 10, skills: ['investida_escudo', 'garras'], flying: false, emblem: '🛡', atk: 22, def: 15, mdef: 10, kbResist: 1 },
      'spawn-sewer-rat': { name: 'Rato de Esgoto', sprite: 'sewer-rat', role: 'Terrestre • Veloz', hp: 52, bg: '#57534e', spd: 16, skills: ['mordida_infecta'], flying: false, emblem: '🐀', atk: 12, def: 4, mdef: 3 },
      'spawn-sludge-slime': { name: 'Lodo Tóxico', sprite: 'sludge-slime', role: 'Terrestre • Ácido', hp: 72, bg: '#15803d', spd: 9, skills: ['jato_acido', 'mordida_infecta'], flying: false, emblem: '🧪', matk: 14, def: 7, mdef: 6 },
      'spawn-sewer-goblin': { name: 'Goblin Catador', sprite: 'sewer-goblin', role: 'Terrestre • KB', hp: 62, bg: '#b45309', spd: 14, skills: ['bomba_sucata', 'empurrao_cano'], flying: false, emblem: '💣', atk: 14, def: 6, mdef: 5 },
      'spawn-rat-king': { name: 'Rei dos Esgotos', sprite: 'rat-king', role: 'BOSS • Esgoto', hp: 155, bg: '#7f1d1d', spd: 12, skills: ['rugido_esgoto', 'bomba_sucata', 'mordida_infecta'], flying: false, emblem: '👑', atk: 18, matk: 16, def: 10, mdef: 8, kbResist: 1, boss: true },
    };
    const e = enemyMap[toolId];
    if (!e) return;
    stage.spawns = stage.spawns.filter((s) => !spawnOccupiesLayerTile(s, x, y, layerId));
    let n = 1;
    while (stage.spawns.some((s) => s.id === `e${n}`)) n++;
    const lvlSteps = Math.max(0, spawnLvl - 1);
    const isBossFlag = Boolean(spawnBoss || e.boss);
    const scaledHp = Math.round((e.hp + lvlSteps * 14) * (spawnBoss && !e.boss ? 1.25 : 1));
    stage.spawns.push({
      id: `e${n}`,
      name: e.name,
      lvl: spawnLvl,
      team: 'enemy',
      role: e.role,
      emblem: isBossFlag ? '👑' : (e.emblem ?? '🪶'),
      emblemBg: e.bg,
      sprite: e.sprite,
      x,
      y,
      facing: spawnFacing,
      maxHp: scaledHp,
      maxPa: 2,
      maxPm: e.sprite === 'stone-golem' ? 2 : 3,
      spd: e.spd,
      jump: e.flying ? Math.max(2, spawnJump) : Math.max(1, spawnJump),
      flying: e.flying ?? false,
      atk: (e.atk ?? 6) + lvlSteps * 2,
      matk: (e.matk ?? 5) + lvlSteps * 2,
      def: (e.def ?? 3) + lvlSteps,
      mdef: (e.mdef ?? 3) + lvlSteps,
      kbResist: e.kbResist,
      isBoss: isBossFlag,
      layerId,
      skills: [...e.skills],
    });
    if (spawnBoss && !e.boss) {
      spawnBoss = false;
      const bossChk = document.getElementById('spawnBoss') as HTMLInputElement | null;
      if (bossChk) bossChk.checked = false;
    }
  }

  function resizeGrid(nextSize: number): void {
    const size = Math.max(4, Math.min(24, Math.floor(nextSize)));
    if (size === stage.gridSize) return;
    pushUndo();
    const inBounds = (c: Coord) => c.x >= 0 && c.y >= 0 && c.x < size && c.y < size;
    stage.gridSize = size;
    for (const l of getLayers()) {
      const nextTiles: Record<string, StageLayerTile> = {};
      for (const [k, t] of Object.entries(l.tiles)) {
        if (inBounds(t)) nextTiles[k] = t;
      }
      l.tiles = nextTiles;
    }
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
    stage.deployTiles = (stage.deployTiles ?? []).filter(inBounds);
    stage.spawns = stage.spawns.filter((s) => inBounds(s));

    const nextProps: Record<string, PropType> = {};
    for (const [k, v] of Object.entries(stage.props)) {
      const parsed = parsePropKey(k);
      if (parsed && parsed.x >= 0 && parsed.y >= 0 && parsed.x < size && parsed.y < size) {
        nextProps[k] = v;
      }
    }
    stage.props = nextProps;
    syncElevMapFromLayers(stage);
    syncFormsFromStage();
    autoSave();
    toast(`Malha redimensionada para ${size}×${size}.`);
  }

  // ── SAVE / DELETE STAGE ─────────────────────────────────────────────
  async function saveCurrentStage(): Promise<boolean> {
    syncElevMapFromLayers(stage);
    stage.name = stage.name.trim() || 'Fase Customizada';
    stage.id = stage.id.toLowerCase().trim().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || `fase-${Date.now().toString(36)}`;
    const res = await saveStageToProject(cleanStageForOutput(stage));
    if (!res.ok) {
      toast(res.error ?? 'Erro ao salvar fase.', true);
      return false;
    }
    if (res.savedTo === 'disk') {
      diskAvailable = true;
      updateDiskBadge();
      const idx = projectStages.findIndex((s) => s.id === stage.id);
      if (idx >= 0) projectStages[idx] = cloneStage(stage);
      else projectStages.push(cloneStage(stage));
      currentStageRef = `project:${stage.id}`;
      saveSelectedStageRef(currentStageRef);
      populateStagePicker();
      toast(`💾 Salvo em assets/stages/${res.fileName}!`);
    } else if (res.savedTo === 'github') {
      updateDiskBadge();
      const idx = projectStages.findIndex((s) => s.id === stage.id);
      if (idx >= 0) projectStages[idx] = cloneStage(stage);
      else projectStages.push(cloneStage(stage));
      currentStageRef = `project:${stage.id}`;
      saveSelectedStageRef(currentStageRef);
      populateStagePicker();
      if (res.error) {
        toast(`☁ Commit enviado (${res.fileName}), mas: ${res.error}`, true);
      } else {
        toast(`☁ Commit salvo no GitHub (${res.fileName})! O Pages atualiza em ~1 min.`);
      }
    } else {
      currentStageRef = `custom:${stage.id}`;
      saveSelectedStageRef(currentStageRef);
      populateStagePicker();
      toast('💾 Salvo no navegador (clique em "● Local" para conectar ao GitHub).');
    }
    autoSave();
    isDirty = false;
    options?.onStageSaved?.(cloneStage(stage), res.savedTo === 'disk' || res.savedTo === 'github');
    return true;
  }

  // ── RENDER LOOP (TRUE INDEPENDENT OVERLAPPING LAYERS) ───────────────
  function render(): void {
    const cfg = stage.paintedBackdrop!;
    ctx.clearRect(0, 0, viewW, viewH);

    // Checkerboard base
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
    const layers = getLayers();
    const active = getActiveLayer();

    const brushPreviewSet = new Set<string>();
    if (hoverTile && tool !== 'pan' && tool !== 'tile-select' && tool !== 'tile-fill' && !tool.startsWith('prop-') && !tool.startsWith('spawn-')) {
      for (const c of getBrushCells(hoverTile.x, hoverTile.y)) brushPreviewSet.add(`${c.x},${c.y}`);
    }

    // Ghost plane for the ACTIVE layer (so you can ALWAYS add overlapping tiles at any (x,y)!)
    if (activeTab === 'tiles' && view.ghostGrid) {
      const planeOff = active.offsetZ ?? 0;
      ctx.save();
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const k = `${x},${y}`;
          if (active.tiles[k]) continue;
          const q = paintedTileCorners(x, y, active.elev, cfg, rect, planeOff);
          ctx.beginPath();
          ctx.moveTo(q[0].x, q[0].y); ctx.lineTo(q[1].x, q[1].y); ctx.lineTo(q[2].x, q[2].y); ctx.lineTo(q[3].x, q[3].y);
          ctx.closePath();
          if (brushPreviewSet.has(k)) {
            ctx.fillStyle = rgbCss(getLayerColor(active), 0.28);
            ctx.fill();
            ctx.strokeStyle = active.locked ? '#fca5a5' : '#fef08a';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          } else {
            ctx.strokeStyle = 'rgba(220, 232, 248, 0.20)';
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // Bucket ALL visible layer tiles by diagonal sum (back-to-front!),
    // then sort within each slice by visual height ascending so elevated overlapping tiles draw ON TOP!
    interface DrawTile { layer: StageLayerDef; tile: StageLayerTile; layerIdx: number; score: number }
    const buckets = new Map<number, DrawTile[]>();
    layers.forEach((layer, layerIdx) => {
      if (!isLayerVisible(layer)) return;
      for (const tile of Object.values(layer.tiles)) {
        const s = tile.x + tile.y;
        if (!buckets.has(s)) buckets.set(s, []);
        buckets.get(s)!.push({ layer, tile, layerIdx, score: getVisualScore(layer, tile, layerIdx) });
      }
    });

    for (let sum = 0; sum <= (size - 1) * 2; sum++) {
      const slice = buckets.get(sum);
      if (slice) {
        slice.sort((a, b) => a.score - b.score);
        for (const item of slice) {
          const { layer, tile } = item;
          const { x, y } = tile;
          const k = `${x},${y}`;
          const elev = getLayerTileElev(layer, tile);
          const offZ = getLayerTileOffsetZ(layer, tile);
          const q = paintedTileCorners(x, y, elev, cfg, rect, offZ);
          const c = paintedProject(x, y, elev, cfg, rect, false, offZ);
          const rgb = getLayerColor(layer);
          const isLocked = Boolean(layer.locked);
          const isDimmed = activeTab === 'tiles' && view.dimInactive && layer.id !== active.id && !view.soloFloor;
          const opMult = isDimmed ? 0.36 : 1.0;
          const isBlocked = tile.blocked === true;
          const isSelected = selectedTile?.layerId === layer.id && selectedTile.x === x && selectedTile.y === y;
          const tileTerr = tile.terrain;
          const isWater = tileTerr === 'water';
          const isBridge = Boolean(tile.bridge);
          const isStair = Boolean(tile.stair);

          // 3D side skirts
          if (view.skirts3D && (elev > 0 || Math.abs(offZ) > 0.01)) {
            const sh = Math.min(26, 12 * cam.zoom);
            const drawSk = (a: Coord, b: Coord, col: string) => {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
              ctx.lineTo(b.x, b.y + sh); ctx.lineTo(a.x, a.y + sh);
              ctx.closePath();
              ctx.fillStyle = col;
              ctx.fill();
            };
            drawSk(q[3], q[2], `rgba(${Math.round(rgb[0] * 0.58)}, ${Math.round(rgb[1] * 0.58)}, ${Math.round(rgb[2] * 0.58)}, ${0.42 * view.gridOpacity * opMult})`);
            drawSk(q[2], q[1], `rgba(${Math.round(rgb[0] * 0.34)}, ${Math.round(rgb[1] * 0.34)}, ${Math.round(rgb[2] * 0.34)}, ${0.50 * view.gridOpacity * opMult})`);
          }

          traceRoundedQuad(ctx, q, 0.14);

          if (view.elevColors) {
            let fillA = 0.32 * view.gridOpacity * opMult;
            let r = rgb[0], g = rgb[1], b = rgb[2];
            if (activeTab === 'terrain') {
              if (tileTerr === 'stone') { r = 203; g = 213; b = 225; fillA = 0.42 * view.gridOpacity; }
              if (tileTerr === 'grass') { r = 132; g = 204; b = 22; fillA = 0.42 * view.gridOpacity; }
              if (tileTerr === 'sand') { r = 234; g = 197; b = 132; fillA = 0.42 * view.gridOpacity; }
            }
            if (isWater && !isBridge) { r = 56; g = 189; b = 248; fillA = 0.44 * view.gridOpacity * opMult; }
            if (isBridge) { r = 217; g = 152; b = 78; fillA = 0.44 * view.gridOpacity * opMult; }
            if (isBlocked) { r = 239; g = 68; b = 68; fillA = 0.48 * view.gridOpacity * opMult; }
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${fillA})`;
            ctx.fill();
            const isDeployTile = (stage.deployTiles ?? []).some(
              (dt) => dt.x === x && dt.y === y && (!dt.layerId || dt.layerId === layer.id)
            );
            if (isDeployTile) {
              ctx.fillStyle = `rgba(56, 189, 248, ${0.42 * view.gridOpacity * opMult})`;
              ctx.fill();
              ctx.strokeStyle = `rgba(125, 211, 252, ${0.95 * opMult})`;
              ctx.lineWidth = 2.0;
              ctx.stroke();
            }
          }

          if (view.wireframe) {
            ctx.save();
            if (isLocked && activeTab === 'tiles') ctx.setLineDash([4, 3]);
            ctx.strokeStyle = isSelected
              ? '#fef08a'
              : isBlocked
              ? `rgba(254, 150, 150, ${0.9 * view.gridOpacity * opMult})`
              : isLocked && activeTab === 'tiles'
              ? `rgba(248, 250, 252, ${0.58 * view.gridOpacity})`
              : `rgba(255, 250, 224, ${0.8 * view.gridOpacity * opMult})`;
            ctx.lineWidth = isSelected ? 2.9 : 1.15;
            ctx.stroke();
            ctx.restore();
          }

          const isExactHoverRef = hoverRef?.layerId === layer.id && hoverRef.x === x && hoverRef.y === y;
          if (brushPreviewSet.has(k) && layer.id === active.id) {
            ctx.fillStyle = isLocked ? 'rgba(239, 68, 68, 0.34)' : 'rgba(255, 250, 200, 0.30)';
            ctx.fill();
            ctx.strokeStyle = isLocked ? '#fca5a5' : '#ffffff';
            ctx.lineWidth = 2.0;
            ctx.stroke();
          } else if (isExactHoverRef || (hoverTile?.x === x && hoverTile?.y === y && activeTab === 'tiles' && layer.id === active.id)) {
            const isEnt = activeTab === 'entities';
            ctx.fillStyle = isEnt ? 'rgba(52, 211, 153, 0.34)' : 'rgba(255, 255, 220, 0.24)';
            ctx.fill();
            ctx.strokeStyle = isEnt ? '#6ee7b7' : '#fef08a';
            ctx.lineWidth = 2.6;
            ctx.stroke();
          }

          if (view.gridOpacity > 0.3 && c.tw > 38) {
            ctx.font = '700 9.5px Inter, sans-serif';
            ctx.textAlign = 'center';
            const tag = isLocked && activeTab === 'tiles'
              ? `🔒${elev}`
              : isBlocked
              ? 'BLK'
              : isStair
              ? `↕${elev}`
              : Math.abs(tile.offsetZ ?? 0) > 0.0005 || tile.elev !== undefined
              ? `${elev}*`
              : `${elev}`;
            ctx.fillStyle = `rgba(10, 14, 24, ${0.76 * opMult})`;
            ctx.fillText(tag, c.sx + 0.7, c.sy + 3.7);
            ctx.fillStyle = isBlocked ? '#fecaca' : `rgba(255, 253, 244, ${opMult})`;
            ctx.fillText(tag, c.sx, c.sy + 3);
          }
        }
      }

      // Draw props & units strictly on their owning layer tile in painter's order
      if (view.showEntities) {
        if (slice) {
          for (const item of slice) {
            const { layer, tile } = item;
            const propMatch = getLayerProp(stage.props, stage, tile.x, tile.y, layer.id);
            if (!propMatch || !bank.props[propMatch.prop]) continue;
            const elev = getLayerTileElev(layer, tile);
            const offZ = getLayerTileOffsetZ(layer, tile);
            const pImg = bank.props[propMatch.prop];
            const c = paintedProject(tile.x, tile.y, elev, cfg, rect, false, offZ);
            const s = c.tw * (propMatch.prop === 'pillar' ? 1.0 : propMatch.prop === 'pillar-broken' ? 0.9 : 0.72);
            const isDimmed = activeTab === 'tiles' && view.dimInactive && layer.id !== active.id && !view.soloFloor;
            ctx.save();
            if (isDimmed) ctx.globalAlpha = 0.42;
            ctx.drawImage(pImg, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.14, s, s);
            ctx.restore();
          }
        }

        const sliceSpawns: Array<{ u: StageUnitSpawn; c: ReturnType<typeof paintedProject>; layer?: StageLayerDef }> = [];
        for (const u of stage.spawns) {
          if (u.x + u.y !== sum) continue;
          const resolved = resolveStageTile(stage, u.x, u.y, u.layerId);
          const uLayer = resolved?.layerId ? getLayerById(resolved.layerId) : undefined;
          if (uLayer && !isLayerVisible(uLayer)) continue;
          const c = resolved
            ? paintedProject(u.x, u.y, resolved.elev, cfg, rect, false, resolved.offsetZ)
            : paintedProject(u.x, u.y, Math.max(0, getElev(u.x, u.y)), cfg, rect, true);
          sliceSpawns.push({ u, c, layer: uLayer });
        }
        sliceSpawns.sort((a, b) => a.c.sy - b.c.sy);
        for (const { u, c, layer: uLayer } of sliceSpawns) {
          const spr = bank.sprites[u.sprite];
          if (!spr) continue;
          const s = c.tw * (u.isBoss ? 1.15 : u.flying ? 1.06 : 0.95);
          const isDimmed = uLayer && activeTab === 'tiles' && view.dimInactive && uLayer.id !== active.id && !view.soloFloor;
          ctx.save();
          if (isDimmed) ctx.globalAlpha = 0.42;
          ctx.fillStyle = 'rgba(16, 22, 36, 0.32)';
          ctx.beginPath();
          ctx.ellipse(c.sx, c.sy + 2, c.tw * 0.25, c.th * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.drawImage(spr, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.12 - (u.flying ? 8 * cam.zoom : 0), s, s);
          ctx.restore();
        }
      }
    }

    // Translucent Ghost Preview when placing a Prop or Unit in the Entities tab!
    if (activeTab === 'entities' && hoverRef && (tool.startsWith('prop-') || tool.startsWith('spawn-')) && tool !== 'prop-erase' && tool !== 'spawn-erase') {
      const hLayer = getLayerById(hoverRef.layerId);
      const hTile = hLayer?.tiles[`${hoverRef.x},${hoverRef.y}`];
      if (hLayer && hTile) {
        const he = getLayerTileElev(hLayer, hTile);
        const ho = getLayerTileOffsetZ(hLayer, hTile);
        const c = paintedProject(hTile.x, hTile.y, he, cfg, rect, false, ho);
        ctx.save();
        ctx.globalAlpha = 0.62;
        if (tool.startsWith('prop-')) {
          const pName = tool.replace('prop-', '') as PropType;
          const pImg = bank.props[pName];
          if (pImg) {
            const s = c.tw * (pName === 'pillar' ? 1.0 : pName === 'pillar-broken' ? 0.9 : 0.72);
            ctx.drawImage(pImg, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.14, s, s);
          }
        } else {
          const spriteKey: Record<string, SpriteId> = {
            'spawn-h1': 'knight', 'spawn-h2': 'archer', 'spawn-h3': 'priestess',
            'spawn-h4': 'thief', 'spawn-h5': 'mage',
            'spawn-harpy-wind': 'harpy-wind', 'spawn-harpy-claw': 'harpy-claw',
            'spawn-harpy-storm': 'harpy-storm', 'spawn-harpy-queen': 'harpy-queen',
            'spawn-stone-golem': 'stone-golem', 'spawn-cloud-mage': 'cloud-mage',
            'spawn-shield-warden': 'shield-warden',
            'spawn-sewer-rat': 'sewer-rat', 'spawn-sludge-slime': 'sludge-slime',
            'spawn-sewer-goblin': 'sewer-goblin', 'spawn-rat-king': 'rat-king',
          };
          const spr = bank.sprites[spriteKey[tool]];
          if (spr) {
            const s = c.tw * 1.0;
            ctx.drawImage(spr, c.sx - s / 2, c.sy - s * 0.88 + c.th * 0.12, s, s);
          }
        }
        ctx.restore();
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
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      const defs: Array<[HandleId, string, string]> = [
        ['origin', '#facc15', 'O'],
        ['x', '#ef4444', 'X'],
        ['y', '#3b82f6', 'Y'],
        ['z', '#22c55e', 'Z'],
      ];
      const touchUi = isTouchMode();
      const baseR = touchUi ? 15.5 : 11.5;
      for (const [id, col, lbl] of defs) {
        const pt = handles[id];
        const activeH = draggingHandle === id || touchDraggingHandle === id;
        if (touchUi || activeH) {
          ctx.save();
          ctx.strokeStyle = activeH ? col : 'rgba(255, 255, 255, 0.32)';
          ctx.lineWidth = activeH ? 2.5 : 1.5;
          ctx.setLineDash(activeH ? [] : [4, 3]);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 28, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = col;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, activeH ? baseR + 2 : baseR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = touchUi ? '800 13px Inter, sans-serif' : '800 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#0f172a';
        ctx.fillText(lbl, pt.x, pt.y + (touchUi ? 4.5 : 4));
      }
      ctx.restore();
    }

    if (isVisible && !disposed) {
      rafId = requestAnimationFrame(render);
    }
  }

  // ── UI WIRING ────────────────────────────────────────────────────────
  function setActiveTool(t: PaintTool): void {
    tool = t;
    qsa<HTMLButtonElement>('.tool-btn').forEach((x) => {
      x.classList.toggle('active', x.dataset.tool === t);
    });
    // Preset sensible jump attribute when switching hero/enemy spawn tool
    const defaultJump: Record<string, number> = {
      'spawn-h1': 1,
      'spawn-h2': 2,
      'spawn-h3': 1,
      'spawn-h4': 2,
      'spawn-h5': 1,
      'spawn-harpy-wind': 2,
      'spawn-harpy-claw': 2,
      'spawn-harpy-storm': 2,
      'spawn-harpy-queen': 2,
      'spawn-stone-golem': 1,
      'spawn-cloud-mage': 2,
      'spawn-shield-warden': 1,
      'spawn-sewer-rat': 2,
      'spawn-sludge-slime': 1,
      'spawn-sewer-goblin': 2,
      'spawn-rat-king': 2,
    };
    if (defaultJump[t] !== undefined) {
      spawnJump = defaultJump[t];
      const ji = rootEl.querySelector('#spawnJump') as HTMLInputElement | null;
      if (ji) ji.value = String(spawnJump);
    }
  }

  function setBrushSize(sz: number): void {
    brushSize = sz;
    qsa<HTMLButtonElement>('[data-brush-size]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.brushSize) === sz);
    });
    const txt = `${sz}×${sz}${sz >= 3 && brushShape === 'diamond' ? ' ◆' : ''}`;
    el('brushBadge').textContent = txt;
    el('terrainBrushBadge').textContent = txt;
  }

  function setTab(t: EditorTab): void {
    activeTab = t;
    qsa<HTMLButtonElement>('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    qsa<HTMLElement>('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== `panel-${t}`));
    view.showHandles = t === 'calibrate';
    el<HTMLInputElement>('togHandles').checked = view.showHandles;
    el('canvasModeBadge').textContent = TAB_LABELS[t];
    const defaultTool = DEFAULT_TOOL_BY_TAB[t];
    if (defaultTool) setActiveTool(defaultTool);
    if (t === 'calibrate') { syncCalControls(); renderElevOffsetsList(); }
    if (t === 'tiles') renderLayersPanel();
  }

  const sidebarEl = rootEl.querySelector<HTMLElement>('#editorSidebar');
  const backdropEl = rootEl.querySelector<HTMLElement>('#drawerBackdrop');
  const drawerToggleBtn = rootEl.querySelector<HTMLButtonElement>('#drawerToggleBtn');
  const drawerCloseBtn = rootEl.querySelector<HTMLButtonElement>('#drawerCloseBtn');
  const viewToggleBtn = rootEl.querySelector<HTMLButtonElement>('#viewToggleBtn');
  const viewBarEl = rootEl.querySelector<HTMLElement>('#editorViewBar');

  const setDrawerOpen = (open: boolean): void => {
    sidebarEl?.classList.toggle('open', open);
    backdropEl?.classList.toggle('open', open);
    drawerToggleBtn?.classList.toggle('active', open);
    drawerToggleBtn?.setAttribute('aria-expanded', open ? 'true' : 'false');
    backdropEl?.setAttribute('aria-hidden', open ? 'false' : 'true');
  };
  const setViewBarOpen = (open: boolean): void => {
    viewBarEl?.classList.toggle('open', open);
    viewToggleBtn?.classList.toggle('active', open);
    viewToggleBtn?.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  if (drawerToggleBtn) {
    drawerToggleBtn.onclick = () => {
      const next = !sidebarEl?.classList.contains('open');
      if (next) setViewBarOpen(false);
      setDrawerOpen(next);
      haptic(6);
    };
  }
  if (drawerCloseBtn) drawerCloseBtn.onclick = () => setDrawerOpen(false);
  if (backdropEl) backdropEl.onclick = () => setDrawerOpen(false);
  if (viewToggleBtn) {
    viewToggleBtn.onclick = () => {
      const next = !viewBarEl?.classList.contains('open');
      if (next) setDrawerOpen(false);
      setViewBarOpen(next);
      haptic(6);
    };
  }

  qsa<HTMLButtonElement>('.tab-btn').forEach((b) => {
    b.onclick = () => setTab(b.dataset.tab as EditorTab);
  });
  qsa<HTMLButtonElement>('.tool-btn').forEach((b) => {
    b.onclick = () => {
      setActiveTool(b.dataset.tool as PaintTool);
      haptic(6);
      if (isTouchMode() && sidebarEl?.contains(b)) setDrawerOpen(false);
    };
  });
  qsa<HTMLButtonElement>('[data-brush-size]').forEach((b) => {
    b.onclick = () => {
      setBrushSize(Number(b.dataset.brushSize));
      haptic(4);
    };
  });
  qsa<HTMLButtonElement>('[data-brush-shape]').forEach((b) => {
    b.onclick = () => {
      brushShape = b.dataset.brushShape as BrushShape;
      qsa<HTMLButtonElement>('[data-brush-shape]').forEach((x) => x.classList.toggle('active', x === b));
      setBrushSize(brushSize);
    };
  });

  // Top bar actions
  el<HTMLSelectElement>('stagePicker').onchange = async (e) => {
    const val = (e.target as HTMLSelectElement).value;
    undoStack = [];
    redoStack = [];
    if (val === 'draft') stage = cloneStage(loadDraftStage() ?? STAGES[0]);
    else if (val.startsWith('project:')) {
      const id = val.slice('project:'.length);
      const found = projectStages.find((s) => s.id === id);
      if (found) stage = cloneStage(found);
    } else if (val.startsWith('builtin:')) {
      stage = cloneStage(STAGES[Number(val.slice('builtin:'.length))]);
    } else if (val.startsWith('custom:')) {
      const id = val.slice('custom:'.length);
      const found = loadCustomStages().find((s) => s.id === id);
      if (found) stage = cloneStage(found);
    }
    currentStageRef = val;
    saveSelectedStageRef(val);
    selectedTile = null;
    defaultBackdropForStage(stage);
    activeLayerId = stage.layers![stage.layers!.length - 1]?.id ?? stage.layers![0].id;
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    isDirty = false;
    toast(`Carregado: ${stage.name}`);
  };

  el('newStageBtn').onclick = async () => {
    pushUndo();
    stage = createBlankStage(10);
    defaultBackdropForStage(stage);
    currentStageRef = 'draft';
    saveSelectedStageRef('draft');
    selectedTile = null;
    activeLayerId = stage.layers![0].id;
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast('Nova fase em branco criada!');
  };

  el('saveStageBtn').onclick = () => { void saveCurrentStage(); };

  el('delStageBtn').onclick = async () => {
    if (!currentStageRef.startsWith('project:') && !currentStageRef.startsWith('custom:')) return;
    const id = currentStageRef.slice(currentStageRef.indexOf(':') + 1);
    if (!deleteStageArmed) {
      deleteStageArmed = true;
      toast(`Clique novamente na lixeira para excluir "${stage.name}".`);
      window.setTimeout(() => { deleteStageArmed = false; }, 3000);
      return;
    }
    deleteStageArmed = false;
    await deleteStageFromProject(id);
    projectStages = projectStages.filter((s) => s.id !== id);
    const remaining = loadCustomStages().filter((s) => s.id !== id);
    localStorage.setItem(CUSTOM_STAGES_KEY, JSON.stringify(remaining));
    options?.onStageDeleted?.(id);
    if (projectStages.length > 0) {
      stage = cloneStage(projectStages[0]);
      currentStageRef = `project:${projectStages[0].id}`;
    } else {
      stage = cloneStage(STAGES[0]);
      currentStageRef = 'builtin:0';
    }
    defaultBackdropForStage(stage);
    saveSelectedStageRef(currentStageRef);
    activeLayerId = stage.layers![stage.layers!.length - 1]?.id ?? stage.layers![0].id;
    await refreshStageImages();
    syncFormsFromStage();
    isDirty = false;
    toast('Fase salva removida.');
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
  const mUndoBtn = rootEl.querySelector<HTMLButtonElement>('#mobileUndoBtn');
  const mRedoBtn = rootEl.querySelector<HTMLButtonElement>('#mobileRedoBtn');
  if (mUndoBtn) mUndoBtn.onclick = () => { doUndo(); haptic(6); };
  if (mRedoBtn) mRedoBtn.onclick = () => { doRedo(); haptic(6); };

  const fsBtn = rootEl.querySelector<HTMLButtonElement>('#fullscreenBtn');
  const syncFsBtn = () => {
    if (!fsBtn) return;
    const active = Boolean(document.fullscreenElement);
    fsBtn.classList.toggle('active', active);
    fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    fsBtn.title = active ? 'Sair da tela cheia' : 'Tela cheia';
  };
  if (fsBtn) {
    fsBtn.onclick = async () => {
      if (document.fullscreenElement) await exitImmersive();
      else await enterImmersiveLandscape();
      syncFsBtn();
      resize();
      updateScaleReadout();
    };
  }
  const onFsChange = () => { syncFsBtn(); if (isVisible && !disposed) { resize(); updateScaleReadout(); } };
  document.addEventListener('fullscreenchange', onFsChange);
  syncFsBtn();

  const wireMirror = (mobileId: string, targetId: string, closeDrawerAfter = false) => {
    const mb = rootEl.querySelector<HTMLButtonElement>(`#${mobileId}`);
    if (!mb) return;
    mb.onclick = () => {
      if (closeDrawerAfter) setDrawerOpen(false);
      rootEl.querySelector<HTMLButtonElement>(`#${targetId}`)?.click();
    };
  };
  wireMirror('mNewStageBtn', 'newStageBtn', true);
  wireMirror('mDelStageBtn', 'delStageBtn');
  wireMirror('mImportJsonBtn', 'importJsonBtn', true);
  wireMirror('mExportJsonBtn', 'exportJsonBtn');
  wireMirror('mCopyTsBtn', 'copyTsBtn');
  wireMirror('mSaveAndTestBtn', 'saveAndTestBtn', true);
  wireMirror('mSaveAndTestFuryBtn', 'saveAndTestFuryBtn', true);
  wireMirror('mSendToFlowBtn', 'sendToFlowBtn', true);

  el('exportJsonBtn').onclick = () => {
    syncElevMapFromLayers(stage);
    downloadStageJson(cleanStageForOutput(stage));
    toast(`JSON exportado: ${stage.id}.json`);
  };

  el('copyTsBtn').onclick = async () => {
    syncElevMapFromLayers(stage);
    try {
      await navigator.clipboard.writeText(serializeStageToTS(cleanStageForOutput(stage)));
      toast('TypeScript copiado!');
    } catch {
      toast('Não foi possível copiar — use Exportar.', true);
    }
  };

  el('importJsonBtn').onclick = () => {
    const inp = el<HTMLInputElement>('importJsonInput');
    inp.value = '';
    inp.click();
  };
  el<HTMLInputElement>('importJsonInput').onchange = async (e) => {
    const inp = e.target as HTMLInputElement;
    const file = inp.files?.[0];
    inp.value = '';
    if (!file) return;
    const res = parseStageJson(await file.text());
    if (!res.stage) { toast(res.error ?? 'JSON inválido.', true); return; }
    pushUndo();
    stage = res.stage;
    defaultBackdropForStage(stage);
    activeLayerId = stage.layers![0].id;
    currentStageRef = 'draft';
    saveSelectedStageRef('draft');
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast(`Fase importada: ${stage.name}`);
  };

  const launchDraftTest = (withFury: boolean) => {
    syncElevMapFromLayers(stage);
    const cleaned = cleanStageForOutput(stage);
    const res = saveDraftStage(cleaned);
    upsertCustomStage(cleaned);
    if (!res.ok) { toast(res.error ?? 'Erro ao salvar rascunho.', true); return; }
    if (options?.onTestStage) {
      options.onTestStage(cleaned, withFury);
      return;
    }
    window.location.href = withFury ? './index.html?stage=draft&fury=100' : './index.html?stage=draft';
  };
  el('saveAndTestBtn').onclick = () => launchDraftTest(false);
  el('saveAndTestFuryBtn').onclick = () => launchDraftTest(true);

  const backBtn = rootEl.querySelector<HTMLButtonElement>('#editorBackBtn');
  if (backBtn) {
    backBtn.onclick = () => {
      options?.onBack?.();
    };
  }
  const flowBtn = rootEl.querySelector<HTMLButtonElement>('#sendToFlowBtn');
  if (flowBtn) {
    flowBtn.onclick = async () => {
      if (isDirty) {
        const ok = await saveCurrentStage();
        if (!ok) return;
      } else {
        syncElevMapFromLayers(stage);
      }
      options?.onOpenCampaignFlow?.(cloneStage(stage));
    };
  }
  el('clearDeployTilesBtn').onclick = () => {
    pushUndo();
    stage.deployTiles = [];
    autoSave();
    toast('Tiles azuis de respawn limpos.');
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
    const presets = [
      './assets/bg/sky-clouds-juno.webp',
      './assets/bg/sky-breezy-juno.webp',
      './assets/bg/sky-sunset-juno.webp',
    ];
    const curIdx = presets.indexOf(stage.skyBackgroundUrl ?? '');
    const nextUrl = presets[(curIdx + 1) % presets.length];
    stage.skyBackgroundUrl = nextUrl;
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast(['Céu: Manhã Solar', 'Céu: Ventos Nublados', 'Céu: Pôr do Sol'][(curIdx + 1) % presets.length]);
  };
  el<HTMLInputElement>('bgUrlInp').onchange = async (e) => {
    const v = (e.target as HTMLInputElement).value.trim();
    if (v === '(upload local)') return;
    pushUndo();
    stage.skyBackgroundUrl = v;
    await refreshStageImages();
    const bt = el<HTMLImageElement>('bgThumb');
    if (v) {
      bt.src = v;
      bt.style.visibility = 'visible';
    } else {
      bt.removeAttribute('src');
      bt.style.visibility = 'hidden';
    }
    autoSave();
  };

  el('floorUploadBtn').onclick = () => el<HTMLInputElement>('floorFileInput').click();
  el<HTMLInputElement>('floorFileInput').onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const { dataUrl, aspect } = await readFileAsResizedDataUrl(file, STANDARD_BOARD_IMAGE_WIDTH, true);
    pushUndo();
    stage.paintedBackdrop!.imageUrl = dataUrl;
    stage.paintedBackdrop!.imageAspect = aspect;
    stage.paintedBackdrop!.fitMode = 'cover';
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast(
      `Imagem do tabuleiro carregada! Padrão: ${STANDARD_BOARD_IMAGE_WIDTH}×${STANDARD_BOARD_IMAGE_HEIGHT} (16:9).`
    );
  };
  el('floorPresetBtn').onclick = async () => {
    pushUndo();
    const floors = [
      { url: './assets/bg/esgoto-1-grade-clean.webp', label: 'Esgoto 1: Grade de Entrada (Tutorial)' },
      { url: './assets/bg/esgoto-2-canal-clean.webp', label: 'Esgoto 2: Canal Submerso (Tutorial)' },
      { url: './assets/bg/esgoto-3-comportas-clean.webp', label: 'Esgoto 3: Comportas de Bronze' },
      { url: './assets/bg/esgoto-4-passarela-clean.webp', label: 'Esgoto 4: Passarela das Sombras' },
      { url: './assets/bg/esgoto-5-cisterna-clean.webp', label: 'Esgoto 5: Cisterna dos Ratos' },
      { url: './assets/bg/esgoto-6-fosso-hidra-clean.webp', label: 'Esgoto 6: Fosso do Rei dos Esgotos' },
      { url: './assets/bg/stage1-penhasco-clean.webp', label: 'Juno 1: Penhasco das Harpias' },
      { url: './assets/bg/stage2-ponte-clean.webp', label: 'Juno 2: Ponte dos Ventos' },
      { url: './assets/bg/stage3-altar-clean.webp', label: 'Juno 3: Altar do Céu Partido' },
      { url: './assets/bg/stage4-cidadela-clean.webp', label: 'Juno 4: Cidadela das Nuvens' },
      { url: './assets/bg/stage5-santuario-clean.webp', label: 'Juno 5: Santuário do Crepúsculo' },
    ];
    const cur = floors.findIndex((f) => f.url === stage.paintedBackdrop!.imageUrl);
    const next = floors[(cur + 1) % floors.length];
    stage.paintedBackdrop!.imageUrl = next.url;
    stage.paintedBackdrop!.imageAspect = STANDARD_BOARD_IMAGE_ASPECT;
    stage.paintedBackdrop!.fitMode = 'cover';
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    toast(next.label);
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
    pushUndo();
    stage.paintedBackdrop!.imageUrl = v;
    await refreshStageImages();
    const loaded = v ? bank.stageBgs[v] : null;
    if (loaded && loaded.naturalWidth > 0 && loaded.naturalHeight > 0) {
      stage.paintedBackdrop!.imageAspect = loaded.naturalWidth / loaded.naturalHeight;
    }
    const ft = el<HTMLImageElement>('floorThumb');
    if (v) {
      ft.src = v;
      ft.style.visibility = 'visible';
    } else {
      ft.removeAttribute('src');
      ft.style.visibility = 'hidden';
    }
    updateScaleReadout();
    autoSave();
  };

  el<HTMLSelectElement>('floorFit').onchange = (e) => {
    stage.paintedBackdrop!.fitMode = (e.target as HTMLSelectElement).value as 'contain' | 'cover';
    updateScaleReadout();
    autoSave();
  };

  const bindPairedFloor = (rangeId: string, numId: string, key: 'floorScale' | 'floorOffsetX' | 'floorOffsetY' | 'floorOpacity', mult: number, digits: number) => {
    const r = el<HTMLInputElement>(rangeId);
    const n = el<HTMLInputElement>(numId);
    const minV = Number(r.min);
    const maxV = Number(r.max);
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
      const clamped = Math.max(minV, Math.min(maxV, raw / mult));
      stage.paintedBackdrop![key] = clamped;
      r.value = String(clamped);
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
  const metaMusicSel = document.getElementById('metaMusicTrack') as HTMLSelectElement | null;
  if (metaMusicSel) {
    metaMusicSel.onchange = () => {
      const v = metaMusicSel.value.trim() as MusicTrackId | '';
      if (v) stage.musicTrack = v;
      else delete stage.musicTrack;
      autoSave();
    };
  }
  el<HTMLInputElement>('metaTurnLimit').onchange = (e) => { stage.turnLimit = Math.max(5, Number((e.target as HTMLInputElement).value) || 15); autoSave(); };
  el<HTMLInputElement>('metaMaxDeploy').onchange = (e) => { stage.maxDeploy = Math.max(1, Math.min(6, Number((e.target as HTMLInputElement).value) || 3)); autoSave(); };

  // Calibration extra actions
  el<HTMLSelectElement>('axisSpanSel').onchange = (e) => { view.axisSpan = Number((e.target as HTMLSelectElement).value) || 4; };
  el<HTMLSelectElement>('calStepSel').onchange = (e) => { calStep = Number((e.target as HTMLSelectElement).value) || 0.001; };
  el('snapIsoBtn').onclick = () => {
    pushUndo();
    const cfg = stage.paintedBackdrop!;
    const aspect = Number.isFinite(cfg.imageAspect) && cfg.imageAspect > 0 ? cfg.imageAspect : 16 / 9;
    const mag = Math.max(0.015, Math.abs(cfg.vxU));
    cfg.vxU = mag;
    cfg.vxV = mag * 0.5 * aspect;
    cfg.vyU = -mag;
    cfg.vyV = mag * 0.5 * aspect;
    syncCalControls(); autoSave();
    toast('Eixos alinhados em proporção isométrica 2:1 exata!');
  };

  const applyPerspectiveObject = (obj: Record<string, unknown>, label: string) => {
    if (!obj || typeof obj !== 'object') return false;
    const numKeys: CalKey[] = ['originU', 'originV', 'vxU', 'vxV', 'vyU', 'vyV', 'dzV', 'imageAspect'];
    const hasCore = numKeys.slice(0, 2).every((k) => typeof obj[k] === 'number' && Number.isFinite(obj[k]));
    if (!hasCore) return false;
    pushUndo();
    const cfg = stage.paintedBackdrop!;
    for (const k of numKeys) {
      const v = obj[k];
      if (typeof v === 'number' && Number.isFinite(v)) {
        if (k === 'imageAspect' && v <= 0) continue;
        cfg[k] = v;
      }
    }
    if (obj.fitMode === 'cover' || obj.fitMode === 'contain') cfg.fitMode = obj.fitMode;
    if (typeof obj.floorScale === 'number' && Number.isFinite(obj.floorScale)) cfg.floorScale = Math.max(0.2, Math.min(2.5, obj.floorScale));
    if (typeof obj.floorOffsetX === 'number' && Number.isFinite(obj.floorOffsetX)) cfg.floorOffsetX = obj.floorOffsetX;
    if (typeof obj.floorOffsetY === 'number' && Number.isFinite(obj.floorOffsetY)) cfg.floorOffsetY = obj.floorOffsetY;
    if (typeof obj.floorOpacity === 'number' && Number.isFinite(obj.floorOpacity)) cfg.floorOpacity = Math.max(0.1, Math.min(1, obj.floorOpacity));
    if (obj.elevOffsets && typeof obj.elevOffsets === 'object') {
      const eo: Record<number, number> = {};
      for (const [k, v] of Object.entries(obj.elevOffsets as Record<string, unknown>)) {
        if (typeof v === 'number' && Number.isFinite(v)) eo[Number(k)] = v;
      }
      cfg.elevOffsets = eo;
    }
    if (obj.layerOffsets && typeof obj.layerOffsets === 'object') {
      const lo = obj.layerOffsets as Record<string, unknown>;
      for (const l of getLayers()) {
        const off = lo[String(l.elev)];
        if (typeof off === 'number' && Number.isFinite(off)) l.offsetZ = off;
      }
    }
    syncFormsFromStage();
    autoSave();
    toast(label);
    return true;
  };

  el('copyCalBtn').onclick = async () => {
    const cfg = stage.paintedBackdrop!;
    const layerOffsets: Record<string, number> = {};
    for (const l of getLayers()) {
      if (typeof l.offsetZ === 'number' && Number.isFinite(l.offsetZ)) layerOffsets[String(l.elev)] = l.offsetZ;
    }
    const payload = JSON.stringify({
      originU: cfg.originU, originV: cfg.originV, vxU: cfg.vxU, vxV: cfg.vxV,
      vyU: cfg.vyU, vyV: cfg.vyV, dzV: cfg.dzV, imageAspect: cfg.imageAspect,
      fitMode: cfg.fitMode ?? 'cover',
      floorScale: cfg.floorScale ?? 1, floorOffsetX: cfg.floorOffsetX ?? 0,
      floorOffsetY: cfg.floorOffsetY ?? 0, floorOpacity: cfg.floorOpacity ?? 1,
      elevOffsets: cfg.elevOffsets ?? {},
      layerOffsets,
    }, null, 2);
    clipboardCal = payload;
    try { localStorage.setItem(PERSPECTIVE_CLIP_KEY, payload); } catch { /* ignore */ }
    try { await navigator.clipboard.writeText(payload); } catch { /* fallback */ }
    toast('Perspectiva copiada (origem + eixos + escala + andares)!');
  };
  el('pasteCalBtn').onclick = async () => {
    let parsed: Record<string, unknown> | null = null;
    try {
      const osText = await navigator.clipboard.readText();
      if (osText && osText.trim().startsWith('{')) {
        const candidate = JSON.parse(osText) as Record<string, unknown>;
        if (typeof candidate.originU === 'number' && typeof candidate.vxU === 'number') {
          parsed = candidate;
        }
      }
    } catch { /* ignore */ }
    if (!parsed) {
      let stored = clipboardCal;
      if (!stored) {
        try { stored = localStorage.getItem(PERSPECTIVE_CLIP_KEY); } catch { /* ignore */ }
      }
      if (stored) {
        try { parsed = JSON.parse(stored) as Record<string, unknown>; } catch { /* ignore */ }
      }
    }
    if (!parsed || !applyPerspectiveObject(parsed, 'Perspectiva colada!')) {
      toast('Nenhuma perspectiva válida copiada.', true);
    }
  };
  qsa<HTMLButtonElement>('[data-persp-preset]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.perspPreset;
      const src = projectStages.find((s) => s.id === id) ?? STAGES.find((s) => s.id === id);
      if (!src?.paintedBackdrop) { toast('Preset não encontrado.', true); return; }
      const lo: Record<string, number> = {};
      for (const l of src.layers ?? []) {
        if (typeof l.offsetZ === 'number' && Number.isFinite(l.offsetZ)) lo[String(l.elev)] = l.offsetZ;
      }
      applyPerspectiveObject({ ...src.paintedBackdrop, layerOffsets: lo }, `Perspectiva copiada de "${src.name}"!`);
    };
  });
  el('resetCalBtn').onclick = () => {
    pushUndo();
    Object.assign(stage.paintedBackdrop!, {
      originU: 0.5, originV: 0.25, vxU: 0.04, vxV: 0.028, vyU: -0.04, vyV: 0.028, dzV: -0.075,
    });
    syncFormsFromStage(); autoSave();
  };
  el('resetAllElevOffBtn').onclick = () => {
    pushUndo();
    for (const l of getLayers()) l.offsetZ = 0;
    renderElevOffsetsList(); renderLayersPanel(); autoSave();
  };

  // Per-tile height offset setter (operates STRICTLY on the selected tile inside its own layer!)
  const setSelectedTileOffset = (v: number) => {
    if (!selectedTile || !Number.isFinite(v)) return;
    const layer = getLayerById(selectedTile.layerId);
    const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
    if (!layer || !tile) return;
    if (layer.locked) { warnLocked(layer.name); return; }
    if (Math.abs(v) < 0.0004) delete tile.offsetZ;
    else tile.offsetZ = v;
    syncElevMapFromLayers(stage);
    syncSelectedTilePanel();
    autoSave();
  };
  el<HTMLInputElement>('calSelTileOff').oninput = (e) => { setSelectedTileOffset(Number((e.target as HTMLInputElement).value)); autoSaveDebounced(); };
  el<HTMLInputElement>('calSelTileOffNum').oninput = (e) => setSelectedTileOffset(Number((e.target as HTMLInputElement).value));
  el<HTMLInputElement>('inspOffRange').oninput = (e) => { setSelectedTileOffset(Number((e.target as HTMLInputElement).value)); autoSaveDebounced(); };
  el<HTMLInputElement>('inspOffNum').oninput = (e) => setSelectedTileOffset(Number((e.target as HTMLInputElement).value));
  el('calSelTileReset').onclick = () => setSelectedTileOffset(0);
  el('inspResetOff').onclick = () => setSelectedTileOffset(0);
  el('clearAllTileOffBtn').onclick = () => {
    pushUndo();
    for (const l of getLayers()) {
      for (const t of Object.values(l.tiles)) delete t.offsetZ;
    }
    syncElevMapFromLayers(stage);
    syncSelectedTilePanel(); autoSave();
    toast('Offsets individuais zerados.');
  };

  // Tile Inspector actions
  el('inspActivateLayerBtn').onclick = () => {
    if (!selectedTile) return;
    activeLayerId = selectedTile.layerId;
    renderLayersPanel();
    syncSelectedTilePanel();
  };
  el('inspElevUp').onclick = () => {
    if (!selectedTile) return;
    const layer = getLayerById(selectedTile.layerId);
    const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
    if (!layer || !tile) return;
    if (layer.locked) { warnLocked(layer.name); return; }
    pushUndo();
    tile.elev = Math.min(MAX_FLOOR_LIMIT, getLayerTileElev(layer, tile) + 1);
    syncElevMapFromLayers(stage);
    renderLayersPanel(); syncSelectedTilePanel(); updateValidationBar(); autoSave();
  };
  el('inspElevDown').onclick = () => {
    if (!selectedTile) return;
    const layer = getLayerById(selectedTile.layerId);
    const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
    if (!layer || !tile) return;
    if (layer.locked) { warnLocked(layer.name); return; }
    pushUndo();
    tile.elev = Math.max(0, getLayerTileElev(layer, tile) - 1);
    syncElevMapFromLayers(stage);
    renderLayersPanel(); syncSelectedTilePanel(); updateValidationBar(); autoSave();
  };
  el('inspAbyss').onclick = () => {
    if (!selectedTile) return;
    const layer = getLayerById(selectedTile.layerId);
    if (!layer) return;
    if (layer.locked) { warnLocked(layer.name); return; }
    pushUndo();
    delete layer.tiles[`${selectedTile.x},${selectedTile.y}`];
    deleteLayerProp(stage, selectedTile.x, selectedTile.y, layer.id);
    selectedTile = null;
    syncElevMapFromLayers(stage);
    renderLayersPanel(); syncSelectedTilePanel(); updateValidationBar(); autoSave();
  };
  el<HTMLInputElement>('inspBlocked').onchange = (e) => {
    if (!selectedTile) return;
    const layer = getLayerById(selectedTile.layerId);
    const tile = layer?.tiles[`${selectedTile.x},${selectedTile.y}`];
    if (!layer || !tile) return;
    if (layer.locked) { warnLocked(layer.name); return; }
    const chk = (e.target as HTMLInputElement).checked;
    pushUndo();
    tile.blocked = chk;
    syncElevMapFromLayers(stage);
    updateValidationBar(); autoSave();
  };

  // Grid & Independent Layer controls
  el('applyGridSizeBtn').onclick = () => resizeGrid(Number(el<HTMLInputElement>('gridSizeInput').value) || 10);
  qsa<HTMLButtonElement>('[data-grid-preset]').forEach((b) => {
    b.onclick = () => resizeGrid(Number(b.dataset.gridPreset));
  });
  el('makeIslandBtn').onclick = () => {
    const active = getActiveLayer();
    if (active.locked) { warnLocked(active.name); return; }
    pushUndo();
    active.tiles = {};
    const s = stage.gridSize;
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const edge = x === 0 || y === 0 || x === s - 1 || y === s - 1;
        if (!edge) active.tiles[`${x},${y}`] = { x, y };
      }
    }
    syncElevMapFromLayers(stage);
    syncFormsFromStage(); autoSave();
    toast(`Ilha base gerada em "${active.name}"!`);
  };
  el('clearAllTilesBtn').onclick = () => {
    pushUndo();
    for (const l of getLayers()) {
      if (!l.locked) {
        l.tiles = {};
        for (const k of Object.keys(stage.props)) {
          if (parsePropKey(k)?.layerId === l.id) delete stage.props[k];
        }
      }
    }
    selectedTile = null;
    syncElevMapFromLayers(stage);
    syncFormsFromStage(); autoSave();
    toast('Tiles das layers destravadas limpos.');
  };

  el('addFloorBtn').onclick = () => {
    const layers = getLayers();
    if (layers.length > MAX_FLOOR_LIMIT) { toast(`Limite máximo de ${MAX_FLOOR_LIMIT + 1} andares.`, true); return; }
    pushUndo();
    const nextIdx = layers.length;
    const nl = createLayer(nextIdx, layers, `Andar ${nextIdx}`);
    layers.push(nl);
    reindexLayersAsFloors(stage);
    activeLayerId = nl.id;
    renderLayersPanel();
    renderElevOffsetsList();
    updateValidationBar();
    autoSave();
    toast(`Nova layer "${nl.name}" criada no Andar Z${nl.elev}!`);
  };
  el('showAllFloorsBtn').onclick = () => {
    for (const l of getLayers()) l.visible = true;
    view.soloFloor = false;
    el<HTMLInputElement>('togSoloFloor').checked = false;
    renderLayersPanel();
  };
  el('unlockAllFloorsBtn').onclick = () => {
    for (const l of getLayers()) l.locked = false;
    renderLayersPanel();
  };
  el<HTMLInputElement>('togSoloFloor').onchange = (e) => {
    view.soloFloor = (e.target as HTMLInputElement).checked;
    renderLayersPanel();
  };
  el<HTMLInputElement>('togDimInactive').onchange = (e) => { view.dimInactive = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togGhostGrid').onchange = (e) => { view.ghostGrid = (e.target as HTMLInputElement).checked; };

  el<HTMLInputElement>('activeLayerElevNum').onchange = (e) => {
    const layers = getLayers();
    const active = getActiveLayer();
    const targetIdx = Math.max(0, Math.min(layers.length - 1, Math.floor(Number((e.target as HTMLInputElement).value) || 0)));
    const curIdx = layers.indexOf(active);
    if (curIdx === targetIdx || curIdx < 0) return;
    pushUndo();
    const [moved] = layers.splice(curIdx, 1);
    layers.splice(targetIdx, 0, moved);
    reindexLayersAsFloors(stage);
    activeLayerId = moved.id;
    renderLayersPanel(); renderElevOffsetsList(); syncSpawnsList(); updateValidationBar(); autoSave();
    toast(`"${moved.name}" movida para o Andar Z${moved.elev}!`);
  };
  el<HTMLInputElement>('activeLayerZNum').oninput = (e) => {
    const v = Number((e.target as HTMLInputElement).value);
    if (!Number.isFinite(v)) return;
    getActiveLayer().offsetZ = v;
    syncElevMapFromLayers(stage);
    renderElevOffsetsList(); autoSave();
  };
  el('fillActiveFloorBtn').onclick = () => {
    const active = getActiveLayer();
    if (active.locked) { warnLocked(active.name); return; }
    pushUndo();
    for (let y = 0; y < stage.gridSize; y++) {
      for (let x = 0; x < stage.gridSize; x++) active.tiles[`${x},${y}`] = { x, y };
    }
    syncElevMapFromLayers(stage);
    syncFormsFromStage(); autoSave();
    toast(`Malha preenchida em "${active.name}".`);
  };
  el('clearActiveFloorBtn').onclick = () => {
    const active = getActiveLayer();
    if (active.locked) { warnLocked(active.name); return; }
    pushUndo();
    const count = Object.keys(active.tiles).length;
    active.tiles = {};
    for (const k of Object.keys(stage.props)) {
      if (parsePropKey(k)?.layerId === active.id) delete stage.props[k];
    }
    if (selectedTile?.layerId === active.id) selectedTile = null;
    syncElevMapFromLayers(stage);
    syncFormsFromStage(); autoSave();
    toast(`${count} tile(s) removidos de "${active.name}".`);
  };

  // Extra terrain/entity options
  el<HTMLSelectElement>('stairDir').onchange = (e) => { stairDir = (e.target as HTMLSelectElement).value as Direction; };
  el<HTMLSelectElement>('spawnFacing').onchange = (e) => { spawnFacing = (e.target as HTMLSelectElement).value as Direction; };
  el<HTMLInputElement>('spawnLvl').onchange = (e) => { spawnLvl = Math.max(1, Number((e.target as HTMLInputElement).value) || 1); };
  el<HTMLInputElement>('spawnJump').onchange = (e) => { spawnJump = Math.max(1, Math.min(6, Number((e.target as HTMLInputElement).value) || 1)); };
  el<HTMLInputElement>('spawnBoss').onchange = (e) => { spawnBoss = (e.target as HTMLInputElement).checked; };
  el<HTMLSelectElement>('entPlacementMode').onchange = (e) => {
    entPlacementMode = (e.target as HTMLSelectElement).value as 'exact' | 'active-layer';
    renderLayersPanel();
  };

  let entityFilter: 'all' | 'hero' | 'enemy' | 'ground' | 'flying' | 'boss' = 'all';
  let entitySearchQuery = '';
  const normalizeFilterText = (txt: string): string =>
    txt.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function applyEntityFilters(): void {
    const q = normalizeFilterText(entitySearchQuery.trim());
    let shown = 0;
    qsa<HTMLButtonElement>('#entToolGrid .tool-btn').forEach((btn) => {
      if (btn.dataset.spawnKeep === '1') {
        btn.classList.remove('hidden');
        return;
      }
      const matchesCat =
        entityFilter === 'all' ||
        (entityFilter === 'hero' && btn.dataset.spawnTeam === 'hero') ||
        (entityFilter === 'enemy' && btn.dataset.spawnTeam === 'enemy') ||
        (entityFilter === 'ground' && btn.dataset.spawnMove === 'ground') ||
        (entityFilter === 'flying' && btn.dataset.spawnMove === 'flying') ||
        (entityFilter === 'boss' && (btn.dataset.spawnBoss === 'boss' || btn.dataset.spawnBoss === 'elite'));
      const hay = normalizeFilterText(`${btn.textContent ?? ''} ${btn.dataset.spawnKeywords ?? ''}`);
      const visible = matchesCat && (!q || hay.includes(q));
      btn.classList.toggle('hidden', !visible);
      if (visible) shown++;
    });
    el('entFilterEmpty').classList.toggle('hidden', shown > 0);
  }

  const entSearchInp = el<HTMLInputElement>('entSearchInp');
  entSearchInp.oninput = () => {
    entitySearchQuery = entSearchInp.value;
    applyEntityFilters();
  };
  el('entSearchClear').onclick = () => {
    entitySearchQuery = '';
    entSearchInp.value = '';
    entityFilter = 'all';
    qsa<HTMLButtonElement>('[data-ent-filter]').forEach((c) => {
      c.classList.toggle('active', c.dataset.entFilter === 'all');
    });
    applyEntityFilters();
  };
  qsa<HTMLButtonElement>('[data-ent-filter]').forEach((chip) => {
    chip.onclick = () => {
      entityFilter = (chip.dataset.entFilter as typeof entityFilter) || 'all';
      qsa<HTMLButtonElement>('[data-ent-filter]').forEach((c) => {
        c.classList.toggle('active', c === chip);
      });
      applyEntityFilters();
    };
  });
  applyEntityFilters();

  // View bar
  el<HTMLInputElement>('togWire').onchange = (e) => { view.wireframe = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togColors').onchange = (e) => { view.elevColors = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togSkirts').onchange = (e) => { view.skirts3D = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togBg').onchange = (e) => { view.showBg = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togEnt').onchange = (e) => { view.showEntities = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('togHandles').onchange = (e) => { view.showHandles = (e.target as HTMLInputElement).checked; };
  el<HTMLInputElement>('gridOpacity').oninput = (e) => { view.gridOpacity = Number((e.target as HTMLInputElement).value); };
  el('resetCamBtn').onclick = () => { cam.zoom = 1.0; cam.panX = 0; cam.panY = 0; updateScaleReadout(); };

  // ── POINTER INTERACTIONS (mouse + touch/pen gestures) ────────────────
  let panning = false;
  let painting = false;
  let lastPaintedKey = '';
  let lastX = 0;
  let lastY = 0;
  let spaceHeld = false;

  let touchPanning = false;
  let touchStrokePushed = false;
  let touchLastPaintedKey = '';

  const getLocal = (e: PointerEvent | WheelEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const hitHandle = (px: number, py: number, radius: number): HandleId | null => {
    if (!view.showHandles) return null;
    const handles = getHandlePositions();
    for (const id of ['origin', 'x', 'y', 'z'] as HandleId[]) {
      if (Math.hypot(px - handles[id].x, py - handles[id].y) <= radius) return id;
    }
    return null;
  };

  const moveHandleTo = (id: HandleId, px: number, py: number): void => {
    const cfg = stage.paintedBackdrop!;
    const rect = getPaintedRect(cfg, cam, viewW, viewH);
    const u = (px - rect.x) / rect.w;
    const v = (py - rect.y) / rect.h;
    const span = view.axisSpan;
    if (id === 'origin') { cfg.originU = u; cfg.originV = v; }
    else if (id === 'x') { cfg.vxU = (u - cfg.originU) / span; cfg.vxV = (v - cfg.originV) / span; }
    else if (id === 'y') { cfg.vyU = (u - cfg.originU) / span; cfg.vyV = (v - cfg.originV) / span; }
    else if (id === 'z') { cfg.dzV = Math.min(-0.005, v - cfg.originV); }
    syncCalControls();
    autoSave();
  };

  const updateHoverAt = (px: number, py: number): { coord: Coord | null; ref: SelectedTileRef | null } => {
    const picked = pickEditorRef(px, py);
    hoverTile = picked.coord;
    hoverRef = picked.ref;
    if (hoverRef) {
      const hl = getLayerById(hoverRef.layerId);
      const ht = hl?.tiles[`${hoverRef.x},${hoverRef.y}`];
      const hz = hl && ht ? getLayerTileElev(hl, ht) : getElev(hoverRef.x, hoverRef.y);
      setCursorCoordText(`(${hoverRef.x}, ${hoverRef.y}) • Z${hz} • ${hl?.name ?? ''}`);
    } else if (hoverTile) {
      const topZ = getElev(hoverTile.x, hoverTile.y);
      setCursorCoordText(`(${hoverTile.x}, ${hoverTile.y}) • ${topZ < 0 ? 'Vazio' : `Z${topZ}`}`);
    } else {
      setCursorCoordText('—');
    }
    return picked;
  };

  const canContinuousPaint = (): boolean =>
    tool !== 'tile-fill' &&
    tool !== 'tile-select' &&
    !tool.startsWith('spawn-') &&
    tool !== 'elev-up' &&
    tool !== 'elev-down';

  const resetTouchState = (): void => {
    touchDraggingHandle = null;
    touchPanning = false;
    touchStrokePushed = false;
    touchLastPaintedKey = '';
  };

  const rollbackTouchStroke = (): void => {
    if (!touchStrokePushed) return;
    const prev = undoStack.pop();
    if (prev) {
      stage = JSON.parse(prev) as StageDef;
      defaultBackdropForStage(stage);
      syncFormsFromStage();
      autoSave();
    }
    touchStrokePushed = false;
  };

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
    const pt = getLocal(e);
    lastX = pt.x; lastY = pt.y;
    if (e.button === 1 || e.button === 2 || spaceHeld || tool === 'pan') { panning = true; return; }
    const hit = hitHandle(pt.x, pt.y, 15);
    if (hit) {
      pushUndo();
      draggingHandle = hit;
      return;
    }
    const picked = pickEditorRef(pt.x, pt.y);
    if (!picked.coord) {
      if (tool === 'tile-select') { selectedTile = null; syncSelectedTilePanel(); }
      return;
    }
    if (tool !== 'tile-select') pushUndo();
    painting = tool !== 'tile-fill' && tool !== 'tile-select';
    lastPaintedKey = tileKey(picked.coord.x, picked.coord.y, picked.ref?.layerId ?? getActiveLayer().id);
    applyToolAt(picked.coord.x, picked.coord.y, pt.x, pt.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
    const pt = getLocal(e);

    if (panning) {
      cam.panX += pt.x - lastX; cam.panY += pt.y - lastY;
      lastX = pt.x; lastY = pt.y;
      return;
    }
    if (draggingHandle) {
      moveHandleTo(draggingHandle, pt.x, pt.y);
      return;
    }

    updateHoverAt(pt.x, pt.y);

    if (painting && hoverTile && !tool.startsWith('spawn-') && tool !== 'elev-up' && tool !== 'elev-down') {
      const k = tileKey(hoverTile.x, hoverTile.y, hoverRef?.layerId ?? getActiveLayer().id);
      if (k !== lastPaintedKey) {
        lastPaintedKey = k;
        applyToolAt(hoverTile.x, hoverTile.y, pt.x, pt.y);
      }
    }
  });

  const onWinPointerUp = (e: PointerEvent) => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
    panning = false; draggingHandle = null; painting = false; lastPaintedKey = '';
  };
  window.addEventListener('pointerup', onWinPointerUp);

  const disposeGestures = attachGestures(
    canvas,
    {
      press(p) {
        if (viewBarEl?.classList.contains('open')) setViewBarOpen(false);
        resetTouchState();
        updateHoverAt(p.x, p.y);
        const hit = hitHandle(p.x, p.y, 28);
        if (hit) {
          touchDraggingHandle = hit;
          haptic(10);
          return;
        }
        if (tool === 'pan') {
          touchPanning = true;
        }
      },
      tap(p) {
        if (touchDraggingHandle || touchPanning) {
          resetTouchState();
          return;
        }
        const picked = updateHoverAt(p.x, p.y);
        if (!picked.coord) {
          if (tool === 'tile-select') { selectedTile = null; syncSelectedTilePanel(); }
          return;
        }
        if (tool !== 'tile-select') pushUndo();
        applyToolAt(picked.coord.x, picked.coord.y, p.x, p.y);
        haptic(6);
      },
      longPress(p) {
        if (touchDraggingHandle || touchPanning) return;
        const picked = updateHoverAt(p.x, p.y);
        const top = pickRenderedTile(p.x, p.y);
        if (top) {
          selectedTile = top;
          syncSelectedTilePanel();
          const hl = getLayerById(top.layerId);
          const ht = hl?.tiles[`${top.x},${top.y}`];
          const hz = hl && ht ? getLayerTileElev(hl, ht) : getElev(top.x, top.y);
          const label = `(${top.x}, ${top.y}) • Z${hz} • ${hl?.name ?? ''}`;
          setCursorCoordText(label);
          toast(`⌖ Selecionado: ${label}`);
          haptic(18);
        } else if (picked.coord) {
          const active = getActiveLayer();
          if (active.tiles[`${picked.coord.x},${picked.coord.y}`]) {
            selectedTile = { layerId: active.id, x: picked.coord.x, y: picked.coord.y };
            syncSelectedTilePanel();
            toast(`⌖ Selecionado: (${picked.coord.x}, ${picked.coord.y}) • ${active.name}`);
            haptic(18);
          } else {
            selectedTile = null;
            syncSelectedTilePanel();
          }
        }
      },
      dragStart(p) {
        if (touchDraggingHandle) {
          pushUndo();
          touchStrokePushed = true;
          return;
        }
        if (touchPanning || tool === 'tile-fill' || tool === 'tile-select') return;
        const picked = updateHoverAt(p.x, p.y);
        if (!picked.coord) return;
        pushUndo();
        touchStrokePushed = true;
        touchLastPaintedKey = tileKey(picked.coord.x, picked.coord.y, picked.ref?.layerId ?? getActiveLayer().id);
        applyToolAt(picked.coord.x, picked.coord.y, p.x, p.y);
      },
      dragMove(p, dx, dy) {
        if (touchDraggingHandle) {
          moveHandleTo(touchDraggingHandle, p.x, p.y);
          return;
        }
        if (touchPanning) {
          cam.panX += dx;
          cam.panY += dy;
          return;
        }
        if (tool === 'tile-fill' || tool === 'tile-select') {
          updateHoverAt(p.x, p.y);
          return;
        }
        const picked = updateHoverAt(p.x, p.y);
        if (!canContinuousPaint() || !picked.coord) return;
        const k = tileKey(picked.coord.x, picked.coord.y, picked.ref?.layerId ?? getActiveLayer().id);
        if (k !== touchLastPaintedKey) {
          if (!touchStrokePushed) {
            pushUndo();
            touchStrokePushed = true;
          }
          touchLastPaintedKey = k;
          applyToolAt(picked.coord.x, picked.coord.y, p.x, p.y);
        }
      },
      dragEnd() {
        resetTouchState();
      },
      dragCancel() {
        rollbackTouchStroke();
        resetTouchState();
      },
      pinch(info) {
        cam.panX += info.dx;
        cam.panY += info.dy;
        const nextZoom = Math.max(0.45, Math.min(2.8, cam.zoom * info.dScale));
        zoomAroundPoint(cam, nextZoom, info.cx, info.cy, viewW, viewH);
        updateScaleReadout();
      },
      pinchEnd() {
        resetTouchState();
      },
    },
    { pointerTypes: ['touch', 'pen'], local: true, longPress: true }
  );

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    cam.zoom = Math.max(0.45, Math.min(2.8, cam.zoom - e.deltaY * 0.001));
    updateScaleReadout();
  }, { passive: false });

  const onWinKeyDown = (e: KeyboardEvent) => {
    if (!isVisible || disposed) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 's') { e.preventDefault(); void saveCurrentStage(); return; }
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (e.code === 'Space') { spaceHeld = true; return; }
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); doUndo(); }
    else if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); doRedo(); }
    else if (k === 'b') { if (activeTab !== 'tiles') setTab('tiles'); setActiveTool('tile-add'); }
    else if (k === 'e') { if (activeTab !== 'tiles') setTab('tiles'); setActiveTool('tile-erase'); }
    else if (k === 'g') { if (activeTab !== 'tiles') setTab('tiles'); setActiveTool('tile-fill'); }
    else if (k === 's') { setActiveTool('tile-select'); }
    else if (k === 'v') { setActiveTool('pan'); }
    else if (e.key === '[') {
      const sizes = [1, 2, 3, 5];
      setBrushSize(sizes[Math.max(0, sizes.indexOf(brushSize) - 1)]);
    } else if (e.key === ']') {
      const sizes = [1, 2, 3, 5];
      setBrushSize(sizes[Math.min(sizes.length - 1, sizes.indexOf(brushSize) + 1)]);
    }
  };
  const onWinKeyUp = (e: KeyboardEvent) => { if (e.code === 'Space') spaceHeld = false; };
  const onWinResize = () => { if (isVisible && !disposed) { resize(); updateScaleReadout(); } };

  const onWinBlur = () => { draggingHandle = null; panning = false; painting = false; spaceHeld = false; };
  window.addEventListener('keydown', onWinKeyDown);
  window.addEventListener('keyup', onWinKeyUp);
  window.addEventListener('resize', onWinResize);
  window.addEventListener('blur', onWinBlur);
  window.addEventListener('juno:viewport', onWinResize);

  async function loadStageById(stageId: string): Promise<void> {
    const freshProj = await loadProjectStages();
    projectStages = freshProj.stages;
    diskAvailable = freshProj.diskAvailable;
    updateDiskBadge();

    const p = projectStages.find((s) => s.id === stageId);
    const c = loadCustomStages().find((s) => s.id === stageId);
    const bIdx = STAGES.findIndex((s) => s.id === stageId);
    if (p) {
      stage = cloneStage(p);
      currentStageRef = `project:${p.id}`;
    } else if (bIdx >= 0) {
      stage = cloneStage(STAGES[bIdx]);
      currentStageRef = `builtin:${bIdx}`;
    } else if (c) {
      stage = cloneStage(c);
      currentStageRef = `custom:${c.id}`;
    } else {
      return;
    }
    saveSelectedStageRef(currentStageRef);
    selectedTile = null;
    defaultBackdropForStage(stage);
    activeLayerId = stage.layers![stage.layers!.length - 1]?.id ?? stage.layers![0].id;
    await refreshStageImages();
    syncFormsFromStage();
    isDirty = false;
    resize();
  }

  async function createBlankStageNow(): Promise<void> {
    stage = createBlankStage(10);
    defaultBackdropForStage(stage);
    currentStageRef = 'draft';
    saveSelectedStageRef('draft');
    selectedTile = null;
    activeLayerId = stage.layers![0].id;
    await refreshStageImages();
    syncFormsFromStage();
    autoSave();
    resize();
    toast('Nova fase em branco criada!');
  }

  if (options?.startBlank) {
    stage = createBlankStage(10);
    defaultBackdropForStage(stage);
    currentStageRef = 'draft';
    activeLayerId = stage.layers![0].id;
  } else if (options?.initialStageId) {
    await loadStageById(options.initialStageId);
  }

  buildCalControls();
  await refreshStageImages();
  resize();
  syncFormsFromStage();
  setTab('images');
  isDirty = Boolean(options?.startBlank);
  rafId = requestAnimationFrame(render);

  return {
    loadStageById,
    createBlankStageNow,
    setVisible(v: boolean): void {
      isVisible = v;
      if (v && !disposed) {
        resize();
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(rafId);
      }
    },
    resizeCanvas(): void {
      resize();
      updateScaleReadout();
    },
    dispose(): void {
      disposed = true;
      cancelAnimationFrame(rafId);
      disposeGestures();
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('pointerup', onWinPointerUp);
      window.removeEventListener('keydown', onWinKeyDown);
      window.removeEventListener('keyup', onWinKeyUp);
      window.removeEventListener('resize', onWinResize);
      window.removeEventListener('blur', onWinBlur);
      window.removeEventListener('juno:viewport', onWinResize);
    },
  };
}

if (typeof document !== 'undefined' && !document.getElementById('gameCanvas')) {
  window.addEventListener('DOMContentLoaded', () => {
    initDevice();
    document.body.id = document.body.id || 'junoStandaloneEditorRoot';
    void mountStageEditor({ root: document.body, hostId: document.body.id });
  });
}
