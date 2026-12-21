import { render } from "lit";
import { updateBreadcrumb } from "../views/elements/breadcrumb-nav.js";
import { resolveLegacyPath } from "./legacy-paths.js";
import { workshops } from "../views/Workshops/teaching-data.js";

function updateMetaTags(path) {
    const routes = {
        '/': {
            title: 'Benjamin Lappalainen - BLAP64',
            description: 'Benjamin Lappalainen is a Toronto-based creative technologist, artist, and educator: interactive installations, live audiovisual performance, kinetic sculpture, photography, and workshops.',
            canonical: 'https://blap64.com/'
        },
        '/about': {
            title: 'About - Benjamin Lappalainen',
            description: 'Biography and CV of Benjamin Lappalainen, Creative Technologist and Interactive Media Artist based in Toronto.',
            canonical: 'https://blap64.com/about'
        },
        '/about/resume': {
            title: 'Technical Resume - Benjamin Lappalainen',
            description: 'Technical resume of Benjamin Lappalainen, Creative Technologist and Software Developer specializing in networked systems, interactive media, and computer vision.',
            canonical: 'https://blap64.com/about/resume'
        },
        '/interactive': {
            title: 'Interactive Projects - Benjamin Lappalainen',
            description: 'Interactive installations, performances, and kinetic devices by Benjamin Lappalainen.',
            canonical: 'https://blap64.com/interactive'
        },
        '/interactive/works': {
            title: 'Works - Benjamin Lappalainen',
            description: 'Interactive installations, performances, and kinetic devices by Benjamin Lappalainen: realtime work built on computer vision, machine learning, and networked hardware. Available for commissions and venue installation.',
            canonical: 'https://blap64.com/interactive/works'
        },
        '/interactive/web': {
            title: 'Web Experiences - Benjamin Lappalainen',
            description: 'Interactive web experiences and creative coding projects by Benjamin Lappalainen. Browser-based generative art, simulations, and visual experiments.',
            canonical: 'https://blap64.com/interactive/web'
        },
        '/photo': {
            title: 'Photography - Benjamin Lappalainen',
            description: 'Photography collections by Benjamin Lappalainen including portrait, performance, experimental, and astrophotography.',
            canonical: 'https://blap64.com/photo'
        },
        '/links': {
            title: 'Links - Benjamin Lappalainen',
            description: 'Contact information, social links, and newsletter signup for Benjamin Lappalainen.',
            canonical: 'https://blap64.com/links'
        },
        '/links/learn': {
            title: 'Learn - Benjamin Lappalainen',
            description: 'Workshops, TouchDesigner tutorials, and project files from Benjamin Lappalainen.',
            canonical: 'https://blap64.com/links/learn'
        },
        '/links/learn/workshops': {
            title: 'Workshops - Benjamin Lappalainen',
            description: 'Creative technology and TouchDesigner workshops led by Benjamin Lappalainen.',
            canonical: 'https://blap64.com/links/learn/workshops'
        },
        '/links/workshops': {
            title: 'Workshops - Benjamin Lappalainen',
            description: 'Creative technology and TouchDesigner workshops led by Benjamin Lappalainen.',
            canonical: 'https://blap64.com/links/learn/workshops'
        },
        '/interactive/td-reel': {
            title: 'TouchDesigner Reel - Benjamin Lappalainen',
            description: 'Realtime visuals made in TouchDesigner by Benjamin Lappalainen.',
            canonical: 'https://blap64.com/interactive/td-reel',
            robots: 'noindex, nofollow'
        },
        '/workshops': {
            title: 'Workshops - Benjamin Lappalainen',
            description: 'Creative technology, TouchDesigner, and machine learning workshops by Benjamin Lappalainen, available to hire for art centres, schools, and studios.',
            canonical: 'https://blap64.com/workshops'
        },
        '/workshops/speaking': {
            title: 'Speaking - Benjamin Lappalainen',
            description: 'Talks, panels, and guest lectures by Benjamin Lappalainen on creative technology, machine perception, and artist-run infrastructure.',
            canonical: 'https://blap64.com/workshops/speaking'
        },
        '/oops': {
            title: 'Page Not Found - Benjamin Lappalainen',
            description: 'The page you were looking for could not be found.',
            canonical: 'https://blap64.com/'
        }
    };

    const workshopMatch = path.match(/^\/workshops\/([^/]+)$/);
    const workshop = workshopMatch && workshops.find((w) => w.slug === workshopMatch[1]);
    const routeInfo = routes[path]
        || (workshop && { ...routes['/workshops'], title: `${workshop.title} - Workshops - Benjamin Lappalainen`, description: workshop.oneLiner })
        || (path.startsWith('/interactive/works/') && routes['/interactive/works'])
        || (path.startsWith('/workshops/') && routes['/workshops'])
        || routes['/'];
    
    document.title = routeInfo.title;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.content = routeInfo.description;
    
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = routeInfo.title;
    
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = routeInfo.description;
    
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = routeInfo.canonical;
    
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = routeInfo.title;
    
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.content = routeInfo.description;
    
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = routeInfo.canonical;

    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
    }
    robots.content = routeInfo.robots || 'index, follow';
}

export default class Router {
    constructor(routes = [], render_node) {
        this.routes = routes;
        this.render_node = render_node;
        this.path = "";
        this.is_navigating = false;
        // Clean the initial path to avoid hashbang issues
        const rawInitialPath = location.hash.substr(1);
        const initialPath = rawInitialPath && rawInitialPath !== '' ? 
            (rawInitialPath.startsWith('/') ? rawInitialPath : '/' + rawInitialPath) : '/';
        this.navigate(initialPath);
    }

    match(route, request_path) {
        let param_names = [];

        // regex for the route
        let regex_path =
            "^" + route.path.replace(/([:*])(\w+)/g, (full, colon, name) => {
                param_names.push(name);
                return "([^\/]+)";
            }) + "$";
        let params = {};

        // match the route using the regex above
        let route_match = request_path.match(new RegExp(regex_path));
        if (route_match !== null) {
            // get query parameters if available
            params = route_match.slice(1).reduce((params, value, index) => {
                if (params === null) params = {};
                params[param_names[index]] = value;
                return params;
            }, null);
        }
        // set query parameters
        route.setProps(params);

        return route_match;
    }

    navigate(path, options = {}) {
        const rewritten = resolveLegacyPath(path);
        if (rewritten) {
            window.history.replaceState(null, '', '#' + rewritten);
            path = rewritten;
        }
        if (path === '/contact') {
            window.location.hash = '#' + (this.path || '/');
            document.dispatchEvent(new CustomEvent('open-contact-popup'));
            return;
        }

        if (path == this.path || this.is_navigating) {
            return;
        }

        // Check for skipAnimations URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('skipAnimations') === 'true' && !options.hasOwnProperty('skipAnimations')) {
            options.skipAnimations = true;
        }

        this.path = path;
        // Look for a matching route, display 404 page otherwise
        const route = this.routes.filter((route) => this.match(route, path))[0];
        // Reset CSS classes on all routes in the view
    document
        .querySelectorAll("[route]")
        .forEach((route) => route.classList.remove("route-active"));
    //.forEach((route) => (route.className = "pointer route"));
    if (!route) {
        // Find the 404 route and render it directly
        const notFoundRoute = this.routes.find(r => r.path === "/oops");
        this.currentRoute = null;
        if (notFoundRoute) {
            this.is_navigating = true;
            document.getElementById("app").style.opacity = 0;
            setTimeout(() => {
                render(notFoundRoute.renderView(), this.render_node);
                document.getElementById("app").style.opacity = 1;
                this.is_navigating = false;
                updateBreadcrumb("/oops");
                updateMetaTags("/oops");
            }, 250);
        }
        return;
    } else {
        if (this.currentRoute && this.currentRoute.view === route.view) {
            options.instant = true;
        }
        this.currentRoute = route;
        this.is_navigating = true;
        // Fade out the main view
        if (!options.instant) {
            document.getElementById("app").style.opacity = 0;
        }
        let route_element = document.querySelector(
            `[route=${CSS.escape(route.path)}]`,
        );
        // Update the CSS class on the active route
        if (route_element !== null) {
            route_element.classList.add("route-active");
        }
        // Render new page and fade in the main view after 200ms
        const renderRoute = function () {
            // Update URL to match clean path
            const cleanPath = path.startsWith('/') ? path : '/' + path;
            if (window.location.hash !== '#' + cleanPath) {
                if (options.replace) window.history.replaceState(null, '', '#' + cleanPath);
                else window.location.hash = '#' + cleanPath;
            }
            // Add navigation options to route props
            const routeProps = route.props || {};
            if (options.skipAnimations) {
                routeProps.skipAnimations = true;
            }
            route.setProps(routeProps);
            // Lit template rendering of HTML for the view
            render(route.renderView(), this.render_node);
            // Sick fade bro
            document.getElementById("app").style.opacity = 1;
            this.is_navigating = false;
            // Update breadcrumb navigation with clean path
            updateBreadcrumb(cleanPath);
            // Update meta tags for SEO
            updateMetaTags(cleanPath);
        }.bind(this);
        if (options.instant) {
            renderRoute();
        } else {
            setTimeout(renderRoute, 250);
        }
    }
    }

    addRoutes(routes) {
        this.routes = [...this.routes, ...routes];
    }

    navigateBack(path) {
        this.navigate(path, { skipAnimations: true });
    }
}
