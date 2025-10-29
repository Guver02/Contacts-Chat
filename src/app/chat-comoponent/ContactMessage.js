import React from 'react';
import styles from './ContactMessage.module.css';

const ContactMessage = ({ contactObj, message }) => {
  const { contact, contact_image } = contactObj;
  const initial = contact ? contact.charAt(0).toUpperCase() : '?';

  return (
    <div className={styles.container}>
      {contact_image ? (
        <img src={contact_image} alt={contact} className={styles.avatar} />
      ) : (
        <div className={styles.initialAvatar}>{initial}</div>
      )}
      <div className={styles.bubble}>{message}</div>
    </div>
  );
};

export default ContactMessage;
