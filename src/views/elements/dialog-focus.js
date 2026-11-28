const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

const visible = (el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed';

export function focusFirst(container, preferred) {
    if (!container) return;
    const target = (preferred && [...container.querySelectorAll(preferred)].find(visible))
        || [...container.querySelectorAll(FOCUSABLE)].find(visible);
    if (target) target.focus({ preventScroll: true });
}

export function trapTab(e, container) {
    if (e.key !== 'Tab' || !container) return false;
    const items = [...container.querySelectorAll(FOCUSABLE)].filter(visible);
    if (!items.length) return false;
    const first = items[0];
    const last = items[items.length - 1];
    const inside = container.contains(document.activeElement);
    if (e.shiftKey && (document.activeElement === first || !inside)) {
        last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        first.focus();
    } else {
        return false;
    }
    e.preventDefault();
    return true;
}
