import type { Coord, Direction } from '../core/types.ts';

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
