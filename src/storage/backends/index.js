import {getLogger} from '../../logger';

const logger = getLogger('backends');

/**
 * Returns the configured backend or null (= local only, today's behaviour).
 * Each branch compares the build-time constant __STORAGE_BACKEND__ (see vite.config.js), so adapters (and their SDKs) that are
 * not selected are removed from the bundle entirely.
 */
export async function getBackend() {
    try {
        let backend = null;
        if (__STORAGE_BACKEND__ === 'firebase') {
            backend = (await import('./firebase.js')).default;
        }
        if (__STORAGE_BACKEND__ === 'demo') {
            backend = (await import('./demo.js')).default;
        }
        // Add further adapters here, e.g. 'supabase', 'onedrive-proxy', 'gdrive'.
        if (!backend || !backend.isAvailable()) return null;
        return backend;
    } catch (e) {
        logger.error('Storage backend could not be loaded, staying local only', e);
        return null;
    }
}
