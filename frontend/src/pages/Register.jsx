import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../api/api';

const DORM_BLOCKS = ['02','03','04','05','06','07','08','09','10','11','12','13','14','15','16','17','18','19','20'];
const GIRLS_BLOCKS = ['02','03','04','05','06','08'];

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState('student');
  const [form, setForm] = useState({
    full_name: '', username: '', email: '', phone: '',
    password: '', confirm_password: '',
    student_id_num: '', department: '', assigned_block: '',
  });
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  function update(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm_password) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await register({ ...form, role });
      setSuccess('Account created! You can now login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      console.error('Register error', err);
      setError(err.response?.data?.error || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav className="navbar">
        <div className="navbar-brand">🏫 AASTU Maintenance</div>
        <button className="btn btn-outline" onClick={() => navigate('/login')}>Login</button>
      </nav>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div className="card fade-in" style={{ width: '100%', maxWidth: '480px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>Create Account</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>Join the AASTU Maintenance System</p>

          {/* Role Selector */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
            {['student', 'teacher', 'proctor'].map(r => (
              <button
                key={r}
                type="button"
                className={`btn ${role === r ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, padding: '8px', fontSize: '13px', textTransform: 'capitalize' }}
                onClick={() => setRole(r)}
              >
                {r === 'student' ? '🎓' : r === 'teacher' ? '👨‍🏫' : '🔑'} {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Common Fields */}
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Your full name" value={form.full_name} onChange={e => update('full_name', e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Username</label>
              <input type="text" placeholder="Choose a username" value={form.username} onChange={e => update('username', e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="your@email.com" value={form.email} onChange={e => update('email', e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input type="text" placeholder="09xxxxxxxx" value={form.phone} onChange={e => update('phone', e.target.value)} required />
            </div>

            {/* Student specific */}
            {role === 'student' && (
              <div className="form-group">
                <label>Student ID</label>
                <input type="text" placeholder="e.g. ETS0123/14" value={form.student_id_num} onChange={e => update('student_id_num', e.target.value)} required />
              </div>
            )}

            {/* Teacher specific */}
            {role === 'teacher' && (
              <div className="form-group">
                <label>Department</label>
                <input type="text" placeholder="e.g. Computer Science" value={form.department} onChange={e => update('department', e.target.value)} />
              </div>
            )}

            {/* Proctor specific */}
            {role === 'proctor' && (
              <div className="form-group">
                <label>Assigned Dorm Block</label>
                <select value={form.assigned_block} onChange={e => update('assigned_block', e.target.value)} required>
                  <option value="">Select your block</option>
                  {DORM_BLOCKS.map(b => (
                    <option key={b} value={b}>
                      Block {b} {GIRLS_BLOCKS.includes(b) ? '(Girls)' : '(Boys)'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="Create a password" value={form.password} onChange={e => update('password', e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input type="password" placeholder="Repeat your password" value={form.confirm_password} onChange={e => update('confirm_password', e.target.value)} required />
            </div>

            {error   && <p className="error-msg" style={{ marginBottom: '12px' }}>⚠️ {error}</p>}
            {success && <p style={{ color: 'var(--success)', marginBottom: '12px' }}>✅ {success}</p>}

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <span style={{ color: 'var(--primary)', cursor: 'pointer' }} onClick={() => navigate('/login')}>Login</span>
          </p>
        </div>
      </div>
    </div>
  );
}