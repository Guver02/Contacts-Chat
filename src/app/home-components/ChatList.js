import React, { useContext, useEffect, useState } from 'react';
import { ItemsContext } from '../providers/ItemsContext';
import styles from './ChatList.module.css';
import { LogoutModal } from './LogoutModal';
import { ChevronUp, Plus } from 'lucide-react';
import { UserCard } from '../chat-comoponent/UserCard';
import { ModalContext } from '../providers/ModalContext';
import { ContactForm } from './ContactForm';

function getFirstLetter(str) {
    return str.charAt(0);
}

function ChatList() {
    const { contacts, setContact } = useContext(ItemsContext);
    const [closeCard, setCloseCard] = useState(false)
    const {openModal} = useContext(ModalContext)    
    console.log(contacts)
    const handleChat = (contact) => {
        setContact(contact);
    }
    const [filteredContacts, setFilteredContacts] = useState(contacts)

    const handleSearch = (event) => {
        if (event.target.value === '') {
            setFilteredContacts(contacts)
        } else {const searchTerm = event.target.value.toLowerCase();
        const filtered = contacts.filter((contact) =>
            contact.contact.toLowerCase().includes(searchTerm)
        );
        setFilteredContacts(filtered);
        }
    }


    const handleAddContact = () => {
        openModal(<ContactForm/>)
    }

    return (
        <div className={styles.chatsContainer}>

            <div className={styles.headerContainer}>
                <div onClick={() => setCloseCard(!closeCard)}>
                    <ChevronUp />
                </div>
                <h2>Chats</h2>
            </div>

            <UserCard closeCard={!closeCard} handleSearch={handleSearch}/> 
        
            <div className={styles.contactsContainer}>
                <div className={styles.contactsHeader}>
                    <span>
                        Last chats
                    </span>
                    <div 
                    className={styles.plusIcon}
                    onClick={handleAddContact}>
                        <Plus/>
                    </div>
                </div>

                <ul className={styles.chatListContainer}>
                    {filteredContacts.map((elem, i) => (
                        <li key={i} className={styles.chatItem}
                            onClick={() => handleChat(elem)}>

                            <div className={styles.chatContent}>
                                {elem.contact_image ?
                                    <img className={styles.avatarImage} src={elem.contact_image} alt={elem.contact} />
                                    :
                                    <div className={styles.avatarCircle}>
                                    {getFirstLetter(elem.contact)}
                                    </div>
                                }

                                <div className={styles.chatData}>
                                    <h3>{elem.contact}</h3>
                                    <p>{elem.number ? elem.number : ''}</p>
                                </div>
                            </div>


                        </li>
                    ))}
                </ul>
            </div>

        </div>
    );
}

export { ChatList };
