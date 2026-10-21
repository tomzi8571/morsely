import {useEffect, useRef, useState} from 'react';
import * as localStore from './localStore.js';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * useState that is backed by localStore. The initial value is read synchronously
 * (no default-overwrites-stored-data race) and changes made by a sync, e.g. from
 * another browser, are picked up automatically.
 */
export function useStoredState(key, defaultValue, options) {
    const defaultRef = useRef(defaultValue);
    const optionsRef = useRef(options);
    const [value, setValue] = useState(() => localStore.get(key, defaultValue, options));

    // Persist only real changes, so merely opening the app never counts as "changed".
    useEffect(() => {
        const stored = localStore.get(key, defaultRef.current, optionsRef.current);
        if (!same(stored, value)) {
            localStore.set(key, value, optionsRef.current);
        }
    }, [key, value]);

    useEffect(() => localStore.subscribe(() => {
        const stored = localStore.get(key, defaultRef.current, optionsRef.current);
        setValue((current) => same(current, stored) ? current : stored);
    }), [key]);

    return [value, setValue];
}
