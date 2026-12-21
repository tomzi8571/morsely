import {useState} from 'react';
import PropTypes from 'prop-types';
import {pickLessonMessage} from '../utils/lessonMessages.js';
import {starsFor} from '../utils/stars.js';
import {SuccessAnimation} from './SuccessAnimation.jsx';
import {AccuracyRing} from './AccuracyRing.jsx';
import styles from './LessonSummary.module.css';

// The accuracy ring starts once the (default) check mark animation has finished
const ANIMATION_DURATION_MS = 1000;

// Shown after each lesson. `Animation` can be replaced by any other component;
// pass a matching `animationDuration` if it takes longer or shorter.
export function LessonSummary({accuracy, correct, total, lessonLabel, onNext, Animation = SuccessAnimation, animationDuration = ANIMATION_DURATION_MS}) {
    const Celebration = Animation;
    const [headline] = useState(() => pickLessonMessage(starsFor(accuracy), lessonLabel));
    return (
        <main className={styles.summary} aria-label="Lesson summary">
            <Celebration/>
            <h2 className={styles.title}>{headline}</h2>
            <AccuracyRing percent={accuracy} delay={animationDuration}/>
            <p className={styles.detail}>{correct} / {total} letters</p>
            <button type="button" className={styles.next} onClick={onNext} autoFocus>Next lesson</button>
        </main>
    );
}

LessonSummary.propTypes = {
    accuracy: PropTypes.number.isRequired,
    correct: PropTypes.number,
    total: PropTypes.number,
    lessonLabel: PropTypes.string,
    onNext: PropTypes.func.isRequired,
    Animation: PropTypes.elementType,
    animationDuration: PropTypes.number,
};
