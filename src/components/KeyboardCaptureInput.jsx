import React, {useEffect, useRef, forwardRef, useImperativeHandle} from 'react';
import PropTypes from 'prop-types';
import { getLogger } from '../logger';

function isAllowedFocusTarget(next, selectors) {
    return !!next && typeof next.closest === 'function' &&
        selectors.some((sel) => next.matches?.(sel) || next.closest(sel));
}

const KeyboardCaptureInput = forwardRef(({
                                         value,
                                         onChange,
                                         onKeyDown,
                                         maxLength,
                                         enabled = false,
                                         className = 'text-container float-bottom-right',
                                         allowFocusLossSelectors = ['.theme-switcher', '.menu', '.menu-panel', '.allowClick'],
                                         autoFocus = false,
                                         ariaLabel = 'Type the Morse letters here',
                                     }, ref) => {
    const inputRef = useRef(null);
    const refocusTimer = useRef(null);
    const logger = getLogger('KeyboardCaptureInput');

    useImperativeHandle(ref, () => ({
        focusInput: (options = {preventScroll: true}) => {
            logger.debug("Focus input");
            inputRef.current?.focus(options);
        }
    }));

    // Initial focus when enabled
    useEffect(() => {
        if (!enabled || !autoFocus) return;
        inputRef.current?.focus({preventScroll: true});
    }, [enabled, autoFocus]);

    useEffect(() => () => clearTimeout(refocusTimer.current), []);

    // Restore focus on blur unless leaving to allowed UI
    const onBlur = (e) => {
        if (!enabled) return;

        const next = e?.relatedTarget || document.activeElement;
        if (isAllowedFocusTarget(next, allowFocusLossSelectors)) return;

        if (autoFocus) {
            logger.debug("Restoring focus");
            clearTimeout(refocusTimer.current);
            refocusTimer.current = setTimeout(() => inputRef.current?.focus({preventScroll: true}), 0);
        }
    };

    return (
        <input
            type="text"
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            maxLength={maxLength}
            onBlur={onBlur}
            ref={inputRef}
            className={className}
            inputMode="text"
            autoComplete="off"       // Disables autofill (passwords, cards, etc.)
            autoCorrect="off"        // Disables autocorrect
            autoCapitalize="none"    // Prevents automatic capitalization
            spellCheck={false}       // Disables spell checking
            name="nohint"            // Avoids triggering autofill heuristics
            aria-label={ariaLabel}
        />
    );
});

KeyboardCaptureInput.propTypes = {
    value: PropTypes.string,
    onChange: PropTypes.func,
    onKeyDown: PropTypes.func,
    maxLength: PropTypes.number,
    enabled: PropTypes.bool,
    className: PropTypes.string,
    allowFocusLossSelectors: PropTypes.arrayOf(PropTypes.string),
    autoFocus: PropTypes.bool,
    ariaLabel: PropTypes.string,
};

export {KeyboardCaptureInput};
