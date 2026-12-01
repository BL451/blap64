import test from 'node:test';
import assert from 'node:assert/strict';
import { hosted, mediaBase } from '../src/media-host.js';
import { mediaBase as reelBase } from '../src/views/TDReel/reel-data.js';

test('hosted joins base and path with one slash', () => {
  assert.equal(hosted('works/a/b.mp4', 'https://media.blap64.com'), 'https://media.blap64.com/works/a/b.mp4');
  assert.equal(hosted('works/a/b.mp4', 'https://media.blap64.com/'), 'https://media.blap64.com/works/a/b.mp4');
  assert.equal(hosted('/works/a/b.mp4', 'https://media.blap64.com/'), 'https://media.blap64.com/works/a/b.mp4');
});
test('hosted returns null without a base or a path', () => {
  assert.equal(hosted('x.mp4', ''), null);
  assert.equal(hosted('', 'https://m'), null);
});
test('the reel base follows the shared media base', () => {
  assert.equal(reelBase, mediaBase ? hosted('reel', mediaBase) : '');
});
