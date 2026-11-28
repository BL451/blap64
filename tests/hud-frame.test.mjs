import test from 'node:test';
import assert from 'node:assert/strict';
import { HUD, hudFrameLines } from '../src/views/elements/hud-frame.js';

const key = ([x1, y1, x2, y2]) => `${x1},${y1},${x2},${y2}`;

test('desktop frame has four corners at the shared inset and length', () => {
  const lines = hudFrameLines(1000, 800, false).map(key);
  const { inset: m, corner: c } = HUD.desktop;
  assert.equal(m, 40);
  assert.equal(c, 30);
  for (const l of [[m, m, m + c, m], [m, m, m, m + c], [1000 - m, 800 - m, 1000 - m - c, 800 - m], [1000 - m, 800 - m, 1000 - m, 800 - m - c]]) {
    assert.ok(lines.includes(key(l)), key(l));
  }
});

test('desktop frame has plus marks centred on all four edges', () => {
  const lines = hudFrameLines(1000, 800, false);
  assert.equal(lines.length, 8 + 4 * (HUD.desktop.marks - 1) * 2);
  const a = HUD.desktop.plus;
  const x = 40 + 30 + (1000 - 80 - 60) / 5;
  const k = lines.map(key);
  assert.ok(k.includes(key([x - a, 40, x + a, 40])));
  assert.ok(k.includes(key([x, 40 - a, x, 40 + a])));
});

test('top marks under the title are skipped', () => {
  const all = hudFrameLines(1440, 900, false);
  const cleared = hudFrameLines(1440, 900, false, { titleWidth: 360 });
  assert.equal(all.length - cleared.length, 4);
  assert.ok(!cleared.some(([x1, y1, x2, y2]) => y1 === 40 && y2 === 40 && Math.abs((x1 + x2) / 2 - 720) < 180 + 10 && x2 - x1 < 10));
});

test('mobile frame is tighter and draws corners only', () => {
  const lines = hudFrameLines(375, 667, true);
  assert.equal(HUD.mobile.inset, 10);
  assert.equal(HUD.mobile.corner, 20);
  assert.equal(lines.length, 8);
});
