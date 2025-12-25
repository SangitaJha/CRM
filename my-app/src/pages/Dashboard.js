import React, { useEffect, useMemo, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AddEmployee from '../components/AddEmployee';
import ViewEmployee from '../components/ViewEmployee';
import AttendanceLog from '../components/AttendanceLog';
import Site from '../components/Site';
import '../App.css';

const seedEmployees = [
  {
    id: 'emp-101',
    username: 'Ava Miller',
    email: 'ava.miller@aurora.com',
    phone: '555-0101',
    designation: 'HR Manager',
    joiningDate: '2023-02-14',
    password: 'welcome1',
  },
  {
    id: 'emp-102',
    username: 'Liam Chen',
    email: 'liam.chen@aurora.com',
    phone: '555-0102',
    designation: 'Engineering Lead',
    joiningDate: '2022-11-03',
    password: 'welcome1',
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState(() => {
    const stored = localStorage.getItem('employees');
    return stored ? JSON.parse(stored) : seedEmployees;
  });

  const [attendanceLogs, setAttendanceLogs] = useState(() => {
    const stored = localStorage.getItem('attendanceLogs');
    return stored ? JSON.parse(stored) : [];
  });

  const sessionUser = useMemo(() => localStorage.getItem('sessionUser') || 'Admin', []);

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('attendanceLogs', JSON.stringify(attendanceLogs));
  }, [attendanceLogs]);

  const handleAddEmployee = (employee) => {
    setEmployees((prev) => [...prev, employee]);
  };

  const handleUpdateEmployee = (id, updates) => {
    setEmployees((prev) => prev.map((emp) => (emp.id === id ? { ...emp, ...updates } : emp)));
  };

  const handleDeleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    setAttendanceLogs((prev) => prev.filter((log) => log.employeeId !== id));
  };

  const handleRecordAttendance = (entry) => {
    const payload = {
      ...entry,
      id: `att-${Date.now()}`,
    };
    setAttendanceLogs((prev) => [payload, ...prev]);
  };

  const handleLogout = () => {
    localStorage.removeItem('sessionUser');
    navigate('/');
  };

  return (
    <div className="dashboard-shell">
      <Sidebar />
      <div className="content">
        <header className="content-header">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>Dashboard</h1>
          </div>
          <div className="user-chip">
            <span className="chip-name">{sessionUser}</span>
            <button className="ghost-btn" onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <Routes>
          <Route path="add-employee" element={<AddEmployee onAdd={handleAddEmployee} />} />
          <Route
            path="view-employee"
            element={(
              <ViewEmployee
                employees={employees}
                onDelete={handleDeleteEmployee}
                onUpdate={handleUpdateEmployee}
              />
            )}
          />
          <Route
            path="attendance-log"
            element={(
              <AttendanceLog
                employees={employees}
                attendanceLogs={attendanceLogs}
                onRecord={handleRecordAttendance}
              />
            )}
          />
          <Route path="site" element={<Site />} />
          <Route path="*" element={<Navigate to="add-employee" replace />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
