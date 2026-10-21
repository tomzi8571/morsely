import {useState} from 'react';
import PropTypes from 'prop-types';
import {HeaderMenu} from "./HeaderMenu.jsx";
import styles from './AccountMenu.module.css';

const AccountIcon = (props) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
        <circle cx="12" cy="8" r="4" strokeWidth="2"/>
        <path strokeWidth="2" strokeLinecap="round" d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
);

const STATE_LABELS = {
    syncing: 'Syncing…',
    synced: 'Progress synced',
    offline: 'Offline, will retry. Progress is kept on this device.',
};

export function AccountMenu({sync, refocusOnClose = false}) {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    // Only offered when a storage backend is configured and reachable
    if (!sync?.available) return null;

    const run = (action) => async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            await action(userId, password);
            setPassword('');
        } catch (err) {
            setError(err?.message || 'Something went wrong. Please try again.');
        } finally {
            setBusy(false);
        }
    };

    return (
        <HeaderMenu
            summaryLabel="Account"
            summaryAriaLabel="Account"
            summaryIcon={<AccountIcon/>}
            defaultOpen={false}
            closeOnSelect={false}
            refocusOnClose={refocusOnClose}
        >
            {sync.session ? (
                <>
                    <div className={styles.status}>Signed in as <strong>{sync.session.userId}</strong></div>
                    <div className={styles.status}>{STATE_LABELS[sync.syncState]}</div>
                    <button type="button" onClick={() => sync.signOut()}>Sign out</button>
                </>
            ) : (
                <form className={styles.form} onSubmit={run(sync.signIn)}>
                    <input
                        type="text"
                        name="userId"
                        placeholder="User ID"
                        autoComplete="username"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {error && <div className={styles.error} role="alert">{error}</div>}
                    <div className={styles.actions}>
                        <button type="submit" disabled={busy}>Sign in</button>
                        <button type="button" disabled={busy} onClick={run(sync.signUp)}>Create account</button>
                    </div>
                    <div className={styles.status}>Sign in to keep your progress across browsers.</div>
                </form>
            )}
        </HeaderMenu>
    );
}

AccountMenu.propTypes = {
    sync: PropTypes.shape({
        available: PropTypes.bool,
        session: PropTypes.shape({userId: PropTypes.string}),
        syncState: PropTypes.string,
        signIn: PropTypes.func,
        signUp: PropTypes.func,
        signOut: PropTypes.func,
    }),
    refocusOnClose: PropTypes.bool,
};
