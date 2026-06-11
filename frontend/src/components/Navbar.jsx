import React from 'react';

export default function Navbar({ user, onLogout }) {
  const handleLogout = () => {
    localStorage.removeItem('user');
    onLogout();
  };

  return (
    <nav className="navbar">
      <div className="container flex-between">
        <div className="navbar-brand">📋 Task Manager</div>
        <ul className="navbar-nav">
          <li><a href="/dashboard" className="nav-link">Dashboard</a></li>
          <li><a href="/projects" className="nav-link">Projects</a></li>
          <li><a href="/tasks" className="nav-link">Tasks</a></li>
          <li style={{ borderLeft: '1px solid #e5e7eb', paddingLeft: '2rem' }}>
            <span style={{ marginRight: '1rem' }}>👤 {user?.username}</span>
            <button className="btn btn-small btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
