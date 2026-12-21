import test from 'node:test';
import assert from 'node:assert/strict';
import { homeLayout, homeMode } from '../src/views/Home/home-layout.js';

test('modes: phone portrait, phone landscape, desktop', () => {
  assert.equal(homeMode(390, 844), 'mobile');
  assert.equal(homeMode(844, 390), 'compact');
  assert.equal(homeMode(568, 320), 'compact');
  assert.equal(homeMode(1440, 900), 'desktop');
  assert.equal(homeMode(700, 900), 'mobile');
});

test('portrait phone keeps the 2 x 2 grid in the lower part of the screen', () => {
  const l = homeLayout(390, 844, true);
  assert.deepEqual(l.fonts, { small: 13, medium: 20, large: 48 });
  assert.equal(l.buttons[0].x, 0.5 * 390 - 0.225 * 390);
  assert.equal(l.buttons[3].y, 0.7 * 844 + 0.225 * 390);
});

for (const [w, h, inset] of [[844, 390, 0], [750, 342, 0], [568, 320, 0], [667, 375, 0], [852, 283, 59], [932, 300, 59]]) {
  test(`landscape ${w} x ${h} (insets ${inset}): buttons on the right, on screen, clear of the intro and corner chrome`, () => {
    const l = homeLayout(w, h, true, { left: inset, right: inset });
    for (const t of l.intro) assert.ok(t.x >= inset + 8, 'intro under the Dynamic Island');
    const introRight = Math.max(...l.intro.map((t) => t.x + t.width));
    for (const b of l.buttons) {
      const half = b.size / 2;
      assert.ok(b.x - half > introRight - 0.05 * w, 'overlaps the intro column');
      assert.ok(b.x + half < w - inset && b.y - half > 0, 'off screen or under the inset');
      assert.ok(b.y + half < h - 50, 'under the corner buttons');
    }
    const last = l.intro[3];
    assert.ok(last.y + 2 * l.fonts.small < h - 50, 'intro runs into the breadcrumb');
  });
}
