import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import ContactList from './components/ContactList.jsx';
import AddContact from './components/AddContact.jsx';
import ContactDetails from './components/ContactDetails.jsx';

import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

import initialContacts from './data/initialContacts.js';

import './App.css';

function App() {
  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem('contacts');

    if (savedContacts) {
      return JSON.parse(savedContacts);
    }

    return initialContacts;
  });

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (newContact) => {
    setContacts([...contacts, newContact]);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  const updateContact = (id, updatedContact) => {
    setContacts(
      contacts.map((contact) =>
        contact.id === id
          ? { ...contact, ...updatedContact }
          : contact
      )
    );
  };

  return (
    <Router>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/add"
            element={<AddContact onAddContact={addContact} />}
          />

          <Route
            path="/contacts"
            element={
              <ContactList
                contacts={contacts}
                onDeleteContact={deleteContact}
                onUpdateContact={updateContact}
              />
            }
          />

          <Route
            path="/contacts/:id"
            element={<ContactDetails contacts={contacts} />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;