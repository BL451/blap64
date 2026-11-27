import test from 'node:test';
import assert from 'node:assert/strict';
import { dealRows, rowCountFor, wrapOffset, pickPlaying, filterByTag, stepIndex, fullUrl, validateReel } from '../src/views/TDReel/reel-logic.js';
import * as data from '../src/views/TDReel/reel-data.js';

test('dealRows deals round-robin', () => {
  assert.deepEqual(dealRows([1,2,3,4,5], 2), [[1,3,5],[2,4]]);
});
test('rowCountFor fills rows only when they can loop', () => {
  assert.equal(rowCountFor(48, 1440, 200, 12), 4);
  assert.equal(rowCountFor(10, 1440, 200, 12), 1);
  assert.equal(rowCountFor(24, 375, 120, 8), 4);
  assert.equal(rowCountFor(0, 1440, 200, 12), 1);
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
