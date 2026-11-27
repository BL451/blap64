import createRouter from "./router/index.js";
import Route from "./router/Route.js";
import { mobileCheck } from "./utils.js";
import { render } from "lit";
import { createBreadcrumbNav } from "./views/elements/breadcrumb-nav.js";
import { createLinksButton } from "./views/elements/links-button.js";
import { createContactButton, openContactPopup } from "./views/elements/contact-button.js";

import homeView from "./views/Home/home.js";
import codeartView from "./views/CodeArt/codeart.js";
import webexperiencesView from "./views/WebExperiences/webexperiences.js";
import linksView from "./views/Links/links.js";
import aboutView from "./views/About/about.js";
import worksView from "./views/Works/works.js";
import photoView from "./views/Photo/photo.js";
import oopsView from "./views/Oops/oops.js";
import workshopsView from "./views/Workshops/workshops.js";
import tdreelView from "./views/TDReel/tdreel.js";

// Intercept #/contact before router initializes so it doesn't hit the 404 page
const _preInitHash = window.location.hash.substr(1);
const _preInitPath = _preInitHash.startsWith('/') ? _preInitHash : '/' + _preInitHash;
const _openContactOnLoad = _preInitPath === '/contact';
if (_openContactOnLoad) {
    window.history.replaceState(null, '', window.location.pathname + '#/');
}

const routes = [
    new Route("works-project", "/interactive/works/:project", worksView),
    new Route("works", "/interactive/works", worksView),
    new Route("tdreel", "/interactive/td-reel", tdreelView),
    new Route("codeart", "/interactive", codeartView),
    new Route("webexperiences", "/interactive/web", webexperiencesView),
    new Route("links-subgroup", "/links/:parent/:group", linksView),
    new Route("links-group", "/links/:group", linksView),
    new Route("links", "/links", linksView),
    new Route("photo-collection", "/photo/:collection", photoView),
    new Route("photo", "/photo", photoView),
    new Route("about-resume", "/about/resume", (props) => aboutView({ ...props, resume: true })),
    new Route("about", "/about", aboutView),
    new Route("workshops-speaking", "/workshops/speaking", (props) => workshopsView({ ...props, speaking: true })),
    new Route("workshop-detail", "/workshops/:workshop", workshopsView),
    new Route("workshops", "/workshops", workshopsView),
    new Route("oops", "/oops", oopsView),
    new Route("home", "/", homeView),
];

// Create router instance and make it globally available
const router = createRouter(routes);
window.appRouter = router;

// Initialize breadcrumb navigation
const breadcrumbContainer = document.getElementById("breadcrumb-container");
if (breadcrumbContainer) {
    // Clean the initial path to remove hashbang
    const rawPath = window.location.hash.substr(1);
    const initialPath = rawPath && rawPath !== '' ?
        (rawPath.startsWith('/') ? rawPath : '/' + rawPath) : '/';
    render(createBreadcrumbNav(initialPath), breadcrumbContainer);
}

// Initialize contact button
const contactContainer = document.getElementById("contact-container");
if (contactContainer) {
    render(createContactButton(), contactContainer);
}

const linksContainer = document.getElementById("links-container");
if (linksContainer) {
    render(createLinksButton(), linksContainer);
}

// Listen for custom navigation events from p5 sketches
document.addEventListener('navigate-to', (event) => {
    if (router && event.detail && event.detail.path) {
        router.navigate(event.detail.path);
    }
});

// Handle /contact path - opens the contact popup without routing
document.addEventListener('open-contact-popup', () => {
    openContactPopup();
});

if (_openContactOnLoad) {
    setTimeout(() => openContactPopup(), 400);
}

if (mobileCheck()) {
    document.getElementById("mainNav").className = "nav-mobile";
    document
        .querySelectorAll("[route]")
        .forEach((route) => route.classList.add("route-mobile"));
}
