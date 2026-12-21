import PropTypes from 'prop-types';
import styles from './ProfileAvatar.module.css';

export function ProfileAvatar({avatar, size = 28}) {
    return (
        <span className={styles.avatar} aria-hidden="true"
              style={{width: size, height: size, fontSize: size * 0.6}}>
            {avatar}
        </span>
    );
}

ProfileAvatar.propTypes = {
    avatar: PropTypes.string.isRequired,
    size: PropTypes.number,
};
