import React from "react";
import styles from './NotFoundUser.module.css'

function NotFoundUser ({contactName}) {

    return (
        <div className={styles.container}>
            <img className={styles.image}
            src='assets/not-found.svg' alt='not found'/>
            <span
            className={styles.textInfo}>{`Tu contacto ${contactName} no usa nuestro servicio :/`}</span>
        </div>
    )
}

export { NotFoundUser }