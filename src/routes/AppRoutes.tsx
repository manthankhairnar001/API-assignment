import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import UserList from '../pages/UserList';
import UserInfo from '../pages/UserDetails';
import { ProtectedRoute } from '../components/ProtectedRoute';
import Layout from '../components/Layout';

interface AppRoutesProps {
  user: any;
  onLogout: () => void;
  setUser: React.Dispatch<React.SetStateAction<any>>;
}

export const AppRoutes = ({ user, onLogout, setUser }: AppRoutesProps) => {
  return (
    <Routes>
      <Route path="/login" element={<Login setUser={setUser} />} />

      <Route element={<ProtectedRoute user={user} />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/users/:id" element={<UserInfo />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;