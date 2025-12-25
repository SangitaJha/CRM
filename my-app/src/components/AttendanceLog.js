import React, { useState } from 'react';
import '../App.css';

const AttendanceLog = ({ employees = [], attendanceLogs = [], onRecord }) => {
  const [entry, setEntry] = useState({
    employeeId: '',
    status: 'Present',
    checkIn: '',
    checkOut: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEntry((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!entry.employeeId || !entry.checkIn || !entry.checkOut) {
      setError('Employee, check in, and check out are required.');
      return;
    }

    onRecord && onRecord(entry);
    setEntry({ employeeId: '', status: 'Present', checkIn: '', checkOut: '' });
  };

  const employeeName = (id) => employees.find((emp) => emp.id === id)?.username || 'Unknown';

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Attendance</p>
          <h2>Attendance Log</h2>
        </div>
        <span className="badge">Up to date</span>
      </div>

      <form className="grid-form" onSubmit={handleSubmit}>
        <label className="form-group">
          <span>Select Employee</span>
          <select name="employeeId" value={entry.employeeId} onChange={handleChange}>
            <option value="">Choose employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>{emp.username}</option>
            ))}
          </select>
        </label>

        <label className="form-group">
          <span>Status</span>
          <select name="status" value={entry.status} onChange={handleChange}>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </label>

        <label className="form-group">
          <span>Check In</span>
          <input
            name="checkIn"
            type="datetime-local"
            value={entry.checkIn}
            onChange={handleChange}
          />
        </label>

        <label className="form-group">
          <span>Check Out</span>
          <input
            name="checkOut"
            type="datetime-local"
            value={entry.checkOut}
            onChange={handleChange}
          />
        </label>

        <div className="form-actions">
          <button className="primary-btn" type="submit">Record Attendance</button>
          {error && <p className="form-error">{error}</p>}
        </div>
      </form>

      <div className="table-shell">
        <h3 className="table-title">Recent Records</h3>
        {attendanceLogs.length === 0 ? (
          <p className="muted">No attendance recorded yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Status</th>
                <th>Check In</th>
                <th>Check Out</th>
              </tr>
            </thead>
            <tbody>
              {attendanceLogs.map((log) => (
                <tr key={log.id}>
                  <td>{employeeName(log.employeeId)}</td>
                  <td>
                    <span className={`pill ${log.status === 'Present' ? 'pill-green' : 'pill-amber'}`}>
                      {log.status}
                    </span>
                  </td>
                  <td>{log.checkIn}</td>
                  <td>{log.checkOut}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AttendanceLog;
