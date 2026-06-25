import { useParams, Link } from 'react-router-dom';

function ContactDetails({ contacts }) {
  const { id } = useParams();

  const contact = contacts.find((item) => item.id === id);

  if (!contact) {
    return (
      <div className="page">
        <h1>Contact Not Found</h1>
        <Link to="/contacts">Back to Contact List</Link>
      </div>
    );
  }

  return (
    <div className="page details-page">
      <h1>Contact Details</h1>

      <div className="details-card">
        <p><strong>Name:</strong> {contact.name}</p>
        <p><strong>Phone:</strong> {contact.phone}</p>
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Address:</strong> {contact.address}</p>
      </div>

      <Link to="/contacts">Back to Contact List</Link>
    </div>
  );
}

export default ContactDetails;