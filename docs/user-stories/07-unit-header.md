# US-07: Compact, left-aligned unit headers

**Type:** UI improvement (enhancement of US-03)

## Description
As a learner, I want the headers on the overview to be compact and read "Unit 1 - …" so they fit neatly on small screens.

### Problem
Headers read "Level 1: …", are centred, and use a large font and generous padding, so long titles look heavy and crowd the box.

### Solution
- Rename "Level N:" to "Unit N -" (dash instead of colon).
- Left-align the header text.
- Smaller, lighter, title font (`--fs-base`, weight 400) using the self-hosted Roboto Condensed (`@fontsource/roboto-condensed`, latin 400 only) so it looks identical on every device and works offline and smaller padding (`--space-2` / `--space-3`).

## Acceptance criteria
- Every header reads "Unit N - <description>", left aligned.
- All header text stays inside its box at 390px width (long titles wrap).
- Header padding and font are visibly smaller than before.
