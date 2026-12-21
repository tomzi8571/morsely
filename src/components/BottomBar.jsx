import PropTypes from 'prop-types';
import {ProfileMenu} from './ProfileMenu.jsx';
import styles from './BottomBar.module.css';

const HomeIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 11l9-8 9 8"/>
        <path d="M5 10v10h5v-6h4v6h5V10"/>
    </svg>
);

// Bottom navigation: home (level overview) and the profile menu, spread evenly.
export function BottomBar({onHome, profiles, activeId, onSwitchProfile, onOpenSettings, refocusOnClose, current = false}) {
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
                <ProfileMenu profiles={profiles} activeId={activeId} onSwitch={onSwitchProfile}
                             onOpenSettings={onOpenSettings} refocusOnClose={refocusOnClose}/>
            </div>
        </nav>
    );
}

BottomBar.propTypes = {
    onHome: PropTypes.func.isRequired,
    profiles: PropTypes.array.isRequired,
    activeId: PropTypes.string.isRequired,
    onSwitchProfile: PropTypes.func.isRequired,
    onOpenSettings: PropTypes.func.isRequired,
    refocusOnClose: PropTypes.bool,
    current: PropTypes.bool,
};
