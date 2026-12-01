export const NODE = {
    desktop: { name: 17, sub: 12, mark: 19, pad: 12, gap: 4, maxH: 62 },
    mobile: { name: 15, sub: 11, mark: 17, pad: 14, gap: 4 },
};

const GAP_X = 64;
const MIN_GAP_X = 32;
const MIN_COL = 200;
const MAX_COL = 420;
const SHRUNK_COL = 160;

export function marksWidth(count, M = NODE.desktop) {
    return count ? count * (M.mark + M.gap) + 6 : 0;
}

function fitColumns(needed, room) {
    const floored = new Set();
    for (;;) {
        const freeRoom = room - floored.size * SHRUNK_COL;
        const freeSum = needed.reduce((a, n, i) => (floored.has(i) ? a : a + n), 0);
        const widths = needed.map((n, i) => (floored.has(i) || freeSum <= 0 ? SHRUNK_COL : (n * freeRoom) / freeSum));
        const low = widths.findIndex((w, i) => !floored.has(i) && w < SHRUNK_COL);
        if (low < 0) return widths;
        floored.add(low);
    }
}

export function placeDesktop(L, works, { measureTitle, measureSub = () => 0, pillarCount, areaWidth, viewHeight }) {
    const M = NODE.desktop;
    const bySlug = new Map(works.map((w) => [w.slug, w]));
    const rowSpacing = Math.max(Math.min(110, viewHeight / Math.max(L.rows, 1)), 66);
    const h = Math.min(M.maxH, rowSpacing - 10);
    const families = new Map();
    for (const [slug, n] of L.nodes) {
        const f = n.family ?? 0;
        if (!families.has(f)) families.set(f, []);
        families.get(f).push([slug, n]);
    }
    const columns = new Map();
    let totalW = 0;
    for (const [f, members] of families) {
        const cols = Math.max(1, Math.ceil(Math.max(...members.map(([, n]) => n.col + 1))));
        const needed = new Array(cols).fill(MIN_COL);
        for (const [slug, n] of members) {
            const w = bySlug.get(slug);
            const c = Math.min(cols - 1, Math.floor(n.col));
            needed[c] = Math.max(needed[c], Math.min(MAX_COL, Math.max(measureTitle(w), measureSub(w) + marksWidth(pillarCount(w))) + 2 * M.pad + 6));
        }
        const sum = needed.reduce((a, b) => a + b, 0);
        const gap = cols > 1 ? Math.max(MIN_GAP_X, Math.min(GAP_X, (areaWidth - sum) / (cols - 1))) : GAP_X;
        const room = areaWidth - gap * (cols - 1);
        const widths = sum > room ? fitColumns(needed, room) : needed;
        const xs = [];
        let acc = 0;
        widths.forEach((wd) => { xs.push(acc); acc += wd + gap; });
        columns.set(f, { cols, widths, xs, gap });
        totalW = Math.max(totalW, acc - gap);
    }
    const left = Math.max(0, (areaWidth - totalW) / 2);
    const totalH = L.rows * rowSpacing;
    const offsetY = totalH < viewHeight ? (viewHeight - totalH) / 2 : 0;
    const nodes = new Map();
    for (const [slug, n] of L.nodes) {
        const { cols, widths, xs, gap } = columns.get(n.family ?? 0);
        const c = Math.min(cols - 1, Math.floor(n.col));
        const width = widths[c];
        const x = left + xs[c] + (n.col - c) * (width + gap);
        const cy = offsetY + (n.row + 0.5) * rowSpacing;
        nodes.set(slug, { x, y: cy - h / 2, w: width, h });
    }
    return { nodes, rowSpacing, left, totalW, width: Math.max(areaWidth, left + totalW), height: Math.max(totalH, viewHeight) };
}

export function mobileList(L) {
    const order = [...L.nodes.entries()].sort((a, b) => (a[1].row - b[1].row) || (a[1].col - b[1].col));
    const adjacency = new Map(order.map(([s]) => [s, new Set()]));
    for (const e of L.edges) { adjacency.get(e.from).add(e.to); adjacency.get(e.to).add(e.from); }
    const seen = new Set();
    const groups = [];
    for (const [slug] of order) {
        if (seen.has(slug)) continue;
        const comp = [];
        const stack = [slug];
        seen.add(slug);
        while (stack.length) {
            const s = stack.pop();
            comp.push(s);
            for (const n of adjacency.get(s)) if (!seen.has(n)) { seen.add(n); stack.push(n); }
        }
        comp.sort((a, b) => (L.nodes.get(a).col - L.nodes.get(b).col) || (L.nodes.get(a).row - L.nodes.get(b).row));
        const family = comp.length > 1;
        const minCol = Math.min(...comp.map((c) => L.nodes.get(c).col));
        groups.push({
            family,
            members: comp.map((s) => ({ slug: s, depth: family ? Math.min(3, Math.round(L.nodes.get(s).col - minCol)) : 0 })),
        });
    }
    return groups;
}

export function lineageLines(edges, works, slug) {
    return edges.filter((e) => e.to === slug).map((e) => {
        const parent = works.find((w) => w.slug === e.from);
        const name = (parent.name || parent.slug).toUpperCase();
        const hw = e.kind === 'hardware';
        return { text: `← ${hw ? (e.label || 'SHARED HW').toUpperCase() : 'EVOLVED'} FROM ${name}`, hw, key: `${e.from}>${e.to}` };
    });
}
