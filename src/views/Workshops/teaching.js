const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const pad = (n) => String(n).padStart(2, '0');

export function todayISO(date = new Date()) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function upcomingSessions(sessions, today) {
    return sessions.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

export function topicsInUse(topics, workshops) {
    const used = new Set(workshops.map((w) => w.topic));
    return topics.filter((t) => used.has(t.id));
}

export function sessionDateParts(date) {
    const [year, month, day] = date.split('-').map(Number);
    return { year, month: MONTHS[month - 1], day };
}

export function sessionLinks(sessions, workshops, today) {
    return upcomingSessions(sessions, today).map((s) => {
        const w = workshops.find((x) => x.slug === s.workshop);
        const { month, day } = sessionDateParts(s.date);
        const where = s.online ? 'ONLINE' : (s.venue || '').toUpperCase();
        return {
            id: s.slug,
            title: (w ? w.title : s.workshop).toUpperCase(),
            url: s.register,
            icon: 'WKSP',
            description: where ? `${month} ${day} · ${where}` : `${month} ${day}`,
        };
    });
}

export function workshopNeighbors(workshops, slug) {
    const i = workshops.findIndex((w) => w.slug === slug);
    if (i < 0) return [null, null];
    const n = workshops.length;
    return [workshops[(i - 1 + n) % n], workshops[(i + 1) % n]];
}

export function pastLine(p) {
    const where = p.note ? `${p.where} (${p.note})` : p.where;
    return [p.when, where, p.with ? `with ${p.with}` : ''].filter(Boolean).join(' · ');
}

export function pastSummary(list = []) {
    if (!list.length) return '';
    const latest = list[0];
    const tail = latest.with ? `${latest.when}, with ${latest.with}` : latest.when;
    return list.length === 1 ? `Run once · ${tail}` : `Run ${list.length} times · latest ${tail}`;
}

export function validateTeaching({ topics, workshops, sessions }) {
    const errors = [];
    const topicIds = new Set(topics.map((t) => t.id));
    const slugs = new Set();
    for (const w of workshops) {
        if (slugs.has(w.slug)) errors.push(`duplicate workshop slug ${w.slug}`);
        slugs.add(w.slug);
        if (!topicIds.has(w.topic)) errors.push(`workshop ${w.slug}: unknown topic ${w.topic}`);
        if (![1, 2, 3].includes(w.level)) errors.push(`workshop ${w.slug}: level ${w.level} is not 1–3`);
        if (w.slug === 'speaking') errors.push('workshop slug speaking is reserved');
        for (const key of ['description', 'outcomes', 'formats', 'outline', 'bring', 'hostProvides', 'images']) {
            if (w[key] !== undefined && !Array.isArray(w[key])) errors.push(`workshop ${w.slug}: ${key} must be a list`);
        }
        if (w.credit !== undefined && typeof w.credit !== 'string') errors.push(`workshop ${w.slug}: credit must be text`);
        if (w.ranAt !== undefined) errors.push(`workshop ${w.slug}: ranAt is replaced by pastSessions`);
        if (w.pastSessions !== undefined && !Array.isArray(w.pastSessions)) errors.push(`workshop ${w.slug}: pastSessions must be a list`);
        (Array.isArray(w.pastSessions) ? w.pastSessions : []).forEach((p, i) => {
            if (!p.when || !p.where) errors.push(`workshop ${w.slug}: past session ${i + 1} needs when and where`);
        });
        (Array.isArray(w.images) ? w.images : []).forEach((img, i) => {
            if (!img.photo || img.placeholder) errors.push(`workshop ${w.slug}: image ${i + 1} needs a photo`);
        });
        (Array.isArray(w.formats) ? w.formats : []).forEach((f, i) => {
            if (!f.label) errors.push(`workshop ${w.slug}: format ${i + 1} needs a label`);
        });
    }
    for (const s of sessions) {
        if (!s.slug) errors.push(`session without a slug (${s.workshop} on ${s.date})`);
        if (!s.online && !s.venue) errors.push(`session ${s.slug}: needs a venue or online: true`);
        if (!slugs.has(s.workshop)) errors.push(`session ${s.slug}: unknown workshop ${s.workshop}`);
        if (!DATE_RE.test(s.date || '')) errors.push(`session ${s.slug}: bad date ${s.date}`);
        if (!/^https:\/\//.test(s.register || '')) errors.push(`session ${s.slug}: register must be https`);
    }
    return errors;
}
