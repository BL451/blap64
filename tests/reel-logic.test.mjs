import test from 'node:test';
import assert from 'node:assert/strict';
import { dealRows, planRows, maxRowsForHeight, wrapOffset, pickPlaying, stepIndex, fullUrl, validateReel, itemsOf, dialTicks } from '../src/views/TDReel/reel-logic.js';
import * as data from '../src/views/TDReel/reel-data.js';

test('dealRows deals round-robin', () => {
  assert.deepEqual(dealRows([1,2,3,4,5], 2), [[1,3,5],[2,4]]);
});
test('planRows picks the most rows whose every real span covers the viewport', () => {
  assert.deepEqual(planRows(Array(40).fill(1), 1000, () => 100, 0, 4), { rows: 3, rowH: 100, loop: true });
  assert.deepEqual(planRows(Array(44).fill(1), 1000, () => 100, 0, 4), { rows: 4, rowH: 100, loop: true });
  assert.deepEqual(planRows(Array(10).fill(1), 1000, () => 100, 0, 1), { rows: 1, rowH: 100, loop: false });
  assert.deepEqual(planRows([1,1,1,3,1,1,1,3], 500, () => 100, 0, 4), { rows: 1, rowH: 100, loop: true });
  assert.deepEqual(planRows([1,1], 500, () => 100, 0, 4), { rows: 1, rowH: 100, loop: false });
  assert.deepEqual(planRows(Array(8).fill(1), 300, (r) => 400 / r, 0, 4), { rows: 2, rowH: 200, loop: true });
  assert.deepEqual(planRows([], 300, () => 100, 0, 4), { rows: 1, rowH: 100, loop: false });
});
test('maxRowsForHeight fits rows at their minimum height', () => {
  assert.equal(maxRowsForHeight(346, 110, 8), 3);
  assert.equal(maxRowsForHeight(700, 120, 12), 4);
  assert.equal(maxRowsForHeight(50, 110, 8), 1);
});
test('wrapOffset keeps offsets in (-span, 0]', () => {
  assert.equal(wrapOffset(-250, 200), -50);
  assert.equal(wrapOffset(30, 200), -170);
  assert.equal(wrapOffset(0, 200), 0);
});
test('pickPlaying keeps visible tiles nearest the centre, capped', () => {
  const items = [{id:'a',left:-300,right:-100},{id:'b',left:0,right:200},{id:'c',left:400,right:600},{id:'d',left:900,right:1100},{id:'e',left:1500,right:1700}];
  assert.deepEqual(pickPlaying(items, {left:0,right:1000}, 2), ['c','b']);
});
test('pickPlaying skips tiles below or above the view', () => {
  const items = [{id:'in',left:0,right:100,top:0,bottom:100},{id:'below',left:0,right:100,top:560,bottom:660}];
  assert.deepEqual(pickPlaying(items, {left:0,right:375,top:0,bottom:548}, 4), ['in']);
});
test('stepIndex wraps', () => {
  assert.equal(stepIndex(0,-1,5), 4); assert.equal(stepIndex(4,1,5), 0); assert.equal(stepIndex(2,1,5), 3);
});
test('fullUrl joins or returns null', () => {
  assert.equal(fullUrl('', 'a.mp4'), null);
  assert.equal(fullUrl('https://media.blap64.com/reel/', ''), null);
  assert.equal(fullUrl('https://media.blap64.com/reel', 'a.mp4'), 'https://media.blap64.com/reel/a.mp4');
  assert.equal(fullUrl('https://media.blap64.com/reel/', 'a.mp4'), 'https://media.blap64.com/reel/a.mp4');
});
test('validateReel flags bad data', () => {
  const msgs = validateReel({ tags:[{id:'pops'}], clips:[
    {slug:'a',date:'2026-11-01',tags:['nope'],aspect:'tall',preview:'p',poster:'q'},
    {slug:'a',date:'2026-1-1',tags:[],aspect:'portrait',preview:'',poster:'q'} ]}).join('\n');
  for (const m of ['clip a: unknown tag nope','clip a: aspect tall','duplicate clip slug a','clip a: bad date','clip a: missing preview']) assert.match(msgs, new RegExp(m));
});
test('real reel data validates and is newest first', () => {
  assert.deepEqual(validateReel(data), []);
  const d = data.clips.map(c => c.date);
  assert.deepEqual(d, [...d].sort().reverse());
});
test('itemsOf reads a mixed list of video and image items', () => {
  const c = { slug: 's', items: [{ video: 'v1', full: 'v1.mp4' }, { image: 'i1' }, { video: 'v2' }] };
  assert.deepEqual(itemsOf(c), [
    { kind: 'video', key: 'v1', poster: 'v1', full: 'v1.mp4' },
    { kind: 'image', key: 'i1', poster: 'i1', full: '' },
    { kind: 'video', key: 'v2', poster: 'v2', full: '' },
  ]);
});
test('itemsOf treats a clip without items as one video', () => {
  assert.deepEqual(itemsOf({ slug: 'p', preview: 'ph-01', poster: 'ph-02', full: '' }), [{ kind: 'video', key: 'ph-01', poster: 'ph-02', full: '' }]);
});
test('validateReel accepts item lists of videos, images or both', () => {
  const base = { date: '2026-12-01', aspect: 'square', tags: [] };
  assert.deepEqual(validateReel({ tags: [], clips: [
    { ...base, slug: 'a', items: [{ image: 'a' }] },
    { ...base, slug: 'b', items: [{ video: 'b-1', full: 'b-1.mp4' }, { video: 'b-2', full: 'b-2.mp4' }] },
    { ...base, slug: 'c', items: [{ video: 'c-1' }, { image: 'c-2' }] },
  ] }), []);
});
test('validateReel flags bad item lists', () => {
  const base = { date: '2026-12-01', aspect: 'square', tags: [] };
  const msgs = validateReel({ tags: [], clips: [
    { ...base, slug: 'a', items: [] },
    { ...base, slug: 'b', items: [{}] },
    { ...base, slug: 'c', items: [{ video: 'c', image: 'c' }] },
    { ...base, slug: 'd', items: [{ image: 'd', full: 'd.mp4' }] },
  ] });
  assert.deepEqual(msgs, [
    'clip a: items must be a non-empty list',
    'clip b: item 1 needs a video or an image key',
    'clip c: item 1 has both a video and an image',
    'clip d: item 1: full is only for videos',
  ]);
});
test('dialTicks lays ticks out symmetrically, tighter and brighter towards the centre', () => {
  const t = dialTicks(0, 20).sort((a, b) => a.x - b.x);
  assert.equal(t.length, 20);
  for (const k of t) assert.ok(k.x >= -1 && k.x <= 1 && k.a >= 0 && k.a <= 1);
  const xs = t.map((k) => k.x);
  for (let i = 0; i < xs.length; i++) assert.ok(Math.abs(xs[i] + xs[xs.length - 1 - i]) < 1e-9, 'symmetric');
  const gaps = xs.slice(1).map((x, i) => x - xs[i]);
  const mid = Math.floor(gaps.length / 2);
  assert.ok(gaps[mid] < gaps[0] && gaps[mid] < gaps[gaps.length - 1], 'tighter at the centre');
  const centre = t.reduce((b, k) => (Math.abs(k.x) < Math.abs(b.x) ? k : b));
  const edge = t[0];
  assert.ok(centre.a > edge.a, 'brighter at the centre');
});
test('dialTicks moves ticks with the phase and wraps after one tick step', () => {
  const a = dialTicks(0, 20).map((k) => k.x).sort((p, q) => p - q);
  const b = dialTicks(1, 20).map((k) => k.x).sort((p, q) => p - q);
  assert.deepEqual(a.map((x) => x.toFixed(9)), b.map((x) => x.toFixed(9)));
  const c = dialTicks(0.25, 20);
  assert.ok(c.some((k, i) => Math.abs(k.x - dialTicks(0, 20)[i].x) > 1e-6));
});
