import { LitElement, html, nothing } from "lit";
import { widthCheck } from "../../utils";
import { topics, workshops } from "./teaching-data.js";
import { workshopNeighbors, pastLine } from "./teaching.js";
import { photos } from "./workshop-media.js";
import { trapTab } from "../elements/dialog-focus.js";
import { GalleryRail } from "../elements/gallery-rail.js";

const EMAIL = 'null@blap64.com';
const FADE_MS = 300;
const shotsOf = (images = []) => images.map((img) => ({ ...img, src: img.photo ? photos[img.photo] : undefined })).filter((img) => img.src);
const rgb = (c) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;

const levelDots = (level) => html`
    <span class="ws-level" title="Level ${level} of 3">${'●'.repeat(level)}<s>${'●'.repeat(3 - level)}</s></span>
`;

const list = (items) => html`<ul class="wd-list">${items.map((i) => html`<li>${i}</li>`)}</ul>`;

export class WorkshopDetail extends LitElement {
    static properties = {
        slug: { type: String },
        lightbox: { state: true },
    };

    constructor() {
        super();
        this.slug = '';
        this.lightbox = null;
        this.onKey = this.onKey.bind(this);
        this.rail = new GalleryRail(this, '.wd-gallery');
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
        this.setOverlay(false);
        if (this.returnFocus && this.returnFocus.isConnected) this.returnFocus.focus({ preventScroll: true });
    }

    firstUpdated() {
        const panel = this.querySelector('.wd-panel');
        if (panel) panel.focus({ preventScroll: true });
    }

    willUpdate(changed) {
        if (changed.has('slug') && changed.get('slug') !== undefined) this.lightbox = null;
    }

    get workshop() {
        return workshops.find((w) => w.slug === this.slug);
    }

    setOverlay(on) {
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
        window.appRouter.navigate(`/workshops/${slug}`, { instant: true, replace: true });
    }

    close() {
        if (this.closing) return;
        this.closing = true;
        const backdrop = this.querySelector('.wd-backdrop');
        if (backdrop) backdrop.classList.add('closing');
        this.closeTimer = setTimeout(() => {
            this.closing = false;
            window.appRouter.navigate('/workshops', { instant: true });
        }, FADE_MS);
    }

    onKey(e) {
        if (this.closing || window.contactPopupOpen) return;
        if (e.key === 'Tab') {
            trapTab(e, this.querySelector(this.lightbox !== null ? '.wd-lightbox' : '.wd-backdrop'));
            return;
        }
        const w = this.workshop;
        if (!w) return;
        if (e.key === 'Escape') {
            if (this.lightbox !== null) this.lightbox = null;
            else this.close();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            const delta = e.key === 'ArrowLeft' ? -1 : 1;
            if (this.lightbox !== null) {
                const shots = shotsOf(w.images);
                this.lightbox = (this.lightbox + delta + shots.length) % shots.length;
            } else {
                const [prev, next] = workshopNeighbors(workshops, w.slug);
                this.go((delta < 0 ? prev : next).slug);
            }
        } else {
            return;
        }
        e.preventDefault();
    }

    updated(changed) {
        if (changed.has('slug') && changed.get('slug') !== undefined) {
            const panel = this.querySelector('.wd-backdrop');
            if (panel) panel.scrollTop = 0;
            this.rail.reset();
        }
    }

    render() {
        const w = this.workshop;
        if (!w) return nothing;
        const t = topics.find((x) => x.id === w.topic);
        const [prev, next] = workshopNeighbors(workshops, w.slug);
        const subject = encodeURIComponent(`Workshop enquiry: ${w.title}`);
        const shots = shotsOf(w.images);
        return html`
            <div class="wd-backdrop" @click=${(e) => { if (e.target === e.currentTarget) this.close(); }}>
                <article class="wd-panel hud-frame" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="wd-title">
                    <header class="wd-head">
                        <div class="wd-meta">
                            <span class="ws-topic"><i style="background:${rgb(t.color)}"></i>${t.label.toUpperCase()}</span>
                            ${levelDots(w.level)}
                        </div>
                        <h2 id="wd-title" class="wd-title">${w.title}</h2>
                        <p class="wd-lead">${w.oneLiner}</p>
                        <nav class="wd-nav">
                            <button class="wd-step" @click=${() => this.go(prev.slug)}><b>←</b><span>${prev.title}</span></button>
                            <button class="wd-step wd-step-next" @click=${() => this.go(next.slug)}><span>${next.title}</span><b>→</b></button>
                        </nav>
                        <button class="x-btn wd-close" aria-label="Close" @click=${() => this.close()}></button>
                    </header>

                    ${shots.length ? html`
                        <div class="wd-gallery" @wheel=${this.rail.wheel} @scroll=${this.rail.sync} @load=${this.rail.load}>
                            ${shots.map((img, i) => html`<button class="wd-shot" @click=${() => { this.lightbox = i; }}>
                                <img src=${img.src} alt=${img.alt || img.caption || ''} loading="lazy">
                                ${img.caption ? html`<span>${img.caption}</span>` : nothing}
                            </button>`)}
                        </div>
                        ${this.rail.render()}
                    ` : nothing}

                    <div class="wd-body">
                        <div class="wd-main">
                            ${(w.description || []).map((para) => html`<p>${para}</p>`)}
                            ${w.credit ? html`<p class="wd-credit">${w.credit}</p>` : nothing}
                            ${w.outcomes && w.outcomes.length ? html`
                                <h3>WHAT YOU'LL LEAVE WITH</h3>
                                ${list(w.outcomes)}
                            ` : nothing}
                            ${w.outline && w.outline.length ? html`
                                <h3>OUTLINE</h3>
                                <ol class="wd-outline">
                                    ${w.outline.map((o) => html`<li><b>${o.title}</b><span>${o.detail}</span></li>`)}
                                </ol>
                            ` : nothing}
                        </div>
                        <aside class="wd-spec">
                            ${w.formats && w.formats.length ? html`
                                <h3>FORMATS</h3>
                                <dl class="wd-formats">
                                    ${w.formats.map((f) => html`<div><dt>${f.label}${f.length ? html` <em>${f.length}</em>` : nothing}</dt>${f.note ? html`<dd>${f.note}</dd>` : nothing}</div>`)}
                                </dl>
                            ` : nothing}
                            <dl class="wd-facts">
                                <div><dt>LEVEL</dt><dd>${levelDots(w.level)}</dd></div>
                                <div><dt>GROUP</dt><dd>${w.groupSize} people</dd></div>
                                ${w.audience ? html`<div><dt>FOR</dt><dd>${w.audience}</dd></div>` : nothing}
                                ${w.prerequisites ? html`<div><dt>BEFORE YOU COME</dt><dd>${w.prerequisites}</dd></div>` : nothing}
                            </dl>
                            ${w.bring && w.bring.length ? html`<h3>PARTICIPANTS BRING</h3>${list(w.bring)}` : nothing}
                            ${w.hostProvides && w.hostProvides.length ? html`<h3>HOST PROVIDES</h3>${list(w.hostProvides)}` : nothing}
                            ${w.pastSessions && w.pastSessions.length ? html`<h3>PAST SESSIONS</h3>${list(w.pastSessions.map(pastLine))}` : nothing}
                        </aside>
                    </div>

                    <footer class="wd-cta">
                        <a class="ws-btn" href="mailto:${EMAIL}?subject=${subject}">INQUIRE ABOUT THIS WORKSHOP</a>
                        <a class="ws-btn wd-ghost" href="https://zcal.co/blap64" target="_blank" rel="noopener">BOOK A CALL ↗</a>
                    </footer>
                </article>

                ${this.lightbox !== null && shots[this.lightbox] ? html`
                    <div class="wd-lightbox" @click=${(e) => { if (e.target === e.currentTarget) this.lightbox = null; }}>
                        <img src=${shots[this.lightbox].src} alt=${shots[this.lightbox].alt || ''}>
                        ${shots[this.lightbox].caption ? html`<span>${shots[this.lightbox].caption}</span>` : nothing}
                        <button class="x-btn wd-close" aria-label="Close photo" @click=${() => { this.lightbox = null; }}></button>
                    </div>
                ` : nothing}
            </div>
        `;
    }
}

customElements.define('workshop-detail', WorkshopDetail);
