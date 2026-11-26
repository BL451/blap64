import { getViewportSize, widthCheck, updateCursor, daysSince } from "../../utils";
import { computeLayout } from "./lineage-layout.js";
import { findWork, getTreeOrder, getNeighbor, getLensSets, getParents, getChildren, validateWorks } from "./works-graph.js";
import { works, pillars, intro } from "./works-data.js";
import { createProjectCard } from "../elements/project-card.js";
import { drawPillarMark } from "../elements/pillar-mark.js";

const ACCENT = [74, 144, 230];
const DIM = 0.2;
const WORKS_PATH = '/interactive/works';
const ALL = 'all';

export const sketch = function (p, options = {}) {
    let mobile = false;
    let hud = null;
    let sols = 0;
    let nodes = new Map();
    let edges = [];
    let blurb = null;
    let side = null;
    let families = [];
    let velocity = 0;
    let overCanvas = true;
    let lensButtons = [];
    let treeTop = 0;
    let contentHeight = 0;
    let viewHeight = 0;
    let scrollY = 0;
    let targetScrollY = 0;
    let lockedLens = null;
    let hoverLens = null;
    let hoverSlug = null;
    let press = null;
    let resizeTimeout = null;
    let pendingSlug = options && options.project ? options.project : null;
    const fade = new Map();
    const previews = new Map();
    const pillarById = new Map(pillars.map(pl => [pl.id, pl]));
    const workBySlug = new Map(works.map(w => [w.slug, w]));
    const treeOrder = getTreeOrder(works);

    const card = createProjectCard(p, {
        pillars,
        getPosition: (slug) => {
            const index = treeOrder.indexOf(slug);
            return index === -1 ? null : { index, total: treeOrder.length };
        },
        onClose: () => setPath(WORKS_PATH, 'push'),
        onNavigate: (dir) => showWork(getNeighbor(works, card.currentSlug(), dir), 'replace'),
        onSelect: (slug) => showWork(slug, 'replace')
    });

    function breadcrumb(path) {
        import("../elements/breadcrumb-nav.js").then(({ updateBreadcrumb }) => updateBreadcrumb(path));
    }

    function setPath(path, mode) {
        if (window.location.hash !== '#' + path) {
            if (mode === 'replace') window.history.replaceState(null, '', '#' + path);
            else window.history.pushState(null, '', '#' + path);
        }
        if (window.appRouter) window.appRouter.path = path;
        breadcrumb(path);
    }

    function handleInPlace(path) {
        if (path === WORKS_PATH) {
            if (card.isOpen()) card.close();
            return true;
        }
        const m = path.match(/^\/interactive\/works\/([^/]+)$/);
        if (!m) return false;
        if (findWork(works, m[1])) {
            if (card.currentSlug() !== m[1] || !card.isOpen()) showWork(m[1], null);
        } else if (card.isOpen()) {
            card.close();
        }
        return true;
    }

    function showWork(slug, mode) {
        const work = findWork(works, slug);
        if (!work) return;
        const parents = [
            ...getParents(works, slug).map(w => ({ ...w, arrow: '←' })),
            ...getChildren(works, slug).map(w => ({ ...w, arrow: '→' }))
        ];
        if (card.isOpen()) card.setWork(work, parents);
        else card.open(work, parents);
        if (mode) setPath(`${WORKS_PATH}/${slug}`, mode);
    }

    function headFont(weight) {
        p.textFont('BPdotsSquareVF', { fontVariationSettings: `wght ${weight}` });
    }

    function bodyFont() {
        p.textFont('ZxGamut', { fontVariationSettings: `wght 400` });
    }

    function ellipsize(text, maxWidth) {
        if (p.textWidth(text) <= maxWidth) return text;
        let t = text;
        while (t.length > 1 && p.textWidth(t + '…') > maxWidth) t = t.slice(0, -1);
        return t + '…';
    }

    function titleMetrics() {
        const y = mobile ? 5 : 20;
        const size = mobile ? 18 : 28;
        return { y, size, bottom: y + size + 8 };
    }

    function wrapBody(text, maxWidth, size) {
        bodyFont();
        p.textSize(size);
        const lines = [];
        let line = '';
        for (const word of text.split(/\s+/).filter(Boolean)) {
            const t = line ? line + ' ' + word : word;
            if (p.textWidth(t) > maxWidth && line) { lines.push(line); line = word; } else line = t;
        }
        if (line) lines.push(line);
        return lines;
    }

    function layoutBlurb() {
        if (!intro) return null;
        if (mobile) {
            const size = 14;
            const lh = 20;
            const lines = wrapBody(intro, p.width - 32, size);
            return { lines, size, lh, x: 16, y: 0, align: 'left', h: lines.length * lh };
        }
        if (side) {
            const lines = wrapBody(intro, side.w, 16);
            return { lines, size: 16, lh: 25, x: side.x, y: side.y, align: 'left', h: lines.length * 25 };
        }
        const size = 15;
        const lh = 22;
        const lines = wrapBody(intro, Math.min(940, p.width - 320), size);
        return { lines, size, lh, x: p.width / 2, y: titleMetrics().bottom + 14, align: 'center', h: lines.length * lh };
    }

    function renderBlurb(offsetY) {
        if (!blurb) return;
        bodyFont();
        p.textSize(blurb.size);
        p.noStroke();
        p.fill(230, 165);
        p.textAlign(blurb.align === 'center' ? p.CENTER : p.LEFT, p.TOP);
        blurb.lines.forEach((l, i) => p.text(l, blurb.x, blurb.y + offsetY + i * blurb.lh));
        p.textAlign(p.LEFT, p.TOP);
    }

    function lensEntries() {
        return [{ id: ALL, pillar: null, name: 'ALL' }, ...pillars.map(pl => ({ id: pl.id, pillar: pl, name: pl.name }))];
    }

    function lensWidth(e, size) {
        return p.textWidth(e.name) + (e.pillar ? size * 1.9 : 0) + (mobile ? 16 : 24);
    }

    function layoutSideLenses() {
        const size = 12;
        const h = 30;
        const gap = 10;
        let y = (blurb ? blurb.y + blurb.h + 28 : side.y) + 22;
        side.filterLabelY = y - 22;
        headFont(700);
        p.textSize(size);
        const entries = lensEntries();
        const w = Math.max(...entries.map(e => lensWidth(e, size))) + 10;
        lensButtons = entries.map(e => {
            const b = { id: e.id, pillar: e.pillar, name: e.name, x: side.x, y, w, h, size };
            y += h + gap;
            return b;
        });
        return y - gap;
    }

    function layoutLenses() {
        if (side) return layoutSideLenses();
        const t = titleMetrics();
        let y = (!mobile && blurb ? blurb.y + blurb.h : t.bottom) + (mobile ? 14 : 18);
        const gap = mobile ? 6 : 12;
        const rowGap = mobile ? 6 : 10;
        const maxW = p.width - 32;
        const minSize = mobile ? 9 : 10;
        let size = mobile ? 10 : 12;
        const h = mobile ? 26 : 30;
        const entries = lensEntries();
        let widths;
        const measure = () => {
            headFont(700);
            p.textSize(size);
            widths = entries.map(e => lensWidth(e, size));
            return widths.reduce((a, b) => a + b, 0) + gap * (entries.length - 1);
        };
        while (measure() > maxW && size > minSize) size -= 0.5;
        const rows = [[]];
        let rowW = 0;
        entries.forEach((e, i) => {
            const add = (rows[rows.length - 1].length ? gap : 0) + widths[i];
            if (rowW + add > maxW && rows[rows.length - 1].length) {
                rows.push([]);
                rowW = 0;
            }
            rowW += (rows[rows.length - 1].length ? gap : 0) + widths[i];
            rows[rows.length - 1].push(i);
        });
        lensButtons = [];
        rows.forEach((row, ri) => {
            if (ri > 0) y += h + rowGap;
            const total = row.reduce((a, i) => a + widths[i], 0) + gap * (row.length - 1);
            let x = (p.width - total) / 2;
            for (const i of row) {
                const e = entries[i];
                lensButtons.push({ id: e.id, pillar: e.pillar, name: e.name, x, y, w: widths[i], h, size });
                x += widths[i] + gap;
            }
        });
        return y + h;
    }

    function nodeMetrics() {
        return mobile
            ? { name: 15, sub: 11, mark: 17, pad: 14, gap: 4 }
            : { name: 17, sub: 12, mark: 19, pad: 12, gap: 4 };
    }

    function titleOf(w) {
        return w.locked ? 'LOCKED' : (w.name || w.slug).toUpperCase();
    }

    function marksWidth(w, M) {
        const n = (w.pillars || []).filter(id => pillarById.has(id)).length;
        return n ? n * (M.mark + M.gap) + 6 : 0;
    }

    function wrapTitle(text, maxWidth, maxLines) {
        const words = text.split(/\s+/);
        const lines = [];
        let line = '';
        for (const word of words) {
            const test = line ? line + ' ' + word : word;
            if (p.textWidth(test) <= maxWidth || !line) line = test;
            else {
                lines.push(line);
                line = word;
            }
        }
        lines.push(line);
        if (lines.length > maxLines) {
            const kept = lines.slice(0, maxLines);
            kept[maxLines - 1] = ellipsize(lines.slice(maxLines - 1).join(' '), maxWidth);
            return kept;
        }
        return lines.map(l => ellipsize(l, maxWidth));
    }

    function layoutDesktop(top) {
        const L = computeLayout(works);
        edges = L.edges;
        const M = nodeMetrics();
        const marginX = 60;
        const bottom = 90;
        const gapX = 64;
        const areaL = marginX;
        const areaR = side ? side.x - 56 : p.width - marginX;
        const availW = areaR - areaL;
        viewHeight = p.height - top - bottom;
        const rowSpacing = Math.max(Math.min(110, viewHeight / Math.max(L.rows, 1)), 66);
        const h = Math.min(62, rowSpacing - 10);
        const cols = Math.max(1, Math.ceil(L.cols));
        headFont(800);
        p.textSize(M.name);
        const needed = new Array(cols).fill(200);
        for (const [slug, n] of L.nodes) {
            const w = workBySlug.get(slug);
            const c = Math.min(cols - 1, Math.floor(n.col));
            needed[c] = Math.max(needed[c], Math.min(420, p.textWidth(titleOf(w)) + marksWidth(w, M) + 2 * M.pad + 6));
        }
        const room = availW - gapX * (cols - 1);
        const sum = needed.reduce((a, b) => a + b, 0);
        const widths = sum > room ? needed.map(n => Math.max(160, n * room / sum)) : needed;
        const xs = [];
        let acc = 0;
        widths.forEach((wd, i) => { xs.push(acc); acc += wd + gapX; });
        const totalW = acc - gapX;
        let left = areaL + (availW - totalW) / 2;
        const maxGap = 150;
        if (side && side.x - (left + totalW) > maxGap) {
            left = Math.max(areaL, (p.width - (totalW + maxGap + side.w)) / 2);
            const dx = left + totalW + maxGap - side.x;
            side.x += dx;
            if (blurb) blurb.x += dx;
            lensButtons.forEach(b => { b.x += dx; });
        }
        const totalH = L.rows * rowSpacing;
        const offsetY = totalH < viewHeight ? (viewHeight - totalH) / 2 : 0;
        nodes = new Map();
        for (const [slug, n] of L.nodes) {
            const w = workBySlug.get(slug);
            const c = Math.min(cols - 1, Math.floor(n.col));
            const width = widths[c];
            const x = left + xs[c] + (n.col - c) * (width + gapX);
            const cy = offsetY + (n.row + 0.5) * rowSpacing;
            const titleW = width - 2 * M.pad - marksWidth(w, M) - 6;
            let size = M.name;
            headFont(800);
            p.textSize(size);
            while (size > M.name * 0.8 && p.textWidth(titleOf(w)) > titleW) {
                size -= 0.5;
                p.textSize(size);
            }
            nodes.set(slug, { x, y: cy - h / 2, w: width, h, title: { lines: [ellipsize(titleOf(w), titleW)], size } });
        }
        contentHeight = Math.max(totalH, viewHeight);
    }

    function lineageLines(slug) {
        return edges.filter(e => e.to === slug).map(e => {
            const parent = workBySlug.get(e.from);
            const name = (parent.name || parent.slug).toUpperCase();
            const hw = e.kind === 'hardware';
            return { text: `← ${hw ? (e.label || 'SHARED HW').toUpperCase() : 'EVOLVED'} FROM ${name}`, hw, key: `${e.from}>${e.to}` };
        });
    }

    function layoutMobile(top) {
        const L = computeLayout(works);
        edges = L.edges;
        const order = [...L.nodes.entries()].sort((a, b) => (a[1].row - b[1].row) || (a[1].col - b[1].col));
        const byComponent = [];
        const seen = new Set();
        const adjacency = new Map(order.map(([s]) => [s, new Set()]));
        for (const e of edges) { adjacency.get(e.from).add(e.to); adjacency.get(e.to).add(e.from); }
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
            byComponent.push(comp);
        }
        const M = nodeMetrics();
        const gap = 18;
        const familyGap = 36;
        const indent = 16;
        const baseX = 28;
        const lineH = 15;
        viewHeight = p.height - top - 24;
        nodes = new Map();
        families = [];
        let y = blurb ? blurb.h + 20 : 0;
        let prevFamily = false;
        byComponent.forEach((comp, ci) => {
            const family = comp.length > 1;
            if (ci > 0) y += family || prevFamily ? familyGap : gap;
            const members = [];
            comp.forEach((slug, i) => {
                if (i > 0) y += gap;
                const work = workBySlug.get(slug);
                const depth = family ? Math.min(3, Math.round(L.nodes.get(slug).col - Math.min(...comp.map(c => L.nodes.get(c).col)))) : 0;
                const x = baseX + depth * indent;
                const w = p.width - x - baseX;
                headFont(800);
                p.textSize(M.name);
                const lines = wrapTitle(titleOf(work), w - 2 * M.pad - marksWidth(work, M) - 6, 2);
                const subY = M.pad + lines.length * M.name * 1.2 + 6;
                headFont(600);
                p.textSize(10);
                const lineage = lineageLines(slug).map(l => ({ ...l, text: ellipsize(l.text, w - 2 * M.pad) }));
                const lineageY = subY + M.sub + 8;
                const h = lineage.length ? lineageY + lineage.length * lineH - 3 + M.pad : subY + M.sub + M.pad;
                nodes.set(slug, { x, y, w, h, title: { lines, size: M.name }, subY, lineage, lineageY, lineH });
                members.push(slug);
                y += h;
            });
            if (family) families.push(members);
            prevFamily = family;
        });
        contentHeight = Math.max(y + 70, viewHeight);
    }

    function buildHud() {
        if (hud) hud.remove();
        hud = p.createGraphics(p.width, p.height);
        hud.pixelDensity(1);
        const margin = mobile ? 10 : 40;
        const corner = mobile ? 20 : 30;
        hud.stroke(255, 100);
        hud.strokeWeight(1);
        hud.strokeCap(p.SQUARE);
        hud.noFill();
        [[margin, margin], [p.width - margin, margin], [p.width - margin, p.height - margin], [margin, p.height - margin]].forEach(([x, y], i) => {
            const xd = i === 0 || i === 3 ? 1 : -1;
            const yd = i === 0 || i === 1 ? 1 : -1;
            hud.line(x, y, x + xd * corner, y);
            hud.line(x, y, x, y + yd * corner);
        });
        const count = mobile ? 3 : 5;
        for (let i = 1; i < count; i++) {
            const x = p.lerp(margin + corner, p.width - margin - corner, i / count);
            hud.line(x, margin, x, margin + 6);
            hud.line(x, p.height - margin, x, p.height - margin - 6);
            if (mobile) continue;
            const y = p.lerp(margin + corner, p.height - margin - corner, i / count);
            hud.line(margin, y, margin + 6, y);
            hud.line(p.width - margin, y, p.width - margin - 6, y);
        }
        if (mobile) return;
        hud.fill(255, 60);
        hud.noStroke();
        hud.textFont('BPdotsSquareVF', { fontVariationSettings: `wght 900` });
        hud.textAlign(p.LEFT, p.TOP);
        hud.textSize(mobile ? 8 : 11);
        const step = mobile ? 10 : 13;
        const listed = works.filter(w => !w.unlisted);
        ["SYS: NOMINAL", "SOL: " + sols, "NODES: " + listed.filter(w => !w.locked).length, "LINKS: " + edges.length].forEach((t, i) => {
            hud.text(t, margin + 0.5 * corner, margin + (i + 1) * step);
        });
    }

    function initializeLayout() {
        mobile = widthCheck(p.width);
        side = null;
        if (!mobile && p.width >= 1200) {
            const w = Math.min(380, Math.round(p.width * 0.24));
            side = { x: p.width - 70 - w, w, y: titleMetrics().bottom + 58 };
        }
        blurb = layoutBlurb();
        const lensBottom = layoutLenses();
        treeTop = side ? titleMetrics().bottom + 52 : lensBottom + (mobile ? 16 : 18);
        if (mobile) layoutMobile(treeTop);
        else layoutDesktop(treeTop);
        targetScrollY = p.constrain(targetScrollY, -(contentHeight - viewHeight), 0);
        scrollY = targetScrollY;
        buildHud();
    }

    function nodeScreen(slug) {
        const n = nodes.get(slug);
        return n ? { x: n.x, y: n.y + treeTop + scrollY, w: n.w, h: n.h } : null;
    }

    function inRect(x, y, r) {
        return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
    }

    function nodeAt(x, y) {
        if (y < treeTop) return null;
        for (const slug of nodes.keys()) if (inRect(x, y, nodeScreen(slug))) return slug;
        return null;
    }

    function lensAt(x, y) {
        const b = lensButtons.find(b => inRect(x, y, b));
        return b ? b.id : null;
    }

    function activeLens() {
        const l = hoverLens || lockedLens;
        return l === ALL ? null : l;
    }

    function litSets() {
        const lens = activeLens();
        if (lens) return getLensSets(works, lens);
        if (hoverSlug && !card.isVisible()) {
            const n = new Set([hoverSlug]);
            const e = new Set();
            for (const edge of edges) {
                if (edge.from === hoverSlug || edge.to === hoverSlug) {
                    n.add(edge.from);
                    n.add(edge.to);
                    e.add(`${edge.from}>${edge.to}`);
                }
            }
            return { nodes: n, edges: e, soft: true };
        }
        return null;
    }

    function updateFade() {
        const lit = litSets();
        const k = Math.min(1, p.deltaTime / 90);
        const dimTo = lit && lit.soft ? 0.45 : DIM;
        for (const slug of nodes.keys()) {
            const target = !lit || lit.nodes.has(slug) ? 1 : dimTo;
            const cur = fade.has(slug) ? fade.get(slug) : 1;
            fade.set(slug, cur + (target - cur) * k);
        }
        for (const e of edges) {
            const key = `${e.from}>${e.to}`;
            const target = !lit || lit.edges.has(key) ? 1 : dimTo;
            const cur = fade.has(key) ? fade.get(key) : 1;
            fade.set(key, cur + (target - cur) * k);
        }
        return lit;
    }

    function brackets(x, y, w, h, len, r, g, b, a) {
        p.noFill();
        p.stroke(r, g, b, a);
        p.strokeWeight(1.5);
        p.line(x, y, x + len, y); p.line(x, y, x, y + len);
        p.line(x + w, y, x + w - len, y); p.line(x + w, y, x + w, y + len);
        p.line(x, y + h, x + len, y + h); p.line(x, y + h, x, y + h - len);
        p.line(x + w, y + h, x + w - len, y + h); p.line(x + w, y + h, x + w, y + h - len);
    }

    function renderTitle() {
        const t = titleMetrics();
        p.fill(255, 200);
        p.noStroke();
        p.textAlign(p.CENTER, p.TOP);
        headFont(900);
        p.textSize(t.size);
        const cx = p.width / 2;
        p.text("WORKS", cx, t.y);
        const tw = p.textWidth("WORKS");
        p.stroke(255, 120);
        p.strokeWeight(1);
        p.line(cx - tw / 2 - 20, t.bottom, cx + tw / 2 + 20, t.bottom);
        if (!side) return;
        p.stroke(230, 50);
        p.line(side.x - 28, side.y, side.x - 28, lensButtons.length ? lensButtons[lensButtons.length - 1].y + lensButtons[lensButtons.length - 1].h : side.y + 200);
        p.noStroke();
        p.fill(230, 110);
        headFont(700);
        p.textSize(10);
        p.textAlign(p.LEFT, p.TOP);
        p.text("FILTER BY PILLAR", side.x, side.filterLabelY);
    }

    function renderLenses() {
        const lens = activeLens();
        for (const b of lensButtons) {
            const pl = b.pillar;
            const on = pl ? lens === b.id : !lens;
            const c = pl ? pl.color : [230, 230, 230];
            const a = lens && !on ? 120 : 230;
            p.noStroke();
            p.fill(c[0], c[1], c[2], on ? (pl ? 45 : 22) : 0);
            p.rect(b.x, b.y, b.w, b.h);
            brackets(b.x, b.y, b.w, b.h, 6, on ? c[0] : 230, on ? c[1] : 230, on ? c[2] : 230, on ? 255 : 120);
            headFont(700);
            p.textSize(b.size);
            p.textAlign(p.LEFT, p.CENTER);
            let tx = b.x + (mobile ? 8 : 12);
            if (pl) {
                const box = Math.round(b.size * 1.5);
                drawPillarMark(p, pl, tx, b.y + (b.h - box) / 2, box, a);
                tx += box + b.size * 0.4 + 2;
                headFont(700);
                p.textSize(b.size);
                p.textAlign(p.LEFT, p.CENTER);
            }
            p.noStroke();
            p.fill(on ? c[0] : 230, on ? c[1] : 230, on ? c[2] : 230, a);
            p.text(b.name, tx, b.y + b.h / 2);
        }
    }

    function dashed(on) {
        p.drawingContext.setLineDash(on ? [6, 5] : []);
    }

    function edgeLabel(text, x, y, a) {
        headFont(600);
        p.textSize(mobile ? 8 : 10);
        const tw = p.textWidth(text) + 8;
        p.noStroke();
        p.fill(23, 230 * a);
        p.rect(x - tw / 2, y - 7, tw, 14);
        p.fill(ACCENT[0], ACCENT[1], ACCENT[2], 255 * a);
        p.textAlign(p.CENTER, p.CENTER);
        p.text(text, x, y);
    }

    function renderEdgesDesktop() {
        for (const e of edges) {
            const a = nodeScreen(e.from);
            const b = nodeScreen(e.to);
            if (!a || !b) continue;
            const f = fade.get(`${e.from}>${e.to}`) ?? 1;
            const hw = e.kind === 'hardware';
            const x1 = a.x + a.w;
            const y1 = a.y + a.h / 2;
            const x2 = b.x;
            const y2 = b.y + b.h / 2;
            const mx = (x1 + x2) / 2;
            p.noFill();
            p.stroke(hw ? ACCENT[0] : 230, hw ? ACCENT[1] : 230, hw ? ACCENT[2] : 230, 200 * f);
            p.strokeWeight(hw ? 1.5 : 2);
            dashed(hw);
            p.beginShape();
            p.vertex(x1, y1);
            p.vertex(mx, y1);
            p.vertex(mx, y2);
            p.vertex(x2, y2);
            p.endShape();
            dashed(false);
            p.noStroke();
            p.fill(230, 220 * f);
            p.triangle(x2, y2, x2 - 7, y2 - 4, x2 - 7, y2 + 4);
            p.fill(23);
            p.stroke(230, 200 * f);
            p.strokeWeight(1);
            p.rect(x1 - 3, y1 - 3, 6, 6);
            if (hw) edgeLabel((e.label || 'SHARED HW').toUpperCase(), mx, Math.abs(y1 - y2) < 1 ? y1 - 12 : (y1 + y2) / 2, f);
        }
    }

    function renderEdgesMobile() {
        const spineX = 13;
        for (const members of families) {
            const rs = members.map(nodeScreen);
            const top = rs[0].y + 18;
            const bottom = rs[rs.length - 1].y + 18;
            const f = Math.max(...members.map(sl => fade.get(sl) ?? 1));
            p.noFill();
            p.stroke(230, 140 * f);
            p.strokeWeight(1.5);
            p.line(spineX, top, spineX, bottom);
            members.forEach((sl, i) => {
                const r = rs[i];
                const hw = nodes.get(sl).lineage.some(l => l.hw) && !nodes.get(sl).lineage.some(l => !l.hw);
                const nf = fade.get(sl) ?? 1;
                p.stroke(hw ? ACCENT[0] : 230, hw ? ACCENT[1] : 230, hw ? ACCENT[2] : 230, 200 * nf);
                dashed(hw);
                p.line(spineX, r.y + 18, r.x - 4, r.y + 18);
                dashed(false);
                p.noStroke();
                p.fill(230, 200 * nf);
                if (!nodes.get(sl).lineage.length) p.rect(spineX - 3, r.y + 15, 6, 6);
                else p.triangle(r.x - 4, r.y + 18, r.x - 10, r.y + 14.5, r.x - 10, r.y + 21.5);
            });
        }
    }

    function renderNode(slug) {
        const w = workBySlug.get(slug);
        const r = nodeScreen(slug);
        if (!w || !r || r.y + r.h < treeTop - 4 || r.y > p.height) return;
        const f = fade.get(slug) ?? 1;
        const hovered = hoverSlug === slug && !w.locked;
        const base = w.locked ? 0.35 : 1;
        const a = 255 * f * base;

        p.noStroke();
        p.fill(23, 235);
        p.rect(r.x, r.y, r.w, r.h);
        p.fill(hovered ? ACCENT[0] : 230, hovered ? ACCENT[1] : 230, hovered ? ACCENT[2] : 230, (hovered ? 28 : 8) * f);
        p.rect(r.x, r.y, r.w, r.h);
        if (w.locked) {
            dashed(true);
            p.noFill();
            p.stroke(230, a * 0.8);
            p.strokeWeight(1);
            p.rect(r.x, r.y, r.w, r.h);
            dashed(false);
        } else {
            p.noFill();
            p.stroke(230, a * 0.25);
            p.strokeWeight(1);
            p.rect(r.x, r.y, r.w, r.h);
            brackets(r.x - 3, r.y - 3, r.w + 6, r.h + 6, 8, hovered ? ACCENT[0] : 230, hovered ? ACCENT[1] : 230, hovered ? ACCENT[2] : 230, a);
        }

        const M = nodeMetrics();
        const title = nodes.get(slug).title;
        const ws = (w.pillars || []).map(id => pillarById.get(id)).filter(Boolean);
        const nameTop = r.y + M.pad - 1;

        p.noStroke();
        p.textAlign(p.LEFT, p.TOP);
        headFont(800);
        p.textSize(title.size);
        p.fill(230, a);
        title.lines.forEach((line, i) => p.text(line, r.x + M.pad, nameTop + i * M.name * 1.2 + (M.name - title.size) / 2));

        headFont(600);
        p.textSize(M.sub);
        p.fill(230, a * 0.6);
        const sub = w.locked ? (w.teaser || 'IN DEVELOPMENT').toUpperCase() : [w.year, (w.delivery || '').toUpperCase()].filter(Boolean).join(' · ');
        const node = nodes.get(slug);
        p.text(ellipsize(sub, r.w - 2 * M.pad), r.x + M.pad, node.subY !== undefined ? r.y + node.subY : r.y + r.h - M.pad - M.sub);
        if (node.lineage && node.lineage.length) {
            p.textSize(10);
            node.lineage.forEach((l, i) => {
                const lf = Math.max(fade.get(l.key) ?? 1, f);
                p.fill(l.hw ? ACCENT[0] : 230, l.hw ? ACCENT[1] : 230, l.hw ? ACCENT[2] : 230, (l.hw ? 255 : 200) * lf * base);
                p.text(l.text, r.x + M.pad, r.y + node.lineageY + i * node.lineH);
            });
        }

        ws.forEach((pl, i) => {
            const tx = r.x + r.w - M.pad - (ws.length - i) * (M.mark + M.gap) + M.gap;
            drawPillarMark(p, pl, tx, nameTop + (M.name - M.mark) / 2, M.mark, a);
        });
        p.textAlign(p.LEFT, p.TOP);
    }

    function renderPreview() {
        if (mobile || !hoverSlug || card.isVisible()) return;
        const w = workBySlug.get(hoverSlug);
        const r = nodeScreen(hoverSlug);
        if (!w || !r || w.locked) return;
        let img = null;
        if (w.previewThumbnail) {
            if (!previews.has(w.slug)) {
                previews.set(w.slug, null);
                p.loadImage(w.previewThumbnail, (loaded) => previews.set(w.slug, loaded), () => {});
            }
            img = previews.get(w.slug);
        }
        const text = w.hook || w.type || '';
        if (!img && !text) return;
        const boxW = 220;
        const thumb = img ? boxW - 20 : 0;
        bodyFont();
        p.textSize(13);
        const lines = [];
        let line = '';
        for (const word of text.split(/\s+/).filter(Boolean)) {
            const t = line ? line + ' ' + word : word;
            if (p.textWidth(t) > boxW - 20 && line) { lines.push(line); line = word; } else line = t;
        }
        if (line) lines.push(line);
        const boxH = 10 + (img ? thumb + 10 : 0) + lines.length * 17 + 8;
        let bx = r.x + r.w + 16;
        if (bx + boxW > p.width - 20) bx = r.x - boxW - 16;
        let by = Math.min(Math.max(r.y + r.h / 2 - boxH / 2, treeTop), p.height - boxH - 20);
        p.noStroke();
        p.fill(23, 245);
        p.rect(bx, by, boxW, boxH);
        brackets(bx, by, boxW, boxH, 10, ACCENT[0], ACCENT[1], ACCENT[2], 230);
        let y = by + 10;
        if (img) {
            const side = Math.min(img.width, img.height);
            p.image(img, bx + 10, y, thumb, thumb, (img.width - side) / 2, (img.height - side) / 2, side, side);
            y += thumb + 10;
        }
        p.noStroke();
        p.fill(230);
        p.textAlign(p.LEFT, p.TOP);
        lines.forEach((l, i) => p.text(l, bx + 10, y + i * 17));
    }

    function renderTree() {
        p.push();
        p.drawingContext.save();
        p.drawingContext.beginPath();
        p.drawingContext.rect(0, treeTop - 8, p.width, p.height - treeTop + 8);
        p.drawingContext.clip();
        if (mobile) renderBlurb(treeTop + scrollY);
        if (mobile) renderEdgesMobile();
        else renderEdgesDesktop();
        for (const slug of nodes.keys()) renderNode(slug);
        p.drawingContext.restore();
        p.pop();
    }

    function renderScrollHint() {
        const max = contentHeight - viewHeight;
        if (max <= 1) return;
        const x = p.width - (mobile ? 6 : 24);
        const thumbH = Math.max(30, viewHeight * (viewHeight / contentHeight));
        const y = treeTop + (viewHeight - thumbH) * (-scrollY / max);
        p.stroke(230, 40);
        p.strokeWeight(2);
        p.line(x, treeTop, x, treeTop + viewHeight);
        p.stroke(ACCENT[0], ACCENT[1], ACCENT[2], 200);
        p.line(x, y, x, y + thumbH);
    }

    function fromCanvas(e) {
        if (!e || !e.composedPath) return true;
        return e.composedPath().includes(p.drawingContext.canvas);
    }

    function trackPointer(e) {
        overCanvas = fromCanvas(e);
    }

    function blockTouchScroll(e) {
        if (e.cancelable) e.preventDefault();
    }

    function handleKey(e) {
        if (window.helpPopupOpen || window.contactPopupOpen) return;
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'VIDEO' || t.isContentEditable)) return;
        if (card.keyPressed(e.key)) e.preventDefault();
    }

    p.cleanupSketch = function () {
        window.removeEventListener('keydown', handleKey, true);
        window.removeEventListener('pointermove', trackPointer, true);
        if (p.drawingContext && p.drawingContext.canvas) p.drawingContext.canvas.removeEventListener('touchmove', blockTouchScroll);
        card.cleanup();
        if (window.appRouter && window.appRouter.inPlace === handleInPlace) window.appRouter.inPlace = null;
        if (resizeTimeout) clearTimeout(resizeTimeout);
        if (hud) hud.remove();
        document.body.style.cursor = '';
    };

    p.setup = function setup() {
        p.noCanvas();
        p.pixelDensity(1);
        const s = getViewportSize();
        p.createCanvas(s.width, s.height);
        p.strokeCap(p.PROJECT);
        const bg = document.getElementById("bg");
        const loading = bg && bg.shadowRoot && bg.shadowRoot.getElementById("p5_loading");
        if (loading) loading.remove();
        for (const msg of validateWorks(works, pillars)) console.warn(`works-data: ${msg}`);
        sols = daysSince('2024-08-14');
        initializeLayout();
        if (window.appRouter) window.appRouter.inPlace = handleInPlace;
        window.addEventListener('keydown', handleKey, true);
        window.addEventListener('pointermove', trackPointer, true);
        const canvas = p.drawingContext.canvas;
        canvas.style.touchAction = 'none';
        canvas.addEventListener('touchmove', blockTouchScroll, { passive: false });
    };

    p.draw = function draw() {
        p.background(23);
        if (pendingSlug) {
            showWork(pendingSlug, null);
            pendingSlug = null;
        }
        if (!press && Math.abs(velocity) > 0.02) {
            const max = -(contentHeight - viewHeight);
            targetScrollY += velocity * p.deltaTime;
            velocity *= Math.pow(0.95, p.deltaTime / 16);
            if (targetScrollY > 0 || targetScrollY < max) {
                targetScrollY = p.constrain(targetScrollY, max, 0);
                velocity = 0;
            }
        } else if (!press) velocity = 0;
        scrollY = press && press.scrolling ? targetScrollY : p.lerp(scrollY, targetScrollY, 0.2);

        const blocked = window.helpPopupOpen || window.contactPopupOpen;
        if (!overCanvas && !card.isVisible()) {
            hoverLens = null;
            hoverSlug = null;
        } else if (!card.isVisible() && !blocked) {
            hoverLens = mobile ? null : lensAt(p.mouseX, p.mouseY);
            const slug = mobile ? null : nodeAt(p.mouseX, p.mouseY);
            hoverSlug = slug && !workBySlug.get(slug).locked ? slug : null;
        } else if (card.isVisible()) {
            hoverLens = null;
            hoverSlug = null;
        }
        updateFade();

        p.image(hud, 0, 0);
        renderTitle();
        if (!mobile) renderBlurb(0);
        renderLenses();
        renderTree();
        renderScrollHint();
        renderPreview();
        card.render();

        updateCursor(p, p.mouseX, p.mouseY, (x, y) => {
            if (window.helpPopupOpen || window.contactPopupOpen || !overCanvas) return false;
            if (card.isVisible()) return card.hoverCursor(x, y);
            return !!lensAt(x, y) || !!hoverSlug;
        });
    };

    p.windowResized = function windowResized() {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const s = getViewportSize();
            p.resizeCanvas(s.width, s.height);
            initializeLayout();
            card.resize();
            resizeTimeout = null;
        }, 150);
    };

    p.mousePressed = function (event) {
        if (event && event.button !== undefined && event.button !== 0) return;
        if (!fromCanvas(event)) return;
        if (window.helpPopupOpen || window.contactPopupOpen) return;
        if (card.isVisible()) {
            card.mousePressed(p.mouseX, p.mouseY);
            return;
        }
        velocity = 0;
        press = { x: p.mouseX, y: p.mouseY, startScroll: targetScrollY, scrolling: false, lastY: p.mouseY, lastT: p.millis(), v: 0 };
    };

    p.mouseDragged = function () {
        if (window.helpPopupOpen || window.contactPopupOpen) return;
        if (card.isVisible()) {
            card.mouseDragged(p.mouseX, p.mouseY);
            return;
        }
        if (!press) return;
        if (Math.abs(p.mouseY - press.y) > 6) press.scrolling = true;
        if (press.scrolling) {
            targetScrollY = p.constrain(press.startScroll + (p.mouseY - press.y), -(contentHeight - viewHeight), 0);
            const now = p.millis();
            const dt = Math.max(1, now - press.lastT);
            press.v = 0.7 * ((p.mouseY - press.lastY) / dt) + 0.3 * press.v;
            press.lastY = p.mouseY;
            press.lastT = now;
        }
    };

    p.mouseReleased = function () {
        if (window.helpPopupOpen || window.contactPopupOpen) return;
        if (card.isVisible()) {
            card.mouseReleased(p.mouseX, p.mouseY);
            press = null;
            return;
        }
        if (!press) return;
        const moved = Math.hypot(p.mouseX - press.x, p.mouseY - press.y);
        const wasScrolling = press.scrolling;
        if (wasScrolling && p.millis() - press.lastT < 80) velocity = p.constrain(press.v, -4, 4);
        press = null;
        if (wasScrolling || moved > 6) return;
        const lens = lensAt(p.mouseX, p.mouseY);
        if (lens) {
            lockedLens = lens === ALL || lockedLens === lens ? null : lens;
            return;
        }
        const slug = nodeAt(p.mouseX, p.mouseY);
        if (slug && !workBySlug.get(slug).locked) {
            hoverSlug = null;
            showWork(slug, 'push');
        }
    };

    p.mouseWheel = function (event) {
        if (window.helpPopupOpen || window.contactPopupOpen) return true;
        if (card.isVisible()) {
            card.mouseWheel(event.delta, p.mouseX, p.mouseY);
            return false;
        }
        if (contentHeight - viewHeight > 1) {
            targetScrollY = p.constrain(targetScrollY - event.delta, -(contentHeight - viewHeight), 0);
            return false;
        }
        return true;
    };
};

export const worksSketch = (node, options = {}) => {
    return new p5((pi) => sketch(pi, options), node);
};
