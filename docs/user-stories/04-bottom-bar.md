# US-04: Replace the bottom navigation buttons with Settings + Home

**Type:** Refactoring / UI change

## Description
As a learner, I want a simple bottom bar with the settings menu and a Home button, because the level overview (US-03) replaces the old prev/next navigation.

### Problem
The play view's footer has six prev/next buttons (session / progression / exercise). Choosing what to practise now happens on the overview page, so these buttons are redundant and clutter the small mobile screen. The way back to the overview is a text button in the top header, and the settings menu sits top-left, away from the thumb. The session (hamburger) menu is redundant, since levels are chosen on the overview.

### Solution
- Remove `NavigationBar` (component + CSS).
- New `BottomBar` component in the footer with two items sharing the width equally (`flex: 1 1 0`): a **Home** button (left) and the **Settings** menu (right) (returns to the level overview).
- Remove the hamburger (session) menu entirely (`SessionMenu`), and move the settings menu and the Levels/Home button out of the header.
- `HeaderMenu` / `SettingsMenu` / `ThemeMenu` get a `placement` prop (`down` | `up`) so the panels open upward from the bottom bar.
- Keyboard shortcuts (Alt+Left/Right, Enter) are unchanged.

## Acceptance criteria
- Play view footer contains only the Settings and Home buttons, each centred in half of the width.
- Home returns to the overview (scroll position restored); the settings menu (incl. theme) opens upward and works.
- Header no longer shows the hamburger menu, the settings menu or the Levels button.
- The bar is only shown in the play view (the overview needs no Home button).
