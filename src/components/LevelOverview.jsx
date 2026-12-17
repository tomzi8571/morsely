import {useLayoutEffect, useRef} from 'react';
import PropTypes from 'prop-types';
import {ExamplesPropType} from './Examples.jsx';
import styles from './LevelOverview.module.css';

const ROW_HEIGHT = 104; // constant vertical distance between exercise icons
const WIDTH = 320;
const NODE = 72;
const WAVE = [0, 44, 64, 44, 0, -44, -64, -44]; // horizontal offsets, repeating

const centerX = (i) => WIDTH / 2 + WAVE[i % WAVE.length];
const centerY = (i) => ROW_HEIGHT * i + ROW_HEIGHT / 2;

function ExerciseIcon({label, done}) {
    return (
        <svg className={styles.nodeIcon} viewBox="0 0 72 72" aria-hidden="true">
            <circle cx="36" cy="36" r="32" fill="var(--accent)"/>
            <circle cx="36" cy="36" r="32" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="4"/>
            <text x="36" y="42" textAnchor="middle" fontSize="18" fontWeight="700"
                  fill="var(--accent-contrast)">{label}</text>
            {done && (
                <g>
                    <circle cx="58" cy="14" r="11" fill="#22c55e" stroke="var(--bg)" strokeWidth="3"/>
                    <path d="M52.5 14.5l4 4 7-8" fill="none" stroke="#fff" strokeWidth="3"
                          strokeLinecap="round" strokeLinejoin="round"/>
                </g>
            )}
        </svg>
    );
}

ExerciseIcon.propTypes = {label: PropTypes.string, done: PropTypes.bool};

function trailPath(i) {
    const x1 = centerX(i), y1 = centerY(i);
    const x2 = centerX(i + 1), y2 = centerY(i + 1);
    const mid = (y1 + y2) / 2;
    return `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
}

export function LevelOverview({examples, isCompleted, onSelect, initialScrollTop = null, onScrollChange}) {
    const containerRef = useRef(null);
    const nextRef = useRef(null);
    const levels = Object.values(examples);

    // The first unfinished exercise across all levels is the "next" one
    let next = null;
    levels.forEach((level, s) => level.progressions.forEach((_, p) => {
        if (!next && !isCompleted(s, p)) next = {s, p};
    }));

    // Restore the previous scroll position, or scroll to the next exercise on first visit
    useLayoutEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        if (initialScrollTop !== null) {
            container.scrollTop = initialScrollTop;
        } else if (nextRef.current) {
            const top = nextRef.current.offsetTop - container.clientHeight / 2 + NODE / 2;
            container.scrollTop = Math.max(0, top);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <main className={styles.overview} ref={containerRef} aria-label="Levels"
              onScroll={(e) => onScrollChange?.(e.currentTarget.scrollTop)}>
            {levels.map((level, s) => (
                <section className={styles.level} key={s} aria-labelledby={`level-${s}`}>
                    <header className={styles.levelHeader}>
                        <h2 className={styles.levelTitle} id={`level-${s}`}>Level {s + 1}: {level.description}</h2>
                        {level.subtitle && <p className={styles.levelSubject}>{level.subtitle}</p>}
                    </header>
                    <div className={styles.trail} style={{height: ROW_HEIGHT * level.progressions.length}}>
                        <svg className={styles.trailSvg} viewBox={`0 0 ${WIDTH} ${ROW_HEIGHT * level.progressions.length}`}
                             preserveAspectRatio="none" aria-hidden="true">
                            {level.progressions.slice(0, -1).map((_, p) => (
                                <path key={p} d={trailPath(p)}
                                      className={`${styles.segment} ${isCompleted(s, p) ? styles.segmentDone : ''}`}
                                      vectorEffect="non-scaling-stroke"/>
                            ))}
                        </svg>
                        {level.progressions.map((progression, p) => {
                            const done = isCompleted(s, p);
                            const isNext = next?.s === s && next?.p === p;
                            const stateClass = done ? '' : isNext ? styles.next : styles.pending;
                            return (
                                <button
                                    key={p}
                                    type="button"
                                    ref={isNext ? nextRef : null}
                                    className={`${styles.node} ${stateClass}`}
                                    style={{
                                        left: `${((centerX(p) - NODE / 2) / WIDTH) * 100}%`,
                                        top: centerY(p) - NODE / 2,
                                    }}
                                    aria-label={`Level ${s + 1}, exercise ${p + 1}: ${progression.introduced}${done ? ', finished' : ''}`}
                                    onClick={() => onSelect(s, p)}
                                >
                                    <ExerciseIcon label={progression.introduced} done={done}/>
                                </button>
                            );
                        })}
                    </div>
                </section>
            ))}
        </main>
    );
}

LevelOverview.propTypes = {
    examples: ExamplesPropType.isRequired,
    isCompleted: PropTypes.func.isRequired,
    onSelect: PropTypes.func.isRequired,
    initialScrollTop: PropTypes.number,
    onScrollChange: PropTypes.func,
};
