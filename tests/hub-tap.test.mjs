import test from 'node:test';
import assert from 'node:assert/strict';
import { createTap, TAP_SLOP } from '../src/views/elements/tap.js';
import { hubLayout, labelZone, inZone } from '../src/views/CodeArt/hub-layout.js';

const at = (target) => () => target;

test('a press and release in place is a tap on the pressed target', () => {
  const tap = createTap();
  tap.down(100, 100, 0);
  assert.equal(tap.pressed(), 0);
  assert.equal(tap.up(103, 98, at(0)), 0);
});

test('moving past the slop turns it into a drag, even if it comes back', () => {
  const tap = createTap();
  tap.down(100, 100, 1);
  tap.move(100, 100 + TAP_SLOP + 1);
  assert.equal(tap.pressed(), null);
  tap.move(100, 100);
  assert.equal(tap.up(100, 100, at(1)), null);
});

test('a release far from the press is not a tap, even without move events', () => {
  const tap = createTap();
  tap.down(100, 100, 0);
  assert.equal(tap.up(100, 200, at(0)), null);
});

test('releasing over a different target, or pressing on nothing, does nothing', () => {
  const tap = createTap();
  tap.down(100, 100, 0);
  assert.equal(tap.up(101, 101, at(1)), null);
  tap.down(100, 100, null);
  assert.equal(tap.up(100, 100, at(null)), null);
});

test('release without a press, or after cancel, does nothing', () => {
  const tap = createTap();
  assert.equal(tap.up(0, 0, at(0)), null);
  tap.down(0, 0, 0);
  tap.cancel();
  assert.equal(tap.up(0, 0, at(0)), null);
});

test('mobile layout is larger than before and fits a phone screen', () => {
  const m = hubLayout(390, 844, true);
  assert.ok(m.r > 0.2 * 390);
  assert.ok(m.size >= 44);
  assert.ok(0.5 * 844 + 1.9 * m.r + m.font * 2 < 844);
  const short = hubLayout(375, 560, true);
  assert.ok(0.5 * 560 + 1.9 * short.r + short.font * 2 < 560);
});

test('desktop layout is unchanged', () => {
  assert.deepEqual(hubLayout(1440, 900, false), { r: 180, size: 90, font: 32 });
});

test('label zone covers the triangle and its label', () => {
  const z = labelZone(195, 300, 220, 1, 24, 5, 60, true);
  assert.ok(inZone(z, 195, 300 - 60));
  assert.ok(inZone(z, 195, 300 + 30));
  assert.ok(inZone(z, 195, 220));
  assert.ok(!inZone(z, 195, 400));
  const down = labelZone(195, 500, 580, 2, 24, 13, 60, false);
  assert.ok(inZone(down, 195, 560));
  assert.ok(inZone(down, 195 - 0.4 * 13 * 24, 580));
  assert.ok(!inZone(down, 195, 300));
});
