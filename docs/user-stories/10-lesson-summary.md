# US-10: Success page after each lesson

**Type:** New feature

## Description
As a learner, I want a success page after each lesson that shows how accurate I was, so I get feedback and a sense of progress.

### Problem
Finishing a lesson drops the user straight back on the overview with no feedback.

### Solution
- Track keystrokes per lesson: accuracy = correct keystrokes / all keystrokes, rounded to a percentage (100% if none).
- New `LessonSummary` page with a title, an animated accuracy ring and a "Next lesson" button that returns to the overview. The bottom bar is shown as on every page (US-08).
- After the check mark animation finishes, the `AccuracyRing` fills from 0 to the achieved percentage (number counts up). Below it: `12 / 17 letters`.
- The animation lives in its own `SuccessAnimation` component (animated SVG check mark with sparks). `LessonSummary` takes an `Animation` prop, so it can be swapped and other components added later.
- Animation respects `prefers-reduced-motion`.

## Acceptance criteria
- Completing the last exercise of a lesson shows the success page instead of the overview.
- The page shows the accuracy percentage for that lesson only (reset on lesson start).
- "Next lesson" goes to the overview.
- The animation is a separate, replaceable component.
- Three outlined stars in the ring fill (animated) at 25%, 60% and 90% accuracy.
- The best star count per lesson is stored in `localStorage` (`lessonStars`) and shown under the lesson icon on the overview. Only full stars are shown; lessons not completed (or with 0 stars) show none.
- Statistics refactor: streak/high score and a per-lesson history (unit/exercise, time, duration, keystrokes, accuracy, stars, hints, per-letter correct/wrong) live in the new `useStatistics` hook (`src/statistics/useStatistics.js`) and are persisted in `localStorage` (`exerciseStatistics`, versioned `lessonAttempts`). The high score now also updates while the streak grows.
- Pull-to-refresh: pulling down at the top of the overview (the first 20px show nothing, then the indicator slides in from the top as "Pull to reload" and says "Release to reload" once it stops at 50px) reloads the app (`usePullToRefresh`). The overview uses `overscroll-behavior: contain`, so the browser's own gesture doesn't apply.
- The headline replaces "Lesson complete!": a random, personal line (15 per star count, `src/utils/lessonMessages.js`), encouraging at 0–1 stars and increasingly excited up to 3, with Morse rhymes/puns mixed in. `{letter}` is replaced by the lesson letters; the same line never appears twice in a row.
- The pull-down indicator is a reusable `PullToRefresh` component (`src/components/PullToRefresh.jsx`) used by the overview and the lesson page, so both reload the app with the same animation. The browser's own pull-to-refresh is disabled (`overscroll-behavior-y: contain`).
