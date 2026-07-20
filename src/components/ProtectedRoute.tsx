import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface ProtectedRouteProps {
  user?: any;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ user }) => {
  const isAuth = user || localStorage.getItem('isAuthenticated') === 'true';

  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;