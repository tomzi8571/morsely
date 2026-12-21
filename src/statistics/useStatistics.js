import {useCallback, useEffect, useRef, useState} from 'react';
import {starsFor} from '../utils/stars.js';
import {profileStorage} from '../profiles/profileStorage.js';

// Streak/high score keep their original key so existing users don't lose them
const STREAK_KEY = 'exerciseStatistics';
const ATTEMPTS_KEY = 'lessonAttempts';
export const ATTEMPTS_VERSION = 1;

function readJson(key) {
    try {
        return JSON.parse(profileStorage.getItem(key));
    } catch {
        return null;
    }
}

function loadStreak() {
    const stored = readJson(STREAK_KEY);
    return {streak: stored?.streak ?? 0, high: stored?.high ?? 0};
}

function loadAttempts() {
    const stored = readJson(ATTEMPTS_KEY);
    return stored?.version === ATTEMPTS_VERSION && Array.isArray(stored.attempts) ? stored.attempts : [];
}

const newLesson = (session = 0, progression = 0) => ({
    session,
    progression,
    startedAt: Date.now(),
    correct: 0,
    total: 0,
    hints: 0,
    letters: {}, // per expected letter: {correct, wrong}
});

const accuracyOf = ({correct, total}) => (total === 0 ? 100 : Math.round((correct / total) * 100));

/**
 * All statistics of the application, persisted per profile (profileStorage):
 *  - `statistics`: live streak and high score
 *  - `attempts`: append-only history, one entry per finished lesson (unit/exercise, time, duration,
 *    keystrokes, accuracy, stars, hints and per-letter correct/wrong counts) for later evaluation
 */
export function useStatistics() {
    const [statistics, setStatistics] = useState(loadStreak);
    const [attempts, setAttempts] = useState(loadAttempts);
    const lesson = useRef(newLesson());

    useEffect(() => {
        profileStorage.setItem(STREAK_KEY, JSON.stringify(statistics));
    }, [statistics]);

    useEffect(() => {
        profileStorage.setItem(ATTEMPTS_KEY, JSON.stringify({version: ATTEMPTS_VERSION, attempts}));
    }, [attempts]);

    const startLesson = useCallback((session, progression) => {
        lesson.current = newLesson(session, progression);
    }, []);

    // `letter` is the letter the user was supposed to type
    const recordKeystroke = useCallback((correct, letter) => {
        const current = lesson.current;
        current.total += 1;
        if (correct) current.correct += 1;
        if (letter) {
            const key = letter.toUpperCase();
            const entry = current.letters[key] ?? {correct: 0, wrong: 0};
            entry[correct ? 'correct' : 'wrong'] += 1;
            current.letters[key] = entry;
        }
        setStatistics((s) => {
            if (!correct) return {...s, streak: 0};
            const streak = s.streak + 1;
            return {streak, high: Math.max(s.high, streak)};
        });
    }, []);

    const recordHint = useCallback(() => {
        lesson.current.hints += 1;
    }, []);

    // Stores the finished lesson and returns its result for the success page
    const finishLesson = useCallback(() => {
        const current = lesson.current;
        const accuracy = accuracyOf(current);
        const stars = starsFor(accuracy);
        const finishedAt = Date.now();
        setAttempts((prev) => [...prev, {
            session: current.session,
            progression: current.progression,
            startedAt: current.startedAt,
            finishedAt,
            durationMs: finishedAt - current.startedAt,
            correct: current.correct,
            total: current.total,
            accuracy,
            stars,
            hints: current.hints,
            letters: current.letters,
        }]);
        return {accuracy, stars, correct: current.correct, total: current.total};
    }, []);

    return {statistics, attempts, startLesson, recordKeystroke, recordHint, finishLesson};
}
