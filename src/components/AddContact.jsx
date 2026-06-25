import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddContact({ onAddContact }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      formData.name.trim() === '' ||
      formData.phone.trim() === '' ||
      formData.email.trim() === '' ||
      formData.address.trim() === ''
    ) {
      setMessage('Please fill in all fields.');
      return;
    }

    const newContact = {
      id: Date.now().toString(),
      ...formData
    };

    onAddContact(newContact);

    setFormData({
      name: '',
      phone: '',
      email: '',
      address: ''
    });

    navigate('/contacts');
  };

  return (
    <div className="page add-page">
      <h1>Add Contact</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Enter address"
          value={formData.address}
          onChange={handleChange}
        />

        <button type="submit">Add Contact</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default AddContact;