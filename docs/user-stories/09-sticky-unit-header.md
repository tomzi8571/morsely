# US-09: Sticky unit header and Home scrolls to the last lesson

**Type:** New feature / UX improvement

## Description
As a learner scrolling a long overview, I always want to see which unit I am in, and I want Home to bring me back to where I was practising.

### Problem
- Unit headers scroll away, so in the middle of a unit it is unclear which unit it is.
- The Home button does nothing on the overview, and from the play view it restores an arbitrary scroll position.

### Solution
- `.levelHeader` is `position: sticky` with a small gap (`--space-2`) above it, covered by a background strip so nothing scrolls visibly through the gap, inside its unit section, so the current unit's header stays at the top and the next unit's header pushes it away.
- `App` remembers the last lesson started (`lastLesson`). Home (from the play view or while already on the overview) scrolls that lesson's icon to the vertical centre (smooth when already on the overview). Finishing a lesson still restores the previous scroll position.
- Scroll-to-node now uses bounding rects relative to the scroll container (the old `offsetTop` was relative to the unit's trail box).

## Acceptance criteria
- While scrolling, the header of the unit in view is pinned to the top.
- Home returns to the overview centred on the last lesson played; pressing Home on the overview scrolls back to it.
- If no lesson was played yet, behaviour is as before (centre on the next unfinished lesson).
