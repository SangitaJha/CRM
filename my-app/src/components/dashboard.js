import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AddEmployee from '../components/AddEmployee';
import ViewEmployee from '../components/ViewEmployee';
import AttendanceLog from '../components/AttendanceLog';

const Dashboard = () => {
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ padding: '20px', flex: 1 }}>
        <Routes>
          <Route path="add-employee" element={<AddEmployee />} />
          <Route path="view-employee" element={<ViewEmployee />} />
          <Route path="attendance-log" element={<AttendanceLog />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
