import { html, nothing } from "lit-html";
import { talks } from "./teaching-data.js";
import { openContactPopup } from "../elements/contact-button.js";
import { talkPhotos } from "./talk-media.js";
import "../elements/photo-strip.js";

const EMAIL = 'null@blap64.com';
const pad = (n) => String(n).padStart(2, '0');

const sectionHead = (title, label) => html`
    <div class="ws-sec-h"><h2>${title}</h2><span>${label}</span></div>
`;

export const speakingView = () => {
    const years = talks.history.map((t) => parseInt(t.year, 10)).filter(Number.isFinite);
    const since = years.length ? ` SINCE ${Math.min(...years)}` : '';
    return {
        intro: html`
            <p class="ws-lead">I speak about building with technologies at their breaking points: how machines perceive us and how we perceive them, running your own small infrastructure instead of renting big tech's, and how the work itself gets made.</p>
        `,
        aside: html`
            <section class="ws-sec ws-side-sec">
                <div class="ws-hire ws-invite">
                    <div>
                        <h3>INVITE ME TO SPEAK</h3>
                        <p>Festivals, conferences, schools and galleries. Send the date, audience and format, and I'll reply within 48 hours.</p>
                    </div>
                    <div class="ws-acts">
                        <button class="ws-btn" @click=${() => openContactPopup()}>INVITE ME TO SPEAK</button>
                        <a class="ws-mail" href="mailto:${EMAIL}?subject=${encodeURIComponent('Speaking invitation')}">${EMAIL}</a>
                    </div>
                </div>
            </section>

            <section class="ws-sec">
                ${sectionHead('FORMATS', 'IN PERSON · ONLINE')}
                <div class="ws-formats">${talks.formats.map((f) => html`<span>${f.toUpperCase()}</span>`)}</div>
            </section>
        `,
        main: html`
            <section class="ws-sec">
                ${sectionHead('TALKS I GIVE', `${talks.topics.length} TOPICS`)}
                <ol class="ws-topics">
                    ${talks.topics.map((t, i) => html`
                        <li><span class="ws-no">T.${pad(i + 1)}</span><div><div class="ws-name">${t.title}</div><p>${t.blurb}</p></div></li>
                    `)}
                </ol>
            </section>

            ${talks.photos && talks.photos.length ? html`
                <section class="ws-sec">
                    ${sectionHead('IN THE ROOM', `${talks.photos.length} PHOTOS`)}
                    <photo-strip .photos=${talks.photos.map((p) => ({ ...p, src: talkPhotos[p.photo] }))}></photo-strip>
                </section>
            ` : nothing}

            ${talks.history.length ? html`
                <section class="ws-sec">
                    ${sectionHead('PAST TALKS & PANELS', `${talks.history.length}${since}`)}
                    <dl class="ws-hist">
                        ${talks.history.map((t) => html`<dt>${t.year}</dt><dd><b>${t.title}</b> <span>· ${t.role} · ${t.place}</span></dd>`)}
                    </dl>
                </section>
            ` : nothing}
        `,
    };
};
