import {useEffect, useRef, useState} from 'react';
import PropTypes from 'prop-types';
import {ProfileAvatar} from './ProfileAvatar.jsx';
import styles from './ProfileMenu.module.css';

const SettingsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="3" strokeWidth="2"/>
        <path strokeWidth="2" strokeLinecap="round"
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
);

// Avatar button for the bottom bar. Opens a drop-up with all profiles (click to switch)
// and the settings button in its top right corner.
export function ProfileMenu({profiles, activeId, onSwitch, onOpenSettings, refocusOnClose = false}) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef(null);
    const active = profiles.find((p) => p.id === activeId) ?? profiles[0];

    const close = () => {
        setOpen(false);
        if (refocusOnClose) document.querySelector('.text-container')?.focus?.({preventScroll: true});
    };

    useEffect(() => {
        if (!open) return;
        const onDown = (e) => {
            if (!rootRef.current?.contains(e.target)) setOpen(false);
        };
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onDown);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <div className={styles.root} ref={rootRef}>
            <button type="button" className={styles.trigger} aria-haspopup="menu" aria-expanded={open}
                    aria-label={`Profile: ${active.name}`} title={`Profile: ${active.name}`}
                    onClick={() => (open ? close() : setOpen(true))}>
                <ProfileAvatar avatar={active.avatar} size={32}/>
            </button>
            {open && (
                <div className={styles.panel} role="menu" aria-label="Profiles">
                    <button type="button" className={styles.settings} aria-label="Settings" title="Settings"
                            onClick={() => {
                                close();
                                onOpenSettings();
                            }}>
                        <SettingsIcon/>
                    </button>
                    <ul className={styles.list}>
                        {profiles.map((p) => (
                            <li key={p.id}>
                                <button type="button" role="menuitemradio" aria-checked={p.id === activeId}
                                        className={`${styles.item} ${p.id === activeId ? styles.current : ''}`}
                                        onClick={() => {
                                            close();
                                            if (p.id !== activeId) onSwitch(p.id);
                                        }}>
                                    <ProfileAvatar avatar={p.avatar} size={28}/>
                                    <span className={styles.name}>{p.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

ProfileMenu.propTypes = {
    profiles: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        avatar: PropTypes.string.isRequired,
    })).isRequired,
    activeId: PropTypes.string.isRequired,
    onSwitch: PropTypes.func.isRequired,
    onOpenSettings: PropTypes.func.isRequired,
    refocusOnClose: PropTypes.bool,
};
