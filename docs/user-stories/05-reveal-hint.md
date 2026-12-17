# US-05: Reveal hint button

**Type:** New feature

## Description
As a learner, I want a "Reveal" icon at the bottom right of the play view that briefly shows the next letter I haven't found yet, so I can get unstuck without revealing the whole word.

### Current situation
The only help is Ctrl, which toggles the answer for **all** letters. It is undiscoverable (no UI), not available on touch devices, and gives away the full word.

### Solution
- `RevealButton` (eye icon) floating at the bottom right of the play area, above the bottom bar.
- The manager (`ExerciseStatusManager`) tracks `hintIndex`: the next unfound position (`keyboard.length`). `showHint()` sets it and clears it after 1 s, or immediately when the user types or the exercise changes.
- `Sentence`/`Letter` show only that letter (highlighted in the accent colour; a space is shown as `␣`).
- The button doesn't take focus away from the hidden input, so the on-screen keyboard stays open.
- Using the hint does not affect the streak. The Ctrl "reveal all" shortcut stays unchanged.

## Acceptance criteria
- Tapping the eye shows exactly the next unfound letter for ~1 s, then hides it again.
- Typing a letter (or moving to another exercise) hides the hint immediately.
- Nothing happens once the whole word is found.
- The keyboard stays open on mobile when tapping the button.
