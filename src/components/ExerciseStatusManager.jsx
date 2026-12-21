import {useCallback, useEffect, useRef, useState} from "react";
import PropTypes from "prop-types";
import { getLogger } from '../logger';
import {ExerciseStatus} from "./ExcerciseStatus.jsx";

const HINT_DURATION_MS = 1000;

export function ExerciseStatusManager(exerciseStatus, viewport, {onLessonComplete} = {}) {
    const logger = getLogger('ExerciseStatusManager');
    // Set log level for this component (can be 'trace', 'debug', 'info', 'warn', 'error')

    const [revealed, setRevealed] = useState(false);
    const [hintIndex, setHintIndex] = useState(null);
    const hintTimer = useRef(null);
    const [keyboard, setKeyboard] = useState("");
    const lessonKeys = useRef({correct: 0, total: 0}); // keystrokes of the current lesson
    const [wordSuccessfullyGuessed, setWordSuccessfullyGuessed] = useState(false);
    const [statistics, setStatistics] = useState({streak: 0, high: 0});

    useEffect(() => {
        let initialStats = null
        try {
            initialStats = JSON.parse(localStorage.getItem('exerciseStatistics'))
            logger.debug("Loading statistics from local storage", initialStats);
        } catch (e) {
            logger.error("Error parsing local storage", e);
        }
        if (initialStats === null) {
            initialStats = {streak: 0, high: 0};
        }
        setStatistics(initialStats);
    }, []);

    useEffect(() => {
        localStorage.setItem('exerciseStatistics', JSON.stringify(statistics));
        logger.debug("Saving statistics", statistics);
    }, [statistics]);

    const clearHint = useCallback(() => {
        clearTimeout(hintTimer.current);
        setHintIndex(null);
    }, []);

    // Briefly reveals the next letter the user hasn't found yet
    const showHint = useCallback(() => {
        const next = keyboard.length;
        if (next >= (exerciseStatus.example ?? "").length) return;
        clearTimeout(hintTimer.current);
        setHintIndex(next);
        hintTimer.current = setTimeout(() => setHintIndex(null), HINT_DURATION_MS);
    }, [keyboard, exerciseStatus.example]);

    // The hint is only valid for the current position and exercise
    useEffect(() => {
        clearHint();
    }, [keyboard, exerciseStatus.example, clearHint]);

    useEffect(() => () => clearTimeout(hintTimer.current), []);

    const resetLessonStats = useCallback(() => {
        lessonKeys.current = {correct: 0, total: 0};
    }, []);

    // Accuracy of the current lesson in percent (correct keystrokes / all keystrokes)
    const getLessonResult = useCallback(() => {
        const {correct, total} = lessonKeys.current;
        return {correct, total, accuracy: total === 0 ? 100 : Math.round((correct / total) * 100)};
    }, []);

    const resetForNext = useCallback(() => {
        setKeyboard("");
    }, []);

    const prevProgression = useCallback(() => {
        exerciseStatus.previousProgression();
        resetForNext();
    }, [exerciseStatus, resetForNext]);

    const prevExercise = useCallback(() => {
        exerciseStatus.previousExercise();
        resetForNext();
    }, [exerciseStatus, resetForNext]);

    const prevSession = useCallback(() => {
        exerciseStatus.previousSession();
        resetForNext();
    }, [exerciseStatus, resetForNext]);

    const nextSession = useCallback(() => {
        exerciseStatus.nextSession();
        resetForNext();
    }, [exerciseStatus, resetForNext]);

    const nextProgression = useCallback(() => {
        exerciseStatus.nextProgression();
        resetForNext();
    }, [exerciseStatus, resetForNext]);

    const nextExercise = useCallback(() => {
        logger.debug("nextExercise");
        exerciseStatus.nextExercise();
        resetForNext();
    }, [exerciseStatus, resetForNext]);

    const selectSession = useCallback(
        (session) => {
            exerciseStatus.selectSession(session);
            resetForNext();
        },
        [exerciseStatus, resetForNext]
    );

    const onKeyDown = useCallback(

        (e) => {
            logger.debug("onKeyDown", e);
            if (e.type === "keydown" && e.key === "Enter" && e.target.value.length > 0) {
                e.preventDefault();
                nextExercise();
            } else if (e.altKey && e.key === "v") {
                e.preventDefault();
                viewport.setEnabled(!viewport.enabled);
            } else if (e.altKey && e.key === "ArrowLeft") {
                e.preventDefault();
                prevExercise();
            } else if (e.altKey && e.key === "ArrowRight") {
                e.preventDefault();
                nextExercise();
            } else if (e.ctrlKey) {
                e.preventDefault();
                setRevealed((r) => !r);
            }
        },
        [nextExercise, prevExercise, viewport]
    );

    const onChange = useCallback(
        (e) => {
            logger.debug("onChange", e);
            if (e.nativeEvent?.isComposing) return;

            const value = e.target.value ?? "";
            const target = exerciseStatus.example ?? "";

            const typedNewChar = value.length > keyboard.length;
            if (target.toUpperCase().startsWith(value.toUpperCase())) {
                if (typedNewChar) {
                    lessonKeys.current.correct += 1;
                    lessonKeys.current.total += 1;
                }
                setKeyboard(value);
                setStatistics((s) => {
                    const nextStreak = s.streak + 1;
                    return {...s, streak: nextStreak};
                });

                if (value.length === target.length && target.length > 0) {
                    setWordSuccessfullyGuessed(true);
                    setTimeout(() => {
                        setWordSuccessfullyGuessed(false);
                        if (onLessonComplete && exerciseStatus.exercise.isLast) {
                            onLessonComplete(getLessonResult());
                        } else {
                            nextExercise();
                        }
                    }, 1000);
                }
            } else {
                if (typedNewChar) lessonKeys.current.total += 1;
                setStatistics((s) => ({
                    streak: 0,
                    high: Math.max(s.high, s.streak),
                }));
            }
        },
        [exerciseStatus.example, exerciseStatus.exercise.isLast, keyboard, nextExercise, onLessonComplete, getLessonResult]
    );

    return {
        // state
        revealed,
        keyboard,
        wordSuccessfullyGuessed,
        statistics,
        hintIndex,
        showHint,
        resetLessonStats,

        // handlers
        onKeyDown,
        onChange,

        // navigation
        prevProgression,
        prevExercise,
        prevSession,
        nextExercise,
        nextProgression,
        nextSession,
        selectSession,

        // setters if needed externally
        setRevealed,
        setKeyboard,
        setStatistics: setStatistics,
    };
}

ExerciseStatusManager.propTypes = {
    exerciseStatus: PropTypes.objectOf(ExerciseStatus),
    viewport: PropTypes.object
};
