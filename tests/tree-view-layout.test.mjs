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
  assert.equal(out.nodes.get('shape').w, v1.w);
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
test('placeDesktop sizes a column for the title or the sub line plus marks, whichever is wider', () => {
  const one = [{ slug: 'a', name: 'A', pillars: ['x', 'y', 'z'] }];
  const L1 = computeLayout(one);
  const opts = { pillarCount: () => 3, areaWidth: 1200, viewHeight: 500 };
  const pad = 2 * NODE.desktop.pad + 6;
  assert.equal(placeDesktop(L1, one, { ...opts, measureTitle: () => 300, measureSub: () => 100 }).nodes.get('a').w, 300 + pad);
  assert.equal(placeDesktop(L1, one, { ...opts, measureTitle: () => 200, measureSub: () => 250 }).nodes.get('a').w, 250 + 3 * (NODE.desktop.mark + NODE.desktop.gap) + 6 + pad);
});
test('placeDesktop sizes each lineage on its own, so a long standalone title does not widen other lineages', () => {
  const ws = [
    { slug: 'long', name: 'L' },
    { slug: 'a', name: 'A' }, { slug: 'b', name: 'B', parents: [{ slug: 'a', kind: 'iteration' }] },
  ];
  const out = placeDesktop(computeLayout(ws), ws, { measureTitle: (w) => (w.slug === 'long' ? 380 : 230), pillarCount: () => 0, areaWidth: 1200, viewHeight: 500 });
  const pad = 2 * NODE.desktop.pad + 6;
  assert.equal(out.nodes.get('long').w, 380 + pad);
  assert.equal(out.nodes.get('a').w, 230 + pad);
  assert.equal(out.nodes.get('a').x, out.nodes.get('long').x);
});
test('placeDesktop tightens a lineage\'s gaps before shrinking its nodes', () => {
  const chain = ['a', 'b', 'c', 'd'].map((slug, i, all) => ({ slug, name: slug, parents: i ? [{ slug: all[i - 1], kind: 'iteration' }] : [] }));
  const out = placeDesktop(computeLayout(chain), chain, { measureTitle: () => 194, pillarCount: () => 0, areaWidth: 1050, viewHeight: 500 });
  const pad = 2 * NODE.desktop.pad + 6;
  for (const s of ['a', 'b', 'c', 'd']) assert.equal(out.nodes.get(s).w, 194 + pad);
  assert.ok(out.nodes.get('d').x + out.nodes.get('d').w <= 1050 + 1);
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
