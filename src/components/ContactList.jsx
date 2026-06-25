import { Link } from 'react-router-dom';
import { useState } from 'react';

function ContactList({ contacts, onDeleteContact, onUpdateContact }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  const startEdit = (contact) => {
    setEditingId(contact.id);
    setEditForm({
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      address: contact.address
    });
  };

  const handleChange = (event) => {
    setEditForm({
      ...editForm,
      [event.target.name]: event.target.value
    });
  };

  const saveEdit = (id) => {
    onUpdateContact(id, editForm);
    setEditingId(null);
  };

  return (
    <div className="page list-page">
      <h1>Contact List</h1>

      {contacts.length === 0 ? (
        <p>No contacts available.</p>
      ) : (
        <ul className="contact-list">
          {contacts.map((contact) => (
            <li key={contact.id} className="contact-item">
              {editingId === contact.id ? (
                <div className="edit-box">
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="phone"
                    value={editForm.phone}
                    onChange={handleChange}
                  />

                  <input
                    type="email"
                    name="email"
                    value={editForm.email}
                    onChange={handleChange}
                  />

                  <input
                    type="text"
                    name="address"
                    value={editForm.address}
                    onChange={handleChange}
                  />

                  <button onClick={() => saveEdit(contact.id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <div>
                  <Link to={`/contacts/${contact.id}`} className="contact-link">
                    {contact.name}
                  </Link>

                  <p>Phone: {contact.phone}</p>

                  <button onClick={() => startEdit(contact)}>Edit</button>

                  <button onClick={() => onDeleteContact(contact.id)}>
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ContactList;