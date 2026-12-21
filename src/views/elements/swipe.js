export const AXIS_SLOP = 10;
export const X_DISTANCE = 50;
export const Y_DISTANCE = 80;
export const Y_VELOCITY = 0.5;

export function lockAxis(dx, dy, canX) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) <= AXIS_SLOP) return null;
    return Math.abs(dx) > Math.abs(dy) && canX ? 'x' : 'y';
}

export function swipeStep(axis, distance, velocity = 0) {
    if (axis === 'x') return Math.abs(distance) > X_DISTANCE ? (distance < 0 ? 1 : -1) : 0;
    if (axis === 'y') return Math.abs(distance) > Y_DISTANCE || Math.abs(velocity) > Y_VELOCITY ? (distance < 0 ? 1 : -1) : 0;
    return 0;
}

export function wrap(i, n) {
    return ((i % n) + n) % n;
}

export function moveInViewer(groups, at, dir, axis) {
    const n = groups.length;
    const count = groups[at.group]?.items.length || 0;
    if (axis === 'x' && count > 1) return { group: at.group, item: wrap(at.item + dir, count) };
    if (axis === 'x' && n > 1) return { group: wrap(at.group + dir, n), item: 0 };
    if (axis === 'y' && n > 1) return { group: wrap(at.group + dir, n), item: 0 };
    return at;
}

export function viewerCount(groups, at) {
    const count = groups[at.group]?.items.length || 0;
    if (count > 1) return { index: at.item, total: count };
    if (groups.length > 1) return { index: at.group, total: groups.length };
    return null;
}
