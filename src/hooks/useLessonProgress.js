import {useCallback, useState} from 'react';

const STORAGE_KEY = 'completedLessons';

export const lessonKey = (session, progression) => `${session}-${progression}`;

function load() {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

// Tracks which lessons (progressions) the user has finished, persisted in localStorage.
export function useLessonProgress() {
    const [completed, setCompleted] = useState(load);

    const markCompleted = useCallback((session, progression) => {
        setCompleted((prev) => {
            const key = lessonKey(session, progression);
            if (prev.includes(key)) return prev;
            const next = [...prev, key];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    const isCompleted = useCallback(
        (session, progression) => completed.includes(lessonKey(session, progression)),
        [completed]
    );

    return {isCompleted, markCompleted};
}
