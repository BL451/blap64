import test from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout } from '../src/views/Works/lineage-layout.js';

const W = [
  { slug: 'v1' },
  { slug: 'shape' },
  { slug: 'v2', parents: [{ slug: 'v1', kind: 'iteration' }, { slug: 'shape', kind: 'hardware', label: 'ESP32' }] },
  { slug: 'bird' },
  { slug: 'flock', parents: [{ slug: 'bird', kind: 'iteration' }] },
  { slug: 'rgb', parents: [{ slug: 'flock', kind: 'hardware', label: 'flocking' }] },
  { slug: 'solo' },
  { slug: 'gone', unlisted: true },
];

test('columns follow longest parent chain', () => {
  const { nodes } = computeLayout(W);
  assert.equal(nodes.get('v1').col, 0);
  assert.equal(nodes.get('v2').col, 1);
  assert.equal(nodes.get('rgb').col, 2);
});
test('unlisted works are excluded', () => {
  assert.equal(computeLayout(W).nodes.has('gone'), false);
});
test('components stack without overlapping rows', () => {
  const { nodes } = computeLayout(W);
  const rowsOf = s => s.map(k => nodes.get(k).row);
  const a = rowsOf(['v1', 'shape', 'v2']), b = rowsOf(['bird', 'flock', 'rgb']), c = rowsOf(['solo']);
  assert.ok(Math.max(...a) < Math.min(...b));
  assert.ok(Math.max(...b) < Math.min(...c));
});
test('child sits at mean row of its parents', () => {
  const { nodes } = computeLayout(W);
  assert.equal(nodes.get('v2').row, (nodes.get('v1').row + nodes.get('shape').row) / 2);
});
test('edges carry kind and label', () => {
  const { edges } = computeLayout(W);
  assert.deepEqual(edges.find(e => e.to === 'rgb'), { from: 'flock', to: 'rgb', kind: 'hardware', label: 'flocking' });
  assert.equal(edges.find(e => e.from === 'v1').label, null);
});
test('missing parent and cycles do not throw', () => {
  const bad = [{ slug: 'a', parents: [{ slug: 'b', kind: 'iteration' }] }, { slug: 'b', parents: [{ slug: 'a', kind: 'iteration' }] }, { slug: 'c', parents: [{ slug: 'zzz', kind: 'iteration' }] }];
  const { nodes } = computeLayout(bad);
  assert.equal(nodes.size, 3);
});
test('nudge offsets final position', () => {
  const { nodes } = computeLayout([{ slug: 'a', nudge: { col: 0.5, row: -0.25 } }]);
  assert.deepEqual(nodes.get('a'), { col: 0.5, row: -0.25, family: 0 });
});
test('deterministic', () => {
  assert.deepEqual([...computeLayout(W).nodes], [...computeLayout(W).nodes]);
});
test('lineages come before standalones, newest first, ties broken by the next-newest years', () => {
  const ws = [
    { slug: 'old-solo', year: '2024' },
    { slug: 'new-solo', year: '2025' },
    { slug: 'a1', year: '2023' }, { slug: 'a2', year: '2026', parents: [{ slug: 'a1', kind: 'iteration' }] },
    { slug: 'b1', year: '2025' }, { slug: 'b2', year: '2026', parents: [{ slug: 'b1', kind: 'iteration' }] },
  ];
  const { nodes } = computeLayout(ws);
  const rows = ['b1', 'a1', 'new-solo', 'old-solo'].map((s) => nodes.get(s).row);
  assert.deepEqual(rows, [...rows].sort((x, y) => x - y));
  assert.ok(nodes.get('a1').row > nodes.get('b1').row);
});
