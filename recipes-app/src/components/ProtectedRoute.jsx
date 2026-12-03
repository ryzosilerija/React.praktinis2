import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Loader from './Loader';

// Renders nested routes only for logged-in users.
export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useContext(AuthContext);

  // Wait for the session to be restored before deciding to redirect.
  if (isLoading) return <Loader text="Tikrinama sesija..." />;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return <Outlet />;
}
