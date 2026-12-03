import { readFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cvContact, cvSections, parseRich, absoluteHref, cvMonth, cvFileName } from '../src/views/About/cv-data.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DEFAULT_OUT = 'dist/cv/benjamin-lappalainen-artist-cv.pdf';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function richHtml(text) {
    return parseRich(text).map((p) => {
        if (p.type === 'link') return `<a href="${esc(absoluteHref(p.href))}">${esc(p.text)}</a>`;
        return esc(p.text);
    }).join('');
}

const font = (file, type) => `data:${type};base64,${readFileSync(resolve(ROOT, 'src/assets/fonts', file)).toString('base64')}`;

export function cvHtml(month = cvMonth()) {
    const body = cvSections.map((s) => {
        const rows = s.roles
            ? s.roles.map((r) => `<p class="entry">${esc(r.years)} - ${esc(r.role)}, ${richHtml(r.org)}</p>${r.bullets.map((b) => `<p class="note">${richHtml(b)}</p>`).join('')}`).join('')
            : s.entries.map((e) => `<p class="entry">${esc(e.year)} - ${richHtml(e.text)}</p>${e.note ? `<p class="note">${richHtml(e.note)}</p>` : ''}`).join('');
        return `<section><h2>${esc(s.title)}</h2>${rows}</section>`;
    }).join('');
    const contact = cvContact.map((c) => (c.href ? `<a href="${esc(c.href)}">${esc(c.text)}</a>` : esc(c.text))).join('');
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Benjamin Lappalainen - Artist CV (${month})</title><style>
@font-face { font-family: "BPdots"; src: url(${font('BPdotsSquareVF.ttf', 'font/ttf')}) format("truetype"); font-weight: 0 1000; }
@font-face { font-family: "ZxGamut"; src: url(${font('ZxGamut-Variable.woff2', 'font/woff2')}) format("woff2"); font-weight: 100 900; }
@page { size: Letter; margin: 40pt 42.52pt 36pt 42.52pt; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: "ZxGamut"; font-weight: 300; font-size: 10pt; line-height: 13.2pt; color: #171717; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
a { color: inherit; text-decoration: underline; text-decoration-thickness: 0.5pt; text-underline-offset: 1pt; }
h1 { margin: 0; font-family: "BPdots"; font-weight: 1000; font-size: 22pt; line-height: 22pt; text-transform: uppercase; }
.contact { margin: 15pt 0 0; font-size: 8pt; line-height: 9.6pt; }
.contact > * { margin-right: 18.8pt; }
h2 { margin: 15.5pt 0 1.4pt; font-family: "BPdots"; font-weight: 1000; font-size: 14pt; line-height: 14pt; break-after: avoid; }
section:first-of-type h2 { margin-top: 15pt; }
p { margin: 0 0 1pt; break-inside: avoid; }
.note { position: relative; padding-left: 11pt; }
.note::before { content: ""; position: absolute; left: 0.8pt; top: 3.9pt; width: 2.1pt; height: 2.3pt; background: #F3B329; clip-path: polygon(0 0, 100% 50%, 0 100%); }
</style></head><body><h1>Benjamin Lappalainen</h1><p class="contact">${contact}</p>${body}</body></html>`;
}

export async function renderCv(out = DEFAULT_OUT, month = process.env.CV_MONTH || cvMonth()) {
    const { chromium } = await import('playwright');
    const target = resolve(ROOT, out);
    mkdirSync(dirname(target), { recursive: true });
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage();
        await page.setContent(cvHtml(month), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true });
    } finally {
        await browser.close();
    }
    const dated = resolve(dirname(target), cvFileName(month));
    copyFileSync(target, dated);
    return [target, dated];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const written = await renderCv(process.argv[2] || DEFAULT_OUT);
    for (const f of written) console.log(`wrote ${f}`);
}
