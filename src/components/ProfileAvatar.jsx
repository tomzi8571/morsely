import PropTypes from 'prop-types';
import {avatarUrl} from '../avatars/avatars.js';
import styles from './ProfileAvatar.module.css';

export function ProfileAvatar({avatar, size = 28}) {
    const url = avatarUrl(avatar);
    return (
        <span className={styles.avatar} aria-hidden="true"
              style={{width: size, height: size, fontSize: size * 0.8}}>
            {url ? <img src={url} alt="" width={size} height={size} draggable="false"/> : avatar}
        </span>
    );
}

ProfileAvatar.propTypes = {
    avatar: PropTypes.string.isRequired,
    size: PropTypes.number,
};
