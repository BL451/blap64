export const mediaBase = 'https://media.blap64.com';

export function hosted(path, base = mediaBase) {
    if (!base || !path) return null;
    return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}
