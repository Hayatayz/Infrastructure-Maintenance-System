import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        AASTU Maintenance
        <span>| {user?.role?.toUpperCase()}</span>
      </div>
      <div className="navbar-right">
        <span className="navbar-user">👤 {user?.full_name}</span>
        <button className="btn btn-outline" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}