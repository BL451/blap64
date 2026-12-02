import { html, nothing } from "lit";

export class GalleryRail {
    constructor(host, selector) {
        this.host = host;
        this.selector = selector;
        this.state = null;
        this.sync = this.sync.bind(this);
        this.wheel = { handleEvent: (e) => this.onWheel(e), passive: false };
        this.load = { handleEvent: this.sync, capture: true };
        this.resizer = new ResizeObserver(this.sync);
        host.addController(this);
    }

    get el() {
        return this.host.querySelector(this.selector);
    }

    hostUpdated() {
        const g = this.el;
        if (g !== this.observed) {
            if (this.observed) this.resizer.unobserve(this.observed);
            if (g) this.resizer.observe(g);
            this.observed = g;
        }
        this.sync();
    }

    hostDisconnected() {
        this.resizer.disconnect();
        this.observed = null;
    }

    reset() {
        const g = this.el;
        if (g) g.scrollLeft = 0;
    }

    sync() {
        const g = this.el;
        const max = g ? g.scrollWidth - g.clientWidth : 0;
        const next = max > 1 ? { size: g.clientWidth / g.scrollWidth, pos: Math.min(1, Math.max(0, g.scrollLeft / max)) } : null;
        const cur = this.state;
        if (!next && !cur) return;
        if (next && cur && Math.abs(next.size - cur.size) < 0.001 && Math.abs(next.pos - cur.pos) < 0.001) return;
        this.state = next;
        this.host.requestUpdate();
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
        const g = this.el;
        if (!g) return;
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        g.scrollBy({ left: dir * g.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' });
    }

    onTrackDown(e) {
        const g = this.el;
        const track = e.currentTarget;
        if (!g || !this.state) return;
        e.preventDefault();
        const rect = track.getBoundingClientRect();
        const thumbW = rect.width * this.state.size;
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

    render() {
        const r = this.state;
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
}
