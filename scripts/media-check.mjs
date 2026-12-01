import { readFileSync } from 'node:fs';
import { hosted, mediaBase } from '../src/media-host.js';

const base = process.env.MEDIA_BASE || mediaBase;
if (!base) {
    console.error('mediaBase is empty: set it in src/media-host.js or pass MEDIA_BASE');
    process.exit(1);
}
const manifest = JSON.parse(readFileSync('media/manifest.json', 'utf8'));
const failures = [];
for (const entry of manifest) {
    const url = hosted(entry.path, base);
    try {
        const res = await fetch(url, { method: 'HEAD' });
        const problems = [];
        if (res.status !== 200) problems.push(`status ${res.status}`);
        if (res.headers.get('accept-ranges') !== 'bytes') problems.push(`accept-ranges ${res.headers.get('accept-ranges')}`);
        if (Number(res.headers.get('content-length')) !== entry.bytes) problems.push(`content-length ${res.headers.get('content-length')} != ${entry.bytes}`);
        if (problems.length) failures.push(`${url}: ${problems.join(', ')}`);
    } catch (err) {
        failures.push(`${url}: ${err.message}`);
    }
}
for (const f of failures) console.error(f);
console.log(`${manifest.length - failures.length}/${manifest.length} hosted files OK`);
process.exit(failures.length ? 1 : 0);
