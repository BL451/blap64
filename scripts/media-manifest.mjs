import { createHash } from 'node:crypto';
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

async function walk(dir) {
    const out = [];
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) out.push(...await walk(full));
        else if (entry.name.toLowerCase().endsWith('.mp4')) out.push(full);
    }
    return out;
}

function colorTransfer(file) {
    return execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_transfer', '-of', 'csv=p=0', file], { encoding: 'utf8' }).trim() || 'unknown';
}

export async function buildManifest(dir) {
    const files = await walk(dir);
    const entries = [];
    for (const file of files) {
        const data = await readFile(file);
        entries.push({
            path: relative(dir, file).split(sep).join('/'),
            bytes: (await stat(file)).size,
            sha256: createHash('sha256').update(data).digest('hex'),
            color_transfer: colorTransfer(file),
        });
    }
    return entries.sort((a, b) => a.path.localeCompare(b.path));
}

export function hostedPaths(source) {
    return [...source.matchAll(/hosted\(\s*(['"])([^'"]+)\1/g)].map((m) => m[2]);
}

export function notSdr(manifest) {
    return manifest.filter((e) => e.color_transfer !== 'bt709').map((e) => `${e.path} (${e.color_transfer})`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const manifest = await buildManifest('media');
    const bad = notSdr(manifest);
    if (bad.length) {
        console.error(`Not SDR bt709, so nothing was uploaded. Tone-map these first (CLAUDE.md, Video Loading Strategy):\n${bad.join('\n')}`);
        process.exit(1);
    }
    await writeFile('media/manifest.json', `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`media/manifest.json: ${manifest.length} file(s)`);
}
