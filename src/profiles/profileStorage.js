// Per-profile persistence. Every learner-specific key is stored as `profile:<id>:<key>`;
// the list of profiles and the active one live under the global `profiles` key.
// All access goes through `backend`, so a sync system can be plugged in with `setStorageBackend`.

const PROFILES_KEY = 'profiles';
const PROFILES_VERSION = 1;

// Keys that belong to a single learner (also the keys migrated from the pre-profile app)
export const PROFILE_DATA_KEYS = ['exerciseStatus', 'completedLessons', 'lessonStars', 'exerciseStatistics', 'lessonAttempts'];

export const AVATARS = ['🦊', '🐼', '🐙', '🦉', '🐸', '🐯', '🦄', '🐳'];

let backend = {
    getItem: (key) => localStorage.getItem(key),
    setItem: (key, value) => localStorage.setItem(key, value),
    removeItem: (key) => localStorage.removeItem(key),
};

// Replace the storage implementation (must offer getItem/setItem/removeItem)
export function setStorageBackend(next) {
    backend = next;
}

const scopedKey = (id, key) => `profile:${id}:${key}`;

const newId = () => (globalThis.crypto?.randomUUID?.() ?? `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`);

export function createProfile(name, avatar = AVATARS[0]) {
    return {id: newId(), name: name.trim() || 'Player', avatar, createdAt: Date.now()};
}

function readProfiles() {
    try {
        const stored = JSON.parse(backend.getItem(PROFILES_KEY));
        if (stored?.version === PROFILES_VERSION && Array.isArray(stored.profiles) && stored.profiles.length) {
            return stored;
        }
    } catch {
        // fall through to the default
    }
    return null;
}

export function saveProfiles({profiles, activeId}) {
    backend.setItem(PROFILES_KEY, JSON.stringify({version: PROFILES_VERSION, activeId, profiles}));
}

// Loads the profiles; on first run creates one from the existing (pre-profile) progress
export function loadProfiles() {
    const stored = readProfiles();
    if (stored) {
        const activeId = stored.profiles.some((p) => p.id === stored.activeId) ? stored.activeId : stored.profiles[0].id;
        return {profiles: stored.profiles, activeId};
    }
    const first = createProfile('Player 1');
    PROFILE_DATA_KEYS.forEach((key) => {
        const legacy = backend.getItem(key);
        if (legacy !== null && legacy !== undefined) {
            backend.setItem(scopedKey(first.id, key), legacy);
            backend.removeItem(key);
        }
    });
    const created = {profiles: [first], activeId: first.id};
    saveProfiles(created);
    return created;
}

export function removeProfileData(id) {
    PROFILE_DATA_KEYS.forEach((key) => backend.removeItem(scopedKey(id, key)));
}

// localStorage-like access to the data of the active profile
export const profileStorage = {
    getItem: (key) => backend.getItem(scopedKey(loadProfiles().activeId, key)),
    setItem: (key, value) => backend.setItem(scopedKey(loadProfiles().activeId, key), value),
    removeItem: (key) => backend.removeItem(scopedKey(loadProfiles().activeId, key)),
};
