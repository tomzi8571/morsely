import PropTypes from 'prop-types';
import {SessionMenu} from './SessionMenu.jsx';
import styles from './BottomBar.module.css';

const HomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 11l9-8 9 8"/>
        <path d="M5 10v10h5v-6h4v6h5V10"/>
    </svg>
);

// Bottom navigation: home (level overview) and the session menu, spread evenly.
export function BottomBar({examples, onHome, onSelectSession, refocusOnClose}) {
    return (
        <nav className={`${styles.bar} allowClick`} aria-label="Main navigation">
            <div className={styles.slot}>
                <SessionMenu examples={examples}
                             onSelectSession={onSelectSession}
                             refocusOnClose={refocusOnClose}
                             placement="up"/>
            </div>
            <div className={styles.slot}>
                <button type="button" className={styles.homeButton} onClick={onHome}
                        aria-label="Home (level overview)" title="Home (level overview)">
                    <HomeIcon/>
                </button>
            </div>
        </nav>
    );
}

BottomBar.propTypes = {
    examples: PropTypes.object.isRequired,
    onHome: PropTypes.func.isRequired,
    onSelectSession: PropTypes.func.isRequired,
    refocusOnClose: PropTypes.bool,
};
