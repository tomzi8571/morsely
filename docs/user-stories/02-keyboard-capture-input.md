# US-02: Make the keyboard capture input accessible and robust

**Type:** Bugfix + Refactoring

## Description
As a user (incl. screen reader users) I want the hidden practice input to be accessible and not fight the browser focus, so typing works reliably on desktop and mobile.

### Problem
`KeyboardCaptureInput.jsx`:
- **Bug (a11y):** `aria-hidden` is set on an input that is focused and receives all typing. Screen readers cannot announce it, and it is invalid ARIA.
- **Bug:** `KeyboardCaptureInput.PropTypes = {...}` is a typo (should be `propTypes`), so props are never validated.
- `onBlur` builds a large debug object (`matches`/`closest` for every selector) on every blur, even when logging is off, and the `setTimeout` refocus is never cancelled on unmount.
- Misleading comments (`inputMode="text"` does not "prevent suggestions").

### Solution
- Replace `ariaHidden` with an `ariaLabel` prop (default "Type the Morse letters here") and set `aria-label` instead of `aria-hidden`.
- Rename `PropTypes` to `propTypes`.
- Extract `isAllowedFocusTarget(next, selectors)` helper; drop the debug object.
- Keep the timeout id in a ref and clear it on unmount and before scheduling a new one.
- Correct the comments.

## Acceptance criteria
- Input has an accessible name and is not `aria-hidden`.
- PropTypes validation is active.
- Focus restoration behaviour is unchanged (menus/`.allowClick` elements can still take focus).
