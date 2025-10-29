import React, { createContext, useContext, useEffect, useState } from "react";
import { ItemsContext } from "./ItemsContext";

const FunctionsContext = createContext()

function FunctionsProvider({ children }) {
    const { myUserId } = useContext(ItemsContext)
    const createContactUrl = `api/v1/contacts/create/${myUserId}`
    const contactsUrl = 'api/v1/contacts/my-contacts/27589e68-9991-4966-bd4c-8f4ac4b33fda'
    const createMessagetUrl = `api/v1/messages/create/${myUserId}`

    const createContact = async (createDates, callback) => {
        const res = await fetch(createContactUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(createDates)
        })
    }

    const createMessage = async (createDates, callback) => {
        const res = await fetch(createMessagetUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(createDates)
        })

        if (res.status == 200) {
            const data = await res.json()
            callback(data)
        }
    }

    return <FunctionsContext.Provider value={
        {
            createContact, createMessage
        }
    }>
        {children}
    </FunctionsContext.Provider>


}

export { FunctionsProvider, FunctionsContext }