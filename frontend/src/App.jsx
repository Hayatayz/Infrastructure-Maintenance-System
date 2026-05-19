import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import ProctorDashboard from './pages/ProctorDashboard';
import KeyOfficerDashboard from './pages/KeyOfficerDashboard';
import AdminDashboard from './pages/AdminDashboard';

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="spinner" />;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/login" />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={user ? <Navigate to={user.role === 'key_officer' ? '/dashboard/key-officer' : `/dashboard/${user.role}`} /> : <Login />} />
      <Route path="/register" element={<Navigate to="/register/student" replace />} />
      <Route path="/register/:role" element={<Register />} />

      <Route path="/dashboard/student" element={
        <ProtectedRoute roles={['student']}><StudentDashboard /></ProtectedRoute>
      } />
      <Route path="/dashboard/teacher" element={
        <ProtectedRoute roles={['teacher']}><TeacherDashboard /></ProtectedRoute>
      } />
      <Route path="/dashboard/proctor" element={
        <ProtectedRoute roles={['proctor']}><ProctorDashboard /></ProtectedRoute>
      } />
      <Route path="/dashboard/key-officer" element={
        <ProtectedRoute roles={['key_officer']}><KeyOfficerDashboard /></ProtectedRoute>
      } />
      <Route path="/dashboard/admin" element={
        <ProtectedRoute roles={['admin', 'technician', 'facility_manager']}><AdminDashboard /></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}