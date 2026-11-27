const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ASPECTS = ['portrait', 'landscape', 'square'];

export function dealRows(clips, rows) {
    const out = Array.from({ length: rows }, () => []);
    clips.forEach((c, i) => out[i % rows].push(c));
    return out;
}

export function planRows(ratios, viewportWidth, rowHeightFor, gap, maxRows = 4) {
    const widest = ratios.length ? Math.max(...ratios) : 0;
    for (let r = Math.max(1, maxRows); r >= 1; r--) {
        const rowH = rowHeightFor(r);
        const spans = dealRows(ratios, r).map((row) => row.reduce((sum, ratio) => sum + ratio * rowH + gap, 0));
        const shortest = Math.min(...spans);
        if (ratios.length && shortest >= viewportWidth + widest * rowH + gap) return { rows: r, rowH, loop: true };
    }
    return { rows: 1, rowH: rowHeightFor(1), loop: false };
}

export function maxRowsForHeight(available, minRowH, gap, maxRows = 4) {
    for (let r = maxRows; r > 1; r--) {
        if (r * minRowH + (r - 1) * gap <= available) return r;
    }
    return 1;
}

export function wrapOffset(x, span) {
    if (span <= 0) return 0;
    const m = ((x % span) + span) % span;
    return m === 0 ? 0 : m - span;
}

export function pickPlaying(items, view, cap) {
    const centre = (view.left + view.right) / 2;
    return items
        .filter((it) => it.right > view.left && it.left < view.right)
        .filter((it) => view.top === undefined || it.top === undefined || (it.bottom > view.top && it.top < view.bottom))
        .map((it) => ({ id: it.id, d: Math.abs((it.left + it.right) / 2 - centre) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, cap)
        .map((it) => it.id);
}

export function filterByTag(clips, tag) {
    return tag === 'all' ? clips : clips.filter((c) => c.tags.includes(tag));
}

export function stepIndex(i, delta, n) {
    return ((i + delta) % n + n) % n;
}

export function fullUrl(base, file) {
    if (!base || !file) return null;
    return base.replace(/\/+$/, '') + '/' + file.replace(/^\/+/, '');
}

export function validateReel({ tags, clips }) {
    const errors = [];
    const tagIds = new Set(tags.map((t) => t.id));
    const slugs = new Set();
    for (const c of clips) {
        if (slugs.has(c.slug)) errors.push(`duplicate clip slug ${c.slug}`);
        slugs.add(c.slug);
        if (!DATE_RE.test(c.date || '')) errors.push(`clip ${c.slug}: bad date ${c.date}`);
        if (!ASPECTS.includes(c.aspect)) errors.push(`clip ${c.slug}: aspect ${c.aspect} is not ${ASPECTS.join('|')}`);
        for (const t of c.tags || []) if (!tagIds.has(t)) errors.push(`clip ${c.slug}: unknown tag ${t}`);
        if (!c.preview) errors.push(`clip ${c.slug}: missing preview`);
        if (!c.poster) errors.push(`clip ${c.slug}: missing poster`);
    }
    return errors;
}
