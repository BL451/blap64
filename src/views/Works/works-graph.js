import { computeLayout } from './lineage-layout.js';

const KINDS = ['iteration', 'hardware'];

export function findWork(works, slug) {
    const w = works.find(x => x.slug === slug);
    return w && !w.locked ? w : null;
}

export function getTreeOrder(works) {
    const { nodes, edges } = computeLayout(works);
    const byPosition = (a, b) => (nodes.get(a).row - nodes.get(b).row) || (nodes.get(a).col - nodes.get(b).col);
    const children = new Map([...nodes.keys()].map(s => [s, []]));
    const hasParent = new Set();
    for (const e of edges) {
        children.get(e.from).push(e.to);
        hasParent.add(e.to);
    }
    const locked = new Set(works.filter(w => w.locked).map(w => w.slug));
    const order = [];
    const seen = new Set();
    const visit = (slug) => {
        if (seen.has(slug)) return;
        seen.add(slug);
        if (!locked.has(slug)) order.push(slug);
        children.get(slug).sort(byPosition).forEach(visit);
    };
    [...nodes.keys()].filter(s => !hasParent.has(s)).sort(byPosition).forEach(visit);
    return order;
}

export function getNeighbor(works, slug, dir) {
    const order = getTreeOrder(works);
    if (!order.length) return slug;
    const i = order.indexOf(slug);
    if (i === -1) return dir > 0 ? order[0] : order[order.length - 1];
    return order[(i + dir + order.length) % order.length];
}

export function getLensSets(works, pillarId) {
    const nodes = new Set();
    const edges = new Set();
    if (!pillarId) return { nodes, edges };
    const listed = works.filter(w => !w.unlisted);
    for (const w of listed) if ((w.pillars || []).includes(pillarId)) nodes.add(w.slug);
    for (const w of listed) for (const pr of w.parents || []) {
        if (nodes.has(w.slug) && nodes.has(pr.slug)) edges.add(`${pr.slug}>${w.slug}`);
    }
    return { nodes, edges };
}

export function getParents(works, slug) {
    const w = works.find(x => x.slug === slug);
    if (!w || w.unlisted) return [];
    return (w.parents || [])
        .map(pr => works.find(x => x.slug === pr.slug))
        .filter(p => p && !p.unlisted && !p.locked);
}

export function getChildren(works, slug) {
    const w = works.find(x => x.slug === slug);
    if (!w || w.unlisted) return [];
    return works.filter(c => !c.unlisted && !c.locked && (c.parents || []).some(pr => pr.slug === slug));
}

export function validateWorks(works, pillars) {
    const msgs = [];
    const pillarIds = new Set(pillars.map(p => p.id));
    const bySlug = new Map();
    for (const w of works) {
        if (bySlug.has(w.slug)) msgs.push(`duplicate slug "${w.slug}"`);
        else bySlug.set(w.slug, w);
    }
    for (const w of works) {
        if (!w.locked && !w.name) msgs.push(`"${w.slug}" has no name`);
        for (const id of w.pillars || []) {
            if (!pillarIds.has(id)) msgs.push(`"${w.slug}" has unknown pillar "${id}"`);
        }
        for (const pr of w.parents || []) {
            const parent = bySlug.get(pr.slug);
            if (!parent) msgs.push(`"${w.slug}" has unknown parent "${pr.slug}"`);
            else if (parent.locked && !w.locked) msgs.push(`"${w.slug}" has locked parent "${pr.slug}"`);
            if (!KINDS.includes(pr.kind)) msgs.push(`"${w.slug}" parent "${pr.slug}" has invalid kind "${pr.kind}"`);
        }
    }
    const state = new Map();
    const visit = (slug, path) => {
        state.set(slug, 1);
        for (const pr of bySlug.get(slug).parents || []) {
            if (!bySlug.has(pr.slug)) continue;
            const s = state.get(pr.slug);
            if (s === 1) msgs.push(`cycle: ${[...path, slug, pr.slug].join(' -> ')}`);
            else if (!s) visit(pr.slug, [...path, slug]);
        }
        state.set(slug, 2);
    };
    for (const slug of bySlug.keys()) if (!state.get(slug)) visit(slug, []);
    return msgs;
}

export function galleryItems(images) {
    return (images || []).filter(Boolean);
}
