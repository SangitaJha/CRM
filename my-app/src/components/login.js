import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const users = useMemo(() => {
    const stored = JSON.parse(localStorage.getItem('users')) || [];
    return [{ username: 'admin', password: 'admin123' }, ...stored];
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const identity = username.trim();
    if (!identity || !password) {
      setError('Enter username/email and password.');
      return;
    }

    const match = users.find((u) => {
      const sameUser = u.username.toLowerCase() === identity.toLowerCase();
      const sameEmail = (u.email || '').toLowerCase() === identity.toLowerCase();
      return (sameUser || sameEmail) && u.password === password;
    });

    if (!match) {
      setError('Invalid username/email or password. Try admin / admin123.');
      return;
    }

    localStorage.setItem('sessionUser', match.username);
    navigate('/dashboard/add-employee');
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h2 className="auth-title">Employee Management Login</h2>
        <form className="form" onSubmit={handleLogin}>
          <label className="form-label">Username or Email</label>
          <input
            id="username"
            name="username"
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. admin or you@example.com"
          />

          <label className="form-label">Password</label>
          <input
            id="password"
            name="password"
            className="form-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />

          {error && <p className="form-error">{error}</p>}

          <button className="primary-btn" type="submit">Login</button>
        </form>
        <p className="auth-footer">
          Need an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
