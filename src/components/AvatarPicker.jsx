import {useState} from 'react';
import PropTypes from 'prop-types';
import {AVATAR_GROUPS, avatarLabel} from '../avatars/avatars.js';
import {ProfileAvatar} from './ProfileAvatar.jsx';
import styles from './AvatarPicker.module.css';

export function AvatarPicker({value, onChange}) {
    const current = AVATAR_GROUPS.find((g) => g.icons.includes(value));
    const [groupId, setGroupId] = useState((current ?? AVATAR_GROUPS[0]).id);
    const group = AVATAR_GROUPS.find((g) => g.id === groupId);

    return (
        <div className={styles.picker}>
            <div className={styles.tabs} role="tablist" aria-label="Avatar type">
                {AVATAR_GROUPS.map((g) => (
                    <button type="button" key={g.id} role="tab" aria-selected={g.id === groupId}
                            className={`${styles.tab} ${g.id === groupId ? styles.activeTab : ''}`}
                            onClick={() => setGroupId(g.id)}>
                        {g.label}
                    </button>
                ))}
            </div>
            <div className={styles.grid} role="radiogroup" aria-label="Avatar">
                {group.icons.map((id) => (
                    <button type="button" key={id} role="radio" aria-checked={id === value}
                            aria-label={avatarLabel(id)}
                            className={`${styles.choice} ${id === value ? styles.chosen : ''}`}
                            onClick={() => onChange(id)}>
                        <ProfileAvatar avatar={id} size={40}/>
                    </button>
                ))}
            </div>
        </div>
    );
}

AvatarPicker.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
};
