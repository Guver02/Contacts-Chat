import React, { createContext, useContext, useEffect, useState } from "react";
import { useFetchItems } from "../custom/useFetchItems";
import { Spinner } from "../UI-componentes/Spinner";
import { useAuth } from "./auth";

const ItemsContext = createContext()

function ItemsProvider({ children }) {
    const { myUserId } = useAuth()
    const [contact, setContact] = useState(null)
    const messagesUrl = 'api/v1/messages/get-all/' + myUserId
    const contactsUrl = 'api/v1/contacts/my-contacts/' + myUserId
    const userUrl = 'api/v1/auth/my-user/'+ myUserId

    const [user] = useFetchItems(userUrl);
    const [contacts, dispatchContacts, updateContacts, loadingContacts] = useFetchItems(contactsUrl)
    const [messages, dispatchMessages, updateMessages, loadingMessages] = useFetchItems(messagesUrl)

    const getMessages = () => {
        if (!contact) return null

        const conversation = messages.filter((elem) => {
            return (elem.senderid == myUserId &&
                elem.receiverid == contact.contactid) ||
                (elem.senderid == contact.contactid &&
                    elem.receiverid == myUserId)
        })

        return conversation
    }

    if (!loadingContacts &&
        messages) {

        return <ItemsContext.Provider value={
            {
                contacts, dispatchContacts, updateContacts,
                messages, dispatchMessages, updateMessages,
                contact, setContact, myUserId, getMessages,
                user
            }
        }>
            {children}
        </ItemsContext.Provider>
    }
    return <Spinner />

}

export { ItemsProvider, ItemsContext }