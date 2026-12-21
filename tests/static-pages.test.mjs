import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expectedFiles } from '../scripts/static-pages.mjs';

test('generated static pages and llms.txt match the data (run npm run static:pages)', () => {
  for (const [file, content] of Object.entries(expectedFiles())) {
    assert.equal(readFileSync(file, 'utf8'), content, `${file} is out of date`);
  }
});

test('llms.txt is copied into dist on deploy', () => {
  const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.match(scripts.predeploy, /static-pages\.mjs/);
  assert.match(scripts.predeploy, /cp llms\.txt/);
});

test('redirect pages use the same description as the route they open', () => {
  const router = readFileSync('src/router/Router.js', 'utf8');
  const routes = new Map([...router.matchAll(/'(\/[^']*)':\s*\{\s*title:\s*'[^']*',\s*description:\s*(['"])(.*?)\2/gs)].map((m) => [m[1], m[3]]));
  const walk = (d) => readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : f === 'index.html' ? [p] : [];
  });
  for (const page of ['links', 'about', 'interactive', 'photo', 'workshops'].flatMap(walk)) {
    const html = readFileSync(page, 'utf8');
    const target = html.match(/url=https:\/\/blap64\.com\/#(\/[^"]*)"/)?.[1];
    if (!routes.has(target)) continue;
    const description = routes.get(target).replace(/&/g, '&amp;');
    for (const m of html.matchAll(/<meta (?:name|property)="(?:description|og:description|twitter:description)" content="([^"]*)"/g)) {
      assert.equal(m[1], description, `${page}: description differs from Router.js ${target}`);
    }
  }
});

test('index.html description matches the home route in Router.js', () => {
  const router = readFileSync('src/router/Router.js', 'utf8');
  const home = router.match(/'\/':\s*\{\s*title:\s*'[^']*',\s*description:\s*'([^']*)'/)[1];
  const html = readFileSync('index.html', 'utf8');
  assert.equal(html.match(/<meta name="description" content="([^"]*)"/)[1], home.replace(/&/g, '&amp;'));
});
