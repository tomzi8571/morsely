# US-10: Success page after each lesson

**Type:** New feature

## Description
As a learner, I want a success page after each lesson that shows how accurate I was, so I get feedback and a sense of progress.

### Problem
Finishing a lesson drops the user straight back on the overview with no feedback.

### Solution
- Track keystrokes per lesson: accuracy = correct keystrokes / all keystrokes, rounded to a percentage (100% if none).
- New `LessonSummary` page with a title, accuracy percentage and a "Next lesson" button that returns to the overview. The bottom bar is shown as on every page (US-08).
- The animation lives in its own `SuccessAnimation` component (animated SVG check mark with sparks). `LessonSummary` takes an `Animation` prop, so it can be swapped and other components added later.
- Animation respects `prefers-reduced-motion`.

## Acceptance criteria
- Completing the last exercise of a lesson shows the success page instead of the overview.
- The page shows the accuracy percentage for that lesson only (reset on lesson start).
- "Next lesson" goes to the overview.
- The animation is a separate, replaceable component.
