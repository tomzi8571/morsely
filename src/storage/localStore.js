import {getLogger} from '../logger';

const logger = getLogger('localStore');

// Existing localStorage keys are kept as they are, so current users lose nothing.
// A single extra key records when the progress was last changed on this device.
const FIELDS = {
    status: 'exerciseStatus',
    statistics: 'exerciseStatistics',
    theme: 'theme',
};
const UPDATED_AT_KEY = 'progressUpdatedAt';
const DOC_VERSION = 1;

const listeners = new Set();

function notify(source, key) {
    listeners.forEach((listener) => {
        try {
            listener({source, key});
        } catch (e) {
            logger.error('Listener failed', e);
        }
    });
}

function storage() {
    try {
        return typeof localStorage === 'undefined' ? null : localStorage;
    } catch {
        return null;
    }
}

function readRaw(key) {
    try {
        return storage()?.getItem(key) ?? null;
    } catch (e) {
        logger.error('Error reading local storage', e);
        return null;
    }
}

function writeRaw(key, value) {
    try {
        storage()?.setItem(key, value);
    } catch (e) {
        logger.error('Error writing local storage', e);
    }
}

function serialize(value, raw) {
    return raw ? String(value) : JSON.stringify(value);
}

function parse(text, raw) {
    if (text === null) return null;
    return raw ? text : JSON.parse(text);
}

/** Reads a stored value, falling back to defaultValue when missing or unreadable. */
export function get(key, defaultValue, {raw = false} = {}) {
    try {
        const value = parse(readRaw(key), raw);
        return value === null ? defaultValue : value;
    } catch (e) {
        logger.error('Error parsing local storage', e);
        return defaultValue;
    }
}

/** Stores a value from this device. Only real changes bump the "last changed" time. */
export function set(key, value, {raw = false} = {}) {
    const text = serialize(value, raw);
    if (readRaw(key) === text) return;
    writeRaw(key, text);
    writeRaw(UPDATED_AT_KEY, String(Date.now()));
    notify('local', key);
}

/** The whole progress as one document, the unit that backends store. */
export function readDoc() {
    const hasData = Object.values(FIELDS).some((key) => readRaw(key) !== null);
    let updatedAt = Number(readRaw(UPDATED_AT_KEY)) || 0;
    if (!updatedAt && hasData) {
        // Data written before sync existed counts as changed "now".
        updatedAt = Date.now();
        writeRaw(UPDATED_AT_KEY, String(updatedAt));
    }
    return {
        version: DOC_VERSION,
        updatedAt,
        status: get(FIELDS.status, {session: 0, progression: 0, exercise: 0}),
        statistics: get(FIELDS.statistics, {streak: 0, high: 0}),
        theme: get(FIELDS.theme, 'system', {raw: true}),
    };
}

/** Replaces local progress with a document (e.g. merged with a remote one). */
export function applyDoc(doc) {
    writeRaw(FIELDS.status, serialize(doc.status, false));
    writeRaw(FIELDS.statistics, serialize(doc.statistics, false));
    writeRaw(FIELDS.theme, serialize(doc.theme, true));
    writeRaw(UPDATED_AT_KEY, String(doc.updatedAt || 0));
    notify('remote');
}

/** listener({source: 'local' | 'remote', key}) is called after every change. */
export function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export const KEYS = FIELDS;
