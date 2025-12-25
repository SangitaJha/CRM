import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const trimmedUser = username.trim();
    if (!trimmedUser || !email.trim() || !password) {
      setError('All fields are required.');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const exists = users.some((u) => u.username.toLowerCase() === trimmedUser.toLowerCase());
    if (exists || trimmedUser.toLowerCase() === 'admin') {
      setError('That username is already taken.');
      return;
    }

    const updated = [...users, { username: trimmedUser, email: email.trim(), password }];
    localStorage.setItem('users', JSON.stringify(updated));
    setSuccess('Registration successful. You can now log in.');
    setTimeout(() => navigate('/'), 800);
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h2 className="auth-title">Create an Account</h2>
        <form className="form" onSubmit={handleRegister}>
          <label className="form-label">Username</label>
          <input
            id="reg-username"
            name="username"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Choose a username"
          />

          <label className="form-label">Email</label>
          <input
            id="email"
            name="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            type="email"
          />

          <label className="form-label">Password</label>
          <input
            id="reg-password"
            name="password"
            className="form-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <button className="primary-btn" type="submit">Register</button>
        </form>
        <p className="auth-footer">
          Already registered? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
