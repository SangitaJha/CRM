import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css'; // Assume custom CSS for styling

const Sidebar = () => {
    const location = useLocation();

    const navItems = [
        { path: 'add-employee', name: 'Add Employee' },
        { path: 'view-employee', name: 'View Employee' },
        { path: 'attendance-log', name: 'Attendance Log' },
        { path: 'site', name: 'Site' },
    ];

    return (
        <div className="sidebar p-3 bg-purple text-white" style={{ width: '250px', flexShrink: 0 }}>
            <h4 className="text-center mb-4">Job Attendance</h4>
            <ul className="nav flex-column">
                {navItems.map((item) => (
                    <li className="nav-item" key={item.path}>
                        <Link 
                            to={`/dashboard/${item.path}`} 
                            className={`nav-link text-white ${location.pathname.includes(item.path) ? 'active-link' : ''}`}
                        >
                            {item.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sidebar;