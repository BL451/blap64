import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { buildManifest, hostedPaths, notSdr } from '../scripts/media-manifest.mjs';

test('buildManifest lists each mp4 with its size, hash and colour transfer', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'media-'));
  try {
    mkdirSync(join(dir, 'works/a'), { recursive: true });
    execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc=size=64x64:rate=1', '-frames:v', '1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
      '-bsf:v', 'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1', join(dir, 'works/a/x.mp4')]);
    const m = await buildManifest(dir);
    assert.equal(m.length, 1);
    assert.equal(m[0].path, 'works/a/x.mp4');
    assert.equal(m[0].color_transfer, 'bt709');
    assert.ok(m[0].bytes > 0);
    assert.match(m[0].sha256, /^[0-9a-f]{64}$/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test('hostedPaths finds every hosted() argument', () => {
  assert.deepEqual(hostedPaths("hosted('works/a/x.mp4'), hosted(\"reel/y.mp4\")"), ['works/a/x.mp4', 'reel/y.mp4']);
});
test('every hosted Works path is in the manifest, and every manifest entry is SDR bt709', () => {
  const manifest = JSON.parse(readFileSync('media/manifest.json', 'utf8'));
  const listed = new Set(manifest.map((e) => e.path));
  for (const p of hostedPaths(readFileSync('src/views/Works/works-data.js', 'utf8'))) assert.ok(listed.has(p), `works-data.js hosts ${p}, but it is not in media/manifest.json`);
  for (const e of manifest) assert.equal(e.color_transfer, 'bt709', `${e.path} is not bt709 (${e.color_transfer})`);
});
test('works-data.js imports no mp4 files into the bundle', () => {
  const src = readFileSync('src/views/Works/works-data.js', 'utf8');
  assert.doesNotMatch(src, /from\s+['"]url:[^'"]+\.mp4['"]/);
});
test('every hosted Works video has a thumbnail', () => {
  const src = readFileSync('src/views/Works/works-data.js', 'utf8');
  const names = [...src.matchAll(/const (\w+) = hosted\(/g)].map((m) => m[1]);
  assert.ok(names.length > 0, 'no hosted videos found');
  for (const n of names) assert.ok(src.includes(`[${n}]:`), `${n} has no thumbnails entry`);
});
test('notSdr lists entries that are not bt709, so media:sync can stop before uploading', () => {
  const m = [{ path: 'works/a/ok.mp4', color_transfer: 'bt709' }, { path: 'works/a/hdr.mp4', color_transfer: 'arib-std-b67' }, { path: 'works/a/u.mp4', color_transfer: 'unknown' }];
  assert.deepEqual(notSdr(m), ['works/a/hdr.mp4 (arib-std-b67)', 'works/a/u.mp4 (unknown)']);
  assert.deepEqual(notSdr([]), []);
});
