import test from 'node:test';
import assert from 'node:assert/strict';
import { findWork, getTreeOrder, getNeighbor, getLensSets, getParents, getChildren, validateWorks, galleryItems } from '../src/views/Works/works-graph.js';

const P = [{ id: 'net' }, { id: 'elec' }, { id: 'cv' }];
const W = [
  { slug: 'v1', name: 'V1', pillars: ['elec'] },
  { slug: 'shape', name: 'SHAPE', pillars: ['net', 'elec'] },
  { slug: 'v2', name: 'V2', pillars: ['elec', 'net'], parents: [{ slug: 'v1', kind: 'iteration' }, { slug: 'shape', kind: 'hardware' }] },
  { slug: 'next', locked: true, parents: [{ slug: 'v2', kind: 'iteration' }] },
  { slug: 'old', name: 'OLD', unlisted: true, pillars: ['cv'] },
];

test('findWork', () => {
  assert.equal(findWork(W, 'old').slug, 'old');
  assert.equal(findWork(W, 'next'), null);
  assert.equal(findWork(W, 'nope'), null);
});
test('tree order excludes locked and unlisted', () => {
  assert.deepEqual(getTreeOrder(W), ['v1', 'v2', 'shape']);
});
test('tree order follows each lineage down before the next root', () => {
  const ws = [
    { slug: 'child', name: 'C', parents: [{ slug: 'root', kind: 'iteration' }] },
    { slug: 'solo', name: 'S' },
    { slug: 'root', name: 'R' },
    { slug: 'grand', name: 'G', parents: [{ slug: 'child', kind: 'hardware' }] },
    { slug: 'other', name: 'O' },
  ];
  assert.deepEqual(getTreeOrder(ws), ['root', 'child', 'grand', 'solo', 'other']);
});
test('neighbor wraps', () => {
  assert.equal(getNeighbor(W, 'shape', 1), 'v1');
  assert.equal(getNeighbor(W, 'v1', -1), 'shape');
  assert.equal(getNeighbor(W, 'old', 1), 'v1');
});
test('lens lights nodes and internal edges', () => {
  const s = getLensSets(W, 'net');
  assert.deepEqual([...s.nodes].sort(), ['shape', 'v2']);
  assert.ok(s.edges.has('shape>v2'));
  assert.ok(!s.edges.has('v1>v2'));
  assert.equal(getLensSets(W, null).nodes.size, 0);
});
test('getParents', () => {
  assert.deepEqual(getParents(W, 'v2').map(w => w.slug), ['v1', 'shape']);
});
test('validateWorks', () => {
  assert.deepEqual(validateWorks(W, P), []);
  const bad = [...W, { slug: 'v1', name: 'V1' }, { slug: 'x', name: 'X', pillars: ['zzz'], parents: [{ slug: 'ghost', kind: 'wat' }] }];
  const msgs = validateWorks(bad, P).join('\n');
  for (const s of ['v1', 'zzz', 'ghost', 'wat']) assert.match(msgs, new RegExp(s));
  assert.equal(validateWorks([{ slug: 'a', name: 'A', parents: [{ slug: 'b', kind: 'iteration' }] }, { slug: 'b', name: 'B', parents: [{ slug: 'a', kind: 'iteration' }] }], P).length > 0, true);
});

test('unlisted works have no lineage on their card', () => {
  const ws = [{ slug: 'a' }, { slug: 'b', unlisted: true, parents: [{ slug: 'a', kind: 'iteration' }] }];
  assert.deepEqual(getParents(ws, 'b'), []);
});
test('validateWorks flags a work with no name', () => {
  const msgs = validateWorks([{ slug: 'a', title: 'oops' }], []).join('\n');
  assert.match(msgs, /"a".*name/);
});
test('getChildren lists direct children, skipping locked and unlisted', () => {
  const ws = [...W, { slug: 'v3', name: 'V3', unlisted: true, parents: [{ slug: 'v2', kind: 'iteration' }] }];
  assert.deepEqual(getChildren(ws, 'v1').map(w => w.slug), ['v2']);
  assert.deepEqual(getChildren(ws, 'shape').map(w => w.slug), ['v2']);
  assert.deepEqual(getChildren(ws, 'v2'), []);
  assert.deepEqual(getChildren(ws, 'old'), []);
});
test('galleryItems drops missing media and keeps order', () => {
  assert.deepEqual(galleryItems(['a.webp', null, 'b.mp4', undefined]), ['a.webp', 'b.mp4']);
  assert.deepEqual(galleryItems(undefined), []);
});
