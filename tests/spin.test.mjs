import test from 'node:test';
import assert from 'node:assert/strict';
import { turnToward, MAX_SPIN } from '../src/views/CodeArt/spin.js';

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('turnToward starts at the target', () => {
  close(turnToward(null, 1, 16), 1);
});
test('turnToward reaches a nearby target in one step', () => {
  close(turnToward(0, 0.01, 16), 0.01);
});
test('turnToward caps a half-turn flip at MAX_SPIN per ms', () => {
  close(turnToward(0, Math.PI - 0.001, 16), MAX_SPIN * 16);
  close(turnToward(0, -Math.PI + 0.001, 16), -MAX_SPIN * 16);
});
test('turnToward takes the short way across ±π and stays wrapped', () => {
  const next = turnToward(Math.PI - 0.01, -Math.PI + 0.01, 1000);
  close(next, -Math.PI + 0.01);
  const small = turnToward(Math.PI - 0.001, -Math.PI + 0.5, 16);
  assert.ok(small <= Math.PI && small > -Math.PI);
  close(small, Math.PI - 0.001 + MAX_SPIN * 16 - 2 * Math.PI);
});
