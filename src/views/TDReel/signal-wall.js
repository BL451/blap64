import { LitElement, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { widthCheck } from "../../utils";
import { clips, mediaBase } from "./reel-data.js";
import { media } from "./reel-media.js";
import { dealRows, planRows, maxRowsForHeight, wrapOffset, pickPlaying, stepIndex, fullUrl, itemsOf, dialTicks } from "./reel-logic.js";

const SPEEDS = [16, -24, 12, -20];
const RATIO = { portrait: 9 / 16, landscape: 16 / 9, square: 1 };
const PLAY_INTERVAL = 250;

const FULL_TIMEOUT = 3000;
const WHEEL_GAIN = 0.08;
const MAX_VEL = 60;
const DIAL_TICKS = 36;
const DIAL_STEP = 30;

const previewOf = (it) => (media[it.key] || {}).preview;
const posterOf = (it) => (media[it.poster] || {}).poster;
const imageOf = (it) => (media[it.key] || {}).image;
const coverOf = (c) => itemsOf(c)[0];

export class SignalWall extends LitElement {
    static properties = {
        viewer: { state: true },
        size: { state: true },
        shot: { state: true },
        muted: { state: true },
    };

    constructor() {
        super();
        this.viewer = null;
        this.shot = null;
        this.muted = false;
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
        this.wheelListener = { handleEvent: (e) => this.onWheel(e), passive: false };
        this.dialHover = false;
        this.dialDrag = null;
        this.fullEl = document.createElement('video');
        this.fullEl.className = 'rv-video rv-full';
        this.fullEl.playsInline = true;
        this.fullEl.loop = true;
        this.fullEl.preload = 'auto';
        this.fullEl.disablePictureInPicture = true;
        this.fullEl.addEventListener('playing', () => this.swapFull());
        this.fullEl.addEventListener('timeupdate', (e) => { if (this.fullEl.classList.contains('on')) this.progress(e); });
    }

    createRenderRoot() {
        return this;
    }

    connectedCallback() {
        super.connectedCallback();
        document.documentElement.classList.add('page-locked');
        window.addEventListener('resize', this.onResize);
        document.addEventListener('visibilitychange', this.onVisibility);
        if (!this.reduced) this.raf = requestAnimationFrame(this.tick);
        this.playTimer = setInterval(() => this.updatePlayback(), PLAY_INTERVAL);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        document.documentElement.classList.remove('page-locked');
        window.removeEventListener('resize', this.onResize);
        document.removeEventListener('visibilitychange', this.onVisibility);
        cancelAnimationFrame(this.raf);
        clearInterval(this.playTimer);
        this.closeViewer(true);
        this.querySelectorAll('video').forEach((v) => {
            v.pause();
            v.removeAttribute('src');
            v.load();
        });
        this.fullEl.removeAttribute('src');
        this.fullEl.load();
        delete this.fullEl.dataset.src;
    }

    get mobile() {
        return widthCheck(this.size.w);
    }

    get filtered() {
        return clips;
    }

    layout() {
        const { w, h } = this.size;
        const mobile = this.mobile;
        const gap = mobile ? 8 : 12;
        const headH = mobile ? 96 : 104;
        const available = h - 2 * headH;
        const list = this.filtered;
        const minH = mobile ? 110 : 120;
        const clamp = (v) => Math.max(minH, Math.min(mobile ? 180 : 260, v));
        const maxRows = maxRowsForHeight(available, minH, gap);
        const plan = planRows(list.map((c) => RATIO[c.aspect]), w, (r) => clamp((available - gap * (r - 1)) / r), gap, maxRows);
        return { gap, ...plan };
    }

    render() {
        const list = this.filtered;
        const { gap, rows, rowH, loop } = this.layout();
        this.loop = loop && !this.reduced;
        const dealt = dealRows(list, rows);
        const copiesFor = (row) => {
            if (!this.loop) return 1;
            const span = row.reduce((s, c) => s + rowH * RATIO[c.aspect] + gap, 0);
            return span > 0 ? Math.max(2, Math.ceil(this.size.w / span) + 1) : 1;
        };
        this.pendingKey = `${rows}|${Math.round(rowH)}|${this.size.w}|${this.loop}`;
        return html`
            <div class="reel ${this.reduced ? 'reel-still' : ''} ${!this.loop && !this.reduced ? 'reel-static' : ''}" @wheel=${this.wheelListener}>
                <header class="hud-head reel-head"><h1 class="hud-title">TOUCHDESIGNER REEL</h1></header>
                <div class="reel-rows" style="--row-h:${rowH}px; --gap:${gap}px; --head-h:${this.mobile ? 96 : 104}px">
                    ${dealt.map((row, r) => html`
                        <div class="reel-row" data-row=${r}
                            @pointerdown=${(e) => this.onDown(e, r)}
                            @pointermove=${(e) => this.onMove(e, r)}
                            @pointerup=${(e) => this.onUp(e, r)}
                            @pointercancel=${(e) => this.onUp(e, r, true)}
                            @pointerenter=${(e) => this.onHover(e, r, true)}
                            @pointerleave=${(e) => this.onHover(e, r, false)}
                            @scroll=${() => this.drawDial()}>
                            <div class="reel-track">
                                ${Array.from({ length: copiesFor(row) }, (_, copy) => row.map((c) => this.tile(c, rowH, copy)))}
                            </div>
                        </div>
                    `)}
                </div>
                ${!this.mobile && (this.loop || this.reduced) ? html`
                    <canvas class="reel-dial" aria-hidden="true" style="top:calc(50% + ${Math.round((rows * rowH + (rows - 1) * gap) / 2) + 22}px)"
                        @pointerdown=${(e) => this.dialDown(e)}
                        @pointermove=${(e) => this.dialMove(e)}
                        @pointerup=${(e) => this.dialUp(e)}
                        @pointercancel=${(e) => this.dialUp(e)}
                        @pointerenter=${(e) => { if (e.pointerType === 'mouse') { this.dialHover = true; this.drawDial(); } }}
                        @pointerleave=${() => { this.dialHover = false; this.drawDial(); }}></canvas>
                ` : nothing}
                ${this.renderOverlay()}
            </div>
        `;
    }

    tile(c, rowH, copy) {
        const cover = coverOf(c);
        const count = itemsOf(c).length;
        return html`
            <div class="reel-tile" data-slug=${c.slug} data-copy=${copy} style="width:${Math.round(rowH * RATIO[c.aspect])}px">
                ${cover.kind === 'image'
                    ? html`<img src=${posterOf(cover)} alt=${c.title} loading="lazy" decoding="async" draggable="false">`
                    : html`<video .muted=${true} playsinline loop preload="none" disablepictureinpicture
                        poster=${posterOf(cover)} src=${previewOf(cover)}></video>`}
                ${count > 1 ? html`<span class="reel-count">1/${count}</span>` : nothing}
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
        return html`
            <div class="reel-feed" role="dialog" aria-label=${c.title}
                @pointerdown=${(e) => this.feedDown(e)}
                @pointermove=${(e) => this.feedMove(e)}
                @pointerup=${(e) => this.feedUp(e)}
                @pointercancel=${(e) => this.feedUp(e, true)}>
                <div class="rf-slide">
                    ${keyed(`${c.slug}:${this.shotOf(c)}`, this.renderStage(c))}
                    <div class="rf-info" @click=${(e) => e.currentTarget.classList.toggle('open')}>
                        <span class="rv-count">${index + 1} / ${list.length} · ${c.date}</span>
                        <h2>${c.title}</h2>
                        ${c.description ? html`<p>${c.description}</p>` : nothing}
                    </div>
                </div>
                <button class="x-btn rf-close" aria-label="Close" @pointerdown=${(e) => e.stopPropagation()} @click=${() => this.closeViewer()}></button>
            </div>
        `;
    }

    feedDown(e) {
        if (e.button !== 0) return;
        this.feedDrag = { x: e.clientX, y: e.clientY, last: e.clientY, lastT: performance.now(), v: 0, id: e.pointerId, axis: null };
        const slide = this.querySelector('.rf-slide');
        if (slide) slide.style.transition = 'none';
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
    }

    feedMove(e) {
        const d = this.feedDrag;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (!d.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 10) {
            const c = this.viewer && this.viewer.list[this.viewer.index];
            d.axis = Math.abs(dx) > Math.abs(dy) && c && itemsOf(c).length > 1 ? 'x' : 'y';
        }
        if (d.axis === 'x') {
            const frame = this.querySelector('.reel-feed .rv-frame');
            if (frame) frame.style.transform = `translate3d(${dx}px, 0, 0)`;
            return;
        }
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
        if (d.axis === 'x') {
            const frame = this.querySelector('.reel-feed .rv-frame');
            if (frame) frame.style.transform = '';
            const dx = e.clientX - d.x;
            const c = this.viewer && this.viewer.list[this.viewer.index];
            if (!cancelled && c && Math.abs(dx) > 50) this.moveShot(c, dx < 0 ? 1 : -1);
            return;
        }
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
        return html`
            <div class="reel-viewer" role="dialog" aria-label=${c.title} @click=${(e) => { if (e.target === e.currentTarget) this.closeViewer(); }}>
                <aside class="rv-info">
                    <span class="rv-count">${index + 1} / ${list.length}</span>
                    <h2>${c.title}</h2>
                    <span class="rv-date">${c.date}</span>
                    ${c.description ? html`<p>${c.description}</p>` : nothing}
                    ${c.tools ? html`<span class="rv-tools">${c.tools}</span>` : nothing}
                    <div class="rv-links">
                        ${c.instagram ? html`<a href=${c.instagram} target="_blank" rel="noopener">INSTAGRAM ↗</a>` : nothing}
                        ${c.work ? html`<a href="#/interactive/works/${c.work}">PROJECT →</a>` : nothing}
                    </div>
                </aside>
                ${keyed(`${c.slug}:${this.shotOf(c)}`, this.renderStage(c))}
                <aside class="rv-queue">
                    <span class="rv-count">UP NEXT</span>
                    ${queue.map((i) => html`
                        <button class="rv-next" @click=${() => this.jump(i)}>
                            <img src=${posterOf(coverOf(list[i]))} alt="">
                            <span><b>${list[i].title}</b>${list[i].date}</span>
                        </button>
                    `)}
                </aside>
                <button class="x-btn rv-close" aria-label="Close" @click=${() => this.closeViewer()}></button>
            </div>
        `;
    }

    renderStage(c) {
        const items = itemsOf(c);
        const i = Math.min(this.shotOf(c), items.length - 1);
        const it = items[i];
        return html`
            <div class="rv-stage">
                <div class="rv-frame hud-corners accent" style="aspect-ratio:${RATIO[c.aspect]}">
                    ${it.kind === 'image' ? this.renderImage(it, c) : this.renderVideo(it)}
                </div>
                <div class="rv-controls">
                    ${items.length > 1 ? html`
                        <button class="wc-arrow rv-shot" aria-label="Previous" @pointerdown=${(e) => e.stopPropagation()} @click=${(e) => { e.stopPropagation(); this.moveShot(c, -1); }}>◀</button>
                        <div class="rv-dots" aria-label="${i + 1} of ${items.length}">${items.map((_, k) => html`<i class=${k === i ? 'on' : ''}></i>`)}</div>
                        <button class="wc-arrow rv-shot" aria-label="Next" @pointerdown=${(e) => e.stopPropagation()} @click=${(e) => { e.stopPropagation(); this.moveShot(c, 1); }}>▶</button>
                    ` : nothing}
                    ${it.kind === 'video' ? html`
                        <button class="rv-mute ${this.muted ? '' : 'on'}" aria-pressed=${String(!this.muted)} @pointerdown=${(e) => e.stopPropagation()} @click=${(e) => this.toggleSound(e)}>SOUND ${this.muted ? 'OFF' : 'ON'}</button>
                    ` : nothing}
                </div>
            </div>
        `;
    }

    renderImage(it, c) {
        return html`<img class="rv-video rv-image" src=${imageOf(it)} alt=${c.title} draggable="false">`;
    }

    renderVideo(it) {
        const full = fullUrl(mediaBase, it.full);
        return html`
            <video class="rv-video rv-preview" .muted=${true} playsinline loop autoplay poster=${posterOf(it)} src=${previewOf(it)}
                data-full=${full || ''} @timeupdate=${(e) => this.progress(e)}></video>
            <span class="rv-loading" hidden>LOADING FULL CLIP</span>
            <div class="rv-progress"><i></i></div>
        `;
    }

    progress(e) {
        const v = e.currentTarget;
        const bar = v.closest('.rv-frame').querySelector('.rv-progress i');
        if (bar && v.duration) bar.style.width = `${(v.currentTime / v.duration) * 100}%`;
    }

    startStage() {
        const frame = this.querySelector('.rv-frame');
        if (!frame) return;
        if (frame !== this.stageFrame) {
            clearTimeout(this.fullTimer);
            this.stageFrame = frame;
        }
        const preview = frame.querySelector('.rv-preview');
        if (preview && preview.paused && !frame.dataset.swapped) preview.play().catch(() => {});
        const full = preview && preview.dataset.full;
        const v = this.fullEl;
        if (!full) {
            this.detachFull();
            return;
        }
        if (v.parentNode === frame) return;
        v.pause();
        v.classList.remove('on');
        frame.insertBefore(v, frame.querySelector('.rv-loading'));
        if (v.dataset.src !== full) {
            v.dataset.src = full;
            v.src = full;
        } else {
            v.currentTime = 0;
        }
        v.muted = this.muted;
        this.playFull();
        this.fullTimer = setTimeout(() => {
            const label = frame.querySelector('.rv-loading');
            if (label && !frame.dataset.swapped) label.hidden = false;
        }, FULL_TIMEOUT);
    }

    detachFull() {
        const v = this.fullEl;
        v.pause();
        v.classList.remove('on');
        if (v.parentNode) v.remove();
    }

    playFull() {
        const v = this.fullEl;
        v.play().catch((err) => {
            if (!err || err.name !== 'NotAllowedError' || v.muted) return;
            v.muted = true;
            this.muted = true;
            v.play().catch(() => {});
        });
    }

    swapFull() {
        const v = this.fullEl;
        const frame = v.parentNode;
        if (!frame || !frame.classList || !frame.classList.contains('rv-frame') || frame.dataset.swapped) return;
        frame.dataset.swapped = '1';
        clearTimeout(this.fullTimer);
        const preview = frame.querySelector('.rv-preview');
        if (preview) {
            preview.pause();
            preview.hidden = true;
        }
        v.classList.add('on');
        const label = frame.querySelector('.rv-loading');
        if (label) label.hidden = true;
    }

    toggleSound(e) {
        e.stopPropagation();
        this.muted = !this.muted;
        const v = this.fullEl;
        if (!v.parentNode) return;
        v.muted = this.muted;
        v.play().catch(() => {});
    }

    shotOf(c) {
        return this.shot && this.shot.slug === c.slug ? this.shot.i : 0;
    }

    moveShot(c, delta) {
        const n = itemsOf(c).length;
        if (n < 2) return;
        clearTimeout(this.fullTimer);
        this.querySelectorAll('.rv-frame video').forEach((v) => v.pause());
        this.shot = { slug: c.slug, i: stepIndex(this.shotOf(c), delta, n) };
    }

    jump(i) {
        if (!this.viewer || this.closing) return;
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
        const breadcrumb = document.getElementById('breadcrumb-container');
        if (on && this.mobile && breadcrumb) {
            breadcrumb.style.display = 'none';
            this.hidBreadcrumb = true;
        }
        if (!on && this.hidBreadcrumb && breadcrumb) {
            breadcrumb.style.display = 'block';
            this.hidBreadcrumb = false;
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
                    speed: this.loop ? SPEEDS[r % SPEEDS.length] : 0,
                    ease: 1,
                    hover: false,
                    drag: null,
                    vel: 0,
                };
            });
            this.rowState.forEach((s) => this.apply(s));
            this.updatePlayback();
        }
        this.drawDial();
    }

    dirOf(s) {
        const fromBottom = this.rowState.length - 1 - this.rowState.indexOf(s);
        return fromBottom % 2 === 0 ? 1 : -1;
    }

    onWheel(e) {
        if (this.viewer) return;
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerWidth : 1;
        const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
        if (!d) return;
        const rowEl = e.target.closest('.reel-row');
        if (this.reduced) {
            const all = [...this.querySelectorAll('.reel-row')];
            const rows = rowEl ? [rowEl] : all;
            rows.forEach((row) => { row.scrollLeft += rowEl ? d : d * ((all.length - 1 - all.indexOf(row)) % 2 === 0 ? 1 : -1); });
            e.preventDefault();
            return;
        }
        if (!this.loop) return;
        e.preventDefault();
        const targets = rowEl ? [this.rowState[Number(rowEl.dataset.row)]] : this.rowState;
        for (const s of targets) {
            if (!s) continue;
            const dir = rowEl ? 1 : this.dirOf(s);
            s.vel = Math.max(-MAX_VEL, Math.min(MAX_VEL, s.vel - d * dir * WHEEL_GAIN));
        }
    }

    dialPhase() {
        if (this.reduced) {
            const rows = this.querySelectorAll('.reel-row');
            const row = rows[rows.length - 1];
            return row ? -row.scrollLeft / DIAL_STEP : 0;
        }
        const lead = this.rowState[this.rowState.length - 1];
        return lead ? lead.offset / DIAL_STEP : 0;
    }

    drawDial() {
        const canvas = this.querySelector('.reel-dial');
        if (!canvas) return;
        const dpr = window.devicePixelRatio || 1;
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
        }
        const g = canvas.getContext('2d');
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, w, h);
        const boost = this.dialHover || this.dialDrag ? 1.6 : 1;
        for (const t of dialTicks(this.dialPhase(), DIAL_TICKS)) {
            const x = Math.round(w / 2 + t.x * (w / 2 - 1)) + 0.5;
            const len = h * (0.45 + 0.55 * t.a);
            g.strokeStyle = `rgba(230, 230, 230, ${Math.min(1, 0.7 * t.a * boost)})`;
            g.lineWidth = 1;
            g.beginPath();
            g.moveTo(x, (h - len) / 2);
            g.lineTo(x, (h + len) / 2);
            g.stroke();
        }
    }

    dialGain() {
        const canvas = this.querySelector('.reel-dial');
        const w = canvas ? canvas.clientWidth : 400;
        return (3 * DIAL_STEP * DIAL_TICKS) / w;
    }

    dialDown(e) {
        if (e.button !== 0) return;
        this.dialDrag = { x: e.clientX, last: e.clientX, lastT: performance.now(), id: e.pointerId, starts: this.rowState.map((s) => s.offset), scroll: [...this.querySelectorAll('.reel-row')].map((row) => row.scrollLeft) };
        this.rowState.forEach((s) => { s.vel = 0; });
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
        e.currentTarget.classList.add('dragging');
        this.drawDial();
    }

    dialMove(e) {
        const d = this.dialDrag;
        if (!d || d.id !== e.pointerId) return;
        const move = (e.clientX - d.x) * this.dialGain();
        if (this.reduced) {
            const all = [...this.querySelectorAll('.reel-row')];
            all.forEach((row, i) => { row.scrollLeft = d.scroll[i] - move * ((all.length - 1 - i) % 2 === 0 ? 1 : -1); });
            return;
        }
        const now = performance.now();
        const vel = ((e.clientX - d.last) * this.dialGain() / Math.max(1, now - d.lastT)) * (1000 / 60);
        d.last = e.clientX;
        d.lastT = now;
        this.rowState.forEach((s, i) => {
            s.offset = wrapOffset(d.starts[i] + move * this.dirOf(s), s.span);
            s.vel = vel * this.dirOf(s);
            this.apply(s);
        });
        this.drawDial();
    }

    dialUp(e) {
        const d = this.dialDrag;
        if (!d || d.id !== e.pointerId) return;
        this.dialDrag = null;
        e.currentTarget.classList.remove('dragging');
        this.rowState.forEach((s) => { s.vel = Math.max(-MAX_VEL, Math.min(MAX_VEL, s.vel)); });
        this.drawDial();
    }

    apply(s) {
        s.track.style.transform = this.loop ? `translate3d(${s.offset}px, 0, 0)` : '';
    }

    tick(time) {
        const dt = this.lastTime ? Math.min(0.1, (time - this.lastTime) / 1000) : 0;
        this.lastTime = time;
        if (!document.hidden && !this.viewer && this.loop) {
            for (const s of this.rowState) {
                const target = s.hover || s.drag || this.dialHover || this.dialDrag ? 0 : 1;
                s.ease += (target - s.ease) * Math.min(1, dt * 7);
                if (!s.drag && !this.dialDrag) {
                    s.offset = wrapOffset(s.offset + s.speed * dt * s.ease + s.vel, s.span);
                    s.vel *= 0.92;
                    if (Math.abs(s.vel) < 0.01) s.vel = 0;
                }
                this.apply(s);
            }
            this.drawDial();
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
        if (this.loop) {
            try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
        }
    }

    onMove(e, r) {
        const s = this.rowState[r];
        if (!s || !s.drag || s.drag.id !== e.pointerId) return;
        const dx = e.clientX - s.drag.x;
        s.drag.moved = Math.max(s.drag.moved, Math.abs(dx), Math.abs(e.clientY - s.drag.y));
        if (!this.loop) return;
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
            return { id: i, left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
        });
        const chosen = new Set(pickPlaying(items, { left: 0, right: w, top: 0, bottom: window.innerHeight }, this.mobile ? 4 : 10));
        tiles.forEach((t, i) => {
            const v = t.querySelector('video');
            if (!v) return;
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
        this.shot = null;
        if (!this.viewer) {
            this.setOverlay(true);
            window.addEventListener('keydown', this.onKey);
        }
        this.viewer = { list, index };
    }

    closeViewer(immediate = false) {
        if (!this.viewer || (this.closing && !immediate)) return;
        clearTimeout(this.fullTimer);
        this.querySelectorAll('.reel-viewer video, .reel-feed video').forEach((v) => v.pause());
        this.detachFull();
        window.removeEventListener('keydown', this.onKey);
        const finish = () => {
            clearTimeout(this.closeTimer);
            this.closing = false;
            this.setOverlay(false);
            this.viewer = null;
            if (this.isConnected) setTimeout(() => this.updatePlayback(), 0);
        };
        if (immediate) {
            finish();
            return;
        }
        this.closing = true;
        const overlay = this.querySelector('.reel-viewer, .reel-feed');
        if (overlay) overlay.classList.add('closing');
        this.closeTimer = setTimeout(finish, 300);
    }

    step(delta) {
        if (!this.viewer || this.closing) return;
        const { list, index } = this.viewer;
        this.viewer = { list, index: stepIndex(index, delta, list.length) };
    }
}

customElements.define('signal-wall', SignalWall);
