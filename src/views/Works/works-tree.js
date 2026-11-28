import { LitElement, html, svg, nothing } from "lit";
import { widthCheck, daysSince } from "../../utils";
import { computeLayout } from "./lineage-layout.js";
import { getLensSets, validateWorks } from "./works-graph.js";
import { placeDesktop, mobileList, lineageLines, marksWidth, NODE } from "./tree-view-layout.js";
import { works, pillars, intro } from "./works-data.js";
import { pillarMark } from "./pillar-mark.js";
import "./work-card.js";

const ALL = 'all';
const HEAD_H = { desktop: 76, mobile: 44 };
const pillarById = new Map(pillars.map((pl) => [pl.id, pl]));
const workBySlug = new Map(works.map((w) => [w.slug, w]));
const rgb = (c, a = 1) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

let measureCtx = null;
const measureTitle = (w) => {
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = `800 ${NODE.desktop.name}px BPdotsSquareVF`;
    return measureCtx.measureText(titleOf(w)).width;
};

const titleOf = (w) => (w.locked ? 'LOCKED' : (w.name || w.slug).toUpperCase());
const pillarsOf = (w) => (w.pillars || []).map((id) => pillarById.get(id)).filter(Boolean);

export class WorksTree extends LitElement {
    static properties = {
        project: { type: String },
        lens: { state: true },
        hoverLens: { state: true },
        hoverSlug: { state: true },
        size: { state: true },
    };

    constructor() {
        super();
        this.project = '';
        this.lens = null;
        this.hoverLens = null;
        this.hoverSlug = null;
        this.size = { w: window.innerWidth, h: window.innerHeight };
        this.onResize = () => {
            clearTimeout(this.resizeTimer);
            this.resizeTimer = setTimeout(() => { this.size = { w: window.innerWidth, h: window.innerHeight }; }, 120);
        };
        this.layout = computeLayout(works);
        this.sols = daysSince('2024-08-14');
        for (const msg of validateWorks(works, pillars)) console.warn(`works-data: ${msg}`);
    }

    createRenderRoot() {
        return this;
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('resize', this.onResize);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.requestUpdate());
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener('resize', this.onResize);
        clearTimeout(this.resizeTimer);
    }

    get mobile() {
        return widthCheck(this.size.w);
    }

    get side() {
        return !this.mobile && this.size.w >= 1200 ? { w: Math.min(380, Math.round(this.size.w * 0.24)) } : null;
    }

    litSets() {
        const lens = this.hoverLens || this.lens;
        if (lens && lens !== ALL) return { ...getLensSets(works, lens), soft: false };
        if (this.hoverSlug && !this.project) {
            const nodes = new Set([this.hoverSlug]);
            const edges = new Set();
            for (const e of this.layout.edges) {
                if (e.from === this.hoverSlug || e.to === this.hoverSlug) {
                    nodes.add(e.from);
                    nodes.add(e.to);
                    edges.add(`${e.from}>${e.to}`);
                }
            }
            return { nodes, edges, soft: true };
        }
        return null;
    }

    dimClass(lit, set, key) {
        if (!lit || lit[set].has(key)) return '';
        return lit.soft ? 'wt-soft' : 'wt-dim';
    }

    open(slug) {
        const w = workBySlug.get(slug);
        if (!w || w.locked) return;
        this.hoverSlug = null;
        window.appRouter.navigate(`/interactive/works/${slug}`, { instant: true });
    }

    setLens(id) {
        this.lens = id === ALL || this.lens === id ? null : id;
    }

    renderHud() {
        const { w, h } = this.size;
        const m = this.mobile ? 10 : 40;
        const c = this.mobile ? 20 : 30;
        const count = this.mobile ? 3 : 5;
        const lines = [];
        [[m, m, 1, 1], [w - m, m, -1, 1], [w - m, h - m, -1, -1], [m, h - m, 1, -1]].forEach(([x, y, xd, yd]) => {
            lines.push([x, y, x + xd * c, y], [x, y, x, y + yd * c]);
        });
        for (let i = 1; i < count; i++) {
            const x = m + c + ((w - 2 * m - 2 * c) * i) / count;
            lines.push([x, m, x, m + 6], [x, h - m, x, h - m - 6]);
            if (this.mobile) continue;
            const y = m + c + ((h - 2 * m - 2 * c) * i) / count;
            lines.push([m, y, m + 6, y], [w - m, y, w - m - 6, y]);
        }
        const listed = works.filter((x) => !x.unlisted);
        return html`
            <svg class="wt-hud" viewBox="0 0 ${w} ${h}" aria-hidden="true">
                ${lines.map(([x1, y1, x2, y2]) => svg`<line x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>`)}
            </svg>
            ${this.mobile ? nothing : html`
                <div class="wt-status" aria-hidden="true">
                    <span>SYS: NOMINAL</span><span>SOL: ${this.sols}</span>
                    <span>NODES: ${listed.filter((x) => !x.locked).length}</span><span>LINKS: ${this.layout.edges.length}</span>
                </div>
            `}
        `;
    }

    renderLenses(vertical) {
        const active = this.hoverLens || this.lens;
        const chosen = this.lens;
        const entries = [{ id: ALL, pillar: null, name: 'ALL' }, ...pillars.map((pl) => ({ id: pl.id, pillar: pl, name: pl.name }))];
        return html`
            <div class="wt-lenses ${vertical ? 'vertical' : ''}" role="group" aria-label="Filter by pillar">
                ${entries.map((e) => {
                    const on = e.pillar ? active === e.id : !active || active === ALL;
                    const color = e.pillar ? e.pillar.color : [230, 230, 230];
                    return html`
                        <button class="wt-lens ${on ? 'on' : ''} ${active && active !== ALL && !on ? 'off' : ''}"
                            style="--lc:${rgb(color)}; --lc-bg:${rgb(color, e.pillar ? 0.18 : 0.09)}"
                            aria-pressed=${e.pillar ? chosen === e.id : !chosen}
                            @click=${() => this.setLens(e.id)}
                            @mouseenter=${() => { if (!this.mobile) this.hoverLens = e.id; }}
                            @mouseleave=${() => { this.hoverLens = null; }}>
                            ${e.pillar ? pillarMark(e.pillar, 18) : nothing}<span>${e.name}</span>
                        </button>
                    `;
                })}
            </div>
        `;
    }

    nodeContent(w, M, extra = nothing) {
        const ws = pillarsOf(w);
        const sub = w.locked ? (w.teaser || 'IN DEVELOPMENT').toUpperCase() : [w.year, (w.delivery || '').toUpperCase()].filter(Boolean).join(' · ');
        return html`
            <span class="wt-node-top">
                <span class="wt-name">${titleOf(w)}</span>
                ${ws.length ? html`<span class="wt-marks">${ws.map((pl) => pillarMark(pl, M.mark))}</span>` : nothing}
            </span>
            <span class="wt-sub">${sub}</span>
            ${extra}
        `;
    }

    renderDesktopTree(lit) {
        const side = this.side;
        const areaWidth = (side ? this.size.w - 60 - (side.w + 70 + 56) : this.size.w - 120) - 12;
        const viewHeight = this.size.h - (side ? 108 : HEAD_H.desktop) - 90;
        const placed = placeDesktop(this.layout, works, {
            measureTitle,
            pillarCount: (w) => pillarsOf(w).length,
            areaWidth,
            viewHeight: side ? viewHeight : Math.max(viewHeight - 200, 300),
        });
        this.sideLeft = null;
        if (side) {
            const pad = 66;
            const sideX = this.size.w - 70 - side.w;
            if (sideX - (pad + placed.left + placed.totalW) > 150) {
                const newLeft = Math.max(pad, (this.size.w - (placed.totalW + 150 + side.w)) / 2);
                const shift = newLeft - (pad + placed.left);
                for (const n of placed.nodes.values()) n.x += shift;
                this.sideLeft = newLeft + placed.totalW + 150 - 28;
            }
        }
        const M = NODE.desktop;
        const edges = this.layout.edges.map((e) => {
            const a = placed.nodes.get(e.from);
            const b = placed.nodes.get(e.to);
            if (!a || !b) return null;
            const hw = e.kind === 'hardware';
            const key = `${e.from}>${e.to}`;
            const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2, mx = (x1 + x2) / 2;
            return { hw, key, x1, y1, x2, y2, mx, label: hw ? (e.label || 'SHARED HW').toUpperCase() : null, cls: this.dimClass(lit, 'edges', key) };
        }).filter(Boolean);
        const preview = this.renderPreview(placed);
        return html`
            <div class="wt-tree" style="width:${placed.width}px; height:${placed.height}px">
                <svg class="wt-edges" width=${placed.width} height=${placed.height} aria-hidden="true">
                    ${edges.map((e) => svg`
                        <g class="wt-edge ${e.hw ? 'hw' : ''} ${e.cls}">
                            <polyline points="${e.x1},${e.y1} ${e.mx},${e.y1} ${e.mx},${e.y2} ${e.x2},${e.y2}"></polyline>
                            <polygon points="${e.x2},${e.y2} ${e.x2 - 7},${e.y2 - 4} ${e.x2 - 7},${e.y2 + 4}"></polygon>
                            <rect class="start" x=${e.x1 - 3} y=${e.y1 - 3} width="6" height="6"></rect>
                        </g>
                    `)}
                </svg>
                ${edges.filter((e) => e.label).map((e) => html`
                    <span class="wt-edge-label ${e.cls}" style="left:${e.mx}px; top:${Math.abs(e.y1 - e.y2) < 1 ? e.y1 - 12 : (e.y1 + e.y2) / 2}px">${e.label}</span>
                `)}
                ${[...placed.nodes.entries()].map(([slug, n]) => {
                    const w = workBySlug.get(slug);
                    const titleW = n.w - 2 * M.pad - marksWidth(pillarsOf(w).length) - 6;
                    const measured = measureTitle(w);
                    const size = measured > titleW ? Math.max(M.name * 0.8, (M.name * titleW) / measured) : M.name;
                    return html`
                        <button class="wt-node ${w.locked ? 'locked' : ''} ${this.hoverSlug === slug ? 'hover' : ''} ${this.dimClass(lit, 'nodes', slug)}" data-slug=${slug}
                            style="left:${n.x}px; top:${n.y}px; width:${n.w}px; height:${n.h}px; --name-size:${size}px"
                            ?disabled=${w.locked}
                            aria-label=${w.locked ? 'Locked work in development' : `${w.name}, open project`}
                            @click=${() => this.open(slug)}
                            @mouseenter=${() => { if (!w.locked) this.hoverSlug = slug; }}
                            @mouseleave=${() => { if (this.hoverSlug === slug) this.hoverSlug = null; }}
                            @focus=${() => { if (!w.locked) this.hoverSlug = slug; }}
                            @blur=${() => { if (this.hoverSlug === slug) this.hoverSlug = null; }}>
                            ${this.nodeContent(w, M)}
                        </button>
                    `;
                })}
                ${preview}
            </div>
        `;
    }

    renderPreview(placed) {
        if (!this.hoverSlug || this.project) return nothing;
        const w = workBySlug.get(this.hoverSlug);
        const n = placed.nodes.get(this.hoverSlug);
        if (!w || !n) return nothing;
        const text = w.hook || w.type || '';
        if (!w.previewThumbnail && !text) return nothing;
        const boxW = 220;
        const right = n.x + n.w + 16 + boxW <= placed.width;
        const x = right ? n.x + n.w + 16 : n.x - boxW - 16;
        return html`
            <div class="wt-preview" style="left:${x}px; top:${n.y + n.h / 2}px; width:${boxW}px" aria-hidden="true">
                ${w.previewThumbnail ? html`<img src=${w.previewThumbnail} alt="">` : nothing}
                ${text ? html`<p>${text}</p>` : nothing}
            </div>
        `;
    }

    renderMobileList(lit) {
        const M = NODE.mobile;
        return html`
            <div class="wt-list">
                ${mobileList(this.layout).map((g) => html`
                    <div class="wt-family ${g.family ? 'family' : ''}">
                        ${g.members.map((m, i) => {
                            const w = workBySlug.get(m.slug);
                            const lines = lineageLines(this.layout.edges, works, m.slug);
                            const hwOnly = lines.length && lines.every((l) => l.hw);
                            const extra = lines.length ? html`<span class="wt-lineage">${lines.map((l) => html`<span class=${l.hw ? 'hw' : ''}>${l.text}</span>`)}</span>` : nothing;
                            return html`
                                <div class="wt-row ${lines.length ? 'child' : 'root'} ${hwOnly ? 'hw' : ''} ${this.dimClass(lit, 'nodes', m.slug)}" style="--depth:${m.depth}">
                                    ${g.family && i < g.members.length - 1 ? html`<span class="wt-spine"></span>` : nothing}
                                    <button class="wt-node ${w.locked ? 'locked' : ''}" data-slug=${m.slug} ?disabled=${w.locked}
                                        aria-label=${w.locked ? 'Locked work in development' : `${w.name}, open project`}
                                        @click=${() => this.open(m.slug)}>
                                        ${this.nodeContent(w, M, extra)}
                                    </button>
                                </div>
                            `;
                        })}
                    </div>
                `)}
            </div>
        `;
    }

    updated() {
        const box = this.querySelector('.wt-preview');
        const scroller = this.querySelector('.wt-scroll');
        if (!box || !scroller) return;
        box.style.marginTop = '0px';
        const b = box.getBoundingClientRect();
        const c = scroller.getBoundingClientRect();
        const top = Math.max(c.top + 4, 0);
        const bottom = Math.min(c.bottom, window.innerHeight) - 8;
        let shift = 0;
        if (b.top < top) shift = top - b.top;
        else if (b.bottom > bottom) shift = bottom - b.bottom;
        if (shift) box.style.marginTop = `${shift}px`;
    }

    render() {
        const lit = this.litSets();
        const side = this.side;
        const mobile = this.mobile;
        return html`
            <div class="wt ${mobile ? 'wt-m' : ''} ${side ? 'wt-with-side' : ''} ${lit ? 'wt-lit' : ''}" style="--side-w:${side ? side.w : 0}px">
                ${this.renderHud()}
                <header class="wt-head"><h1>WORKS</h1></header>
                <div class="wt-scroll">
                    ${side ? nothing : html`
                        <div class="wt-top">
                            ${mobile ? this.renderLenses(false) : nothing}
                            ${intro ? html`<p class="wt-intro">${intro}</p>` : nothing}
                            ${mobile ? nothing : this.renderLenses(false)}
                        </div>
                    `}
                    ${mobile ? this.renderMobileList(lit) : this.renderDesktopTree(lit)}
                </div>
                ${side ? html`
                    <aside class="wt-side" style=${this.sideLeft !== null ? `left:${this.sideLeft}px; right:auto` : ''}>
                        ${intro ? html`<p class="wt-intro">${intro}</p>` : nothing}
                        <span class="wt-filter-label">FILTER BY PILLAR</span>
                        ${this.renderLenses(true)}
                    </aside>
                ` : nothing}
                ${this.project && workBySlug.get(this.project) && !workBySlug.get(this.project).locked
                    ? html`<work-card .slug=${this.project}></work-card>`
                    : nothing}
            </div>
        `;
    }
}

customElements.define('works-tree', WorksTree);
