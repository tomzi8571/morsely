# US-03: Level overview page with exercise trail

**Type:** New feature

## Description
As a learner, I want a scrollable overview of all levels and their exercises (like Duolingo), so I can see my progress, pick what to practise, and always return to where I left the overview.

### Current situation
The app always opens straight in the play view. Navigation is only possible via the hamburger menu (session list) and the prev/next buttons. There is no visualisation of what is done and what is ahead.

### Mapping to the existing data model
| Overview concept | Existing data |
|---|---|
| Level (with subject) | a session in `Examples()` (`description` + `subtitle`) |
| Exercise icon | a progression of that session (`introduced` letters, builds on the previous one) |
| Playing an exercise | going through the progression's words in the existing play view |

### Solution
- New `LevelOverview` component (scrollable). Per level: title + subject (`subtitle`), then the exercise icons.
- Every exercise icon is an SVG circle showing the introduced letters. Icons have a constant vertical distance; the horizontal position follows a gentle left/right wave. A trail (SVG curve) connects each icon to the next.
- **Finished** exercises are shown in the accent colour with a check badge and an accent trail. **Unfinished** ones are the same icon, grayed out and faded. The first unfinished exercise is highlighted as the next one to do.
- Clicking an icon starts that exercise in the existing play view. After the last word of the exercise is guessed it is marked as finished and the app returns to the overview.
- A "Levels" button in the play header returns to the overview at any time.
- The overview restores its scroll position when returning from the play view (initially it scrolls to the next exercise).
- Finished exercises are persisted in `localStorage` (`completedLessons`) via a new `useLessonProgress` hook.

## Acceptance criteria
- App opens on the overview; levels scroll vertically; icons are equally spaced vertically and wave left/right.
- Finished vs. unfinished exercises are visually distinct (same icon, faded/gray when unfinished).
- Click on an icon opens the play view at that exercise's first word; finishing it returns to the overview at the previous scroll position with the exercise marked finished.
- Completion survives a page reload.

## Out of scope
Locking not-yet-reached exercises, XP/animations, migration of existing saved position into completed exercises.
