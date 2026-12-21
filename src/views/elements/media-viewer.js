import { LitElement, html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { widthCheck } from "../../utils";
import { focusFirst, trapTab } from "./dialog-focus.js";
import { lockAxis, swipeStep, moveInViewer, viewerCount } from "./swipe.js";

const FADE_MS = 300;
const SLIDE_MS = 250;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export class MediaViewer extends LitElement {
    static properties = {
        groups: { attribute: false },
        label: { type: String },
        at: { state: true },
        closing: { state: true },
    };

    constructor() {
        super();
        this.groups = [];
        this.label = '';
        this.at = null;
        this.closing = false;
        this.drag = null;
        this.swiped = false;
        this.saved = null;
        this.onKey = this.onKey.bind(this);
    }

    createRenderRoot() {
        return this;
    }

    get isOpen() {
        return this.at !== null;
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        clearTimeout(this.closeTimer);
        if (this.isOpen) this.finish(false);
    }

    show(group = 0, item = 0) {
        if (!this.groups[group]?.items[item]) return;
        clearTimeout(this.closeTimer);
        if (!this.isOpen) {
            this.returnFocus = document.activeElement;
            this.setChrome(true);
            window.addEventListener('keydown', this.onKey, true);
        }
        this.closing = false;
        this.at = { group, item };
    }

    close() {
        if (!this.isOpen || this.closing) return;
        this.closing = true;
        this.querySelectorAll('video').forEach((v) => v.pause());
        this.closeTimer = setTimeout(() => this.finish(true), reducedMotion() ? 0 : FADE_MS);
    }

    dismiss() {
        clearTimeout(this.closeTimer);
        if (this.isOpen) this.finish(false);
    }

    finish(restoreFocus) {
        this.closing = false;
        this.at = null;
        this.drag = null;
        this.setChrome(false);
        window.removeEventListener('keydown', this.onKey, true);
        if (restoreFocus && this.returnFocus && this.returnFocus.isConnected) this.returnFocus.focus({ preventScroll: true });
        this.dispatchEvent(new CustomEvent('viewer-close', { bubbles: true, composed: true }));
    }

    setChrome(on) {
        const theme = document.querySelector('meta[name="theme-color"]');
        const els = ['links-container', 'contact-container', 'breadcrumb-container'].map((id) => document.getElementById(id));
        if (on) {
            this.saved = { theme: theme && theme.content, display: els.map((el) => el && el.style.display) };
            els.forEach((el, i) => {
                if (el && (i < 2 || widthCheck(window.innerWidth))) el.style.display = 'none';
            });
            if (theme) theme.content = '#000000';
        } else if (this.saved) {
            els.forEach((el, i) => { if (el && el.style.display === 'none') el.style.display = this.saved.display[i] || ''; });
            if (theme && this.saved.theme && theme.content === '#000000') theme.content = this.saved.theme;
            this.saved = null;
        }
    }

    go(axis, dir) {
        if (!this.isOpen) return;
        this.at = moveInViewer(this.groups, this.at, dir, axis);
    }

    onKey(e) {
        if (!this.isOpen || window.contactPopupOpen) return;
        const overlay = this.querySelector('.mv');
        if (e.key === 'Tab') {
            trapTab(e, overlay);
            e.stopImmediatePropagation();
            return;
        }
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const t = e.target;
        if (t && (t.tagName === 'VIDEO' || t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') && e.key !== 'Escape') return;
        if (e.key === 'Escape') this.close();
        else if (e.key === 'ArrowLeft') this.go('x', -1);
        else if (e.key === 'ArrowRight') this.go('x', 1);
        else if (e.key === 'ArrowUp' && this.groups.length > 1) this.go('y', -1);
        else if (e.key === 'ArrowDown' && this.groups.length > 1) this.go('y', 1);
        else return;
        e.preventDefault();
        e.stopImmediatePropagation();
    }

    count() {
        return this.groups[this.at.group]?.items.length || 0;
    }

    down(e) {
        if (e.pointerType === 'mouse' || e.button !== 0 || this.drag || this.closing) return;
        if (e.target.closest('button')) return;
        this.drag = { x: e.clientX, y: e.clientY, last: e.clientY, lastT: performance.now(), v: 0, id: e.pointerId, axis: null };
        const slide = this.querySelector('.mv-slide');
        if (slide) slide.style.transition = 'none';
    }

    move(e) {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (!d.axis) d.axis = lockAxis(dx, dy, this.count() > 1);
        if (!d.axis) return;
        if (d.axis === 'x') {
            const frame = this.querySelector('.mv-frame');
            if (frame) frame.style.transform = `translate3d(${dx}px, 0, 0)`;
            return;
        }
        const now = performance.now();
        d.v = (e.clientY - d.last) / Math.max(1, now - d.lastT);
        d.last = e.clientY;
        d.lastT = now;
        const slide = this.querySelector('.mv-slide');
        const pull = this.groups.length > 1 ? dy : 0.3 * dy;
        if (slide) slide.style.transform = `translate3d(0, ${pull}px, 0)`;
    }

    up(e, cancelled = false) {
        const d = this.drag;
        if (!d || d.id !== e.pointerId) return;
        this.drag = null;
        if (!d.axis) return;
        this.swiped = true;
        setTimeout(() => { this.swiped = false; }, 400);
        if (d.axis === 'x') {
            const frame = this.querySelector('.mv-frame');
            if (frame) frame.style.transform = '';
            const step = cancelled ? 0 : swipeStep('x', e.clientX - d.x);
            if (step) this.go('x', step);
            return;
        }
        const dy = e.clientY - d.y;
        const slide = this.querySelector('.mv-slide');
        if (!slide) return;
        const step = cancelled || this.groups.length < 2 ? 0 : swipeStep('y', dy, d.v);
        const instant = reducedMotion();
        slide.style.transition = instant ? 'none' : `transform ${SLIDE_MS / 1000}s ease`;
        if (!step) {
            slide.style.transform = 'translate3d(0, 0, 0)';
            return;
        }
        slide.style.transform = `translate3d(0, ${step > 0 ? '-100%' : '100%'}, 0)`;
        setTimeout(() => {
            if (!this.isOpen) return;
            this.go('y', step);
            slide.style.transition = 'none';
            slide.style.transform = 'translate3d(0, 0, 0)';
        }, instant ? 0 : SLIDE_MS);
    }

    onClick(e) {
        if (this.swiped) {
            this.swiped = false;
            return;
        }
        if (e.target.closest('img, video, button, .mv-nav, .mv-caption')) return;
        this.close();
    }

    updated(changed) {
        if (changed.has('at') && this.isOpen) {
            if (changed.get('at') === null) focusFirst(this.querySelector('.mv'), '.mv-close');
            for (const dir of [-1, 1]) {
                for (const axis of ['x', 'y']) {
                    const n = moveInViewer(this.groups, this.at, dir, axis);
                    const item = this.groups[n.group]?.items[n.item];
                    if (item && !item.video) new Image().src = item.src;
                }
            }
        }
    }

    render() {
        if (!this.isOpen) return nothing;
        const item = this.groups[this.at.group]?.items[this.at.item];
        if (!item) return nothing;
        const count = viewerCount(this.groups, this.at);
        const name = count ? `${this.label} ${count.index + 1} of ${count.total}` : this.label;
        return html`
            <div class="wd-lightbox mv ${this.closing ? 'closing' : ''}" role="dialog" aria-modal="true" aria-label=${name}
                @pointerdown=${(e) => this.down(e)}
                @pointermove=${(e) => this.move(e)}
                @pointerup=${(e) => this.up(e)}
                @pointercancel=${(e) => this.up(e, true)}
                @click=${(e) => this.onClick(e)}>
                <div class="mv-slide">
                    <div class="mv-frame">
                        ${keyed(item.src, item.video
                            ? html`<video controls autoplay playsinline poster=${item.poster || nothing} src=${item.src}></video>`
                            : html`<img src=${item.src} alt=${item.alt || ''} draggable="false">`)}
                    </div>
                    ${item.caption ? html`<span class="mv-caption">${item.caption}</span>` : nothing}
                </div>
                ${count ? html`
                    <div class="wc-nav mv-nav">
                        <button class="wc-arrow" aria-label="Previous" @click=${() => this.go('x', -1)}>◀</button>
                        <span class="wc-count">${count.index + 1} / ${count.total}</span>
                        <button class="wc-arrow" aria-label="Next" @click=${() => this.go('x', 1)}>▶</button>
                    </div>
                ` : nothing}
                <button class="x-btn wd-close mv-close" aria-label="Close" @click=${() => this.close()}></button>
            </div>
        `;
    }
}

customElements.define('media-viewer', MediaViewer);
