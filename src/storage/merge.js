const isObject = (value) => value !== null && typeof value === 'object';

function normalize(doc) {
    if (!isObject(doc)) return null;
    return {
        version: 1,
        updatedAt: Number(doc.updatedAt) || 0,
        status: isObject(doc.status) ? doc.status : {session: 0, progression: 0, exercise: 0},
        statistics: {
            streak: Number(doc.statistics?.streak) || 0,
            high: Number(doc.statistics?.high) || 0,
        },
        theme: typeof doc.theme === 'string' ? doc.theme : 'system',
    };
}

/**
 * Merges the progress of this device with the one stored remotely.
 * The more recently changed document wins, but the highscore is never lost.
 */
export function mergeDocs(local, remote) {
    const l = normalize(local);
    const r = normalize(remote);
    if (!r) return l;
    if (!l) return r;
    const newer = r.updatedAt > l.updatedAt ? r : l;
    return {
        ...newer,
        updatedAt: Math.max(l.updatedAt, r.updatedAt),
        statistics: {
            streak: newer.statistics.streak,
            high: Math.max(l.statistics.high, r.statistics.high, newer.statistics.streak),
        },
    };
}

export function sameDoc(a, b) {
    return JSON.stringify(normalize(a)) === JSON.stringify(normalize(b));
}
