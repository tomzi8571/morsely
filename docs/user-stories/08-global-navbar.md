# US-08: Same bottom navigation bar on all pages

**Type:** UI consistency

## Description
As a learner, I want the same bottom bar (Home left, Settings right) on every page, so navigation is predictable.

### Problem
The bottom bar (US-04) only exists in the play view. The level overview has no settings menu and no bar, so layout and controls change between pages.

### Solution
Render the existing `BottomBar` in the overview as well. On the overview, Home is marked `aria-current="page"` (already there). Settings opens upward as in the play view.

## Acceptance criteria
- Overview and play view show an identical bottom bar.
- Settings (incl. theme) works from the overview.
- Home in the play view returns to the overview; on the overview it is the current page.
