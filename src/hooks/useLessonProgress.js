import {useCallback, useState} from 'react';

const STORAGE_KEY = 'completedLessons';
const STARS_KEY = 'lessonStars';

export const lessonKey = (session, progression) => `${session}-${progression}`;

function load() {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

function loadStars() {
    try {
        const stored = JSON.parse(localStorage.getItem(STARS_KEY));
        return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
    } catch {
        return {};
    }
}

// Tracks which lessons (progressions) the user has finished, persisted in localStorage.
export function useLessonProgress() {
    const [completed, setCompleted] = useState(load);
    const [stars, setStars] = useState(loadStars);

    const markCompleted = useCallback((session, progression) => {
        setCompleted((prev) => {
            const key = lessonKey(session, progression);
            if (prev.includes(key)) return prev;
            const next = [...prev, key];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    // Keeps the best star count per lesson
    const recordStars = useCallback((session, progression, count) => {
        setStars((prev) => {
            const key = lessonKey(session, progression);
            if ((prev[key] ?? 0) >= count) return prev;
            const next = {...prev, [key]: count};
            localStorage.setItem(STARS_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    const getStars = useCallback(
        (session, progression) => stars[lessonKey(session, progression)] ?? 0,
        [stars]
    );

    const isCompleted = useCallback(
        (session, progression) => completed.includes(lessonKey(session, progression)),
        [completed]
    );

    return {isCompleted, markCompleted, getStars, recordStars};
}
