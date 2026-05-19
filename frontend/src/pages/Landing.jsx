import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Users, BarChart3, Building2, KeyRound } from 'lucide-react';
export default function Landing() {
  const navigate = useNavigate();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      {/* Navbar */}
      <nav className="navbar" style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div className="navbar-brand">AASTU Infrastructure</div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>How it Works</button>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>Management</button>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>Resources</button>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '14px', fontWeight: '500' }}>Support</button>
          <div style={{ display: 'flex', gap: '8px', marginLeft: '32px', flexWrap: 'wrap' }}>
            <button className="btn btn-outline" onClick={() => navigate('/login')} style={{ padding: '8px 16px', fontSize: '14px' }}>Login</button>
            <button className="btn btn-outline" onClick={() => navigate('/register/student')} style={{ padding: '8px 16px', fontSize: '14px' }}>Student</button>
            <button className="btn btn-outline" onClick={() => navigate('/register/teacher')} style={{ padding: '8px 16px', fontSize: '14px' }}>Teacher</button>
            <button className="btn btn-outline" onClick={() => navigate('/register/proctor')} style={{ padding: '8px 16px', fontSize: '14px' }}>Proctor</button>
            <button className="btn" style={{ background: '#1f2937', color: '#fff', padding: '8px 16px', fontSize: '14px', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer' }} onClick={() => navigate('/register/key_officer')}>Key Office Register</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '60px 40px', maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'inline-block', background: 'rgba(20, 184, 166, 0.1)', color: 'var(--primary)', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', marginBottom: '24px' }}>
            AASTU Infrastructure Maintenance System
          </div>
          <h1 style={{ fontSize: '48px', fontWeight: '800', lineHeight: 1.2, marginBottom: '24px', color: 'var(--text)' }}>
            A Better Campus,<br />One Report at a Time.
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: 1.6, maxWidth: '480px' }}>
            For students, teachers, proctors, and Key Office staff who issue classroom keys — each role has its own account and dashboard.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button className="btn" style={{ background: '#1f2937', color: '#fff', padding: '12px 24px', fontSize: '14px', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate('/register/student')}>
              Student Register
            </button>
            <button className="btn btn-outline" style={{ padding: '12px 24px', fontSize: '14px' }} onClick={() => navigate('/register/key_officer')}>
              Key Office Register
            </button>
            <button className="btn btn-outline" style={{ padding: '12px 24px', fontSize: '14px' }} onClick={() => navigate('/login')}>
              Staff Login
            </button>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <div style={{ background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)', borderRadius: '20px', padding: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
            <div style={{ background: 'var(--surface)', borderRadius: '16px', padding: '40px', textAlign: 'center', minHeight: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)' }}>
              <Building2 size={80} color="var(--primary)" style={{ marginBottom: '20px' }} />
              <p style={{ fontSize: '16px', color: 'var(--text-muted)', marginBottom: '12px' }}>Campus Infrastructure</p>
              <div style={{ background: 'rgba(20, 184, 166, 0.1)', padding: '12px 20px', borderRadius: '8px', display: 'inline-block' }}>
                <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary)' }}>1,240+</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>Issues Resolved</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Designed for Our Community */}
      <section style={{ padding: '80px 40px', background: 'var(--surface2)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', fontWeight: '700', textAlign: 'center', marginBottom: '16px', color: 'var(--text)' }}>
            Designed for Our Community
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '16px', marginBottom: '60px', maxWidth: '600px', margin: '0 auto 60px' }}>
            Specific tools for every stakeholder to ensure infrastructure reliability across all departments and dormitories.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
            {[
              {
                icon: Users,
                title: 'Students',
                desc: 'Report dorm issues like sockets, bulbs, and furniture instantly. Tracking your request is as easy as checking your notifications.',
                features: ['Fast reporting', 'Real-time updates'],
                registerPath: '/register/student',
              },
              {
                icon: Building2,
                title: 'Proctors',
                desc: 'Digital dashboard for block management — no more manual room-to-room checks. Overview of entire block status at a glance.',
                features: ['Block-wide visibility', 'Digital inventory control'],
                dark: true,
                registerPath: '/register/proctor',
              },
              {
                icon: BarChart3,
                title: 'Teachers',
                desc: 'Report classroom equipment issues like projectors and doors easily. Focus on teaching while we handle the facility.',
                features: ['Quick facility reports', 'High priority flagging'],
                registerPath: '/register/teacher',
              },
              {
                icon: KeyRound,
                title: 'Key Office',
                desc: 'Staff who issue classroom keys review teacher facility reports for their building block before maintenance is dispatched.',
                features: ['Verify teacher reports', 'Building-block assignment'],
                registerPath: '/register/key_officer',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="card"
                style={{
                  background: item.dark ? '#1f2937' : 'var(--surface)',
                  color: item.dark ? 'var(--dark-text)' : 'var(--text)',
                  padding: '32px',
                  border: item.dark ? 'none' : '1px solid var(--border)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <item.icon
                  size={40}
                  color={item.dark ? 'var(--primary)' : 'var(--primary)'}
                  style={{ marginBottom: '20px' }}
                />
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px', color: item.dark ? 'var(--dark-text)' : 'var(--text)' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '14px', color: item.dark ? '#d1d5db' : 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {item.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                      <CheckCircle2 size={16} color="var(--primary)" />
                      <span style={{ color: item.dark ? '#d1d5db' : 'var(--text-muted)' }}>{f}</span>
                    </div>
                  ))}
                  {item.registerPath && (
                    <button
                      className={`btn ${item.dark ? '' : 'btn-outline'}`}
                      style={{ marginTop: '16px', width: '100%', fontSize: '13px', ...(item.dark ? { background: 'var(--primary)', color: '#fff', border: 'none' } : {}) }}
                      onClick={() => navigate(item.registerPath)}
                    >
                      {item.title === 'Key Office' ? 'Key Office Register' : 'Register'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 40px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '60px', color: 'var(--text)' }}>
              How it<br />Works
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {[
                { title: 'Identity & Categorize', desc: 'Notice an issue? Select the category—Electrical, Plumbing, or Furniture—and describe the problem with a few taps.' },
                { title: 'Submission & Verification', desc: 'Reports are logged instantly. Proctors verify dorm issues; Key Office staff verify teacher classroom reports for their building block before maintenance is dispatched.' },
                { title: 'Action & Completion', desc: 'Maintenance staff receive the work order. Once fixed, you receive a notification to confirm the resolution.' }
              ].map((step, idx) => (
                <div key={idx}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', justifyContent: 'center' }}>
            {['24h', '98%', '15'].map((stat, idx) => (
              <div key={idx} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '48px', fontWeight: '700', color: 'var(--primary)', marginBottom: '8px' }}>
                  {stat}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {idx === 0 ? 'Average Response Time' : idx === 1 ? 'Student Satisfaction' : 'Departments Served'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 40px', background: '#1f2937', color: 'white' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '24px', color: 'white' }}>
            Ready to maintain campus<br />excellence?
          </h2>
          <p style={{ fontSize: '16px', color: '#d1d5db', marginBottom: '40px', lineHeight: 1.6 }}>
            Join the digital transformation of AASTU Infrastructure. Reporting takes less than a minute.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn" style={{ background: 'var(--primary)', color: 'white', padding: '14px 28px', fontSize: '15px', border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate('/register/student')}>
              Student Register
            </button>
            <button className="btn btn-outline" style={{ padding: '14px 28px', fontSize: '15px', borderColor: '#4b5563', color: '#d1d5db' }} onClick={() => navigate('/register/key_officer')}>
              Key Office Register
            </button>
            <button className="btn btn-outline" style={{ padding: '14px 28px', fontSize: '15px', borderColor: '#4b5563', color: '#d1d5db' }} onClick={() => navigate('/register/proctor')}>
              Proctor Register
            </button>
            <button className="btn btn-outline" style={{ padding: '14px 28px', fontSize: '15px', borderColor: '#4b5563', color: '#d1d5db' }} onClick={() => navigate('/login')}>
              Staff Login
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px', background: 'var(--surface)', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '40px', marginBottom: '40px', textAlign: 'left' }}>
          <div>
            <div style={{ fontWeight: '700', color: 'var(--text)', marginBottom: '8px' }}>AASTU Infrastructure</div>
            <p style={{ fontSize: '12px' }}>Digital maintenance for a better campus.</p>
          </div>
          <div>
            <div style={{ fontWeight: '600', color: 'var(--text)', marginBottom: '12px', fontSize: '13px' }}>Quick Links</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', textAlign: 'left', fontSize: '12px' }}>Privacy Policy</button>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', textAlign: 'left', fontSize: '12px' }}>Terms of Use</button>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: '600', color: 'var(--text)', marginBottom: '12px', fontSize: '13px' }}>Support</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', textAlign: 'left', fontSize: '12px' }}>Contact Us</button>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', textAlign: 'left', fontSize: '12px' }}>Help Center</button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
          © 2026 AASTU Asmara Science and Technology University. All rights reserved.
        </div>
      </footer>
    </div>
  );
}