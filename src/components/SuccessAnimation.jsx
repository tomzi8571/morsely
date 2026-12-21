import styles from './SuccessAnimation.module.css';

// Self-contained celebration animation. LessonSummary accepts any component with the
// same (no required props) signature, so this can be swapped for another animation.
export function SuccessAnimation() {
    const sparks = [0, 45, 90, 135, 180, 225, 270, 315];
    return (
        <svg className={styles.animation} viewBox="0 0 120 120" role="img" aria-label="Lesson complete">
            <circle className={styles.ring} cx="60" cy="60" r="40"/>
            <circle className={styles.disc} cx="60" cy="60" r="40"/>
            <path className={styles.check} d="M42 61l12 12 24-26"/>
            {sparks.map((deg, i) => (
                <line key={deg} className={styles.spark} x1="60" y1="10" x2="60" y2="2"
                      transform={`rotate(${deg} 60 60)`} style={{animationDelay: `${0.5 + (i % 2) * 0.08}s`}}/>
            ))}
        </svg>
    );
}
