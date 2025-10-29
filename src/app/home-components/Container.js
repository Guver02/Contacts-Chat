import React, { useContext, useState } from "react";
import { Chat } from "../chat-comoponent/Chat";
import styles from "./Container.module.css"
import { ChatList } from "./ChatList";
import { AnimatePresence, motion } from "framer-motion";
import { ItemsContext } from "../providers/ItemsContext";

function Container() {
    const { contact } = useContext(ItemsContext);
    const keyChat = contact ? contact.contact : null;

    return <div className={styles.appContainer}>
        <ChatList />
        <Chat />

    </div>
}

export { Container }