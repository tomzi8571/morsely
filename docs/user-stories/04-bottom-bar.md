# US-04: Replace the bottom navigation buttons with Home + Menu

**Type:** Refactoring / UI change

## Description
As a learner, I want a simple bottom bar with a Home button and the session menu, because the level overview (US-03) replaces the old prev/next navigation.

### Problem
The play view's footer has six prev/next buttons (session / progression / exercise). Choosing what to practise now happens on the overview page, so these buttons are redundant and clutter the small mobile screen. The way back to the overview is a text button in the top header, and the hamburger menu sits top-left, away from the thumb.

### Solution
- Remove `NavigationBar` (component + CSS).
- New `BottomBar` component in the footer with two items sharing the width equally (`flex: 1 1 0`): the hamburger/session menu and a **Home** button (returns to the level overview).
- Remove the hamburger menu and the "Levels" button from the header.
- `HeaderMenu` / `SessionMenu` get a `placement` prop (`down` | `up`) so the menu panel opens upward from the bottom bar.
- Keyboard shortcuts (Alt+Left/Right, Enter) are unchanged.

## Acceptance criteria
- Play view footer contains only the menu and Home buttons, each centred in half of the width.
- Home returns to the overview (scroll position restored); the menu opens upward and still selects a session.
- Header no longer shows the hamburger menu or the Levels button.
- The bar is only shown in the play view (the overview needs no Home button).
