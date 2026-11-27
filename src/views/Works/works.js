import { html } from "lit";
import "./works-tree.js";

export default (props) => html`
    <works-tree .project=${(props && props.project) || ''}></works-tree>
`;
