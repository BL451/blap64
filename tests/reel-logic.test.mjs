import test from 'node:test';
import assert from 'node:assert/strict';
import { dealRows, planRows, maxRowsForHeight, wrapOffset, pickPlaying, filterByTag, stepIndex, fullUrl, validateReel } from '../src/views/TDReel/reel-logic.js';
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
test('filterByTag', () => {
  const c = [{slug:'x',tags:['pops']},{slug:'y',tags:['feedback']}];
  assert.deepEqual(filterByTag(c,'pops').map(x=>x.slug), ['x']);
  assert.equal(filterByTag(c,'all').length, 2);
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
