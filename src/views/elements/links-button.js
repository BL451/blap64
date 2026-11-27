import { html } from "lit-html";
import { dotIconSvg, CHAIN_PATTERN } from "./dot-icon.js";

function goToLinks(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (window.appRouter) window.appRouter.navigate('/links');
}

export const createLinksButton = () => html`
    <a class="links-button" href="#/links" aria-label="Links" title="Links" @click=${goToLinks}>
        ${dotIconSvg(CHAIN_PATTERN, 0.9)}
    </a>
`;
