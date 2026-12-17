# US-01: Decouple app height from the viewport diagnostics overlay

**Type:** Refactoring

## Description
As a developer, I want the layout height logic separated from the debug overlay, so the app doesn't run diagnostics code on every viewport change in production.

### Problem
`Viewport.jsx` has two responsibilities:
1. Setting `--app-height` from `visualViewport.height` (needed for the non-scrolling mobile layout, also when the on-screen keyboard opens).
2. A "Viewport diagnostics" overlay (toggled with Alt+V).

`App.jsx` calls `Viewport(false)` on every render. It registers 4 listeners and re-renders the whole `App` on every resize/scroll event (`computeSizes()` creates new state each time), even though the overlay is disabled by default. The CSS fallback is `100svh`, which does not follow the keyboard/URL bar. A modern unit (`dvh`) does.

### Solution
- Add a small hook `useAppHeight()` (`src/hooks/useAppHeight.js`). It listens only to `visualViewport` `resize` (and window `resize`/`orientationchange` as fallback), writes `--app-height` directly to `document.documentElement` (throttled with `requestAnimationFrame`) and causes no React re-renders.
- `Viewport` only subscribes to events while the diagnostics overlay is enabled.
- CSS fallback changes from `100svh` to `100dvh`.

## Acceptance criteria
- `--app-height` still tracks the visual viewport (keyboard open/close).
- No React state update on viewport changes while diagnostics are disabled.
- Alt+V still shows the diagnostics overlay with live values.
