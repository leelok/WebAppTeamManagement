import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Tasks from './pages/Tasks';
import './styles/main.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('dashboard');
  };

  if (loading) {
    return <div className="text-center mt-4"><div className="spinner"></div></div>;
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <main>
        {currentPage === 'dashboard' && <Dashboard user={user} />}
        {currentPage === 'projects' && <Projects user={user} />}
        {currentPage === 'tasks' && <Tasks user={user} />}
      </main>
    </>
  );
}

export default App;
