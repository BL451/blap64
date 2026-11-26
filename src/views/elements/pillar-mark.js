const metrics = new Map();
let measureCtx = null;

function measureGlyph(glyph, size) {
    const key = `${glyph}|${size}`;
    if (metrics.has(key)) return metrics.get(key);
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = `900 ${size}px BPdotsSquareVF`;
    const m = measureCtx.measureText(glyph);
    const box = {
        left: m.actualBoundingBoxLeft || 0,
        right: m.actualBoundingBoxRight || size * 0.6,
        ascent: m.actualBoundingBoxAscent || size * 0.7,
        descent: m.actualBoundingBoxDescent || 0
    };
    if (document.fonts && document.fonts.check(measureCtx.font)) metrics.set(key, box);
    return box;
}

export function drawPillarMark(p, pillar, x, y, size, alpha = 255) {
    const [r, g, b] = pillar.color;
    p.noStroke();
    p.fill(r, g, b, alpha);
    p.rect(x, y, size, size);
    const glyphSize = Math.round(size * 0.7);
    const box = measureGlyph(pillar.glyph, glyphSize);
    p.textFont('BPdotsSquareVF', { fontVariationSettings: `wght 900` });
    p.textSize(glyphSize);
    p.textAlign(p.LEFT, p.BASELINE);
    p.fill(23, alpha);
    p.text(pillar.glyph, x + size / 2 - (box.right - box.left) / 2, y + size / 2 + (box.ascent - box.descent) / 2);
}
