import { html } from "lit-html";
import { keyed } from "lit-html/directives/keyed.js";
import { workshopsView } from "./workshops-view.js";
import { speakingView } from "./speaking-view.js";
import "./workshop-detail.js";

const go = (path) => () => window.appRouter.navigate(path, { instant: true });

export default (props) => {
    const speaking = !!(props && props.speaking);
    const view = speaking ? speakingView() : workshopsView();
    return keyed(speaking, html`
        <div class="ws-page ${speaking ? 'speaking' : ''}">
            <div class="ws-inner">
                <div class="ws-side">
                    <div class="ws-intro">
                        <h1 class="ws-title">${speaking ? 'SPEAKING' : 'WORKSHOPS'}</h1>
                        <div class="cv-toggle ws-toggle">
                            <button class="cv-toggle-button ${speaking ? '' : 'active'}" @click=${go('/workshops')}>WORKSHOPS</button>
                            <button class="cv-toggle-button ${speaking ? 'active' : ''}" @click=${go('/workshops/speaking')}>SPEAKING</button>
                        </div>
                        ${view.intro}
                    </div>
                    <div class="ws-aside">${view.aside}</div>
                </div>
                <div class="ws-main">${view.main}</div>
            </div>
            ${!speaking && props && props.workshop ? html`<workshop-detail .slug=${props.workshop}></workshop-detail>` : ''}
        </div>
    `);
};
