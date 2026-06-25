import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/add">Add Contact</Link>
      <Link to="/contacts">Contact List</Link>
    </nav>
  );
}

export default Navbar;