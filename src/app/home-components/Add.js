import React, { useState } from "react";
import { Modal } from "../modal";
import { ContactForm } from "./ContactForm";
import './Add.css'


function Add(params) {
    const [open, setOpen] = useState(false)

    return <div className="add-container"
    onClick={() => setOpen(!open)}>
        {open ?
        <span className="material-symbols-outlined">close</span>
        :
        <span className="material-symbols-outlined">add</span>
        }
        
        { open ?
        <Modal>
            <ContactForm></ContactForm>
        </Modal>
        : 
        <></>
        }
    </div>
}

export {Add}