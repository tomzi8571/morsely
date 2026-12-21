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
            // The browser may scroll the layout viewport to reveal a focused input; follow it so the footer stays at the visible bottom
            root.style.setProperty('--app-top', `${vv?.offsetTop ?? 0}px`);
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(apply);
        };

        apply();
        window.addEventListener('resize', schedule);
        window.addEventListener('orientationchange', schedule);
        vv?.addEventListener('resize', schedule);
        vv?.addEventListener('scroll', schedule);
        // The keyboard may close without a final resize event
        const onFocusOut = () => setTimeout(schedule, 300);
        window.addEventListener('focusout', onFocusOut);

        return () => {
            if (frame) cancelAnimationFrame(frame);
            window.removeEventListener('resize', schedule);
            window.removeEventListener('orientationchange', schedule);
            vv?.removeEventListener('resize', schedule);
            vv?.removeEventListener('scroll', schedule);
            window.removeEventListener('focusout', onFocusOut);
        };
    }, []);
}
