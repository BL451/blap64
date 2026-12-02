import { html, nothing } from "lit-html";
import { topics, workshops, sessions, history } from "./teaching-data.js";
import { todayISO, upcomingSessions, topicsInUse, sessionDateParts, pastSummary } from "./teaching.js";
import { links } from "../Links/link-data.js";

const EMAIL = 'null@blap64.com';
const rgb = (c) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
const findLink = (id, items = links) => {
    for (const l of items) {
        if (l.id === id) return l;
        if (l.links) {
            const found = findLink(id, l.links);
            if (found) return found;
        }
    }
    return null;
};

const openWorkshop = (slug) => window.appRouter.navigate(`/workshops/${slug}`, { instant: true });

const sectionHead = (title, label) => html`
    <div class="ws-sec-h"><h2>${title}</h2><span>${label}</span></div>
`;

const levelDots = (level) => html`
    <span class="ws-level" title="Level ${level} of 3">${'●'.repeat(level)}<s>${'●'.repeat(3 - level)}</s></span>
`;

function filterCatalogue(e) {
    const button = e.currentTarget;
    const id = button.dataset.topic;
    const section = button.closest('.ws-catalogue');
    section.querySelectorAll('.ws-chip').forEach((b) => b.classList.toggle('on', b === button));
    section.querySelectorAll('.ws-card').forEach((c) => c.classList.toggle('off', id !== 'all' && c.dataset.topic !== id));
}

const sessionRow = (s) => {
    const w = workshops.find((x) => x.slug === s.workshop);
    const { year, month, day } = sessionDateParts(s.date);
    const meta = [s.online ? 'Online' : s.venue, s.time, s.price, s.seats].filter(Boolean).join(' · ');
    return html`
        <div class="ws-session">
            <div class="ws-date"><b>${day}</b><span>${month} ${year}</span></div>
            <div class="ws-session-info">
                <div class="ws-name">${w ? w.title : s.workshop}</div>
                <div class="ws-meta">${meta}${w ? html` · Level ${levelDots(w.level)}` : ''}</div>
            </div>
            <a class="ws-btn" href=${s.register} target="_blank" rel="noopener">REGISTER ↗</a>
        </div>
    `;
};

const card = (w) => {
    const t = topics.find((x) => x.id === w.topic);
    const subject = encodeURIComponent(`Workshop enquiry: ${w.title}`);
    return html`
        <div class="ws-card" data-topic=${w.topic} role="link" tabindex="0" aria-label="${w.title}: more details"
            @click=${(e) => { if (!e.target.closest('a')) openWorkshop(w.slug); }}
            @keydown=${(e) => { if (e.key === 'Enter' && !e.target.closest('a')) openWorkshop(w.slug); }}>
            <div class="ws-card-top">
                <span class="ws-topic"><i style="background:${rgb(t.color)}"></i>${t.label.toUpperCase()}</span>
                ${levelDots(w.level)}
            </div>
            <div class="ws-name">${w.title}</div>
            <p>${w.oneLiner}</p>
            <dl class="ws-spec">
                <div><dt>LENGTH</dt><dd>${w.length}</dd></div>
                <div><dt>FORMAT</dt><dd>${w.format}</dd></div>
                <div><dt>GROUP</dt><dd>${w.groupSize} people</dd></div>
            </dl>
            ${w.pastSessions && w.pastSessions.length ? html`<div class="ws-past">${pastSummary(w.pastSessions)}</div>` : nothing}
            <a class="ws-ask" href="mailto:${EMAIL}?subject=${subject}">INQUIRE →</a>
        </div>
    `;
};

export const workshopsView = () => {
    const upcoming = upcomingSessions(sessions, todayISO());
    const resources = ['tube', 'patreon', 'discord'].map((id) => findLink(id)).filter(Boolean);
    return {
        intro: html`
        <p class="ws-lead">I teach artists, technologists and the curious to build realtime systems with TouchDesigner, sensors, computer vision, networks and AI. Sessions are hands-on and playful, because moving your body through a system is the fastest way to understand it.</p>
        `,
        aside: html`
        <section class="ws-sec ws-side-sec">
            <div class="ws-hire">
                <div>
                    <h3>NEED SOMETHING ELSE?</h3>
                    <p>Custom curricula, intensives for schools and studios, and 1:1 mentorship. Toronto-based, happy to travel or teach online.</p>
                </div>
                <div class="ws-acts">
                    <a class="ws-btn" href="https://zcal.co/blap64" target="_blank" rel="noopener">BOOK A CALL ↗</a>
                    <a class="ws-mail" href="mailto:${EMAIL}?subject=${encodeURIComponent('Workshop enquiry')}">${EMAIL}</a>
                </div>
            </div>
        </section>

        <section class="ws-sec">
            ${sectionHead('LEARN ON YOUR OWN', 'FREE & MEMBER RESOURCES')}
            <div class="ws-res">
                ${resources.map((r) => html`<a href=${r.url} target="_blank" rel="noopener">${r.title}<span>${r.description}</span></a>`)}
            </div>
        </section>
        `,
        main: html`
        <section class="ws-sec">
            ${sectionHead('NEXT SESSIONS', 'SELF-HOSTED · OPEN TO ANYONE')}
            ${upcoming.length
                ? upcoming.map(sessionRow)
                : html`<p class="ws-empty">No public sessions scheduled right now. <a href="https://blap64.com/newsletter/">Join the newsletter</a> to hear about the next one.</p>`}
        </section>

        <section class="ws-sec ws-catalogue">
            ${sectionHead('BRING A WORKSHOP TO YOUR SPACE', `${workshops.length} WORKSHOPS · CUSTOM ON REQUEST`)}
            <div class="ws-formats"><span>WORKSHOPS 2–4 H</span><span>MULTI-SESSION COURSES</span><span>1:1 MENTORSHIP</span></div>
            <div class="ws-chips">
                <button class="ws-chip on" data-topic="all" @click=${filterCatalogue}>ALL</button>
                ${topicsInUse(topics, workshops).map((t) => html`
                    <button class="ws-chip" data-topic=${t.id} @click=${filterCatalogue}><i style="background:${rgb(t.color)}"></i>${t.label.toUpperCase()}</button>
                `)}
            </div>
            <div class="ws-grid">${workshops.map(card)}</div>
        </section>

        <section class="ws-sec">
            ${sectionHead("WHERE I'VE TAUGHT", 'SINCE 2014')}
            <div class="ws-where">
                <div><b>Toronto</b>INTERACCESS · OCAD U · NEW STADIUM</div>
                <div><b>Hsinchu</b>TAIWAN</div>
                <div><b>Online</b>WORLDWIDE</div>
            </div>
            <dl class="ws-hist">
                ${history.map((h) => html`<dt>${h.year}</dt><dd><b>${h.title}</b> <span>· ${h.org} · ${h.place}</span></dd>`)}
            </dl>
        </section>
        `,
    };
};
