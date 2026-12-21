import {useState} from 'react';
import PropTypes from 'prop-types';
import {ProfileAvatar} from './ProfileAvatar.jsx';
import {AvatarPicker} from './AvatarPicker.jsx';
import {DEFAULT_AVATAR} from '../avatars/avatars.js';
import {THEMES} from '../hooks/useTheme.js';
import styles from './SettingsPage.module.css';

function AddProfileForm({onAdd, onCancel}) {
    const [name, setName] = useState('');
    const [avatar, setAvatar] = useState(DEFAULT_AVATAR);

    const submit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd(name, avatar);
    };

    return (
        <form className={styles.addForm} onSubmit={submit}>
            <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)}
                   placeholder="Name" aria-label="Profile name" maxLength={20} autoFocus/>
            <AvatarPicker value={avatar} onChange={setAvatar}/>
            <div className={styles.row}>
                <button type="submit" className={styles.primary} disabled={!name.trim()}>Add</button>
                <button type="button" className={styles.secondary} onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}

AddProfileForm.propTypes = {onAdd: PropTypes.func.isRequired, onCancel: PropTypes.func.isRequired};

function ProfileRow({profile, active, canDelete, onSwitch, onUpdate, onDelete}) {
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(profile.name);
    const [avatar, setAvatar] = useState(profile.avatar);

    const save = (e) => {
        e.preventDefault();
        onUpdate(profile.id, name, avatar);
        setEditing(false);
    };

    if (editing) {
        return (
            <li>
                <form className={styles.addForm} onSubmit={save}>
                    <div className={styles.profile}>
                        <ProfileAvatar avatar={avatar} size={32}/>
                        <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)}
                               aria-label="Profile name" maxLength={20} autoFocus/>
                    </div>
                    <AvatarPicker value={avatar} onChange={setAvatar}/>
                    <div className={styles.row}>
                        <button type="submit" className={styles.primary} disabled={!name.trim()}>Save</button>
                        <button type="button" className={styles.secondary} onClick={() => setEditing(false)}>Cancel</button>
                    </div>
                </form>
            </li>
        );
    }

    return (
        <li className={styles.profile}>
            <button type="button" className={styles.profileMain} onClick={() => onSwitch(profile.id)}
                    aria-current={active ? 'true' : undefined}>
                <ProfileAvatar avatar={profile.avatar} size={32}/>
                <span className={styles.profileName}>{profile.name}</span>
                {active && <span className={styles.badge}>Active</span>}
            </button>
            <button type="button" className={styles.secondary} onClick={() => setEditing(true)}
                    aria-label={`Edit ${profile.name}`}>Edit
            </button>
            {canDelete && (
                <button type="button" className={styles.danger} aria-label={`Delete ${profile.name}`}
                        onClick={() => window.confirm(`Delete profile "${profile.name}" and all its progress?`) && onDelete(profile.id)}>
                    Delete
                </button>
            )}
        </li>
    );
}

ProfileRow.propTypes = {
    profile: PropTypes.shape({id: PropTypes.string, name: PropTypes.string, avatar: PropTypes.string}).isRequired,
    active: PropTypes.bool,
    canDelete: PropTypes.bool,
    onSwitch: PropTypes.func.isRequired,
    onUpdate: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

export function SettingsPage({profiles, activeId, onSwitch, onAdd, onUpdate, onDelete, theme, onThemeChange}) {
    const [adding, setAdding] = useState(false);
    const version = import.meta.env.VITE_APP_VERSION || '';

    return (
        <main className={styles.page} aria-label="Settings">
            <h1 className={styles.title}>Morsely</h1>
            <h2 className={styles.subtitle}>Settings</h2>

            <section className={styles.section} aria-labelledby="settings-profiles">
                <h3 id="settings-profiles">Profiles</h3>
                <ul className={styles.profiles}>
                    {profiles.map((p) => (
                        <ProfileRow key={p.id} profile={p} active={p.id === activeId}
                                    canDelete={profiles.length > 1}
                                    onSwitch={onSwitch} onUpdate={onUpdate} onDelete={onDelete}/>
                    ))}
                </ul>
                {adding ? (
                    <AddProfileForm onCancel={() => setAdding(false)}
                                    onAdd={(name, avatar) => {
                                        onAdd(name, avatar);
                                        setAdding(false);
                                    }}/>
                ) : (
                    <button type="button" className={styles.primary} onClick={() => setAdding(true)}>
                        Add profile
                    </button>
                )}
            </section>

            <section className={styles.section} aria-labelledby="settings-themes">
                <h3 id="settings-themes">Themes</h3>
                <select className={styles.input} value={theme} aria-label="Theme"
                        onChange={(e) => onThemeChange(e.target.value)}>
                    {THEMES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
            </section>

            <section className={styles.section} aria-labelledby="settings-version">
                <h3 id="settings-version">Version</h3>
                <p>{version || 'unknown'}</p>
            </section>

            <section className={styles.section} aria-labelledby="settings-about">
                <h3 id="settings-about">About</h3>
                <p>Morsely &copy; {new Date().getFullYear()} Thomas Zillinger. All rights reserved.</p>
                <p className={styles.credit}>
                    Thank you to the <a href="https://github.com/jdecked/twemoji" target="_blank" rel="noreferrer">Twemoji</a>{' '}
                    project for the avatar icons. Graphics &copy; Twitter, Inc and other contributors, used under the{' '}
                    <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> license.
                </p>
            </section>
        </main>
    );
}

SettingsPage.propTypes = {
    profiles: PropTypes.array.isRequired,
    activeId: PropTypes.string.isRequired,
    onSwitch: PropTypes.func.isRequired,
    onAdd: PropTypes.func.isRequired,
    onUpdate: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    theme: PropTypes.string.isRequired,
    onThemeChange: PropTypes.func.isRequired,
};
