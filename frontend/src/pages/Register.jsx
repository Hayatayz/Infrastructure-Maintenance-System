import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { register } from '../api/api';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';
import { DORM_BLOCKS, GIRLS_BLOCKS, KEY_OFFICE_BLOCKS, ROLE_LABELS } from '../constants/roles';

const VALID_ROLES = ['student', 'teacher', 'proctor', 'key_officer'];

export default function Register() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { role: roleParam } = useParams();
  const normalizedRole = roleParam?.replace(/-/g, '_');
  const role = VALID_ROLES.includes(normalizedRole) ? normalizedRole : 'student';
  const roleLabel = ROLE_LABELS[role] || 'User';

  const [form, setForm] = useState({
    full_name: '', username: '', email: '', phone: '',
    password: '', confirm_password: '',
    student_id_num: '', department: '', assigned_block: '',
  });
  const [error, setError] = useState('');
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
      if (user) logout();
      setSuccess('Account created! You can now login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  const blockOptions = role === 'key_officer' ? KEY_OFFICE_BLOCKS : DORM_BLOCKS;
  const blockLabel = role === 'key_officer'
    ? 'Assigned Building / Block (key office)'
    : 'Assigned Dorm Block';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav className="navbar">
        <div className="navbar-brand">AASTU Maintenance</div>
        <button className="btn btn-outline" onClick={() => navigate('/login')}>Login</button>
      </nav>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div className="card fade-in" style={{ width: '100%', maxWidth: '480px' }}>
          <BackButton to="/" />
          {user && (
            <p style={{ fontSize: '13px', color: 'var(--warning)', marginBottom: '12px', padding: '10px 12px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px' }}>
              You are logged in as {user.full_name} ({ROLE_LABELS[user.role] || user.role}).
              {' '}
              <span style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: '600' }} onClick={logout}>Log out</span>
              {' '}to register a different account, or continue below to create a new one.
            </p>
          )}
          <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>{roleLabel} Registration</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
            {role === 'key_officer'
              ? 'Create a Key Office staff account (separate from teacher). You will review classroom reports for your building block.'
              : `Create your ${roleLabel.toLowerCase()} account`}
          </p>

          <form onSubmit={handleSubmit}>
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

            {role === 'student' && (
              <div className="form-group">
                <label>Student ID</label>
                <input type="text" placeholder="e.g. ETS0123/14" value={form.student_id_num} onChange={e => update('student_id_num', e.target.value)} required />
              </div>
            )}

            {role === 'teacher' && (
              <div className="form-group">
                <label>Department</label>
                <input type="text" placeholder="e.g. Computer Science" value={form.department} onChange={e => update('department', e.target.value)} />
              </div>
            )}

            {(role === 'proctor' || role === 'key_officer') && (
              <div className="form-group">
                <label>{blockLabel}</label>
                <select value={form.assigned_block} onChange={e => update('assigned_block', e.target.value)} required>
                  <option value="">Select your block</option>
                  {blockOptions.map(b => (
                    <option key={b} value={b}>
                      {role === 'key_officer' ? (b.match(/^\d+$/) ? `Block ${b}` : b) : `Block ${b}${GIRLS_BLOCKS.includes(b) ? ' (Girls)' : ' (Boys)'}`}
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

            {error && <p className="error-msg" style={{ marginBottom: '12px' }}>{error}</p>}
            {success && <p style={{ color: 'var(--success)', marginBottom: '12px' }}>{success}</p>}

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
