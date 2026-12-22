import test from 'node:test';
import assert from 'node:assert/strict';
import { GestureRecognizer, zoomAroundPoint, type GestureCallbacks } from '../src/input/gestures.ts';

function recorder(): { log: string[]; cb: GestureCallbacks } {
  const log: string[] = [];
  const cb: GestureCallbacks = {
    tap: (p) => log.push(`tap ${p.x},${p.y}`),
    longPress: (p) => log.push(`long ${p.x},${p.y}`),
    dragStart: (p) => log.push(`dragStart ${p.x},${p.y}`),
    dragMove: (_p, dx, dy) => log.push(`dragMove ${dx},${dy}`),
    dragEnd: () => log.push('dragEnd'),
    dragCancel: () => log.push('dragCancel'),
    pinchStart: () => log.push('pinchStart'),
    pinch: (i) => log.push(`pinch ${i.scale.toFixed(2)} ${i.dx},${i.dy}`),
    pinchEnd: () => log.push('pinchEnd'),
  };
  return { log, cb };
}

test('quick release within slop is a tap', () => {
  const { log, cb } = recorder();
  const g = new GestureRecognizer(cb);
  g.down(1, 100, 100, 0);
  g.move(1, 104, 103, 50);
  g.up(1, 104, 103, 120);
  assert.deepEqual(log, ['tap 104,103']);
  assert.equal(g.state, 'idle');
});

test('moving past slop becomes a drag with deltas', () => {
  const { log, cb } = recorder();
  const g = new GestureRecognizer(cb);
  g.down(1, 0, 0, 0);
  g.move(1, 20, 0, 10);
  g.move(1, 30, 5, 20);
  g.up(1, 30, 5, 30);
  assert.deepEqual(log, ['dragStart 0,0', 'dragMove 20,0', 'dragMove 10,5', 'dragEnd']);
});

test('holding still triggers long press via poll, and no tap on release', () => {
  const { log, cb } = recorder();
  const g = new GestureRecognizer(cb, { longPressMs: 400 });
  g.down(1, 50, 60, 0);
  g.poll(200);
  assert.deepEqual(log, []);
  g.poll(410);
  assert.deepEqual(log, ['long 50,60']);
  g.up(1, 50, 60, 600);
  assert.deepEqual(log, ['long 50,60']);
});

test('long press disabled means slow release is still a tap', () => {
  const { log, cb } = recorder();
  const g = new GestureRecognizer(cb, { longPress: false });
  g.down(1, 5, 5, 0);
  g.poll(2000);
  g.up(1, 5, 5, 2000);
  assert.deepEqual(log, ['tap 5,5']);
});

test('second finger cancels drag and starts pinch; scale tracks distance', () => {
  const { log, cb } = recorder();
  const g = new GestureRecognizer(cb);
  g.down(1, 100, 100, 0);
  g.move(1, 130, 100, 10);
  g.down(2, 230, 100, 20); // distance 100
  g.move(2, 330, 100, 30); // distance 200 -> scale 2, centroid moves +50
  g.up(2, 330, 100, 40);
  g.move(1, 0, 0, 50); // settling: ignored
  g.up(1, 0, 0, 60);
  assert.deepEqual(log, [
    'dragStart 100,100',
    'dragMove 30,0',
    'dragCancel',
    'pinchStart',
    'pinch 2.00 50,0',
    'pinchEnd',
  ]);
  assert.equal(g.state, 'idle');
});

test('two fingers down without moving never taps', () => {
  const { log, cb } = recorder();
  const g = new GestureRecognizer(cb);
  g.down(1, 0, 0, 0);
  g.down(2, 10, 0, 5);
  g.up(1, 0, 0, 30);
  g.up(2, 10, 0, 35);
  assert.deepEqual(log, ['pinchStart', 'pinchEnd']);
});

test('cancel during drag emits dragCancel and resets', () => {
  const { log, cb } = recorder();
  const g = new GestureRecognizer(cb);
  g.down(1, 0, 0, 0);
  g.move(1, 50, 0, 10);
  g.cancel(1);
  assert.deepEqual(log, ['dragStart 0,0', 'dragMove 50,0', 'dragCancel']);
  assert.equal(g.state, 'idle');
});

test('zoomAroundPoint keeps the focal point fixed on screen', () => {
  const cam = { zoom: 1, panX: 0, panY: 0 };
  const W = 800;
  const H = 400;
  // A world point at local offset (100, 50) from origin is drawn at (500, 250).
  const local = { x: 100, y: 50 };
  const screenBefore = { x: W / 2 + cam.panX + local.x * cam.zoom, y: H / 2 + cam.panY + local.y * cam.zoom };
  zoomAroundPoint(cam, 2, screenBefore.x, screenBefore.y, W, H);
  const screenAfter = { x: W / 2 + cam.panX + local.x * cam.zoom, y: H / 2 + cam.panY + local.y * cam.zoom };
  assert.equal(cam.zoom, 2);
  assert.ok(Math.abs(screenAfter.x - screenBefore.x) < 1e-9);
  assert.ok(Math.abs(screenAfter.y - screenBefore.y) < 1e-9);
});
