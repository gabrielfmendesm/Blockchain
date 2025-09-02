import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAdmin, bootstrapped } = useAuth();
  if (!bootstrapped) return null;
  if (!isAdmin) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;
