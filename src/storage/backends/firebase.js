// Firebase Auth (email/password) + Firestore, free Spark tier.
// The user ID is mapped to a pseudo e-mail address, no mail is ever sent.
// Firestore rules (see README): users/{uid} readable/writable only by that uid.
import {initializeApp} from 'firebase/app';
import {
    createUserWithEmailAndPassword,
    getAuth,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut as fbSignOut,
} from 'firebase/auth';
import {doc, getDoc, getFirestore, setDoc} from 'firebase/firestore';

const EMAIL_DOMAIN = 'morsely.app';
const USER_ID_PATTERN = /^[a-z0-9_.-]{3,32}$/;

const env = import.meta.env;
const config = {
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    appId: env.VITE_FIREBASE_APP_ID,
};

let auth = null;
let db = null;

const fail = (message, code) => Object.assign(new Error(message), {code});

function toEmail(userId) {
    const id = String(userId || '').trim().toLowerCase();
    if (!USER_ID_PATTERN.test(id)) {
        throw fail('User ID must be 3-32 characters: letters, digits, "_", "." or "-".', 'invalid-user-id');
    }
    return `${id}@${EMAIL_DOMAIN}`;
}

const toSession = (user) => user ? {userId: user.email.split('@')[0], uid: user.uid} : null;

function mapError(e) {
    switch (e?.code) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
            return fail('Wrong user ID or password.', 'invalid-credentials');
        case 'auth/email-already-in-use':
            return fail('This user ID is already taken.', 'user-exists');
        case 'auth/weak-password':
            return fail('Password must be at least 6 characters.', 'weak-password');
        default:
            return e;
    }
}

const requireUser = () => {
    if (!auth?.currentUser) throw fail('Not signed in.', 'signed-out');
    return auth.currentUser;
};

const firebaseBackend = {
    id: 'firebase',

    isAvailable: () => Boolean(config.apiKey && config.projectId && config.appId),

    async init() {
        if (auth) return;
        const app = initializeApp(config);
        auth = getAuth(app);
        db = getFirestore(app);
        await auth.authStateReady();
    },

    getSession: () => toSession(auth?.currentUser),

    async signIn(userId, password) {
        try {
            const {user} = await signInWithEmailAndPassword(auth, toEmail(userId), password);
            return toSession(user);
        } catch (e) {
            throw mapError(e);
        }
    },

    async signUp(userId, password) {
        try {
            const {user} = await createUserWithEmailAndPassword(auth, toEmail(userId), password);
            return toSession(user);
        } catch (e) {
            throw mapError(e);
        }
    },

    signOut: () => fbSignOut(auth),

    onAuthChange: (cb) => onAuthStateChanged(auth, (user) => cb(toSession(user))),

    async read() {
        const snapshot = await getDoc(doc(db, 'users', requireUser().uid));
        return snapshot.exists() ? snapshot.data() : null;
    },

    async write(document) {
        await setDoc(doc(db, 'users', requireUser().uid), document);
    },
};

export default firebaseBackend;
