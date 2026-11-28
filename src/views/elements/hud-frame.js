export const HUD = {
    desktop: { inset: 40, corner: 30, marks: 5, plus: 4, sides: true },
    mobile: { inset: 10, corner: 20, marks: 0, plus: 3, sides: false },
    alpha: 0.4,
    title: {
        desktop: { top: 20, size: 28, overhang: 20, gap: 8 },
        mobile: { top: 5, size: 18, overhang: 20, gap: 6 },
        alpha: 0.8,
        lineAlpha: 0.47,
    },
    status: { size: 11, line: 13, alpha: 0.24 },
};

export function hudFrameLines(w, h, mobile, { titleWidth = 0 } = {}) {
    const S = mobile ? HUD.mobile : HUD.desktop;
    const m = S.inset;
    const c = S.corner;
    const a = S.plus;
    const lines = [];
    [[m, m, 1, 1], [w - m, m, -1, 1], [w - m, h - m, -1, -1], [m, h - m, 1, -1]].forEach(([x, y, xd, yd]) => {
        lines.push([x, y, x + xd * c, y], [x, y, x, y + yd * c]);
    });
    const plus = (x, y) => lines.push([x - a, y, x + a, y], [x, y - a, x, y + a]);
    for (let i = 1; i < S.marks; i++) {
        const x = m + c + ((w - 2 * m - 2 * c) * i) / S.marks;
        if (Math.abs(x - w / 2) > titleWidth / 2 + 10) plus(x, m);
        plus(x, h - m);
        if (!S.sides) continue;
        const y = m + c + ((h - 2 * m - 2 * c) * i) / S.marks;
        plus(m, y);
        plus(w - m, y);
    }
    return lines;
}

export function drawHudFrame(p, mobile, opts) {
    p.push();
    p.stroke(255, 255 * HUD.alpha);
    p.strokeWeight(1);
    p.strokeCap(p.SQUARE);
    p.noFill();
    for (const [x1, y1, x2, y2] of hudFrameLines(p.width, p.height, mobile, opts)) p.line(x1, y1, x2, y2);
    p.pop();
}

export function hudTitleWidth(p, text, mobile) {
    const T = mobile ? HUD.title.mobile : HUD.title.desktop;
    p.push();
    p.textFont('BPdotsSquareVF', { fontVariationSettings: `wght 900` });
    p.textSize(T.size);
    const w = p.textWidth(text) + 2 * T.overhang;
    p.pop();
    return w;
}

export function drawHudTitle(p, text, mobile) {
    const T = mobile ? HUD.title.mobile : HUD.title.desktop;
    p.push();
    p.fill(255, 255 * HUD.title.alpha);
    p.noStroke();
    p.textAlign(p.CENTER, p.TOP);
    p.textFont('BPdotsSquareVF', { fontVariationSettings: `wght 900` });
    p.textSize(T.size);
    p.text(text, p.width / 2, T.top);
    const half = p.textWidth(text) / 2 + T.overhang;
    const y = T.top + T.size + T.gap;
    p.stroke(255, 255 * HUD.title.lineAlpha);
    p.strokeWeight(1);
    p.line(p.width / 2 - half, y, p.width / 2 + half, y);
    p.pop();
}

export function drawHudStatus(p, lines) {
    const S = HUD.status;
    const x = HUD.desktop.inset + HUD.desktop.corner / 2;
    p.push();
    p.fill(255, 255 * S.alpha);
    p.noStroke();
    p.textAlign(p.LEFT, p.TOP);
    p.textFont('BPdotsSquareVF', { fontVariationSettings: `wght 900` });
    p.textSize(S.size);
    lines.forEach((t, i) => p.text(t, x, HUD.desktop.inset + S.line * (i + 1)));
    p.pop();
}
