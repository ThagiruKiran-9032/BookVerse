import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  // If user is not authenticated, redirect to Login (/)
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // If authenticated, render protected child routes
  return <Outlet />;
}

export default ProtectedRoute;
