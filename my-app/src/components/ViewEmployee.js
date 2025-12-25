import React, { useState } from 'react';
import '../App.css';

const emptyForm = {
  username: '',
  email: '',
  phone: '',
  designation: '',
  joiningDate: '',
  password: '',
};

const ViewEmployee = ({ employees = [], onDelete, onUpdate }) => {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const startEdit = (emp) => {
    setEditingId(emp.id);
    setForm({ ...emp });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!editingId) return;
    if (onUpdate) {
      onUpdate(editingId, form);
    }
    cancelEdit();
  };

  const confirmDelete = (id) => {
    if (window.confirm('Delete this employee?')) {
      onDelete && onDelete(id);
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Directory</p>
          <h2>View Employees</h2>
        </div>
        <span className="badge">Live</span>
      </div>

      {employees.length === 0 ? (
        <p className="muted">No employees yet.</p>
      ) : (
        <div className="table-shell">
          <table className="data-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Designation</th>
                <th>Joining Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.username}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.joiningDate}</td>
                  <td className="table-actions">
                    <button className="ghost-btn" onClick={() => startEdit(emp)}>Edit</button>
                    <button className="danger-btn" onClick={() => confirmDelete(emp.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editingId && (
        <div className="panel edit-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Edit Employee</p>
              <h3>Edit Details</h3>
            </div>
          </div>
          <form className="grid-form" onSubmit={handleUpdate}>
            <label className="form-group">
              <span>Username</span>
              <input name="username" value={form.username} onChange={handleChange} />
            </label>
            <label className="form-group">
              <span>Email</span>
              <input name="email" type="email" value={form.email} onChange={handleChange} />
            </label>
            <label className="form-group">
              <span>Phone</span>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </label>
            <label className="form-group">
              <span>Designation</span>
              <input name="designation" value={form.designation} onChange={handleChange} />
            </label>
            <label className="form-group">
              <span>Joining Date</span>
              <input name="joiningDate" type="date" value={form.joiningDate} onChange={handleChange} />
            </label>
            <label className="form-group">
              <span>Password</span>
              <input name="password" type="password" value={form.password} onChange={handleChange} />
            </label>
            <div className="form-actions">
              <button className="primary-btn" type="submit">Update Employee</button>
              <button className="ghost-btn" type="button" onClick={cancelEdit}>Cancel Edit</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ViewEmployee;
