# US-06: More natural, three-dimensional level overview

**Type:** UI improvement (enhancement of US-03)

## Description
As a learner, I want the exercise icons on the overview to look more three-dimensional and solid, and the trails to look natural rather than a uniform wave.

### Problem
- Icons are flat circles. Unfinished ones are made transparent (`opacity`), so the trail shows through and looks stuck onto the icon.
- Every level uses the same repeating zig-zag, so the page looks mechanical.

### Solution
- Icons are drawn as ellipses (viewed at roughly 60° from above) with a gradient face, a darker lower rim (depth), a gloss highlight and a drop shadow; they press down on `:active`.
- Unfinished icons are faded with grayscale/brightness filters only, never with opacity, so they are fully opaque.
- Each level has its own trail shape (bulge right, bulge left, S-curve either way, varying amplitude). Every shape starts and ends at horizontal offset 0, so the first and last icon of each level sit at the same horizontal position and consecutive levels line up. Vertical spacing stays constant.

## Acceptance criteria
- Icons look raised/3D; no trail is visible through any icon, finished or not.
- The first and last icon of every level share the same horizontal position.
- Trails differ between levels (left/right bulges, S-curves).
- Finished/next/unfinished states and click behaviour are unchanged.
