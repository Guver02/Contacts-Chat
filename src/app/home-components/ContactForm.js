import React, { useContext, useState } from 'react';
import { FunctionsContext } from '../providers/FunctionsContext';
import './ContactForm.css'

function ContactForm() {

const {createContact} = useContext(FunctionsContext)
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(`Name: ${name}, Phone: ${phone}`);
  
    createContact({contact: name, number: phone}, (res) => {
        console.log(res)
    })

    };

  return (
    <form onSubmit={handleSubmit} className={'create-contact-container'}>
      <label htmlFor="name">Name:</label>
      <input type="text" id="name" name="name" value={name} onChange={(event) => setName(event.target.value)} required /><br />

      <label htmlFor="phone">Phone:</label>
      <input type="tel" id="phone" name="phone" value={phone} onChange={(event) => setPhone(event.target.value)} required /><br />

      <button type="submit">Create Contact</button>
      
    </form>
  );
}

export {ContactForm};
