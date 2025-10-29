import React, { useContext, useEffect, useState } from 'react';
import { ItemsContext } from '../providers/ItemsContext';
import { SocketContext } from '../providers/SocketContext';
import styles from './Chat.module.css';
import { Messages } from './Messages';
import { ContactInfo } from './ContactInfo';
import { AnimatePresence, motion } from 'framer-motion';
import { NotFoundUser } from './NotFoundUser';
import { Welcome } from './Welcome';

function Chat() {
    const { contact, dispatchMessages } = useContext(ItemsContext);
    const { socket } = useContext(SocketContext);
    const [view, setView] = useState('messages');
    const keyContact = contact ? contact.contactid : null;


    useEffect(() => {
        socket.on('receiveMessage', (data) => {
            console.log(data);
            dispatchMessages({ type: 'CREATE', payload: { body: data } });
        });
    }, []);

    useEffect(() => {
        setView('messages');
    }, [contact]);

    if (!contact) return (
        <Welcome/>
    );

    return (
        <AnimatePresence mode="wait">
            <motion.div
                className={styles.chat}
                key={keyContact}
                initial={{ opacity: 0, scale: 0.97, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 20 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
            >
                <div className={styles.chatHeader}>
                    <span>{contact.contact}</span>
                    <div>
                        <button
                            onClick={() => setView('messages')}
                            disabled={view === 'messages'}
                            className={`${styles.buttonHeader} ${view === 'messages' ? styles.active : ''}`}>
                            Mensajes
                        </button>
                        <button
                            onClick={() => setView('info')}
                            disabled={view === 'info'}
                            className={`${styles.buttonHeader} ${view === 'info' ? styles.active : ''}`}>
                            Información
                        </button>
                    </div>
                </div>


                <AnimatePresence mode="wait" initial={false}>
                    {view === 'messages' && (
                        <motion.div
                            className={styles.motionContainer}
                            key="messages"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                            {contact.contactid ?
                                <Messages />
                                :
                                <NotFoundUser contactName={contact.contact} />
                            }
                        </motion.div>
                    )}
                    {view === 'info' && (
                        <motion.div
                            className={styles.motionContainer}
                            key="info"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                            <ContactInfo contact={contact} />
                        </motion.div>
                    )}
                </AnimatePresence>



            </motion.div>
        </AnimatePresence>
    );
}

export { Chat };
