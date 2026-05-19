import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginApi } from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  async function login(username, password) {
    const res = await loginApi({ username, password });
    const { token, user } = res.data;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);

    // Redirect by role
    const routes = {
      student:  '/dashboard/student',
      teacher:  '/dashboard/teacher',
      proctor:  '/dashboard/proctor',
      key_officer: '/dashboard/key-officer',
      admin:    '/dashboard/admin',
      technician: '/dashboard/admin',
      facility_manager: '/dashboard/admin',
    };
    navigate(routes[user.role] || '/dashboard/student');
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}