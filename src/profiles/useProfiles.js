import {useCallback, useState} from 'react';
import {createProfile, loadProfiles, removeProfileData, saveProfiles} from './profileStorage.js';

// List of learners on this device and which one is active. Switching changes `activeId`;
// the app remounts its per-profile state with that id as a key.
export function useProfiles() {
    const [state, setState] = useState(loadProfiles);

    const update = useCallback((updater) => {
        setState((prev) => {
            const next = updater(prev);
            saveProfiles(next);
            return next;
        });
    }, []);

    const addProfile = useCallback((name, avatar) => {
        update((prev) => ({...prev, profiles: [...prev.profiles, createProfile(name, avatar)]}));
    }, [update]);

    const renameProfile = useCallback((id, name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        update((prev) => ({...prev, profiles: prev.profiles.map((p) => (p.id === id ? {...p, name: trimmed} : p))}));
    }, [update]);

    const updateAvatar = useCallback((id, avatar) => {
        update((prev) => ({...prev, profiles: prev.profiles.map((p) => (p.id === id ? {...p, avatar} : p))}));
    }, [update]);

    const switchProfile = useCallback((id) => {
        update((prev) => (prev.profiles.some((p) => p.id === id) ? {...prev, activeId: id} : prev));
    }, [update]);

    const removeProfile = useCallback((id) => {
        update((prev) => {
            if (prev.profiles.length <= 1) return prev;
            removeProfileData(id);
            const profiles = prev.profiles.filter((p) => p.id !== id);
            return {profiles, activeId: prev.activeId === id ? profiles[0].id : prev.activeId};
        });
    }, [update]);

    return {
        profiles: state.profiles,
        activeId: state.activeId,
        active: state.profiles.find((p) => p.id === state.activeId),
        addProfile, renameProfile, updateAvatar, switchProfile, removeProfile,
    };
}
