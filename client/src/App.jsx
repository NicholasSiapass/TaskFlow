import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Profile from './pages/Profile';
import Users from './pages/Users';
import AppLayout from './components/AppLayout';

function Protected({ children, admin = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen"><span className="spinner" />Loading TaskFlow...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
      <Route path="/dashboard" element={<Protected><AppLayout><Dashboard /></AppLayout></Protected>} />
      <Route path="/tasks" element={<Protected><AppLayout><Tasks /></AppLayout></Protected>} />
      <Route path="/profile" element={<Protected><AppLayout><Profile /></AppLayout></Protected>} />
      <Route path="/users" element={<Protected admin><AppLayout><Users /></AppLayout></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
