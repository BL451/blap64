export function hubLayout(width, height, mobile) {
    const short = Math.min(width, height);
    if (!mobile) {
        return { r: 0.2 * short, size: 0.1 * short, font: Math.max(0.022 * width, 32) };
    }
    const r = Math.min(0.3 * short, 0.19 * height);
    return { r, size: 0.5 * r, font: 24 };
}

export function labelZone(x, y, textY, lines, font, chars, size, up) {
    const halfW = Math.max(size, 0.4 * chars * font) + 12;
    const textHalfH = 0.5 * lines * font * 1.25;
    const tri = up ? [y - size, y + 0.5 * size] : [y - 0.5 * size, y + size];
    const top = Math.min(tri[0], textY - textHalfH) - 12;
    const bottom = Math.max(tri[1], textY + textHalfH) + 12;
    return { left: x - halfW, right: x + halfW, top, bottom };
}

export const inZone = (z, x, y) => x >= z.left && x <= z.right && y >= z.top && y <= z.bottom;
