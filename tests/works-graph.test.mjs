import test from 'node:test';
import assert from 'node:assert/strict';
import { findWork, getTreeOrder, getNeighbor, getLensSets, getParents, validateWorks } from '../src/views/Works/works-graph.js';

const P = [{ id: 'net' }, { id: 'elec' }, { id: 'cv' }];
const W = [
  { slug: 'v1', pillars: ['elec'] },
  { slug: 'shape', pillars: ['net', 'elec'] },
  { slug: 'v2', pillars: ['elec', 'net'], parents: [{ slug: 'v1', kind: 'iteration' }, { slug: 'shape', kind: 'hardware' }] },
  { slug: 'next', locked: true, parents: [{ slug: 'v2', kind: 'iteration' }] },
  { slug: 'old', unlisted: true, pillars: ['cv'] },
];

test('findWork', () => {
  assert.equal(findWork(W, 'old').slug, 'old');
  assert.equal(findWork(W, 'next'), null);
  assert.equal(findWork(W, 'nope'), null);
});
test('tree order excludes locked and unlisted', () => {
  assert.deepEqual(getTreeOrder(W), ['v1', 'shape', 'v2']);
});
test('neighbor wraps', () => {
  assert.equal(getNeighbor(W, 'v2', 1), 'v1');
  assert.equal(getNeighbor(W, 'v1', -1), 'v2');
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
  const bad = [...W, { slug: 'v1' }, { slug: 'x', pillars: ['zzz'], parents: [{ slug: 'ghost', kind: 'wat' }] }];
  const msgs = validateWorks(bad, P).join('\n');
  for (const s of ['v1', 'zzz', 'ghost', 'wat']) assert.match(msgs, new RegExp(s));
  assert.equal(validateWorks([{ slug: 'a', parents: [{ slug: 'b', kind: 'iteration' }] }, { slug: 'b', parents: [{ slug: 'a', kind: 'iteration' }] }], P).length > 0, true);
});
