import test from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout } from '../src/views/Works/lineage-layout.js';
import { placeDesktop, mobileList, lineageLines, NODE } from '../src/views/Works/tree-view-layout.js';

const W = [
  { slug: 'v1', name: 'OSCMOTO V1', pillars: ['elec'] },
  { slug: 'shape', name: 'Distributed Shapeshifters' },
  { slug: 'v2', name: 'OSCMOTO V2', parents: [{ slug: 'v1', kind: 'iteration' }, { slug: 'shape', kind: 'hardware', label: 'shared hw' }] },
  { slug: 'bird', name: 'Bird Conductor' },
  { slug: 'flock', name: 'Sketching Flock', parents: [{ slug: 'bird', kind: 'iteration' }] },
  { slug: 'rgb', name: 'RGBoids', parents: [{ slug: 'flock', kind: 'hardware', label: 'flocking' }] },
  { slug: 'solo', name: 'Solo' },
];
const L = computeLayout(W);
const measure = (w) => (w.name || w.slug).length * 10;

test('placeDesktop gives each column one width and stacks rows', () => {
  const out = placeDesktop(L, W, { measureTitle: measure, pillarCount: (w) => (w.pillars || []).length, areaWidth: 1100, viewHeight: 700 });
  const v1 = out.nodes.get('v1'), v2 = out.nodes.get('v2'), rgb = out.nodes.get('rgb');
  assert.ok(v1.x < v2.x && v2.x < rgb.x);
  assert.equal(out.nodes.get('bird').w, v1.w);
  assert.ok(v1.w >= 200);
  assert.ok(out.nodes.get('shape').y > v1.y);
  assert.equal(v1.h, Math.min(NODE.desktop.maxH, out.rowSpacing - 10));
  assert.equal(out.height, Math.max(L.rows * out.rowSpacing, 700));
  assert.ok(Math.min(...[...out.nodes.values()].map(n => n.x)) >= 0);
  assert.ok(Math.max(...[...out.nodes.values()].map(n => n.x + n.w)) <= 1100);
});
test('placeDesktop shrinks columns to fit narrow areas', () => {
  const out = placeDesktop(L, W, { measureTitle: () => 1000, pillarCount: () => 0, areaWidth: 700, viewHeight: 500 });
  for (const n of out.nodes.values()) assert.ok(n.w >= 160 && n.w <= 420);
  assert.ok(Math.max(...[...out.nodes.values()].map(n => n.x + n.w)) <= 700 + 1);
});
test('placeDesktop gives small columns the minimum and shares the rest when one column is wide', () => {
  const chain = [
    { slug: 'a', name: 'A' }, { slug: 'b', name: 'B', parents: [{ slug: 'a', kind: 'iteration' }] },
    { slug: 'c', name: 'C', parents: [{ slug: 'b', kind: 'iteration' }] }, { slug: 'd', name: 'D', parents: [{ slug: 'c', kind: 'iteration' }] },
    { slug: 'wide', name: 'WIDE' },
  ];
  const measure = (w) => (w.slug === 'wide' ? 1000 : 150);
  const out = placeDesktop(computeLayout(chain), chain, { measureTitle: measure, pillarCount: () => 0, areaWidth: 900, viewHeight: 500 });
  assert.ok(Math.max(...[...out.nodes.values()].map(n => n.x + n.w)) <= 900 + 1);
  assert.ok(out.nodes.get('wide').w > out.nodes.get('b').w);
  assert.ok(out.nodes.get('b').w >= 160);
});
test('mobileList groups families with indents', () => {
  const groups = mobileList(L);
  const fam = groups.find(g => g.members.some(m => m.slug === 'rgb'));
  assert.ok(fam.family);
  assert.deepEqual(fam.members.map(m => [m.slug, m.depth]), [['bird', 0], ['flock', 1], ['rgb', 2]]);
  assert.equal(groups.find(g => g.members[0].slug === 'solo').family, false);
});
test('lineageLines describe parents', () => {
  assert.deepEqual(lineageLines(L.edges, W, 'rgb'), [{ text: '← FLOCKING FROM SKETCHING FLOCK', hw: true, key: 'flock>rgb' }]);
  assert.deepEqual(lineageLines(L.edges, W, 'flock').map(l => l.text), ['← EVOLVED FROM BIRD CONDUCTOR']);
  assert.deepEqual(lineageLines(L.edges, W, 'bird'), []);
});
