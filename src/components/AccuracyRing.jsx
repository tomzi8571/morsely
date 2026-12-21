import {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import styles from './AccuracyRing.module.css';

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Circle that fills from 0 to `percent` (and counts the number up) after `delay` ms
export function AccuracyRing({percent, delay = 0, duration = 1400}) {
    const reduceMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const [value, setValue] = useState(reduceMotion ? percent : 0);

    useEffect(() => {
        if (reduceMotion) return undefined;
        let frame;
        let start = null;
        const tick = (now) => {
            if (start === null) start = now;
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setValue(percent * eased);
            if (t < 1) frame = requestAnimationFrame(tick);
        };
        const timer = setTimeout(() => {
            frame = requestAnimationFrame(tick);
        }, delay);
        return () => {
            clearTimeout(timer);
            cancelAnimationFrame(frame);
        };
    }, [percent, delay, duration, reduceMotion]);

    return (
        <div className={styles.ring} role="img" aria-label={`Accuracy ${percent} percent`}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle className={styles.track} cx="60" cy="60" r={RADIUS}/>
                <circle className={styles.bar} cx="60" cy="60" r={RADIUS}
                        strokeDasharray={CIRCUMFERENCE}
                        strokeDashoffset={CIRCUMFERENCE * (1 - value / 100)}/>
            </svg>
            <span className={styles.value}>{Math.round(value)}%</span>
        </div>
    );
}

AccuracyRing.propTypes = {
    percent: PropTypes.number.isRequired,
    delay: PropTypes.number,
    duration: PropTypes.number,
};
