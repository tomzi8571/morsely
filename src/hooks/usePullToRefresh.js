import {useRef, useState} from 'react';

const THRESHOLD = 80;
const MAX_PULL = 120;
const RESISTANCE = 0.5;

// Pull down at the top of a scroll container to trigger `onRefresh`.
// Spread `handlers` on the scroll container; `pull` is the current drag distance in px.
export function usePullToRefresh(containerRef, onRefresh) {
    const startY = useRef(null);
    const [pull, setPull] = useState(0);
    const [refreshing, setRefreshing] = useState(false);

    const onTouchStart = (e) => {
        startY.current = containerRef.current?.scrollTop === 0 ? e.touches[0].clientY : null;
    };

    const onTouchMove = (e) => {
        if (startY.current === null || refreshing) return;
        const delta = (e.touches[0].clientY - startY.current) * RESISTANCE;
        if (delta <= 0 || containerRef.current.scrollTop > 0) {
            startY.current = null;
            setPull(0);
            return;
        }
        setPull(Math.min(delta, MAX_PULL));
    };

    const onTouchEnd = () => {
        if (startY.current === null) return;
        startY.current = null;
        if (pull >= THRESHOLD) {
            setRefreshing(true);
            onRefresh();
        } else {
            setPull(0);
        }
    };

    return {
        pull,
        refreshing,
        ready: pull >= THRESHOLD,
        handlers: {onTouchStart, onTouchMove, onTouchEnd, onTouchCancel: onTouchEnd},
    };
}
