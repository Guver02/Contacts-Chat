import React from 'react';
import styles from './UserMessage.module.css';

const UserMessage = ({ message }) => {
  return (
    <div className={styles.container}>
      <div className={styles.bubble}>{message}</div>
    </div>
  );
};

export default UserMessage;
