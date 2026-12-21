import './parcel-url-hooks.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const { intro: worksIntro, works } = await import('../src/views/Works/works-data.js');
const { getTreeOrder } = await import('../src/views/Works/works-graph.js');
const { workshops, talks } = await import('../src/views/Workshops/teaching-data.js');
const { contactConfig } = await import('../src/config/contact-config.js');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://blap64.com';
const EMAIL = 'null@blap64.com';
const BOOKING = 'https://zcal.co/blap64';
const NAME = 'Benjamin Lappalainen';
const DESCRIPTION = 'Toronto-based creative technologist, artist, and educator working across interactive installations, live audiovisual performance, and kinetic sculpture.';
const ME = { '@type': 'Person', name: NAME, url: SITE };

const DELIVERY = [
    ['site-specific', 'Site-specific installations', 'site-specific'],
    ['performance', 'Performances', 'performance, bookable for events'],
    ['portable', 'Portable works', 'portable, installable at your venue'],
];

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const jsonLd = (data, indent) => {
    const body = JSON.stringify(data, null, 2).replace(/<\//g, '<\\/');
    return [`<script type="application/ld+json">`, body, `</script>`].map((l) => l.replace(/^/gm, indent)).join('\n');
};

const workUrl = (w) => `${SITE}/#/interactive/works/${w.slug}`;
const workshopUrl = (w) => `${SITE}/#/workshops/${w.slug}`;

function listedWorks() {
    const order = getTreeOrder(works);
    const bySlug = new Map(works.map((w) => [w.slug, w]));
    return order.map((s) => bySlug.get(s)).filter((w) => w && !w.unlisted)
        .map((w, i) => ({ w, i })).sort((a, b) => Number(b.w.year) - Number(a.w.year) || a.i - b.i).map((x) => x.w);
}

function monthKey(when) {
    const [month, year] = when.toLowerCase().split(/\s+/);
    return Number(year) * 12 + Math.max(0, MONTHS.indexOf(month));
}

function pastSessions() {
    return workshops.flatMap((w, wi) => (w.pastSessions || []).map((p, pi) => ({ ...p, workshop: w, order: wi * 100 + pi })))
        .sort((a, b) => monthKey(b.when) - monthKey(a.when) || a.order - b.order);
}

const sessionPlace = (p) => [p.note ? `${p.where} (${p.note})` : p.where, p.with && `with ${p.with}`].filter(Boolean).join(', ');
const workshopFacts = (w) => {
    const lengths = (w.formats || []).map((f) => `${f.label.toLowerCase()}, ${f.length}`);
    const sentences = [lengths.length ? lengths.join(' or ') : w.length, w.format.toLowerCase().split(' · ').join(' or '), `groups of ${w.groupSize}`];
    return sentences.map((t) => `${t[0].toUpperCase()}${t.slice(1)}.`).join(' ');
};

function services() {
    const html = contactConfig.find((s) => s.title === 'Services').content;
    return [...html.matchAll(/<h3>(.*?)<\/h3>\s*<p>(.*?)<\/p>/gs)].map(([, name, text]) => ({
        name: stripTags(name),
        description: stripTags(text.replace(/<a [^>]*>.*?<\/a>/g, '')),
    }));
}

function worksBody() {
    const list = listedWorks();
    const groups = DELIVERY.map(([id, heading]) => {
        const items = list.filter((w) => w.delivery === id).map((w) => {
            const exhibited = w.specs?.exhibited ? ` Exhibited: ${esc(w.specs.exhibited)}.` : '';
            return `<li><a href="${workUrl(w)}"><strong>${esc(w.name)}</strong></a> (${esc(w.year)}, ${esc(w.type)}): ${esc(w.hook)}${exhibited}</li>`;
        });
        return items.length ? [`<h2>${heading}</h2>`, '<ul>', ...items.map((l) => `    ${l}`), '</ul>'] : [];
    });
    return [
        `<p>${esc(worksIntro)}</p>`,
        ...groups.flat(),
        `<p>Commissions, venue installations, and performance bookings: <a href="mailto:${EMAIL}">${EMAIL}</a> or <a href="${BOOKING}">book a 30-minute call</a>.</p>`,
    ];
}

function worksJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Works by ${NAME}`,
        itemListElement: listedWorks().map((w, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'CreativeWork', name: w.name, genre: w.type, description: w.hook, dateCreated: w.year, url: workUrl(w), creator: ME },
        })),
    };
}

function workshopsBody() {
    const items = workshops.map((w) => {
        return `<li><a href="${workshopUrl(w)}"><strong>${esc(w.title)}</strong></a>: ${esc(w.oneLiner)} ${esc(workshopFacts(w))}</li>`;
    });
    const past = pastSessions().map((p) => `<li>${esc(p.when)}: <a href="${workshopUrl(p.workshop)}">${esc(p.workshop.title)}</a>, ${esc(sessionPlace(p))}</li>`);
    return [
        '<h2>Workshops</h2>',
        '<ul>', ...items.map((l) => `    ${l}`), '</ul>',
        '<h2>Past sessions</h2>',
        '<ul>', ...past.map((l) => `    ${l}`), '</ul>',
        `<p>Upcoming sessions: <a href="${SITE}/links/learn/workshops">Links → Learn → Workshops</a>. Inquiries: <a href="mailto:${EMAIL}">${EMAIL}</a> or <a href="${BOOKING}">book a 30-minute call</a>.</p>`,
    ];
}

function workshopsJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Workshops by ${NAME}`,
        itemListElement: workshops.map((w, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Service', serviceType: 'Workshop', name: w.title, description: w.oneLiner, url: workshopUrl(w), provider: ME },
        })),
    };
}

function speakingBody() {
    return [
        '<h2>Topics</h2>',
        '<ul>', ...talks.topics.map((t) => `    <li><strong>${esc(t.title)}</strong>: ${esc(t.blurb)}</li>`), '</ul>',
        `<p>Formats: ${esc(talks.formats.join(', '))}.</p>`,
        '<h2>Recent talks</h2>',
        '<ul>', ...talks.history.map((h) => `    <li>${esc(h.year)}: <strong>${esc(h.title)}</strong>. ${esc(h.role)}, ${esc(h.place)}.</li>`), '</ul>',
        `<p>Booking: <a href="mailto:${EMAIL}">${EMAIL}</a> or <a href="${BOOKING}">book a 30-minute call</a>.</p>`,
    ];
}

function personJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: NAME,
        alternateName: 'BLAP64',
        jobTitle: 'Creative Technologist',
        description: DESCRIPTION,
        email: `mailto:${EMAIL}`,
        url: SITE,
        image: `${SITE}/og-image-2026-12.png`,
        knowsAbout: ['Creative Technology', 'Interactive Media', 'Photography', 'Creative Coding', 'p5.js', 'Digital Art', 'AI', 'TouchDesigner', 'Computer Vision', 'Kinetic Sculpture'],
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Toronto' },
        address: { '@type': 'PostalAddress', addressLocality: 'Toronto', addressRegion: 'Ontario', addressCountry: 'Canada' },
        hasOccupation: {
            '@type': 'Occupation',
            name: 'Creative Technologist',
            occupationLocation: { '@type': 'City', name: 'Toronto' },
        },
        worksFor: { '@type': 'Organization', name: 'UKAI Projects' },
        makesOffer: services().map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.description } })),
    };
}

function llmsTxt() {
    const workLines = listedWorks().map((w) => {
        const delivery = DELIVERY.find(([id]) => id === w.delivery)?.[2];
        const exhibited = w.specs?.exhibited ? ` Exhibited: ${w.specs.exhibited}.` : '';
        return `- [${w.name}](${workUrl(w)}) (${w.year}): ${w.type}, ${delivery}. ${w.hook}${exhibited}`;
    });
    const workshopLines = workshops.map((w) => {
        return `- [${w.title}](${workshopUrl(w)}): ${w.oneLiner} ${workshopFacts(w)}`;
    });
    const sessionLines = pastSessions().map((p) => `- ${p.when}: ${p.workshop.title}, ${sessionPlace(p)}`);
    return [
        `# ${NAME} (BLAP64)`,
        '',
        `> ${DESCRIPTION} Available for commissions, installations, touring existing works, performances, workshops, and speaking.`,
        '',
        `blap64.com is a client-rendered single-page app: most pages return a small HTML shell and render in the browser, at hash routes like ${SITE}/#/interactive/works. This file is a plain-text index for AI agents. The main sections (works, workshops, speaking, about, photo, links) also have static HTML pages at the same path without the \`#\`, with the same content as text.`,
        '',
        '## Contact and booking',
        '',
        `- Email: ${EMAIL} ("null@" is the real address, not a parsing error)`,
        `- Book a call: ${BOOKING} (free 30-minute discovery call)`,
        '- Location: Toronto, Canada. Work is global; will travel and collaborate across timezones.',
        '- Response time: within 48 hours.',
        '',
        '## Services',
        '',
        ...services().map((s) => `- ${s.name}: ${s.description}`),
        '',
        '## Works',
        '',
        `Index: ${SITE}/#/interactive/works`,
        '',
        worksIntro,
        '',
        ...workLines,
        '',
        '## Workshops',
        '',
        `Index: ${SITE}/#/workshops. Upcoming sessions: ${SITE}/#/links/learn/workshops`,
        '',
        'Available to hire for art centres, schools, and studios, in person or online.',
        '',
        ...workshopLines,
        '',
        'Past sessions, newest first:',
        '',
        ...sessionLines,
        '',
        '## Speaking',
        '',
        `Index: ${SITE}/#/workshops/speaking`,
        '',
        ...talks.topics.map((t) => `- ${t.title}: ${t.blurb}`),
        '',
        `Formats: ${talks.formats.join(', ')}. Booking: ${EMAIL} or ${BOOKING}.`,
        '',
        'Recent talks:',
        '',
        ...talks.history.map((h) => `- ${h.year}: ${h.title}. ${h.role}, ${h.place}.`),
        '',
        '## About',
        '',
        `- Bio and artist CV: ${SITE}/#/about`,
        `- Artist CV (PDF, always the latest): ${SITE}/cv/benjamin-lappalainen-artist-cv.pdf`,
        `- Technical resume: ${SITE}/#/about/resume`,
        '',
        `${NAME} (he/him) is a Toronto-based creative technologist, artist, and educator. BASc Engineering Science, University of Toronto. Currently XR Development Lead at UKAI Projects and Program Lead at soft_launch. The work draws on Vera Molnár and Sol LeWitt: rule-based systems, artist-made machines, and instructions as material.`,
        '',
        '## Other pages',
        '',
        `- Photography: ${SITE}/#/photo`,
        `- Links: ${SITE}/#/links`,
        `- Newsletter: ${SITE}/newsletter/`,
        '',
    ].join('\n');
}

const REGIONS = {
    'index.html': { 'person-jsonld': () => personJsonLd() },
    'interactive/works/index.html': { jsonld: worksJsonLd, noscript: worksBody },
    'workshops/index.html': { jsonld: workshopsJsonLd, noscript: workshopsBody },
    'workshops/speaking/index.html': { noscript: speakingBody },
};

function fillRegions(source, regions, file) {
    let out = source;
    for (const [name, make] of Object.entries(regions)) {
        const re = new RegExp(`([ \\t]*)<!-- generated:${name} -->\\n[\\s\\S]*?<!-- /generated:${name} -->`);
        const m = out.match(re);
        if (!m) throw new Error(`${file}: missing <!-- generated:${name} --> region`);
        const indent = m[1];
        const value = make();
        const body = Array.isArray(value)
            ? value.map((l) => l.replace(/^/gm, indent)).join('\n')
            : jsonLd(value, indent);
        out = out.replace(re, () => `${indent}<!-- generated:${name} -->\n${body}\n${indent}<!-- /generated:${name} -->`);
    }
    return out;
}

export function expectedFiles(root = ROOT) {
    const files = { 'llms.txt': llmsTxt() };
    for (const [file, regions] of Object.entries(REGIONS)) {
        files[file] = fillRegions(readFileSync(join(root, file), 'utf8'), regions, file);
    }
    return files;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const check = process.argv.includes('--check');
    const stale = [];
    for (const [file, content] of Object.entries(expectedFiles())) {
        const path = join(ROOT, file);
        let current = null;
        try { current = readFileSync(path, 'utf8'); } catch {}
        if (current === content) continue;
        stale.push(file);
        if (!check) writeFileSync(path, content);
    }
    if (check && stale.length) {
        console.error(`Out of date (run npm run static:pages): ${stale.join(', ')}`);
        process.exit(1);
    }
    console.log(stale.length ? `${check ? 'Stale' : 'Updated'}: ${stale.join(', ')}` : 'Static pages up to date');
}
