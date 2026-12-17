import {useEffect} from 'react';

// Keeps the --app-height CSS variable in sync with the visual viewport
// (shrinks when the on-screen keyboard opens) without triggering React renders.
export function useAppHeight() {
    useEffect(() => {
        const root = document.documentElement;
        const vv = window.visualViewport;
        let frame = 0;

        const apply = () => {
            frame = 0;
            const height = vv?.height ?? window.innerHeight;
            root.style.setProperty('--app-height', `${height}px`);
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(apply);
        };

        apply();
        window.addEventListener('resize', schedule);
        window.addEventListener('orientationchange', schedule);
        vv?.addEventListener('resize', schedule);

        return () => {
            if (frame) cancelAnimationFrame(frame);
            window.removeEventListener('resize', schedule);
            window.removeEventListener('orientationchange', schedule);
            vv?.removeEventListener('resize', schedule);
        };
    }, []);
}
