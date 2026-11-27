import { html } from "lit-html";
import { works } from "../Works/works-data.js";
import { findWork } from "../Works/works-graph.js";
import { findCollectionBySlug } from "../Photo/photo-collections.js";
import { findProjectBySlug as findWebProjectBySlug } from "../WebExperiences/project-details.js";
import { findLinkGroupPath } from "../Links/link-data.js";

// Map routes to human-readable directory names and their actual paths
const pathMap = {
    'home': '/',
    'about': '/about',
    'interactive': '/interactive',
    'works': '/interactive/works',
    '404': '/oops'
};

// Function to get breadcrumb segments with navigation paths
function getBreadcrumbSegments(currentPath) {
    // Remove hashbang if present (handles /#/, #/, ##/, etc.)
    const cleanPath = currentPath.replace(/^\/?#+\/?/, '') || '/';

    // Handle root path
    if (cleanPath === '/' || cleanPath === '') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' }
        ];
    }

    // Handle project-specific paths
    const projectMatch = cleanPath.match(/^\/interactive\/works\/(.+)$/);
    if (projectMatch) {
        const projectSlug = projectMatch[1];
        const project = findWork(works, projectSlug);
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'interactive', path: '/interactive' },
            { name: 'works', path: '/interactive/works' },
            { name: project ? project.name : projectSlug, path: cleanPath }
        ];
    }

    // Handle web project-specific paths
    const webProjectMatch = cleanPath.match(/^\/interactive\/web\/(.+)$/);
    if (webProjectMatch) {
        const projectSlug = webProjectMatch[1];
        const project = findWebProjectBySlug(projectSlug);
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'interactive', path: '/interactive' },
            { name: 'web', path: '/interactive/web' },
            { name: project ? project.name : projectSlug, path: cleanPath }
        ];
    }

    // Handle photo collection-specific paths
    const collectionMatch = cleanPath.match(/^\/photo\/(.+)$/);
    if (collectionMatch) {
        const collectionSlug = collectionMatch[1];
        const collection = findCollectionBySlug(collectionSlug);
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'photo', path: '/photo' },
            { name: collection ? collection.name : collectionSlug, path: cleanPath }
        ];
    }

    // Handle link group paths
    const linkGroupMatch = cleanPath.match(/^\/links\/(.+)$/);
    if (linkGroupMatch) {
        const slugs = linkGroupMatch[1].split('/');
        const groupPath = findLinkGroupPath(slugs[slugs.length - 1]);
        const crumbs = [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'links', path: '/links' }
        ];
        if (groupPath) {
            groupPath.forEach((linkGroup, index) => {
                crumbs.push({
                    name: linkGroup.id,
                    path: '/links/' + groupPath.slice(0, index + 1).map(g => g.id).join('/')
                });
            });
        } else {
            crumbs.push({ name: slugs[slugs.length - 1], path: cleanPath });
        }
        return crumbs;
    }

    // Handle nested paths
    if (cleanPath === '/interactive/works') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'interactive', path: '/interactive' },
            { name: 'works', path: '/interactive/works' }
        ];
    }

    if (cleanPath === '/interactive/td-reel') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'interactive', path: '/interactive' },
            { name: 'td-reel', path: '/interactive/td-reel' }
        ];
    }

    if (cleanPath === '/interactive/web') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'interactive', path: '/interactive' },
            { name: 'web', path: '/interactive/web' }
        ];
    }

    // Handle single level paths
    if (cleanPath === '/about') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'about', path: '/about' }
        ];
    }

    if (cleanPath === '/about/resume') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'about', path: '/about' },
            { name: 'resume', path: '/about/resume' }
        ];
    }

    if (cleanPath === '/workshops') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'workshops', path: '/workshops' }
        ];
    }

    if (cleanPath === '/workshops/speaking') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'workshops', path: '/workshops' },
            { name: 'speaking', path: '/workshops/speaking' }
        ];
    }

    const workshopMatch = cleanPath.match(/^\/workshops\/([^/]+)$/);
    if (workshopMatch) {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'workshops', path: '/workshops' },
            { name: workshopMatch[1], path: cleanPath }
        ];
    }

    if (cleanPath === '/interactive') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'interactive', path: '/interactive' }
        ];
    }

    if (cleanPath === '/photo') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'photo', path: '/photo' }
        ];
    }

    if (cleanPath === '/links') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: 'links', path: '/links' }
        ];
    }

    if (cleanPath === '/oops') {
        return [
            { name: '~', path: null },
            { name: 'home', path: '/' },
            { name: '404', path: '/oops' }
        ];
    }

    // Fallback for unmapped paths
    return [
        { name: '~', path: null },
        { name: 'home', path: '/' },
        { name: cleanPath.replace('/', ''), path: cleanPath }
    ];
}

// Handle navigation clicks
function handleBreadcrumbClick(event, path) {
    event.preventDefault();
    if (path && window.appRouter) {
        // Skip animations when navigating to home from breadcrumb
        const options = path === '/' ? { skipAnimations: true } : {};
        window.appRouter.navigate(path, options);
    }
}

export const createBreadcrumbNav = (currentPath) => {
    const segments = getBreadcrumbSegments(currentPath);

    return html`
        <div class="breadcrumb-nav">
            <span class="breadcrumb-text">
                <span class="breadcrumb-segment" @click=${(e) => handleBreadcrumbClick(e, '/')}>~/home</span>${segments.length > 2 ? segments.slice(2).map(segment => html`<span class="breadcrumb-separator">/</span><span class="breadcrumb-segment" @click=${(e) => handleBreadcrumbClick(e, segment.path)}>${segment.name}</span>`) : ''}
            </span>
        </div>
    `;
};

// Function to update breadcrumb when route changes
export const updateBreadcrumb = (currentPath) => {
    const breadcrumbContainer = document.getElementById("breadcrumb-container");
    if (breadcrumbContainer) {
        // Ensure we clean the path here too in case router passes it with hashbang
        const cleanPath = currentPath.replace(/^\/?#+\/?/, '') || '/';
        import("lit").then(({ render }) => {
            render(createBreadcrumbNav(cleanPath), breadcrumbContainer);
        });
    }
};
