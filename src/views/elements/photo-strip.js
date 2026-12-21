import { LitElement, html, nothing } from "lit";
import { GalleryRail } from "./gallery-rail.js";
import "./media-viewer.js";

export class PhotoStrip extends LitElement {
    static properties = {
        photos: { attribute: false },
        label: { type: String },
    };

    constructor() {
        super();
        this.photos = [];
        this.label = 'Photo';
        this.rail = new GalleryRail(this, '.ps-strip');
    }

    createRenderRoot() {
        return this;
    }

    show(i) {
        const viewer = this.querySelector('media-viewer');
        if (viewer) viewer.show(0, i);
    }

    render() {
        const photos = (this.photos || []).filter((p) => p.src);
        if (!photos.length) return nothing;
        const groups = [{ items: photos.map((p) => ({ src: p.src, alt: p.alt || '', caption: p.caption })) }];
        return html`
            <div class="wd-gallery ps-strip" @wheel=${this.rail.wheel} @scroll=${this.rail.sync} @load=${this.rail.load}>
                ${photos.map((p, i) => html`<button class="wd-shot" @click=${() => this.show(i)}>
                    <img src=${p.src} alt=${p.alt || p.caption || ''} loading="lazy">
                    ${p.caption ? html`<span>${p.caption}</span>` : nothing}
                </button>`)}
            </div>
            ${this.rail.render()}
            <media-viewer .groups=${groups} label=${this.label}></media-viewer>
        `;
    }
}

customElements.define('photo-strip', PhotoStrip);
