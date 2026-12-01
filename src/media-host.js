export const mediaBase = '';

export function hosted(path, base = mediaBase) {
    if (!base || !path) return null;
    return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}
