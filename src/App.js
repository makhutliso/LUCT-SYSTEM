import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Auth from './Auth';
import Dashboard from './Dashboard';
import ReportForm from './ReportForm';

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role'));

  const handleLogin = (newToken, newRole) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('role', newRole);
    setToken(newToken);
    setRole(newRole);
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
  };

  return (
    <Router>
      <div
        className="container"
        style={{
          minHeight: '100vh',
          backgroundColor: '#e74c3c', // <-- red background
          padding: '0', // optional: remove default container padding
        }}
      >
        <nav
          className="navbar navbar-light justify-content-center"
          style={{
            backgroundColor: '#fff',
            boxShadow: '0px 3px 10px rgba(0,0,0,0.1)',
          }}
        >
          <span
            className="navbar-brand fw-bold text-uppercase text-center"
            style={{ fontSize: '24px', letterSpacing: '1px', color: '#fff' }} // optional: white text for contrast
          >
            LUCT Reporting App
          </span>
        </nav>

        <Routes>
          <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
          {token && role === 'lecturer' && (
            <Route path="/report" element={<ReportForm token={token} />} />
          )}
          {token && (
            <Route
              path="/dashboard"
              element={<Dashboard token={token} role={role} onLogout={handleLogout} />}
            />
          )}
          <Route path="*" element={<Navigate to="/auth" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
