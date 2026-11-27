import { LitElement, html, nothing } from "lit";
import { widthCheck } from "../../utils";
import { clips, tags, mediaBase } from "./reel-data.js";
import { media } from "./reel-media.js";
import { dealRows, rowCountFor, wrapOffset, pickPlaying, filterByTag, stepIndex, fullUrl } from "./reel-logic.js";

const SPEEDS = [16, -24, 12, -20];
const RATIO = { portrait: 9 / 16, landscape: 16 / 9, square: 1 };
const PLAY_INTERVAL = 250;

const previewOf = (c) => (media[c.preview] || {}).preview;
const posterOf = (c) => (media[c.poster] || {}).poster;

export class SignalWall extends LitElement {
    static properties = {
        tag: { state: true },
        viewer: { state: true },
        size: { state: true },
    };

    constructor() {
        super();
        this.tag = 'all';
        this.viewer = null;
        this.size = { w: window.innerWidth, h: window.innerHeight };
        this.rowState = [];
        this.layoutKey = '';
        this.raf = 0;
        this.lastTime = 0;
        this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.onResize = () => { this.size = { w: window.innerWidth, h: window.innerHeight }; };
        this.onVisibility = () => { if (document.hidden) this.pauseAll(); };
        this.tick = this.tick.bind(this);
    }

    createRenderRoot() {
        return this;
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('resize', this.onResize);
        document.addEventListener('visibilitychange', this.onVisibility);
        if (!this.reduced) this.raf = requestAnimationFrame(this.tick);
        this.playTimer = setInterval(() => this.updatePlayback(), PLAY_INTERVAL);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener('resize', this.onResize);
        document.removeEventListener('visibilitychange', this.onVisibility);
        cancelAnimationFrame(this.raf);
        clearInterval(this.playTimer);
        this.closeViewer();
        this.querySelectorAll('video').forEach((v) => {
            v.pause();
            v.removeAttribute('src');
            v.load();
        });
    }

    get mobile() {
        return widthCheck(this.size.w);
    }

    get filtered() {
        return filterByTag(clips, this.tag);
    }

    layout() {
        const { w, h } = this.size;
        const mobile = this.mobile;
        const gap = mobile ? 8 : 12;
        const headH = mobile ? 132 : 112;
        const available = h - headH - 70;
        const list = this.filtered;
        const clamp = (v) => Math.max(mobile ? 110 : 120, Math.min(mobile ? 180 : 260, v));
        const avgRatio = list.length ? list.reduce((s, c) => s + RATIO[c.aspect], 0) / list.length : RATIO.portrait;
        let rows = 4;
        let rowH = clamp((available - gap * (rows - 1)) / rows);
        rows = rowCountFor(list.length, w, rowH * avgRatio, gap);
        rowH = clamp((available - gap * (rows - 1)) / rows);
        return { gap, rows, rowH };
    }

    render() {
        const list = this.filtered;
        const { gap, rows, rowH } = this.layout();
        const dealt = dealRows(list, rows);
        const inUse = tags.filter((t) => clips.some((c) => c.tags.includes(t.id)));
        const copiesFor = (row) => {
            if (this.reduced) return 1;
            const span = row.reduce((s, c) => s + rowH * RATIO[c.aspect] + gap, 0);
            return span > 0 ? Math.max(2, Math.ceil(this.size.w / span) + 1) : 1;
        };
        this.pendingKey = `${this.tag}|${rows}|${Math.round(rowH)}|${this.size.w}`;
        return html`
            <div class="reel ${this.reduced ? 'reel-still' : ''}">
                <header class="reel-head">
                    <div class="reel-title">
                        <h1>TD REEL</h1>
                        <span>${list.length} CLIPS · NEWEST FIRST</span>
                    </div>
                    <div class="reel-chips">
                        <button class="ws-chip ${this.tag === 'all' ? 'on' : ''}" aria-pressed=${this.tag === 'all'} @click=${() => this.setTag('all')}>ALL</button>
                        ${inUse.map((t) => html`
                            <button class="ws-chip ${this.tag === t.id ? 'on' : ''}" aria-pressed=${this.tag === t.id} @click=${() => this.setTag(t.id)}>${t.label.toUpperCase()}</button>
                        `)}
                    </div>
                </header>
                <div class="reel-rows" style="--row-h:${rowH}px; --gap:${gap}px">
                    ${dealt.map((row, r) => html`
                        <div class="reel-row" data-row=${r}
                            @pointerdown=${(e) => this.onDown(e, r)}
                            @pointermove=${(e) => this.onMove(e, r)}
                            @pointerup=${(e) => this.onUp(e, r)}
                            @pointercancel=${(e) => this.onUp(e, r, true)}
                            @pointerenter=${(e) => this.onHover(e, r, true)}
                            @pointerleave=${(e) => this.onHover(e, r, false)}>
                            <div class="reel-track">
                                ${Array.from({ length: copiesFor(row) }, (_, copy) => row.map((c) => this.tile(c, rowH, copy)))}
                            </div>
                        </div>
                    `)}
                </div>
                ${this.renderOverlay()}
            </div>
        `;
    }

    tile(c, rowH, copy) {
        return html`
            <div class="reel-tile" data-slug=${c.slug} data-copy=${copy} style="width:${Math.round(rowH * RATIO[c.aspect])}px">
                <video .muted=${true} playsinline loop preload="none" disablepictureinpicture
                    poster=${posterOf(c)} src=${previewOf(c)}></video>
                <span class="reel-tile-info"><b>${c.title}</b>${c.date}</span>
            </div>
        `;
    }

    renderOverlay() {
        return nothing;
    }

    updated() {
        const tracks = [...this.querySelectorAll('.reel-track')];
        if (this.pendingKey !== this.layoutKey || this.rowState.length !== tracks.length) {
            this.layoutKey = this.pendingKey;
            this.rowState = tracks.map((track, r) => {
                const copies = new Set([...track.children].map((t) => t.dataset.copy)).size || 1;
                return {
                    track,
                    span: track.scrollWidth / copies,
                    offset: 0,
                    speed: SPEEDS[r % SPEEDS.length],
                    ease: 1,
                    hover: false,
                    drag: null,
                    vel: 0,
                };
            });
            this.rowState.forEach((s) => this.apply(s));
            this.updatePlayback();
        }
    }

    setTag(id) {
        if (this.tag === id) return;
        this.tag = id;
    }

    apply(s) {
        if (!this.reduced) s.track.style.transform = `translate3d(${s.offset}px, 0, 0)`;
    }

    tick(time) {
        const dt = this.lastTime ? Math.min(0.1, (time - this.lastTime) / 1000) : 0;
        this.lastTime = time;
        if (!document.hidden && !this.viewer) {
            for (const s of this.rowState) {
                const target = s.hover || s.drag ? 0 : 1;
                s.ease += (target - s.ease) * Math.min(1, dt * 7);
                if (!s.drag) {
                    s.offset = wrapOffset(s.offset + s.speed * dt * s.ease + s.vel, s.span);
                    s.vel *= 0.92;
                    if (Math.abs(s.vel) < 0.01) s.vel = 0;
                }
                this.apply(s);
            }
        }
        this.raf = requestAnimationFrame(this.tick);
    }

    onHover(e, r, on) {
        if (e.pointerType !== 'mouse' || !this.rowState[r]) return;
        this.rowState[r].hover = on;
    }

    onDown(e, r) {
        const s = this.rowState[r];
        if (!s || e.button !== 0) return;
        const tile = e.target.closest('.reel-tile');
        s.drag = { x: e.clientX, y: e.clientY, start: s.offset, last: e.clientX, lastT: performance.now(), moved: 0, slug: tile && tile.dataset.slug, id: e.pointerId };
        s.vel = 0;
        if (!this.reduced) e.currentTarget.setPointerCapture(e.pointerId);
    }

    onMove(e, r) {
        const s = this.rowState[r];
        if (!s || !s.drag || s.drag.id !== e.pointerId) return;
        const dx = e.clientX - s.drag.x;
        s.drag.moved = Math.max(s.drag.moved, Math.abs(dx), Math.abs(e.clientY - s.drag.y));
        if (this.reduced) return;
        const now = performance.now();
        const frameMs = 1000 / 60;
        s.vel = ((e.clientX - s.drag.last) / Math.max(1, now - s.drag.lastT)) * frameMs;
        s.drag.last = e.clientX;
        s.drag.lastT = now;
        s.offset = wrapOffset(s.drag.start + dx, s.span);
        this.apply(s);
    }

    onUp(e, r, cancelled = false) {
        const s = this.rowState[r];
        if (!s || !s.drag) return;
        const { moved, slug } = s.drag;
        s.drag = null;
        if (e.pointerType !== 'mouse') s.hover = false;
        if (!cancelled && moved < 6 && slug) {
            s.vel = 0;
            const list = this.filtered;
            const index = list.findIndex((c) => c.slug === slug);
            if (index >= 0) this.openViewer(list, index);
        }
    }

    updatePlayback() {
        if (document.hidden || this.viewer) return;
        const tiles = [...this.querySelectorAll('.reel-tile')];
        const w = window.innerWidth;
        const items = tiles.map((t, i) => {
            const rect = t.getBoundingClientRect();
            return { id: i, left: rect.left, right: rect.right };
        });
        const chosen = new Set(pickPlaying(items, { left: 0, right: w }, this.mobile ? 4 : 10));
        tiles.forEach((t, i) => {
            const v = t.querySelector('video');
            if (chosen.has(i)) {
                if (v.paused) {
                    v.preload = 'auto';
                    v.play().catch(() => {});
                }
            } else if (!v.paused) {
                v.pause();
            }
        });
    }

    pauseAll() {
        this.querySelectorAll('.reel-tile video').forEach((v) => v.pause());
    }

    openViewer(list, index) {
        this.pauseAll();
        this.viewer = { list, index };
    }

    closeViewer() {
        if (!this.viewer) return;
        this.viewer = null;
    }

    step(delta) {
        if (!this.viewer) return;
        const { list, index } = this.viewer;
        this.viewer = { list, index: stepIndex(index, delta, list.length) };
    }
}

export const fullClipUrl = (c) => fullUrl(mediaBase, c.full);

customElements.define('signal-wall', SignalWall);
