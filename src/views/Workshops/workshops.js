import { html } from "lit-html";
import { keyed } from "lit-html/directives/keyed.js";
import { workshopsView } from "./workshops-view.js";
import { speakingView } from "./speaking-view.js";

const go = (path) => () => window.appRouter.navigate(path, { instant: true });

export default (props) => {
    const speaking = !!(props && props.speaking);
    return keyed(speaking, html`
        <div class="ws-page ${speaking ? 'speaking' : ''}">
            <div class="ws-inner">
                <h1 class="ws-title">${speaking ? 'SPEAKING' : 'WORKSHOPS'}</h1>
                <div class="cv-toggle ws-toggle">
                    <button class="cv-toggle-button ${speaking ? '' : 'active'}" @click=${go('/workshops')}>WORKSHOPS</button>
                    <button class="cv-toggle-button ${speaking ? 'active' : ''}" @click=${go('/workshops/speaking')}>SPEAKING</button>
                </div>
                ${speaking ? speakingView() : workshopsView()}
            </div>
        </div>
    `);
};
