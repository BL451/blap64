export const TAP_SLOP = 10;

export function createTap(slop = TAP_SLOP) {
    let start = null;
    let moved = false;
    return {
        down(x, y, target) {
            start = { x, y, target };
            moved = false;
        },
        move(x, y) {
            if (start && Math.hypot(x - start.x, y - start.y) > slop) moved = true;
        },
        up(x, y, targetAt) {
            if (!start) return null;
            this.move(x, y);
            const { target } = start;
            start = null;
            if (moved || target === null || target === undefined) return null;
            return targetAt(x, y) === target ? target : null;
        },
        cancel() {
            start = null;
        },
        pressed() {
            return start && !moved ? start.target : null;
        },
    };
}

export function blockTouchScroll(el) {
    if (!el) return () => {};
    const stop = (e) => { if (e.cancelable) e.preventDefault(); };
    el.addEventListener('touchmove', stop, { passive: false });
    return () => el.removeEventListener('touchmove', stop);
}
