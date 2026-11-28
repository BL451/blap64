import { html } from "lit";

const rgb = (c) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;

export const pillarMark = (pl, size) => html`
    <span class="pm" style="--pm:${rgb(pl.color)}; --pm-size:${size}px" title=${pl.name} aria-hidden="true">${pl.glyph}</span>
`;
