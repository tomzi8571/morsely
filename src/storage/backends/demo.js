// Development/test backend: pretends to be a remote service but keeps everything in
// localStorage ("remote" data under morsely.demo.*). Select with VITE_STORAGE_BACKEND=demo.
// It shows how little a backend has to implement and lets sync be tried without any account.
const USERS_KEY = 'morsely.demo.users';
const SESSION_KEY = 'morsely.demo.session';
const docKey = (userId) => `morsely.demo.doc.${userId}`;

const fail = (message, code) => Object.assign(new Error(message), {code});
const readJson = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
};

const listeners = new Set();
let session = null;

function setSession(next) {
    session = next;
    if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    else localStorage.removeItem(SESSION_KEY);
    listeners.forEach((cb) => cb(session));
    return session;
}

const demoBackend = {
    id: 'demo',
    isAvailable: () => true,
    async init() {
        session = readJson(SESSION_KEY, null);
    },
    getSession: () => session,
    async signIn(userId, password) {
        const users = readJson(USERS_KEY, {});
        if (users[userId] !== password) throw fail('Wrong user ID or password.', 'invalid-credentials');
        return setSession({userId});
    },
    async signUp(userId, password) {
        const users = readJson(USERS_KEY, {});
        if (!userId || users[userId] !== undefined) throw fail('This user ID is already taken.', 'user-exists');
        localStorage.setItem(USERS_KEY, JSON.stringify({...users, [userId]: password}));
        return setSession({userId});
    },
    async signOut() {
        setSession(null);
    },
    onAuthChange(cb) {
        listeners.add(cb);
        return () => listeners.delete(cb);
    },
    async read() {
        return readJson(docKey(session.userId), null);
    },
    async write(document) {
        localStorage.setItem(docKey(session.userId), JSON.stringify(document));
    },
};

export default demoBackend;
