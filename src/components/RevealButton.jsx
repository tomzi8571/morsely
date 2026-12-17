import PropTypes from 'prop-types';
import styles from './RevealButton.module.css';

const EyeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>
        <circle cx="12" cy="12" r="3"/>
    </svg>
);

// Floating button that briefly shows the next letter that hasn't been found yet.
export function RevealButton({onReveal}) {
    const label = 'Show the next letter';
    return (
        <button
            type="button"
            className={styles.reveal}
            onClick={onReveal}
            // Keep focus on the hidden input so the on-screen keyboard stays open
            onMouseDown={(e) => e.preventDefault()}
            aria-label={label}
            title={label}
        >
            <EyeIcon/>
        </button>
    );
}

RevealButton.propTypes = {
    onReveal: PropTypes.func.isRequired,
};
