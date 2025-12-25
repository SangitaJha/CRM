import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/login';
import Register from './components/register';
import Dashboard from './pages/Dashboard';

const RequireAuth = ({ children }) => {
  const isAuthenticated = Boolean(localStorage.getItem('sessionUser'));
  if (isAuthenticated) {
    return children;
  }
  return <Navigate to="/" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard/*"
          element={(
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          )}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;