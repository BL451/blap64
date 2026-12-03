import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cvSections, parseRich, absoluteHref, yearClasses, spanParts } from '../src/views/About/cv-data.js';
import { workshops } from '../src/views/Workshops/teaching-data.js';

test('parseRich splits text, links, emphasised links and emphasis', () => {
  assert.deepEqual(parseRich('[*A*](#/x), b [C](https://c.d) and *E*.'), [
    { type: 'link', text: 'A', href: '#/x', em: true },
    { type: 'text', text: ', b ' },
    { type: 'link', text: 'C', href: 'https://c.d', em: false },
    { type: 'text', text: ' and ' },
    { type: 'em', text: 'E' },
    { type: 'text', text: '.' },
  ]);
  assert.deepEqual(parseRich('plain'), [{ type: 'text', text: 'plain' }]);
});
test('absoluteHref turns site routes into blap64.com links', () => {
  assert.equal(absoluteHref('#/workshops/td101'), 'https://blap64.com/#/workshops/td101');
  assert.equal(absoluteHref('https://x.y/'), 'https://x.y/');
});
test('yearClasses marks the first and following entries of a repeated year', () => {
  assert.deepEqual(yearClasses([{ year: '2026' }, { year: '2026' }, { year: '2025' }, { year: '2017' }]), ['cv-year-start', 'cv-year-cont', '', '']);
});
test('spanParts stacks the latest year first and shows present as NOW', () => {
  assert.deepEqual(spanParts('2014-2016'), ['2016', '2014']);
  assert.deepEqual(spanParts('2023-Present'), ['NOW', '2023']);
  assert.equal(spanParts('2026'), null);
});
test('every internal CV link points at a real work, workshop or the speaking page', () => {
  const works = new Set([...readFileSync('src/views/Works/works-data.js', 'utf8').matchAll(/^\s{8}slug: "([^"]+)"/gm)].map((m) => m[1]));
  const shops = new Set(workshops.map((w) => w.slug));
  const texts = cvSections.flatMap((s) => [...(s.entries || []).flatMap((e) => [e.text, e.note || '']), ...(s.roles || []).flatMap((r) => [r.org, ...r.bullets])]);
  for (const t of texts) for (const p of parseRich(t)) {
    if (p.type !== 'link' || !p.href.startsWith('#/')) continue;
    const m = p.href.match(/^#\/interactive\/works\/(.+)$/);
    const w = p.href.match(/^#\/workshops\/(.+)$/);
    assert.ok((m && works.has(m[1])) || (w && (w[1] === 'speaking' || shops.has(w[1]))), p.href);
  }
});
test('CV years are newest first within each section', () => {
  for (const s of cvSections) {
    const ys = (s.entries || []).map((e) => parseInt(e.year.split('-').pop().replace('Present', '9999'), 10));
    for (let i = 1; i < ys.length; i++) assert.ok(ys[i] <= ys[i - 1] || s.entries[i].year.includes('-'), `${s.title}: ${s.entries[i].year}`);
  }
});
test('the printable CV includes every section and absolute links', async () => {
  const { cvHtml } = await import('../scripts/cv-pdf.mjs');
  const html = cvHtml();
  for (const s of cvSections) assert.ok(html.includes(s.title.replace(/&/g, '&amp;')), s.title);
  assert.ok(html.includes('href="https://blap64.com/#/interactive/works/av-lab-surreal"'));
  assert.ok(html.includes('href="https://blap64.com/publications/ecaade2020_393.pdf"'));
  assert.doesNotMatch(html, /href="#\//);
});
test('the dated CV file name ends with the year and month', async () => {
  const { cvMonth, cvFileName } = await import('../src/views/About/cv-data.js');
  assert.equal(cvMonth(new Date(2026, 11, 3)), '2026-12');
  assert.equal(cvMonth(new Date(2027, 0, 1)), '2027-01');
  assert.equal(cvFileName('2026-12'), 'Benjamin Lappalainen Artist CV - 2026-12.pdf');
});
