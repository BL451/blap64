export function computeLayout(works) {
    const listed = works.filter(w => !w.unlisted);
    const order = new Map(listed.map((w, i) => [w.slug, i]));
    const bySlug = new Map(listed.map(w => [w.slug, w]));

    const candidate = new Map(listed.map(w => [
        w.slug,
        (w.parents || []).filter(pr => bySlug.has(pr.slug) && pr.slug !== w.slug)
    ]));

    const parentsOf = new Map(listed.map(w => [w.slug, []]));
    const state = new Map();
    const visit = (slug) => {
        state.set(slug, 1);
        for (const pr of candidate.get(slug)) {
            const s = state.get(pr.slug);
            if (s === 1) continue;
            parentsOf.get(slug).push(pr);
            if (!s) visit(pr.slug);
        }
        state.set(slug, 2);
    };
    for (const w of listed) if (!state.get(w.slug)) visit(w.slug);

    const colOf = new Map();
    const col = (slug) => {
        if (colOf.has(slug)) return colOf.get(slug);
        const ps = parentsOf.get(slug);
        const c = ps.length ? Math.max(...ps.map(pr => col(pr.slug))) + 1 : 0;
        colOf.set(slug, c);
        return c;
    };
    listed.forEach(w => col(w.slug));

    const adj = new Map(listed.map(w => [w.slug, new Set()]));
    for (const [slug, ps] of parentsOf) for (const pr of ps) {
        adj.get(slug).add(pr.slug);
        adj.get(pr.slug).add(slug);
    }
    const compOf = new Map();
    const components = [];
    for (const w of listed) {
        if (compOf.has(w.slug)) continue;
        const members = [];
        const stack = [w.slug];
        compOf.set(w.slug, components.length);
        while (stack.length) {
            const s = stack.pop();
            members.push(s);
            for (const n of adj.get(s)) if (!compOf.has(n)) { compOf.set(n, components.length); stack.push(n); }
        }
        members.sort((a, b) => order.get(a) - order.get(b));
        components.push(members);
    }
    const years = (members) => members.map(s => Number(bySlug.get(s).year) || 0).sort((a, b) => b - a);
    const byRecency = (a, b) => {
        if ((a.length > 1) !== (b.length > 1)) return a.length > 1 ? -1 : 1;
        const ya = years(a), yb = years(b);
        for (let i = 0; i < Math.max(ya.length, yb.length); i++) {
            const d = (yb[i] || 0) - (ya[i] || 0);
            if (d) return d;
        }
        return 0;
    };
    components.sort(byRecency);
    components.forEach((members, i) => members.forEach(s => compOf.set(s, i)));

    const rowOf = new Map();
    let offset = 0;
    for (const members of components) {
        const maxCol = Math.max(...members.map(s => colOf.get(s)));
        const local = new Map();
        for (let c = 0; c <= maxCol; c++) {
            const inCol = members.filter(s => colOf.get(s) === c);
            if (c === 0) {
                inCol.forEach((s, i) => local.set(s, i));
                continue;
            }
            const target = new Map(inCol.map(s => {
                const ps = parentsOf.get(s);
                return [s, ps.reduce((sum, pr) => sum + local.get(pr.slug), 0) / ps.length];
            }));
            inCol.sort((a, b) => (target.get(a) - target.get(b)) || (order.get(a) - order.get(b)));
            let prev = -Infinity;
            for (const s of inCol) {
                const r = Math.max(target.get(s), prev + 1);
                local.set(s, r);
                prev = r;
            }
        }
        let maxRow = 0;
        for (const s of members) {
            rowOf.set(s, local.get(s) + offset);
            maxRow = Math.max(maxRow, local.get(s));
        }
        offset += maxRow + 1;
    }

    const nodes = new Map();
    let cols = 0;
    let rows = 0;
    for (const w of listed) {
        const nudge = w.nudge || {};
        const n = { col: colOf.get(w.slug) + (nudge.col || 0), row: rowOf.get(w.slug) + (nudge.row || 0), family: compOf.get(w.slug) };
        nodes.set(w.slug, n);
        cols = Math.max(cols, n.col + 1);
        rows = Math.max(rows, n.row + 1);
    }

    const edges = [];
    for (const w of listed) for (const pr of parentsOf.get(w.slug)) {
        edges.push({ from: pr.slug, to: w.slug, kind: pr.kind, label: pr.label || null });
    }

    return { nodes, edges, cols, rows };
}
