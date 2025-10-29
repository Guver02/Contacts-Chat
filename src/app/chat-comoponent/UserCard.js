import React, { useContext, useState } from 'react';
import styles from './UserCard.module.css';
import { ChevronDown, Search } from 'lucide-react';
import { ItemsContext } from '../providers/ItemsContext';

function UserCard({closeCard, handleSearch}) {
    const { user } = useContext(ItemsContext);
    const [imageError, setImageError] = useState(false);

    const initial = user.user ? user.user.charAt(0).toUpperCase() : '?';

    return (
        <div className={`${styles.card} ${closeCard ? styles.closeCard : ''}`}>
            {user.profile_image && !imageError ? (
                <img
                    src={user.profile_image}
                    alt="Profile"
                    className={styles.avatar}
                    onError={() => setImageError(true)}
                />
            ) : (
                <div className={styles.avatarFallback}>
                    {initial}
                </div>
            )}
            <div className={styles.name}>{user.user}</div>
            <div className={styles.statusWrapper}>
                <span className={styles.statusDot}></span>
                <button className={styles.statusButton}>
                    available <ChevronDown size={10} />
                </button>
            </div>
            <div className={styles.searchWrapper}>
                <Search className={styles.searchIcon} />
                <input
                    type="text"
                    placeholder="Search"
                    className={styles.searchInput}
                    onChange={handleSearch}
                />
            </div>
        </div>
    );
}

export { UserCard };
