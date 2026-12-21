import { LitElement, html, nothing } from "lit";
import { widthCheck, getMediaPath, isVideoFile, isDesktopOnly } from "../../utils";
import { findWork, getTreeOrder, getNeighbor, getParents, getChildren, galleryItems } from "./works-graph.js";
import { works, pillars } from "./works-data.js";
import { pillarMark } from "./pillar-mark.js";
import { trapTab } from "../elements/dialog-focus.js";
import { GalleryRail } from "../elements/gallery-rail.js";
import "../elements/media-viewer.js";

const FADE_MS = 300;
const WORKS_PATH = '/interactive/works';
const DELIVERY = { 'site-specific': 'SITE-SPECIFIC', 'portable': 'PORTABLE', 'performance': 'PERFORMANCE' };
const pillarById = new Map(pillars.map((pl) => [pl.id, pl]));
const treeOrder = getTreeOrder(works);

export class WorkCard extends LitElement {
    static properties = {
        slug: { type: String },
    };

    constructor() {
        super();
        this.slug = '';
        this.onKey = this.onKey.bind(this);
        this.rail = new GalleryRail(this, '.wc-gallery');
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
        if (changed.has('slug') && changed.get('slug') !== undefined) this.querySelector('media-viewer')?.dismiss();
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
            trapTab(e, this.querySelector('.wc-backdrop'));
            return;
        }
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'VIDEO' || t.isContentEditable)) return;
        const w = this.work;
        if (!w) return;
        if (e.key === 'Escape') {
            this.close();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            this.go(getNeighbor(works, w.slug, e.key === 'ArrowLeft' ? -1 : 1));
        } else {
            return;
        }
        e.preventDefault();
    }

    updated(changed) {
        this.querySelectorAll('.wc-gallery video').forEach((v) => {
            if (!this.observed.has(v)) {
                this.observed.add(v);
                this.observer.observe(v);
            }
        });
        if (changed.has('slug') && changed.get('slug') !== undefined) {
            const panel = this.querySelector('.wc-panel');
            if (panel) panel.scrollTop = 0;
            const content = this.querySelector('.wc-content');
            if (content) content.scrollTop = 0;
            this.rail.reset();
        }
    }

    renderMedia(w, item, i) {
        const path = getMediaPath(item);
        const open = () => this.querySelector('media-viewer')?.show(0, i);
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

    viewerGroups(w) {
        return [{
            items: galleryItems(w.images).map((item, i) => {
                const src = getMediaPath(item);
                return isVideoFile(src)
                    ? { src, video: true, poster: w.thumbnails && w.thumbnails[item] }
                    : { src, alt: `${w.name} ${i + 1}` };
            }),
        }];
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
                        <div class="wc-gallery" @wheel=${this.rail.wheel} @scroll=${this.rail.sync} @load=${this.rail.load} @loadedmetadata=${this.rail.load}>${media.map((m, i) => this.renderMedia(w, m, i))}</div>
                        ${this.rail.render()}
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
                <media-viewer label=${`${w.name} media`} .groups=${this.viewerGroups(w)}></media-viewer>
            </div>
        `;
    }
}

customElements.define('work-card', WorkCard);
