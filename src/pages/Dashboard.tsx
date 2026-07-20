import React, { useEffect, useState } from 'react';

export const Dashboard: React.FC = () => {
  const [sessionUser, setSessionUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const email = localStorage.getItem('userEmail') || 'khairnarmanthan22@gmail.com';
    const name = localStorage.getItem('userName') || 'Khairnarmanthan22';

    setSessionUser({ name, email });
  }, []);

  if (!sessionUser) return null;

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1 className="welcome-title">Welcome Back, {sessionUser.name}!</h1>
      
        </div>

        <h2 className="section-title">Account Profile Details</h2>
        <div className="details-grid">
          
          <div className="info-box">
            <span className="info-label">FULL NAME</span>
            <span className="info-value">{sessionUser.name}</span>
          </div>

          <div className="info-box">
            <span className="info-label">EMAIL ADDRESS</span>
            <span className="info-value">{sessionUser.email}</span>
          </div>

          <div className="info-box">
            <span className="info-label">ROLE</span>
            <div className="badge-container">
              <span className="role-pill">Admin</span>
            </div>
          </div>

          <div className="info-box">
            <span className="info-label">LAST LOGIN</span>
            <span className="info-value">{new Date().toLocaleDateString()}</span>
          </div>

        </div>
      </div>
    
  );
};

export default Dashboard;