import { useAuth } from '../context/AuthContext';
import { ROLE_LABELS } from '../constants/roles';

export default function Navbar() {
  const { user, logout } = useAuth();
  const roleLabel = ROLE_LABELS[user?.role] || user?.role;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        AASTU Maintenance
        <span>| {roleLabel}</span>
      </div>
      <div className="navbar-right">
        <span className="navbar-user">{user?.full_name}</span>
        <button className="btn btn-outline" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}