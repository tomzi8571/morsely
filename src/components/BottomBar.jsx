import PropTypes from 'prop-types';
import {SettingsMenu} from './SettingsMenu.jsx';
import styles from './BottomBar.module.css';

const HomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 11l9-8 9 8"/>
        <path d="M5 10v10h5v-6h4v6h5V10"/>
    </svg>
);

// Bottom navigation: home (level overview) and settings menu, spread evenly.
export function BottomBar({onHome, refocusOnClose, current = false}) {
    return (
        <nav className={`${styles.bar} allowClick`} aria-label="Main navigation">
            <div className={styles.slot}>
                <button type="button" className={styles.homeButton} onClick={onHome}
                        aria-current={current ? 'page' : undefined}
                        aria-label="Home (level overview)" title="Home (level overview)">
                    <HomeIcon/>
                </button>
            </div>
            <div className={styles.slot}>
                <SettingsMenu refocusOnClose={refocusOnClose} placement="up"/>
            </div>
        </nav>
    );
}

BottomBar.propTypes = {
    onHome: PropTypes.func.isRequired,
    refocusOnClose: PropTypes.bool,
    current: PropTypes.bool,
};
