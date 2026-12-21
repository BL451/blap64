import test from 'node:test';
import assert from 'node:assert/strict';
import { lockAxis, swipeStep, moveInViewer, viewerCount, wrap } from '../src/views/elements/swipe.js';

const photos = Array.from({ length: 5 }, () => ({ items: [{ src: 'p' }] }));
const gallery = [{ items: [{ src: 'a' }, { src: 'b' }, { src: 'c' }] }];
const one = [{ items: [{ src: 'a' }] }];

test('axis locks only past the slop, and only goes sideways when there is something sideways', () => {
  assert.equal(lockAxis(5, 8, true), null);
  assert.equal(lockAxis(30, 5, true), 'x');
  assert.equal(lockAxis(30, 5, false), 'y');
  assert.equal(lockAxis(5, -30, true), 'y');
});

test('swipe thresholds match the reel: 50 px sideways, 80 px or a flick vertically', () => {
  assert.equal(swipeStep('x', -51), 1);
  assert.equal(swipeStep('x', 60), -1);
  assert.equal(swipeStep('x', 40), 0);
  assert.equal(swipeStep('y', -81), 1);
  assert.equal(swipeStep('y', 30, 0.6), -1);
  assert.equal(swipeStep('y', 30, 0.2), 0);
  assert.equal(swipeStep(null, 500), 0);
});

test('reel rule: vertical moves between groups, horizontal within a group, both wrap', () => {
  assert.deepEqual(moveInViewer(photos, { group: 4, item: 0 }, 1, 'y'), { group: 0, item: 0 });
  assert.deepEqual(moveInViewer(gallery, { group: 0, item: 0 }, -1, 'x'), { group: 0, item: 2 });
  assert.deepEqual(moveInViewer(gallery, { group: 0, item: 1 }, 1, 'y'), { group: 0, item: 1 });
  assert.deepEqual(moveInViewer(one, { group: 0, item: 0 }, 1, 'x'), { group: 0, item: 0 });
});

test('sideways keys and arrows fall back to the next group when a group has one item', () => {
  assert.deepEqual(moveInViewer(photos, { group: 0, item: 0 }, -1, 'x'), { group: 4, item: 0 });
});

test('counter shows items within a group, else groups, else nothing', () => {
  assert.deepEqual(viewerCount(gallery, { group: 0, item: 2 }), { index: 2, total: 3 });
  assert.deepEqual(viewerCount(photos, { group: 3, item: 0 }), { index: 3, total: 5 });
  assert.equal(viewerCount(one, { group: 0, item: 0 }), null);
  assert.equal(wrap(-1, 3), 2);
});
