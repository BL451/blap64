export const BUTTON_SCALE = [0.26, 0.3, 0.3, 0.2];

export function homeMode(w, h) {
    if (h <= 500 && w > h) return 'compact';
    return w <= 768 ? 'mobile' : 'desktop';
}

function fontSizes(mode, touch) {
    if (mode === 'compact') return { small: 13, medium: 18, large: 28 };
    return mode === 'mobile' && touch ? { small: 13, medium: 20, large: 48 } : { small: 24, medium: 32, large: 64 };
}

function grid(cx, cy, spacing) {
    const o = spacing / 2;
    return [
        { x: cx - o, y: cy - o },
        { x: cx + o, y: cy - o },
        { x: cx - o, y: cy + o },
        { x: cx + o, y: cy + o },
    ];
}

function curve(w, h, n) {
    const [sx, sy, cx, cy, ex, ey] = [0.15 * w, 0.75 * h, 0.6 * w, 0.65 * h, 0.85 * w, 0.2 * h];
    return Array.from({ length: n }, (_, i) => {
        const t = n > 1 ? i / (n - 1) : 0;
        const u = 1 - t;
        return { x: u * u * sx + 2 * u * t * cx + t * t * ex, y: u * u * sy + 2 * u * t * cy + t * t * ey };
    });
}

export function homeLayout(fullW, h, touch = false, insets = {}) {
    const left = insets.left || 0;
    const right = insets.right || 0;
    const layout = baseLayout(fullW - left - right, h, touch, homeMode(fullW, h));
    const shift = (pt) => ({ ...pt, x: pt.x + left });
    return { ...layout, buttons: layout.buttons.map(shift), orbit: shift(layout.orbit), intro: layout.intro.map(shift) };
}

function baseLayout(w, h, touch, mode) {
    const short = Math.min(w, h);
    const fonts = fontSizes(mode, touch);
    const buttonFont = mode === 'desktop' ? Math.min(Math.max(0.022 * w, 32), 48) : 14;

    let buttons, unit, orbit, intro;
    if (mode === 'compact') {
        const spacing = Math.min(0.4 * h, 0.22 * w);
        const center = { x: 0.73 * w, y: 0.46 * h };
        unit = spacing / 0.45;
        buttons = grid(center.x, center.y, spacing);
        orbit = { ...center, r: 0.31 * unit };
        const x0 = 0.025 * w;
        const x1 = 0.05 * w;
        const y1 = x0 + 2.6 * fonts.large;
        const y2 = y1 + 1.6 * fonts.small;
        intro = [
            { x: x0, y: x0, width: 0.55 * w - x0 },
            { x: x1, y: y1, width: 0.55 * w - x1 },
            { x: x1, y: y2, width: 0.55 * w - x1 },
            { x: x1, y: y2 + 4.0 * fonts.medium, width: 0.55 * w - x1 },
        ];
    } else {
        const mobile = mode === 'mobile';
        unit = short;
        buttons = mobile ? grid(0.5 * w, 0.7 * h, 0.45 * w) : curve(w, h, BUTTON_SCALE.length);
        orbit = { x: 0.5 * w, y: 0.7 * h, r: 0.31 * short };
        const [p0, p1] = mobile ? [0.025, 0.05] : [0.04, 0.15];
        intro = [
            { x: p0 * w, y: p0 * w, width: 0.8 * w },
            { x: p1 * w, y: 0.18 * h, width: w / 2 },
            { x: p1 * w, y: 0.22 * h, width: w },
            { x: p1 * w, y: 0.22 * h + (mobile ? 4.0 : 3.8) * fonts.medium, width: w },
        ];
    }

    return {
        mode,
        mobile: mode !== 'desktop',
        fonts,
        buttonFont,
        buttons: buttons.map((b, i) => ({ ...b, size: BUTTON_SCALE[i] * unit })),
        orbit,
        intro,
    };
}
