import {useCallback, useEffect, useRef, useState} from 'react';
import {getLogger} from '../logger';
import {getBackend} from './backends/index.js';
import * as localStore from './localStore.js';
import {mergeDocs, sameDoc} from './merge.js';

const logger = getLogger('useSync');

const PUSH_DEBOUNCE_MS = 3000;
const RETRY_MS = 30000;

/**
 * Optional account sync. Without a configured/reachable backend nothing happens and
 * the app keeps working purely on localStore (localStorage), exactly as before.
 *
 * syncState: 'disabled' | 'signed-out' | 'syncing' | 'synced' | 'offline'
 */
export function useSync() {
    const [backend, setBackend] = useState(null);
    const [session, setSession] = useState(null);
    const [syncState, setSyncState] = useState('disabled');
    const backendRef = useRef(null);
    const running = useRef(false);
    const dirty = useRef(false);
    const timer = useRef(null);

    // Pull remote, merge with local, push the result. One code path for first sign-in and later changes.
    const syncNow = useCallback(async () => {
        const b = backendRef.current;
        if (!b || !b.getSession()) return;
        if (running.current) {
            dirty.current = true;
            return;
        }
        running.current = true;
        setSyncState('syncing');
        try {
            do {
                dirty.current = false;
                const local = localStore.readDoc();
                const remote = await b.read();
                const merged = mergeDocs(local, remote);
                if (!sameDoc(merged, local)) localStore.applyDoc(merged);
                if (!sameDoc(merged, remote)) await b.write(merged);
            } while (dirty.current);
            setSyncState('synced');
        } catch (e) {
            logger.warn('Sync failed, continuing locally', e);
            setSyncState('offline');
        } finally {
            running.current = false;
        }
    }, []);

    // Connect to the backend; any failure leaves the app in local-only mode.
    useEffect(() => {
        let cancelled = false;
        let unsubscribe = null;

        const connect = async () => {
            if (backendRef.current) return;
            const b = await getBackend();
            if (!b || cancelled) return;
            try {
                await b.init();
            } catch (e) {
                logger.warn('Storage backend unreachable, staying local only', e);
                setSyncState('offline');
                return;
            }
            if (cancelled) return;
            backendRef.current = b;
            setBackend(b);
            setSession(b.getSession());
            unsubscribe = b.onAuthChange(setSession);
        };

        connect();
        const retryConnect = () => connect();
        window.addEventListener('online', retryConnect);
        return () => {
            cancelled = true;
            unsubscribe?.();
            window.removeEventListener('online', retryConnect);
        };
    }, []);

    useEffect(() => {
        if (!backend) return;
        if (session) {
            syncNow();
        } else {
            setSyncState('signed-out');
        }
    }, [backend, session, syncNow]);

    // Debounced push of changes made on this device.
    useEffect(() => {
        if (!session) return;
        const unsubscribe = localStore.subscribe(({source}) => {
            if (source !== 'local') return;
            clearTimeout(timer.current);
            timer.current = setTimeout(() => {
                timer.current = null;
                syncNow();
            }, PUSH_DEBOUNCE_MS);
        });
        const flush = () => {
            if (document.visibilityState === 'hidden' && timer.current) {
                clearTimeout(timer.current);
                timer.current = null;
                syncNow();
            }
        };
        const onOnline = () => syncNow();
        document.addEventListener('visibilitychange', flush);
        window.addEventListener('online', onOnline);
        return () => {
            unsubscribe();
            clearTimeout(timer.current);
            document.removeEventListener('visibilitychange', flush);
            window.removeEventListener('online', onOnline);
        };
    }, [session, syncNow]);

    // While offline, try again every now and then.
    useEffect(() => {
        if (syncState !== 'offline' || !session) return;
        const id = setTimeout(syncNow, RETRY_MS);
        return () => clearTimeout(id);
    }, [syncState, session, syncNow]);

    const signIn = useCallback((userId, password) => backendRef.current.signIn(userId, password), []);
    const signUp = useCallback((userId, password) => backendRef.current.signUp(userId, password), []);
    const signOut = useCallback(() => backendRef.current.signOut(), []);

    return {available: Boolean(backend), session, syncState, signIn, signUp, signOut};
}
