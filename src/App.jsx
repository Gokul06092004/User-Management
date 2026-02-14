import { useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addOrUpdate = () => {
    if (!form.name || !form.email) return;

    if (editId) {
      setUsers(
        users.map((u) =>
          u.id === editId ? { ...u, name: form.name, email: form.email } : u
        )
      );
      setEditId(null);
    } else {
      setUsers([...users, { id: Date.now(), ...form }]);
    }

    setForm({ name: "", email: "" });
  };

  const editUser = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditId(user.id);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px", color: "#333" }}>
  User Management System
</h2>



      <div className="form">
        <input
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />

        <button onClick={addOrUpdate}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, i) => (
            <tr key={u.id}>
              <td>{i + 1}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => editUser(u)}>Edit</button>
              </td>
              <td>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
