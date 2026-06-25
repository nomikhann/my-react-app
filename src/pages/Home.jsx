function Home() {
  return (
    <div className="page home-page">
      <h1>Contact Manager SPA</h1>

      <p>
        This is a small single-page React application created with React Router.
      </p>

      <div className="info-box">
        <h3>Home View</h3>
        <p>This page explains the purpose of the application.</p>

        <h3>Add Contact View</h3>
        <p>This view uses a controlled form to add a new contact.</p>

        <h3>Contact List View</h3>
        <p>This view displays all contacts and allows editing or deleting them.</p>

        <h3>Contact Details View</h3>
        <p>This view uses a dynamic route to show full details of one contact.</p>
      </div>
    </div>
  );
}

export default Home;