import { html } from "lit";

export default (props) => html`
    <p5-element id="bg" sketch="works" .options=${props || {}}></p5-element>
`;
