import { svg } from "lit";

export const CHAIN_PATTERN = [
    ".........",
    ".XXX.XXX.",
    "X...X...X",
    "X..X.X..X",
    "X...X...X",
    ".XXX.XXX.",
    ".........",
];

export function dotCells(pattern) {
    const cells = [];
    pattern.forEach((row, y) => {
        [...row].forEach((ch, x) => {
            if (ch === "X") cells.push({ x, y });
        });
    });
    return cells;
}

export function dotIconSvg(pattern, dot = 0.75) {
    const cols = Math.max(...pattern.map((r) => r.length));
    const rows = pattern.length;
    return svg`<svg class="dot-icon" viewBox="0 0 ${cols} ${rows}" fill="currentColor" aria-hidden="true">${dotCells(pattern).map(
        (c) => svg`<rect x=${c.x} y=${c.y} width=${dot} height=${dot}></rect>`
    )}</svg>`;
}
