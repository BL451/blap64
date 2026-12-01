import { LitElement, html, nothing } from "lit";
import { widthCheck, getMediaPath, isVideoFile, isDesktopOnly } from "../../utils";
import { findWork, getTreeOrder, getNeighbor, getParents, getChildren, galleryItems } from "./works-graph.js";
import { works, pillars } from "./works-data.js";
import { pillarMark } from "./pillar-mark.js";
import { focusFirst, trapTab } from "../elements/dialog-focus.js";

const FADE_MS = 300;
const WORKS_PATH = '/interactive/works';
const DELIVERY = { 'site-specific': 'SITE-SPECIFIC', 'portable': 'PORTABLE', 'performance': 'PERFORMANCE' };
const pillarById = new Map(pillars.map((pl) => [pl.id, pl]));
const treeOrder = getTreeOrder(works);

export class WorkCard extends LitElement {
    static properties = {
        slug: { type: String },
        lightbox: { state: true },
        rail: { state: true },
    };

    constructor() {
        super();
        this.slug = '';
        this.lightbox = null;
        this.rail = null;
        this.onKey = this.onKey.bind(this);
        this.syncRail = this.syncRail.bind(this);
        this.wheelListener = { handleEvent: (e) => this.onWheel(e), passive: false };
        this.loadListener = { handleEvent: this.syncRail, capture: true };
        this.resizer = new ResizeObserver(this.syncRail);
        this.observed = new WeakSet();
        this.observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                const v = entry.target;
                if (entry.isIntersecting) {
                    v.preload = 'auto';
                    v.play().catch(() => {});
                } else {
                    v.pause();
                }
            }
        }, { threshold: 0.5 });
    }

    createRenderRoot() {
        return this;
    }

    connectedCallback() {
        super.connectedCallback();
        this.returnFocus = document.activeElement;
        this.setOverlay(true);
        window.addEventListener('keydown', this.onKey);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        clearTimeout(this.closeTimer);
        window.removeEventListener('keydown', this.onKey);
        this.observer.disconnect();
        this.resizer.disconnect();
        this.querySelectorAll('video').forEach((v) => v.pause());
        this.setOverlay(false);
        const node = document.querySelector(`.wt-node[data-slug="${this.slug}"]`);
        const target = node || (this.returnFocus && this.returnFocus.isConnected ? this.returnFocus : null);
        if (target) target.focus({ preventScroll: true });
    }

    firstUpdated() {
        const panel = this.querySelector('.wc-panel');
        if (panel) panel.focus({ preventScroll: true });
    }

    willUpdate(changed) {
        if (changed.has('slug') && changed.get('slug') !== undefined) this.lightbox = null;
    }

    get work() {
        return findWork(works, this.slug);
    }

    setOverlay(on) {
        document.body.style.overscrollBehavior = on ? 'none' : '';
        const breadcrumb = document.getElementById('breadcrumb-container');
        if (on && widthCheck(window.innerWidth) && breadcrumb) {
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

    go(slug) {
        this.lightbox = null;
        window.appRouter.navigate(`${WORKS_PATH}/${slug}`, { instant: true, replace: true });
    }

    close() {
        if (this.closing) return;
        this.closing = true;
        const backdrop = this.querySelector('.wc-backdrop');
        if (backdrop) backdrop.classList.add('closing');
        this.closeTimer = setTimeout(() => {
            this.closing = false;
            window.appRouter.navigate(WORKS_PATH, { instant: true });
        }, FADE_MS);
    }

    onKey(e) {
        if (this.closing || window.contactPopupOpen) return;
        if (e.key === 'Tab') {
            trapTab(e, this.querySelector(this.lightbox !== null ? '.wc-lightbox' : '.wc-backdrop'));
            return;
        }
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'VIDEO' || t.isContentEditable)) return;
        const w = this.work;
        if (!w) return;
        const media = galleryItems(w.images);
        if (e.key === 'Escape') {
            if (this.lightbox !== null) this.lightbox = null;
            else this.close();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            const dir = e.key === 'ArrowLeft' ? -1 : 1;
            if (this.lightbox !== null && media.length > 1) this.lightbox = (this.lightbox + dir + media.length) % media.length;
            else if (this.lightbox === null) this.go(getNeighbor(works, w.slug, dir));
        } else {
            return;
        }
        e.preventDefault();
    }

    get gallery() {
        return this.querySelector('.wc-gallery');
    }

    syncRail() {
        const g = this.gallery;
        const max = g ? g.scrollWidth - g.clientWidth : 0;
        const next = max > 1 ? { size: g.clientWidth / g.scrollWidth, pos: Math.min(1, Math.max(0, g.scrollLeft / max)) } : null;
        const cur = this.rail;
        if (!next && !cur) return;
        if (next && cur && Math.abs(next.size - cur.size) < 0.001 && Math.abs(next.pos - cur.pos) < 0.001) return;
        this.rail = next;
    }

    onWheel(e) {
        const g = e.currentTarget;
        const max = g.scrollWidth - g.clientWidth;
        if (max <= 1 || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? g.clientWidth : 1;
        const delta = e.deltaY * unit;
        if ((delta < 0 && g.scrollLeft <= 0) || (delta > 0 && g.scrollLeft >= max - 1)) return;
        g.scrollLeft += delta;
        e.preventDefault();
    }

    page(dir) {
        const g = this.gallery;
        if (!g) return;
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        g.scrollBy({ left: dir * g.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' });
    }

    onTrackDown(e) {
        const g = this.gallery;
        const track = e.currentTarget;
        if (!g || !this.rail) return;
        e.preventDefault();
        const rect = track.getBoundingClientRect();
        const thumbW = rect.width * this.rail.size;
        const onThumb = e.target.classList.contains('wc-thumb');
        const grab = onThumb ? e.clientX - e.target.getBoundingClientRect().left : thumbW / 2;
        const seek = (x) => {
            const free = rect.width - thumbW;
            const pos = free > 0 ? Math.min(1, Math.max(0, (x - rect.left - grab) / free)) : 0;
            g.scrollLeft = pos * (g.scrollWidth - g.clientWidth);
        };
        seek(e.clientX);
        track.setPointerCapture(e.pointerId);
        track.classList.add('dragging');
        const move = (ev) => seek(ev.clientX);
        const up = () => {
            track.classList.remove('dragging');
            track.removeEventListener('pointermove', move);
            track.removeEventListener('pointerup', up);
            track.removeEventListener('pointercancel', up);
        };
        track.addEventListener('pointermove', move);
        track.addEventListener('pointerup', up);
        track.addEventListener('pointercancel', up);
    }

    renderRail() {
        const r = this.rail;
        if (!r) return nothing;
        return html`
            <div class="wc-rail">
                <button class="wc-arrow" aria-label="Scroll gallery left" ?disabled=${r.pos <= 0.001} @click=${() => this.page(-1)}>◀</button>
                <div class="wc-track" aria-hidden="true" @pointerdown=${(e) => this.onTrackDown(e)}>
                    <span class="wc-thumb" style="width:${r.size * 100}%; left:${r.pos * (1 - r.size) * 100}%"></span>
                </div>
                <button class="wc-arrow" aria-label="Scroll gallery right" ?disabled=${r.pos >= 0.999} @click=${() => this.page(1)}>▶</button>
            </div>
        `;
    }

    updated(changed) {
        const g = this.gallery;
        if (g && g !== this.resized) {
            if (this.resized) this.resizer.unobserve(this.resized);
            this.resizer.observe(g);
            this.resized = g;
        }
        this.syncRail();
        this.querySelectorAll('.wc-gallery video').forEach((v) => {
            if (!this.observed.has(v)) {
                this.observed.add(v);
                this.observer.observe(v);
            }
        });
        if (changed.has('lightbox')) {
            if (this.lightbox !== null && changed.get('lightbox') === null) focusFirst(this.querySelector('.wc-lightbox'), '.wd-close');
            if (this.lightbox === null && changed.get('lightbox') !== null && changed.get('lightbox') !== undefined) {
                const panel = this.querySelector('.wc-panel');
                if (panel) panel.focus({ preventScroll: true });
            }
        }
        if (changed.has('slug') && changed.get('slug') !== undefined) {
            const panel = this.querySelector('.wc-panel');
            if (panel) panel.scrollTop = 0;
            const content = this.querySelector('.wc-content');
            if (content) content.scrollTop = 0;
            const gallery = this.querySelector('.wc-gallery');
            if (gallery) gallery.scrollLeft = 0;
        }
    }

    renderMedia(w, item, i) {
        const path = getMediaPath(item);
        const open = () => { this.lightbox = i; };
        if (isVideoFile(path)) {
            if (isDesktopOnly()) {
                const poster = w.thumbnails && w.thumbnails[item];
                return html`<button class="wc-media" aria-label="Open video ${i + 1}" @click=${open}>
                    <video .muted=${true} loop playsinline preload="none" poster=${poster || nothing} src=${path}></video>
                </button>`;
            }
            const thumb = w.thumbnails && w.thumbnails[item];
            return html`<button class="wc-media wc-video" aria-label="Play video ${i + 1}" @click=${open}>
                ${thumb ? html`<img src=${thumb} alt="" loading="lazy">` : nothing}<span class="wc-play">▶</span>
            </button>`;
        }
        return html`<button class="wc-media" aria-label="Open image ${i + 1}" @click=${open}>
            <img src=${path} alt="${w.name} ${i + 1}" loading="lazy">
        </button>`;
    }

    renderLightbox(w) {
        const media = galleryItems(w.images);
        const item = media[this.lightbox];
        if (item === undefined) return nothing;
        const path = getMediaPath(item);
        const step = (dir) => { this.lightbox = (this.lightbox + dir + media.length) % media.length; };
        return html`
            <div class="wd-lightbox wc-lightbox" role="dialog" aria-modal="true" aria-label="${w.name} media ${this.lightbox + 1} of ${media.length}" @click=${(e) => { if (e.target === e.currentTarget) this.lightbox = null; }}>
                ${isVideoFile(path)
                    ? html`<video controls autoplay playsinline src=${path}></video>`
                    : html`<img src=${path} alt="${w.name} ${this.lightbox + 1}">`}
                ${media.length > 1 ? html`
                    <div class="wc-nav">
                        <button class="wc-arrow" aria-label="Previous" @click=${() => step(-1)}>◀</button>
                        <span class="wc-count">${this.lightbox + 1} / ${media.length}</span>
                        <button class="wc-arrow" aria-label="Next" @click=${() => step(1)}>▶</button>
                    </div>
                ` : nothing}
                <button class="x-btn wd-close" aria-label="Close" @click=${() => { this.lightbox = null; }}></button>
            </div>
        `;
    }

    render() {
        const w = this.work;
        if (!w) return nothing;
        const index = treeOrder.indexOf(w.slug);
        const lineage = [
            ...getParents(works, w.slug).map((x) => ({ ...x, arrow: '←' })),
            ...getChildren(works, w.slug).map((x) => ({ ...x, arrow: '→' })),
        ];
        const specs = w.specs || {};
        const rows = [
            ['TYPE', w.type], ['YEAR', w.year], ['LOCATION', w.location],
            ['EXHIBITED', specs.exhibited], ['TOOLS', specs.tools], ['FOOTPRINT', specs.footprint],
        ].filter(([, v]) => v);
        const ws = (w.pillars || []).map((id) => pillarById.get(id)).filter(Boolean);
        const media = galleryItems(w.images);
        return html`
            <div class="wc-backdrop" @click=${(e) => { if (e.target === e.currentTarget) this.close(); }}>
                <article class="wc-panel hud-frame" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="wc-title">
                    ${media.length ? html`
                        <div class="wc-gallery" @wheel=${this.wheelListener} @scroll=${this.syncRail} @load=${this.loadListener} @loadedmetadata=${this.loadListener}>${media.map((m, i) => this.renderMedia(w, m, i))}</div>
                        ${this.renderRail()}
                    ` : nothing}
                    <div class="wc-content">
                    <header class="wc-head">
                        <h2 id="wc-title">${w.name}</h2>
                        ${DELIVERY[w.delivery] ? html`<span class="wc-badge">${DELIVERY[w.delivery]}</span>` : nothing}
                    </header>
                    ${w.hook ? html`<p class="wc-hook">${w.hook}</p>` : nothing}
                    <div class="wc-body">
                        <div class="wc-concept">
                            ${(w.description || '').split(/\n\s*\n/).filter(Boolean).map((para) => html`<p>${para}</p>`)}
                        </div>
                        <dl class="wc-spec">
                            ${rows.map(([label, value]) => html`<dt>${label}</dt><dd>${value}</dd>`)}
                            ${ws.length ? html`<dt>PILLARS</dt><dd class="wc-pillars">${ws.map((pl) => html`<span>${pillarMark(pl, 14)}${pl.name}</span>`)}</dd>` : nothing}
                            ${lineage.length ? html`<dt>LINEAGE</dt><dd class="wc-lineage">${lineage.map((x) => html`
                                <a href="#${WORKS_PATH}/${x.slug}" @click=${(e) => { e.preventDefault(); this.go(x.slug); }}>${x.arrow} ${(x.name || x.slug).toUpperCase()}</a>
                            `)}</dd>` : nothing}
                        </dl>
                    </div>
                    </div>
                </article>
                <div class="wc-nav wc-card-nav">
                    <button class="wc-arrow" aria-label="Previous work" @click=${() => this.go(getNeighbor(works, w.slug, -1))}>◀</button>
                    ${index >= 0 ? html`<span class="wc-count">${index + 1} / ${treeOrder.length}</span>` : nothing}
                    <button class="wc-arrow" aria-label="Next work" @click=${() => this.go(getNeighbor(works, w.slug, 1))}>▶</button>
                    <button class="x-btn wc-nav-close" aria-label="Close" @click=${() => this.close()}></button>
                </div>
                ${this.lightbox !== null ? this.renderLightbox(w) : nothing}
            </div>
        `;
    }
}

customElements.define('work-card', WorkCard);
