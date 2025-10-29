import React, { useRef } from "react";
import { useContext, useEffect, useState } from "react";
import { FunctionsContext } from "../providers/FunctionsContext"
import styles from "./Chat.module.css";
import { Send } from "lucide-react";
import { ItemsContext } from "../providers/ItemsContext";
import UserMessage from "./UserMessage";
import ContactMessage from "./ContactMessage";
import { SocketContext } from "../providers/SocketContext";

function Messages() {
    const [inputValue, setInputValue] = useState('');
    const [conversation, setConversation] = useState([]);
    const { socket } = useContext(SocketContext);
    const scrollRef = useRef(null);
    const { createMessage } = useContext(FunctionsContext)
    const { updateMessages, myUserId, getMessages, contact, dispatchMessages, messages } = useContext(ItemsContext);

    useEffect(() => {
        setConversation(getMessages());
    }, [contact, messages]);

    useEffect(() => {
        if (!socket) return;

        socket.off('receiveMessage');
        socket.on('receiveMessage', handleReceiveMessage);

        return () => {
            socket.off('receiveMessage', handleReceiveMessage);
        };
    }, [socket]);

    const handleReceiveMessage = (data) => {
            dispatchMessages({ type: 'CREATE', payload: { body: data } });
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [conversation]);

    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();


        dispatchMessages({
            type: 'CREATE',
            payload: {
                body: {
                    id: 'provitional Id',
                    senderid: myUserId,
                    receiverid: contact.contactid,
                    content: inputValue,
                },
            },
        });

        createMessage(
            {
                senderid: myUserId,
                receiverid: contact.contactid,
                content: inputValue,
            },
            () => {
                updateMessages();
            }
        );

        socket.emit('sendMessage', {
            id: 'provitional Id' + Math.random(),
            senderid: myUserId,
            receiverid: contact.contactid,
            content: inputValue,
        });

        setInputValue('');
    };

    return (
        <>
            <div className={styles.scrollContainer} id="messages" ref={scrollRef}>

                <div className={styles.messages}>

                    {conversation.map((elem, index) => {
                        if (elem.senderid === myUserId)
                            return <UserMessage key={elem.id} message={elem.content} />

                        return <ContactMessage key={elem.id} contactObj={contact} message={elem.content} />
                    })}

                </div>

            </div>

            <form onSubmit={handleSubmit} className={styles.sendContainer}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    placeholder={`Write your Message...`} />
                <button type="submit"><Send /></button>
            </form>
        </>
    )
}

export { Messages }