import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface RequireAuthProps {
  role?: 'admin' | 'user';
}

/**
 * Demonstrates: Protected Routes, Route State, useLocation, Navigate
 */
export const RequireAuth: React.FC<RequireAuthProps> = ({ role }) => {
  const { isLoggedIn, user } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    // 💡 INTERVIEW: We pass the current location to state so we can redirect
    // the user back to the page they were trying to access after login.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role-based protection demonstration
  if (role && user?.role !== 'admin' && role === 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
