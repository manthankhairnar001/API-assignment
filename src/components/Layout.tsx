import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

export const Layout: React.FC = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState<string>('User');

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('isAuthenticated');
    
    navigate('/login');
  };

  return (
    <div className="app-container">
      <nav className="top-navbar">
        <div className="navbar-left">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}
          >
            Users
          </NavLink>
        </div>

        <div className="navbar-right">
          <span className="navbar-user-text">
            Hi, {userName}
          </span>
          <button onClick={handleLogout} className="btn-logout-outline">
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-content-wrapper">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;