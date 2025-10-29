import React from 'react';
import styles from './ContactInfo.module.css';
import { Phone, Mail } from 'lucide-react';

function ContactInfo({ contact }) {
    if (!contact) {
        return (
            <div className={styles.contactInfoContainer}>
                <p>No hay un contacto seleccionado.</p>
            </div>
        );
    }

    return (
        <div className={styles.contactInfoContainer}>
            <div className={styles.avatar}>
                {contact.contact_image ? (
                    <img src={contact.contact_image} alt={contact.contact} className={styles.avatar} />
                ) : (
                    <>{contact.contact.charAt(0).toUpperCase()}</>
                )}
                
            </div>
            <h2 className={styles.contactName}>{contact.contact}</h2>

            <div className={styles.infoSection}>
                <div className={styles.infoItem}>
                    <Phone size={20} />
                    <span>{contact.number || 'Sin número de teléfono'}</span>
                </div>
                <div className={styles.infoItem}>
                    <Mail size={20} />
                    <span>{contact.email || 'No se ha proporcionado un email'}</span>
                </div>
            </div>

            <div className={styles.actions}>
                <button>Llamar</button>
                <button>Editar</button>
            </div>
        </div>
    );
}

export { ContactInfo };