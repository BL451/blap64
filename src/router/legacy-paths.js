export function resolveLegacyPath(path) {
    if (path === '/interactive/live') return '/interactive/works';
    if (path === '/interactive/workshops') return '/workshops';
    const m = path.match(/^\/interactive\/live\/([^/]+)$/);
    return m ? `/interactive/works/${m[1]}` : null;
}
