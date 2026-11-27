import test from 'node:test';
import assert from 'node:assert/strict';
import { dotCells, CHAIN_PATTERN } from '../src/views/elements/dot-icon.js';

test('dotCells maps X to column,row', () => {
  assert.deepEqual(dotCells(['X.', '.X']), [{ x: 0, y: 0 }, { x: 1, y: 1 }]);
});
test('chain pattern is 9 by 7 with 22 dots', () => {
  assert.equal(CHAIN_PATTERN.length, 7);
  assert.ok(CHAIN_PATTERN.every(r => r.length === 9));
  assert.equal(dotCells(CHAIN_PATTERN).length, 22);
});
