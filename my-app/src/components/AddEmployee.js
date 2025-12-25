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

const AddEmployee = ({ onAdd }) => {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    const required = ['username', 'email', 'phone', 'designation', 'joiningDate', 'password'];
    const missing = required.filter((key) => !form[key].trim());
    if (missing.length) {
      setMessage('Please complete all fields.');
      return;
    }

    const payload = {
      ...form,
      id: `emp-${Date.now()}`,
    };

    if (onAdd) {
      onAdd(payload);
    }

    setMessage('Employee added successfully.');
    setForm(emptyForm);
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Employee Creation</p>
          <h2>Add Employee</h2>
        </div>
        <span className="badge">Secure</span>
      </div>

      <form className="grid-form" onSubmit={handleSubmit}>
        <label className="form-group">
          <span>Username</span>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Jane Doe"
          />
        </label>

        <label className="form-group">
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="jane@company.com"
          />
        </label>

        <label className="form-group">
          <span>Phone</span>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="555-0123"
          />
        </label>

        <label className="form-group">
          <span>Designation</span>
          <input
            name="designation"
            value={form.designation}
            onChange={handleChange}
            placeholder="Product Manager"
          />
        </label>

        <label className="form-group">
          <span>Joining Date</span>
          <input
            name="joiningDate"
            type="date"
            value={form.joiningDate}
            onChange={handleChange}
          />
        </label>

        <label className="form-group">
          <span>Password</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Temporary password"
          />
        </label>

        <div className="form-actions">
          <button className="primary-btn" type="submit">Add Employee</button>
          {message && <p className="form-success">{message}</p>}
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;
