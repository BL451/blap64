import { html } from "lit-html";

export default (props) => html`
    <div class="workshops-stub horizontal-center vertical-center">
        <h1 class="text-center">${props && props.speaking ? 'SPEAKING' : 'WORKSHOPS'}</h1>
        <p class="text-center">Coming soon. Upcoming sessions are on the <a href="#/links/learn/workshops">Learn page</a>.</p>
    </div>
`;
