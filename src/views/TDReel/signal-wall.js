import { LitElement, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { widthCheck } from "../../utils";
import { clips, tags, mediaBase } from "./reel-data.js";
import { media } from "./reel-media.js";
import { dealRows, rowCountFor, wrapOffset, pickPlaying, filterByTag, stepIndex, fullUrl } from "./reel-logic.js";

const SPEEDS = [16, -24, 12, -20];
const RATIO = { portrait: 9 / 16, landscape: 16 / 9, square: 1 };
const PLAY_INTERVAL = 250;

const FULL_TIMEOUT = 3000;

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
        this.onKey = this.onKey.bind(this);
        this.fullTimer = 0;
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
        if (!this.viewer) return nothing;
        const { list, index } = this.viewer;
        const c = list[index];
        return this.mobile ? this.renderFeed(c, list, index) : this.renderViewer(c, list, index);
    }

    renderFeed(c, list, index) {
        const tagLabel = (id) => (tags.find((t) => t.id === id) || { label: id }).label.toUpperCase();
        return html`
            <div class="reel-feed" role="dialog" aria-label=${c.title}
                @pointerdown=${(e) => this.feedDown(e)}
                @pointermove=${(e) => this.feedMove(e)}
                @pointerup=${(e) => this.feedUp(e)}
                @pointercancel=${(e) => this.feedUp(e, true)}>
                <div class="rf-slide">
                    ${keyed(c.slug, this.renderStage(c))}
                    <div class="rf-info" @click=${(e) => e.currentTarget.classList.toggle('open')}>
                        <span class="rv-count">${index + 1} / ${list.length} · ${c.date}</span>
                        <h2>${c.title}</h2>
                        ${c.description ? html`<p>${c.description}</p>` : nothing}
                        <div class="rv-tags">${c.tags.map((t) => html`<span>${tagLabel(t)}</span>`)}</div>
                    </div>
                </div>
                <button class="rf-close" aria-label="Close" @pointerdown=${(e) => e.stopPropagation()} @click=${() => this.closeViewer()}>×</button>
            </div>
        `;
    }

    feedDown(e) {
        if (e.button !== 0) return;
        this.feedDrag = { y: e.clientY, last: e.clientY, lastT: performance.now(), v: 0, id: e.pointerId };
        const slide = this.querySelector('.rf-slide');
        if (slide) slide.style.transition = 'none';
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
    }

    feedMove(e) {
        const d = this.feedDrag;
        if (!d || d.id !== e.pointerId) return;
        const now = performance.now();
        d.v = (e.clientY - d.last) / Math.max(1, now - d.lastT);
        d.last = e.clientY;
        d.lastT = now;
        const slide = this.querySelector('.rf-slide');
        if (slide) slide.style.transform = `translate3d(0, ${e.clientY - d.y}px, 0)`;
    }

    feedUp(e, cancelled = false) {
        const d = this.feedDrag;
        if (!d || d.id !== e.pointerId) return;
        this.feedDrag = null;
        const dy = e.clientY - d.y;
        const slide = this.querySelector('.rf-slide');
        if (!slide) return;
        const go = !cancelled && (Math.abs(dy) > 80 || Math.abs(d.v) > 0.5);
        slide.style.transition = 'transform 0.25s ease';
        if (!go) {
            slide.style.transform = 'translate3d(0, 0, 0)';
            return;
        }
        const dir = dy < 0 ? 1 : -1;
        slide.style.transform = `translate3d(0, ${dir > 0 ? '-100%' : '100%'}, 0)`;
        setTimeout(() => {
            if (!this.viewer) return;
            this.step(dir);
            slide.style.transition = 'none';
            slide.style.transform = 'translate3d(0, 0, 0)';
        }, 250);
    }

    renderViewer(c, list, index) {
        const queue = Array.from({ length: Math.min(5, list.length - 1) }, (_, i) => stepIndex(index, i + 1, list.length));
        const tagLabel = (id) => (tags.find((t) => t.id === id) || { label: id }).label.toUpperCase();
        return html`
            <div class="reel-viewer" role="dialog" aria-label=${c.title} @click=${(e) => { if (e.target === e.currentTarget) this.closeViewer(); }}>
                <aside class="rv-info">
                    <span class="rv-count">${index + 1} / ${list.length}</span>
                    <h2>${c.title}</h2>
                    <span class="rv-date">${c.date}</span>
                    ${c.description ? html`<p>${c.description}</p>` : nothing}
                    <div class="rv-tags">${c.tags.map((t) => html`<span>${tagLabel(t)}</span>`)}</div>
                    ${c.tools ? html`<span class="rv-tools">${c.tools}</span>` : nothing}
                    <div class="rv-links">
                        ${c.instagram ? html`<a href=${c.instagram} target="_blank" rel="noopener">INSTAGRAM ↗</a>` : nothing}
                        ${c.work ? html`<a href="#/interactive/works/${c.work}">PROJECT →</a>` : nothing}
                    </div>
                </aside>
                ${keyed(c.slug, this.renderStage(c))}
                <aside class="rv-queue">
                    <span class="rv-count">UP NEXT</span>
                    ${queue.map((i) => html`
                        <button class="rv-next" @click=${() => this.jump(i)}>
                            <img src=${posterOf(list[i])} alt="">
                            <span><b>${list[i].title}</b>${list[i].date}</span>
                        </button>
                    `)}
                </aside>
                <button class="rv-close" aria-label="Close" @click=${() => this.closeViewer()}>×</button>
            </div>
        `;
    }

    renderStage(c) {
        const full = fullClipUrl(c);
        return html`
            <div class="rv-stage">
                <div class="rv-frame" style="aspect-ratio:${RATIO[c.aspect]}">
                    <video class="rv-video rv-preview" .muted=${false} playsinline loop autoplay poster=${posterOf(c)} src=${previewOf(c)}
                        @timeupdate=${(e) => this.progress(e)}></video>
                    ${full ? html`<video class="rv-video rv-full" .muted=${true} playsinline loop preload="auto" src=${full}
                        @playing=${(e) => this.swapFull(e)}></video>` : nothing}
                    <span class="rv-loading" hidden>LOADING FULL CLIP</span>
                    <div class="rv-progress"><i></i></div>
                </div>
            </div>
        `;
    }

    progress(e) {
        const v = e.currentTarget;
        const bar = v.closest('.rv-frame').querySelector('.rv-progress i');
        if (bar && v.duration) bar.style.width = `${(v.currentTime / v.duration) * 100}%`;
    }

    startStage() {
        clearTimeout(this.fullTimer);
        const frame = this.querySelector('.rv-frame');
        if (!frame) return;
        const preview = frame.querySelector('.rv-preview');
        const full = frame.querySelector('.rv-full');
        if (preview && preview.paused && !frame.dataset.swapped) preview.play().catch(() => {});
        if (full && !frame.dataset.started) {
            frame.dataset.started = '1';
            full.play().catch(() => {});
            this.fullTimer = setTimeout(() => {
                const label = frame.querySelector('.rv-loading');
                if (label && !frame.dataset.swapped) label.hidden = false;
            }, FULL_TIMEOUT);
        }
    }

    swapFull(e) {
        const full = e.currentTarget;
        const frame = full.closest('.rv-frame');
        if (!frame || frame.dataset.swapped) return;
        frame.dataset.swapped = '1';
        clearTimeout(this.fullTimer);
        const preview = frame.querySelector('.rv-preview');
        if (preview) {
            preview.pause();
            preview.hidden = true;
        }
        full.currentTime = 0;
        full.muted = false;
        full.classList.add('on');
        full.addEventListener('timeupdate', (ev) => this.progress(ev));
        const label = frame.querySelector('.rv-loading');
        if (label) label.hidden = true;
    }

    jump(i) {
        if (!this.viewer) return;
        this.viewer = { list: this.viewer.list, index: i };
    }

    onKey(e) {
        if (!this.viewer) return;
        if (e.key === 'Escape') this.closeViewer();
        else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') this.step(1);
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') this.step(-1);
        else return;
        e.preventDefault();
    }

    setOverlay(on) {
        document.body.style.overscrollBehavior = on ? 'none' : '';
        if (this.mobile) {
            const breadcrumb = document.getElementById('breadcrumb-container');
            if (breadcrumb) breadcrumb.style.display = on ? 'none' : 'block';
        }
        for (const id of ['links-container', 'contact-container']) {
            const el = document.getElementById(id);
            if (el) el.style.display = on ? 'none' : 'block';
        }
        const theme = document.querySelector('meta[name="theme-color"]');
        if (theme) theme.content = on ? '#000000' : '#171717';
    }

    updated() {
        if (this.viewer) this.startStage();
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
        if (!this.reduced) {
            try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
        }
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
        if (!this.viewer) {
            this.setOverlay(true);
            window.addEventListener('keydown', this.onKey);
        }
        this.viewer = { list, index };
    }

    closeViewer() {
        if (!this.viewer) return;
        clearTimeout(this.fullTimer);
        this.querySelectorAll('.reel-viewer video').forEach((v) => v.pause());
        window.removeEventListener('keydown', this.onKey);
        this.setOverlay(false);
        this.viewer = null;
        setTimeout(() => this.updatePlayback(), 0);
    }

    step(delta) {
        if (!this.viewer) return;
        const { list, index } = this.viewer;
        this.viewer = { list, index: stepIndex(index, delta, list.length) };
    }
}

export const fullClipUrl = (c) => fullUrl(mediaBase, c.full);

customElements.define('signal-wall', SignalWall);
