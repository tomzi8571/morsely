# Ideas

Status legend: `- [ ] Planned` is open. When an idea is implemented, change it to `- [x] Done` and add the user story
or PR, e.g. `- [x] Done (US-05, #7)`.

## [Learning Method]

### Adopt the Koch method for learning morse code

- **Strategy:** Implement the Koch method by introducing characters one at a time at full speed. Research the method,
  design lesson progression, and update UI to support incremental character introduction. (
  See [Wikipedia - Koch Method](https://en.wikipedia.org/wiki/Koch_curve))
- Next steps for full Koch compliance:
  Implement logic to track user accuracy for the current set of letters.
  Only unlock the next progression when mastery (e.g., 90% accuracy) is achieved.
  Ensure practice is always at full target speed.
- Currently we use this sequence of letters:
  E T I M A N S O R D L W J P K X C Y G Z Q H V F U I B
  The Koch method uses this sequence:
  K, M, U, R, E, S, N, A, P, T, L, W, I, ., J, Z, =, F, O, Y, ,, V, G, 5, /, Q, 9, 2, H, 3, 8, B, ?, 4, 7, C, 1, D, 6, 0, X
- [ ] Planned

### Add sentences

- **Strategy:** Integrate sentence exercises to improve real-world Morse code comprehension. Collect sample sentences,
  add to exercise flow, and provide feedback for sentence decoding.
- [ ] Planned

## [UI/UX]

### Fixing layout issues in mobile view

- **Strategy:** Review mobile layouts, identify problematic components, and adjust CSS for better responsiveness.
- [ ] Planned

## [Other Features]

### Add more exercises

- **Strategy:** Design and implement additional exercise types to diversify learning.
- [ ] Planned

### Add some interesting facts about morse code and history in between lessons

- **Strategy:** Curate facts and display them contextually during lessons to enhance engagement.
- Create a component 'FunFacts'
- Add it to App.jsx
- Make it display after each session, or after a certain number of lessons.
- Make the companent aware of the current state of the game (e.g., mastery, practice speed, etc.)
-
- [ ] Planned

### Add more audio

- **Strategy:** Source or generate more audio samples for practice and variety.
- [ ] Planned

## [Learning Method] (more)

### Listen mode

- **Strategy:** Play the sound of a letter or word and let the user type it. Web Audio tone with adjustable speed (WPM),
  pitch and Farnsworth spacing. This trains copying by ear and is the base for the Koch accuracy tracking above.
- [ ] Planned

### Send mode

- **Strategy:** Let the user key dots and dashes with the existing `MorseKeyIcon` and decode the timing.
- [ ] Planned

### Spaced repetition

- **Strategy:** Track accuracy per letter and show weak letters more often. Add review exercises with earlier letters at
  the end of each unit.
- [ ] Planned

### Real words, Q-codes and callsigns

- **Strategy:** Add exercises with ham-radio words, Q-codes and callsigns.
- [ ] Planned

## [Motivation]

### Daily goal and reminder

- **Strategy:** Daily lesson target with a push notification (the app is a PWA).
- [ ] Planned

### Achievements and XP

- **Strategy:** Badges for streaks, speed and finished units; optional XP.
- [ ] Planned

### Stats page

- **Strategy:** Accuracy per letter, a heatmap of weak letters and progress over time.
- [ ] Planned

### Hearts / lives (optional)

- **Strategy:** Optional Duolingo-style lives mechanic.
- [ ] Planned

## [Usability]

### Speed and tone settings

- **Strategy:** Settings for WPM, tone frequency and spacing.
- [ ] Planned

### Haptic and flash output

- **Strategy:** Vibrate or flash the screen as Morse, for accessibility.
- [ ] Planned

### Morse reference chart

- **Strategy:** Chart that can be opened at any time, plus a cheat sheet for the current unit.
- [ ] Planned

### Camera flashlight / microphone input

- **Strategy:** Decode Morse from real light or sound signals.
- [ ] Planned

## [Platform]

### Accounts and cloud sync

- **Strategy:** Sync progress across devices (today everything is in `localStorage`).
- [ ] Planned

### Export / import of progress

- **Strategy:** Cheap alternative to accounts: save and restore progress as a file.
- [ ] Planned

### Languages

- **Strategy:** Translated UI and further alphabets (e.g. Cyrillic, Japanese kana).
- [ ] Planned

### Automated tests and Lighthouse checks

- **Strategy:** Add unit/component tests and a Lighthouse check in CI; the repo has no tests today.
- [ ] Planned

## [Refactoring]

### Statistics module (own component, persisted in localStorage)

- **Strategy:** Move statistics out of `ExerciseStatusManager` (today only streak and high score in
  `exerciseStatistics`) into its own module/hook (e.g. `useStatistics`) with a small storage layer.
  It records all statistics of the whole application in `localStorage`, for every unit and exercise, so they can be
  evaluated later (stats page, weak-letter heatmap, spaced repetition).
- **Data to keep (per lesson attempt):** unit/progression/exercise, timestamp, duration, correct and total keystrokes
  (accuracy), hints used, per-letter correct/wrong counts, streak and high score. Use a versioned schema so it can
  be migrated, and keep the history append-only.
- **Consumers:** lesson success page (US-10), stats page, achievements.
- [x] Done (US-10, #13): `src/statistics/useStatistics.js`; history under `lessonAttempts` (versioned), streak/high score under `exerciseStatistics`.

## [Done]

Implemented ideas, with their user story (see [user-stories](user-stories/)).

### Level overview with exercise trail

- [x] Done (US-03, polished in US-06, US-07, US-09)

### Reveal hint for the next letter

- [x] Done (US-05)

### Bottom navigation bar (Home and Settings) on all pages

- [x] Done (US-04, US-08)

### Mobile viewport height and keyboard input fixes

- [x] Done (US-01, US-02)

## [Lesson Types]

### Reading drill (next to the current "Learn" lessons)

- **Strategy:** Keep practising reading Morse: repeat several fun words, later fun sentences. Used as the finisher of
  every unit and as one extra lesson in between the other lessons. The current lesson type is called `learn`, the new
  one `drill`. The type is set per lesson in `Examples.jsx` (`"type": "drill"`, default `learn`), together with the
  words and sentences to repeat.
- [ ] Planned

### Pattern to letter / letter to pattern

- **Strategy:** Show dots and dashes and let the user type the letter, or show a letter and let the user tap the
  pattern on the on-screen key (reuses `MorseKeySVG`).
- [ ] Planned

### Flash drill and timed sprint

- **Strategy:** One random letter of the unit at a time with a timer, and a 30 second sprint with a personal best per
  profile.
- [ ] Planned

### Weak-letter review

- **Strategy:** Build a review lesson from the letters the profile misses most, using the existing hint and keystroke
  records.
- [ ] Planned

### Blind typing

- **Strategy:** Hide the text after a short look and let the user type it from memory.
- [ ] Planned

### Match pairs and odd one out

- **Strategy:** Match letters to patterns in a grid, or spot the wrong letter in a set of look-alikes (E/I, U/V).
- [ ] Planned

### Listen and choose

- **Strategy:** Play a tone and let the user pick the letter from four options. Builds on Listen mode above.
- [ ] Planned
