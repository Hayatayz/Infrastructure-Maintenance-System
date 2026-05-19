import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">🏫 AASTU Maintenance</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-outline" onClick={() => navigate('/login')}>Login</button>
          <button className="btn btn-primary" onClick={() => navigate('/register')}>Register</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px 20px' }}>
        <div style={{ fontSize: '64px', marginBottom: '24px' }}>🏗️</div>
        <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '16px', lineHeight: 1.2 }}>
          AASTU Infrastructure<br />
          <span style={{ color: 'var(--primary)' }}>Maintenance System</span>
        </h1>
        <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '540px', marginBottom: '40px', lineHeight: 1.6 }}>
          Report broken chairs, faulty sockets, projector issues and more.
          Fast, simple, and trackable — for students, teachers, and staff.
        </p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '16px' }} onClick={() => navigate('/register')}>
            Get Started
          </button>
          <button className="btn btn-outline" style={{ padding: '14px 32px', fontSize: '16px' }} onClick={() => navigate('/login')}>
            Login
          </button>
        </div>
      </div>

      {/* Features */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', padding: '40px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
        {[
          { icon: '🎓', title: 'Students', desc: 'Report dorm issues — broken furniture, sockets, bulbs and more' },
          { icon: '👨‍🏫', title: 'Teachers', desc: 'Report classroom issues — projectors, doors, network problems' },
          { icon: '🔑', title: 'Proctors', desc: 'Manage and track reports from your assigned dorm block' },
          { icon: '⚙️', title: 'Admin', desc: 'Full system overview, user management and report control' },
        ].map(f => (
          <div key={f.title} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>{f.icon}</div>
            <h3 style={{ marginBottom: '8px' }}>{f.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.5 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '13px', borderTop: '1px solid var(--border)' }}>
        © 2026 AASTU Infrastructure Maintenance System
      </div>
    </div>
  );
}