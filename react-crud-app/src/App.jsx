import React, { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editId, setEditId] = useState(null);

  // 1. READ: Backend-ல் இருந்து Data-வை எடுத்து வருவது
  const fetchUsers = async () => {
    const res = await fetch('http://localhost:5000/api/users');
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. CREATE & UPDATE (Submit Handler)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE Process
      await fetch(`http://localhost:5000/api/users/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      setEditId(null);
    } else {
      // CREATE Process
      await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
    }

    setName('');
    setEmail('');
    fetchUsers(); // Table-ஐ Refresh பண்ணுறோம்
  };

  // Edit Button கிளிக் பண்ணும்போது Form-ல் Data-வை நிரப்ப
  const handleEdit = (user) => {
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  // 3. DELETE Process
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/users/${id}`, {
      method: 'DELETE',
    });
    fetchUsers(); // Table-ஐ Refresh பண்ணுறோம்
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h2>React + MySQL CRUD Application</h2>

      {/* CREATE / UPDATE FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ marginLeft: '10px' }}
        />
        <button type="submit" style={{ marginLeft: '10px' }}>
          {editId ? 'Update User' : 'Add User'}
        </button>
      </form>

      {/* READ TABLE */}
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => handleEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user.id)} style={{ marginLeft: '10px', color: 'red' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;