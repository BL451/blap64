export const MAX_SPIN = 0.007;

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function turnToward(current, target, dt) {
    if (current === null || current === undefined) return target;
    const step = MAX_SPIN * dt;
    const diff = wrap(target - current);
    return wrap(current + Math.max(-step, Math.min(step, diff)));
}
