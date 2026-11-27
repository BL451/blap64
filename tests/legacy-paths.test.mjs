import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLegacyPath } from '../src/router/legacy-paths.js';

test('rewrites live index and project paths', () => {
  assert.equal(resolveLegacyPath('/interactive/live'), '/interactive/works');
  assert.equal(resolveLegacyPath('/interactive/live/bird-conductor'), '/interactive/works/bird-conductor');
});
test('leaves everything else alone', () => {
  for (const p of ['/interactive', '/interactive/works', '/interactive/web', '/interactive/lively', '/']) assert.equal(resolveLegacyPath(p), null);
});
test('rewrites old interactive workshops path', () => {
  assert.equal(resolveLegacyPath('/interactive/workshops'), '/workshops');
});
test('leaves workshops routes alone', () => {
  for (const p of ['/workshops', '/workshops/speaking', '/interactive/workshops/x']) assert.equal(resolveLegacyPath(p), null);
});
