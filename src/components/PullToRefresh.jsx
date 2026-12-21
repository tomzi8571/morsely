import {createElement, forwardRef, useImperativeHandle, useRef} from 'react';
import PropTypes from 'prop-types';
import {usePullToRefresh} from '../hooks/usePullToRefresh.js';
import styles from './PullToRefresh.module.css';

const reloadApp = () => window.location.reload();

// Container that shows the pull-down indicator and reloads the app when pulled far enough.
// Renders `as` (default div) with all other props; a forwarded ref points at that element.
export const PullToRefresh = forwardRef(function PullToRefresh(
    {as: tag = 'div', onRefresh = reloadApp, className = '', children, ...rest}, ref) {
    const containerRef = useRef(null);
    useImperativeHandle(ref, () => containerRef.current);
    const refresh = usePullToRefresh(containerRef, onRefresh);

    const indicator = (refresh.pull > 0 || refresh.refreshing) && (
        <div className={styles.pullIndicator} role="status"
             style={{transform: `translate(-50%, ${refresh.refreshing ? 40 : refresh.pull - 40}px)`}}>
            <svg viewBox="0 0 24 24" aria-hidden="true"
                 className={`${styles.pullIcon} ${refresh.refreshing ? styles.spinning : ''}`}
                 style={refresh.refreshing ? undefined : {transform: `rotate(${refresh.pull * 3}deg)`}}>
                <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>
            </svg>
            <span className={styles.pullLabel}>
                {refresh.refreshing ? 'Reloading…' : refresh.ready ? 'Release to reload' : 'Pull to reload'}
            </span>
        </div>
    );

    return createElement(tag, {
        ref: containerRef,
        className: `${styles.root} ${className}`,
        ...rest,
        ...refresh.handlers,
    }, indicator, children);
});

PullToRefresh.propTypes = {
    as: PropTypes.elementType,
    onRefresh: PropTypes.func,
    className: PropTypes.string,
    children: PropTypes.node,
};
