import { LitElement, html, nothing } from "lit";
import { GalleryRail } from "./gallery-rail.js";
import { focusFirst, trapTab } from "./dialog-focus.js";

export class PhotoStrip extends LitElement {
    static properties = {
        photos: { attribute: false },
        open: { state: true },
    };

    constructor() {
        super();
        this.photos = [];
        this.open = null;
        this.rail = new GalleryRail(this, '.ps-strip');
        this.onKey = this.onKey.bind(this);
    }

    createRenderRoot() {
        return this;
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.close();
    }

    show(i) {
        if (this.open === null) {
            this.returnFocus = document.activeElement;
            this.setOverlay(true);
            window.addEventListener('keydown', this.onKey);
        }
        this.open = i;
    }

    close() {
        if (this.open === null) return;
        this.open = null;
        this.setOverlay(false);
        window.removeEventListener('keydown', this.onKey);
        if (this.returnFocus && this.returnFocus.isConnected) this.returnFocus.focus({ preventScroll: true });
    }

    setOverlay(on) {
        for (const id of ['links-container', 'contact-container']) {
            const el = document.getElementById(id);
            if (el) el.style.display = on ? 'none' : 'block';
        }
        const theme = document.querySelector('meta[name="theme-color"]');
        if (theme) theme.content = on ? '#000000' : '#171717';
    }

    onKey(e) {
        if (this.open === null || window.contactPopupOpen) return;
        if (e.key === 'Tab') {
            trapTab(e, this.querySelector('.wd-lightbox'));
            return;
        }
        const n = this.photos.length;
        if (e.key === 'Escape') this.close();
        else if (e.key === 'ArrowLeft') this.open = (this.open - 1 + n) % n;
        else if (e.key === 'ArrowRight') this.open = (this.open + 1) % n;
        else return;
        e.preventDefault();
    }

    updated(changed) {
        if (changed.has('open') && this.open !== null && changed.get('open') === null) {
            focusFirst(this.querySelector('.wd-lightbox'), '.wd-close');
        }
    }

    render() {
        const photos = (this.photos || []).filter((p) => p.src);
        if (!photos.length) return nothing;
        const cur = this.open !== null ? photos[this.open] : null;
        return html`
            <div class="wd-gallery ps-strip" @wheel=${this.rail.wheel} @scroll=${this.rail.sync} @load=${this.rail.load}>
                ${photos.map((p, i) => html`<button class="wd-shot" @click=${() => this.show(i)}>
                    <img src=${p.src} alt=${p.alt || p.caption || ''} loading="lazy">
                    ${p.caption ? html`<span>${p.caption}</span>` : nothing}
                </button>`)}
            </div>
            ${this.rail.render()}
            ${cur ? html`
                <div class="wd-lightbox" role="dialog" aria-modal="true" aria-label=${cur.caption || 'Photo'} @click=${(e) => { if (e.target === e.currentTarget) this.close(); }}>
                    <img src=${cur.src} alt=${cur.alt || ''}>
                    ${cur.caption ? html`<span>${cur.caption}</span>` : nothing}
                    <button class="x-btn wd-close" aria-label="Close photo" @click=${() => this.close()}></button>
                </div>
            ` : nothing}
        `;
    }
}

customElements.define('photo-strip', PhotoStrip);
