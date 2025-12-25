import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import AddEmployee from '../components/AddEmployee';
import ViewEmployee from '../components/ViewEmployee';
import AttendanceLog from '../components/AttendanceLog';
import Site from '../components/Site'; // For office location

const Dashboard = () => {
    return (
        <div className="d-flex">
            <Sidebar />
            <div className="content p-4">
                <Routes>
                    <Route path="add-employee" element={<AddEmployee />} />
                    <Route path="view-employee" element={<ViewEmployee />} />
                    <Route path="attendance-log" element={<AttendanceLog />} />
                    <Route path="site" element={<Site />} />
                    {/* Add route for EditEmployee, etc. */}
                </Routes>
            </div>
        </div>
    );
};
export default Dashboard;