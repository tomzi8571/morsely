import {useEffect, useLayoutEffect, useRef} from 'react';
import PropTypes from 'prop-types';
import {ExamplesPropType} from './Examples.jsx';
import {PullToRefresh} from './PullToRefresh.jsx';
import {STAR_PATH} from '../utils/stars.js';
import {LESSON_ICONS} from '../utils/lessonIcons.jsx';
import styles from './LevelOverview.module.css';

const ROW_HEIGHT = 104; // constant vertical distance between exercise icons
const WIDTH = 320;
const NODE = 72;

// Each level has its own trail shape. Every shape starts and ends at offset 0 so the
// first and last icon of every level sit on the same horizontal position.
const SHAPES = [
    {amp: 64, harmonic: 1, dir: 1},   // bulges right
    {amp: 56, harmonic: 1, dir: -1},  // bulges left
    {amp: 60, harmonic: 2, dir: 1},   // S-curve starting right
    {amp: 52, harmonic: 2, dir: -1},  // S-curve starting left
    {amp: 72, harmonic: 1, dir: -1},
    {amp: 48, harmonic: 2, dir: 1},
];

const centerX = (level, i, count) => {
    const {amp, harmonic, dir} = SHAPES[level % SHAPES.length];
    const t = count > 1 ? i / (count - 1) : 0;
    return WIDTH / 2 + dir * amp * Math.sin(Math.PI * harmonic * t);
};
const centerY = (i) => ROW_HEIGHT * i + ROW_HEIGHT / 2;

function ExerciseIcon({label, icon, done, stars = 0, level, index}) {
    const faceId = `exercise-face-${level}-${index}`; // unique per icon: gradient stops resolve --accent per node
    return (
        <svg className={styles.nodeIcon} viewBox="0 0 72 72" aria-hidden="true">
            <defs>
                <radialGradient id={faceId} cx="35%" cy="25%" r="85%">
                    <stop offset="0" style={{stopColor: 'color-mix(in srgb, var(--accent) 65%, white)'}}/>
                    <stop offset="0.55" style={{stopColor: 'var(--accent)'}}/>
                    <stop offset="1" style={{stopColor: 'color-mix(in srgb, var(--accent) 80%, black)'}}/>
                </radialGradient>
            </defs>
            <ellipse cx="36" cy="38" rx="32" ry="20" style={{fill: 'color-mix(in srgb, var(--accent) 55%, black)'}}/>
            <rect x="4" y="30" width="64" height="8" style={{fill: 'color-mix(in srgb, var(--accent) 55%, black)'}}/>
            <ellipse cx="36" cy="32" rx="32" ry="20" fill={`url(#${faceId})`}/>
            <ellipse cx="29" cy="22" rx="13" ry="4" fill="#fff" opacity="0.3"/>
            {LESSON_ICONS[icon] ?? (
                <text x="36" y={stars > 0 ? 33 : 38} textAnchor="middle" fontSize="18" fontWeight="700"
                      fill="var(--accent-contrast)">{label}</text>
            )}
            {stars > 0 && (
                <g>
                    {Array.from({length: stars}, (_, i) => (
                        <path key={i} d={STAR_PATH} className={styles.nodeStar}
                              transform={`translate(${36 - stars * 6 + i * 12} 36) scale(0.5)`}/>
                    ))}
                </g>
            )}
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

ExerciseIcon.propTypes = {
    label: PropTypes.string, icon: PropTypes.string, done: PropTypes.bool, stars: PropTypes.number, level: PropTypes.number.isRequired, index: PropTypes.number.isRequired,
};

function trailPath(level, i, count) {
    const x1 = centerX(level, i, count), y1 = centerY(i);
    const x2 = centerX(level, i + 1, count), y2 = centerY(i + 1);
    const mid = (y1 + y2) / 2;
    return `M${x1} ${y1} C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
}

// Scroll so that the node is vertically centred in the container
function scrollToNode(container, node, behavior = 'auto') {
    const offset = node.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
    container.scrollTo({top: Math.max(0, offset - container.clientHeight / 2 + NODE / 2), behavior});
}

export function LevelOverview({
                                  examples, isCompleted, getStars = () => 0, onSelect, initialScrollTop = null, onScrollChange,
                                  focus = null, scrollToken = 0,
                              }) {
    const containerRef = useRef(null);
    const nextRef = useRef(null);
    const nodeRefs = useRef(new Map());
    const targetNode = () => (focus && nodeRefs.current.get(`${focus.s}-${focus.p}`)) || nextRef.current;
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
        } else if (targetNode()) {
            scrollToNode(container, targetNode());
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Home pressed while already on the overview: scroll back to the last lesson
    const firstToken = useRef(scrollToken);
    useEffect(() => {
        if (scrollToken === firstToken.current) return;
        if (containerRef.current && targetNode()) scrollToNode(containerRef.current, targetNode(), 'smooth');
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scrollToken]);

    return (
        <PullToRefresh as="main" className={styles.overview} ref={containerRef} aria-label="Levels"
                       onScroll={(e) => onScrollChange?.(e.currentTarget.scrollTop)}>
            {levels.map((level, s) => (
                <section className={styles.level} key={s} aria-labelledby={`level-${s}`}
                         style={{...(level.color && {'--accent': level.color}), '--accent-contrast': level.letterColor ?? '#fff'}}>
                    <header className={styles.levelHeader}>
                        <h2 className={styles.levelTitle} id={`level-${s}`}>Unit {s + 1} - {level.description}</h2>
                        {level.subtitle && <p className={styles.levelSubject}>{level.subtitle}</p>}
                    </header>
                    <div className={styles.trail} style={{height: ROW_HEIGHT * level.progressions.length}}>
                        <svg className={styles.trailSvg} viewBox={`0 0 ${WIDTH} ${ROW_HEIGHT * level.progressions.length}`}
                             preserveAspectRatio="none" aria-hidden="true">
                            {level.progressions.slice(0, -1).map((_, p) => (
                                <path key={p} d={trailPath(s, p, level.progressions.length)}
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
                                    ref={(el) => {
                                        if (el) nodeRefs.current.set(`${s}-${p}`, el);
                                        else nodeRefs.current.delete(`${s}-${p}`);
                                        if (isNext) nextRef.current = el;
                                    }}
                                    className={`${styles.node} ${stateClass}`}
                                    style={{
                                        left: `${((centerX(s, p, level.progressions.length) - NODE / 2) / WIDTH) * 100}%`,
                                        top: centerY(p) - NODE / 2,
                                    }}
                                    aria-label={`Level ${s + 1}, exercise ${p + 1}: ${progression.introduced}${done ? ', finished' : ''}${done && getStars(s, p) ? `, ${getStars(s, p)} of 3 stars` : ''}`}
                                    onClick={() => onSelect(s, p)}
                                >
                                    <ExerciseIcon label={progression.introduced} icon={progression.icon} done={done} stars={done ? getStars(s, p) : 0} level={s} index={p}/>
                                </button>
                            );
                        })}
                    </div>
                </section>
            ))}
        </PullToRefresh>
    );
}

LevelOverview.propTypes = {
    examples: ExamplesPropType.isRequired,
    isCompleted: PropTypes.func.isRequired,
    getStars: PropTypes.func,
    onSelect: PropTypes.func.isRequired,
    initialScrollTop: PropTypes.number,
    onScrollChange: PropTypes.func,
    focus: PropTypes.shape({s: PropTypes.number, p: PropTypes.number}),
    scrollToken: PropTypes.number,
};
