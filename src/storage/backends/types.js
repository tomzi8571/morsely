/**
 * Contract every storage backend implements. A backend only knows how to
 * authenticate a user and to store/load one progress document for them.
 * Merging, retries and fallback to local-only live in useSync.js.
 *
 * @typedef {{userId: string}} Session
 *
 * @typedef {Object} Backend
 * @property {string} id
 * @property {() => boolean} isAvailable        configured (e.g. env vars present)?
 * @property {() => Promise<void>} init         lazy-load the SDK, restore a session
 * @property {() => Session|null} getSession
 * @property {(userId: string, password: string) => Promise<Session>} signIn
 * @property {(userId: string, password: string) => Promise<Session>} signUp
 * @property {() => Promise<void>} signOut
 * @property {(cb: (session: Session|null) => void) => (() => void)} onAuthChange
 * @property {() => Promise<Object|null>} read  remote document of the signed-in user
 * @property {(doc: Object) => Promise<void>} write
 *
 * Adapters throw an Error with a user-presentable message and, where useful,
 * a `code` of 'invalid-credentials' | 'user-exists' | 'weak-password' | 'invalid-user-id'.
 */
export {};
