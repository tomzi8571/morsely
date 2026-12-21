import PropTypes from 'prop-types';
import {SuccessAnimation} from './SuccessAnimation.jsx';
import styles from './LessonSummary.module.css';

// Shown after each lesson. `Animation` can be replaced by any other component.
export function LessonSummary({accuracy, correct, total, onNext, Animation = SuccessAnimation}) {
    const Celebration = Animation;
    return (
        <main className={styles.summary} aria-label="Lesson summary">
            <Celebration/>
            <h2 className={styles.title}>Lesson complete!</h2>
            <p className={styles.accuracy} aria-label={`Accuracy ${accuracy} percent`}>
                <span className={styles.value}>{accuracy}%</span>
                <span className={styles.label}>accuracy</span>
            </p>
            <p className={styles.detail}>{correct} of {total} keystrokes correct</p>
            <button type="button" className={styles.next} onClick={onNext} autoFocus>Next lesson</button>
        </main>
    );
}

LessonSummary.propTypes = {
    accuracy: PropTypes.number.isRequired,
    correct: PropTypes.number,
    total: PropTypes.number,
    onNext: PropTypes.func.isRequired,
    Animation: PropTypes.elementType,
};
