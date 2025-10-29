import React from "react";
import styles from './Welcome.module.css'


function Welcome () {

    return(
        <div className={styles.welcomeContainer}>
            <h1 className={styles.head}>¡Bienvenido!</h1>
            <img className={styles.image}
            src="assets/welcome.svg" alt="welcome"/>
            <span className={styles.textInfo}>Selecciona un contacto o crea uno para empezar a chatear</span>
        </div>
    )
}

export {Welcome}