import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../App.css';

const navItems = [
  { path: 'add-employee', label: 'Add Employee' },
  { path: 'view-employee', label: 'View Employees' },
  { path: 'attendance-log', label: 'Attendance Log' },
  { path: 'site', label: 'Site' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-dot" />
        <div>
          <p className="eyebrow">Employee</p>
          <h3>Dashboard</h3>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const active = location.pathname.includes(item.path);
          return (
            <Link
              key={item.path}
              to={`/dashboard/${item.path}`}
              className={`nav-link ${active ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
