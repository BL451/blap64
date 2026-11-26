export function resolveLegacyPath(path) {
    if (path === '/interactive/live') return '/interactive/works';
    const m = path.match(/^\/interactive\/live\/([^/]+)$/);
    return m ? `/interactive/works/${m[1]}` : null;
}
