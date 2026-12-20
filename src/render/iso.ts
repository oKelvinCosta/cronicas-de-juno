import type { Coord, Direction, PaintedBackdropConfig, ResolvedTile, TileRef } from '../core/types.ts';

export interface PaintedRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function getEffectiveZ(
  elev: number,
  cfg: PaintedBackdropConfig,
  x?: number,
  y?: number
): number {
  const base = elev * cfg.dzV;
  const lvlOff = cfg.elevOffsets?.[elev] ?? 0;
  const tileOff =
    x !== undefined && y !== undefined
      ? cfg.tileHeightOffsets?.[`${Math.round(x)},${Math.round(y)}`] ?? 0
      : 0;
  return base + lvlOff + tileOff;
}

export function getPaintedRect(
  cfg: PaintedBackdropConfig,
  cam: CameraState,
  canvasW: number,
  canvasH: number
): PaintedRect {
  const mode = cfg.fitMode ?? 'cover';
  const baseH =
    mode === 'contain'
      ? Math.min(canvasH, canvasW / cfg.imageAspect)
      : Math.max(canvasW / cfg.imageAspect, canvasH);
  const scale = cfg.floorScale ?? 1.0;
  const w = baseH * cfg.imageAspect * scale * cam.zoom;
  const h = baseH * scale * cam.zoom;
  const offX = (cfg.floorOffsetX ?? 0) * canvasW;
  const offY = (cfg.floorOffsetY ?? 0) * canvasH;
  return {
    x: (canvasW - w) / 2 + offX + cam.panX,
    y: (canvasH - h) / 2 + offY + cam.panY,
    w,
    h,
  };
}

export function paintedProject(
  x: number,
  y: number,
  z: number,
  cfg: PaintedBackdropConfig,
  rect: PaintedRect,
  applyTileOffset = true,
  extraOffsetZ?: number
): IsoPoint {
  const u = cfg.originU + x * cfg.vxU + y * cfg.vyU;
  const zShift =
    extraOffsetZ !== undefined
      ? z * cfg.dzV + extraOffsetZ
      : applyTileOffset
      ? getEffectiveZ(z, cfg, x, y)
      : getEffectiveZ(z, cfg);
  const v = cfg.originV + x * cfg.vxV + y * cfg.vyV + zShift;
  const pxVx = cfg.vxU * rect.w;
  const pyVx = cfg.vxV * rect.h;
  const pxVy = cfg.vyU * rect.w;
  const pyVy = cfg.vyV * rect.h;
  const tw = Math.abs(pxVx - pxVy);
  const th = Math.abs(pyVx + pyVy);
  const eh = Math.abs(cfg.dzV * rect.h);
  return {
    sx: rect.x + u * rect.w,
    sy: rect.y + v * rect.h,
    tw,
    th,
    eh,
  };
}

export function paintedTileCorners(
  x: number,
  y: number,
  z: number,
  cfg: PaintedBackdropConfig,
  rect: PaintedRect,
  extraOffsetZ?: number
): [Coord, Coord, Coord, Coord] {
  // If extraOffsetZ is explicitly provided, use uniform base z + extraOffsetZ (for independent layers!)
  const zShift =
    extraOffsetZ !== undefined
      ? z * cfg.dzV + extraOffsetZ
      : getEffectiveZ(z, cfg, x, y);
  const corner = (cx: number, cy: number): Coord => {
    const u = cfg.originU + cx * cfg.vxU + cy * cfg.vyU;
    const v = cfg.originV + cx * cfg.vxV + cy * cfg.vyV + zShift;
    return { x: rect.x + u * rect.w, y: rect.y + v * rect.h };
  };
  return [
    corner(x - 0.5, y - 0.5),
    corner(x + 0.5, y - 0.5),
    corner(x + 0.5, y + 0.5),
    corner(x - 0.5, y + 0.5),
  ];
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

export function paintedScreenToTile(
  mx: number,
  my: number,
  size: number,
  cfg: PaintedBackdropConfig,
  rect: PaintedRect,
  getElev: (x: number, y: number) => number
): Coord | null {
  // Check front-to-back (higher x+y first, and higher elevation first)
  for (let sum = (size - 1) * 2; sum >= 0; sum--) {
    for (let x = size - 1; x >= 0; x--) {
      const y = sum - x;
      if (y < 0 || y >= size) continue;
      const elev = getElev(x, y);
      if (elev < 0) continue;
      const quad = paintedTileCorners(x, y, elev, cfg, rect);
      if (pointInQuad(mx, my, quad)) return { x, y };
    }
  }
  return null;
}

/**
 * Pixel-accurate picking across independent stacked layers matching painter's draw order:
 * front-to-back diagonal slice (highest x+y first), topmost visual tile (highest score) first.
 */
export function paintedScreenToLayerTile(
  mx: number,
  my: number,
  size: number,
  cfg: PaintedBackdropConfig,
  rect: PaintedRect,
  tiles: ResolvedTile[]
): TileRef | null {
  const buckets = new Map<number, ResolvedTile[]>();
  for (const t of tiles) {
    const s = t.x + t.y;
    let slice = buckets.get(s);
    if (!slice) {
      slice = [];
      buckets.set(s, slice);
    }
    slice.push(t);
  }
  for (let sum = (size - 1) * 2; sum >= 0; sum--) {
    const slice = buckets.get(sum);
    if (!slice) continue;
    slice.sort((a, b) => b.score - a.score);
    for (const t of slice) {
      const quad = paintedTileCorners(t.x, t.y, t.elev, cfg, rect, t.offsetZ);
      if (pointInQuad(mx, my, quad)) {
        return t.layerId ? { x: t.x, y: t.y, layerId: t.layerId } : { x: t.x, y: t.y };
      }
    }
  }
  return null;
}

export interface CameraState {
  zoom: number;
  panX: number;
  panY: number;
  rotation: 0 | 1 | 2 | 3; // 90-degree increments
  tileW: number;
  tileH: number;
  elevH: number;
}

export interface IsoPoint {
  sx: number;
  sy: number;
  tw: number;
  th: number;
  eh: number;
}

export function rotateGrid(x: number, y: number, size: number, rot: 0 | 1 | 2 | 3): Coord {
  const m = size - 1;
  switch (rot) {
    case 0: return { x, y };
    case 1: return { x: m - y, y: x };
    case 2: return { x: m - x, y: m - y };
    case 3: return { x: y, y: m - x };
  }
}

export function unrotateGrid(rx: number, ry: number, size: number, rot: 0 | 1 | 2 | 3): Coord {
  const m = size - 1;
  switch (rot) {
    case 0: return { x: rx, y: ry };
    case 1: return { x: ry, y: m - rx };
    case 2: return { x: m - rx, y: m - ry };
    case 3: return { x: m - ry, y: rx };
  }
}

/**
 * Returns whether a unit's world facing direction points to the screen-RIGHT or screen-LEFT
 * after camera rotation.
 */
export function facingIsScreenRight(facing: Direction, rot: 0 | 1 | 2 | 3): boolean {
  const dirs: Direction[] = ['N', 'E', 'S', 'W'];
  const idx = (dirs.indexOf(facing) + rot) % 4;
  // In screen iso projection: E -> down-right (+sx), N -> up-right (+sx), S -> down-left (-sx), W -> up-left (-sx)
  const screenDir = dirs[idx];
  return screenDir === 'E' || screenDir === 'N';
}

export function isoProject(
  x: number,
  y: number,
  z: number,
  size: number,
  cam: CameraState,
  canvasW: number,
  canvasH: number
): IsoPoint {
  const r = rotateGrid(x, y, size, cam.rotation);
  const tw = cam.tileW * cam.zoom;
  const th = cam.tileH * cam.zoom;
  const eh = cam.elevH * cam.zoom;
  const originX = canvasW / 2 + cam.panX;
  const originY = canvasH / 2 + cam.panY - size * th * 0.36;
  return {
    sx: originX + (r.x - r.y) * (tw / 2),
    sy: originY + (r.x + r.y) * (th / 2) - z * eh,
    tw,
    th,
    eh,
  };
}

export function screenToTile(
  mx: number,
  my: number,
  size: number,
  cam: CameraState,
  canvasW: number,
  canvasH: number,
  getElev: (x: number, y: number) => number
): Coord | null {
  for (let sum = (size - 1) * 2; sum >= 0; sum--) {
    for (let rx = 0; rx < size; rx++) {
      const ry = sum - rx;
      if (ry < 0 || ry >= size) continue;
      const w = unrotateGrid(rx, ry, size, cam.rotation);
      const elev = getElev(w.x, w.y);
      if (elev < 0) continue;
      const p = isoProject(w.x, w.y, elev, size, cam, canvasW, canvasH);
      const manhattan = Math.abs(mx - p.sx) / (p.tw / 2) + Math.abs(my - p.sy) / (p.th / 2);
      if (manhattan <= 1.02) {
        return w;
      }
    }
  }
  return null;
}

/** Rotates a world facing vector into iso screen unit offset (for small facing indicator arrow). */
export function facingToScreenOffset(facing: Direction, rot: 0 | 1 | 2 | 3): { dx: number; dy: number } {
  const dirs: Direction[] = ['N', 'E', 'S', 'W'];
  const s = dirs[(dirs.indexOf(facing) + rot) % 4];
  switch (s) {
    case 'E': return { dx: 0.72, dy: 0.36 };
    case 'S': return { dx: -0.72, dy: 0.36 };
    case 'W': return { dx: -0.72, dy: -0.36 };
    case 'N': return { dx: 0.72, dy: -0.36 };
  }
}
