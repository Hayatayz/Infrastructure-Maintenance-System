import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import { getReports, updateReport, getStats, getUsers } from '../api/api';

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [users, setUsers]     = useState([]);
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [tab, setTab]         = useState('reports');
  const [filter, setFilter]   = useState('All');

  useEffect(() => { fetchData(); }, []);

  async function fetchData() {
    try {
      const [reps, st, us] = await Promise.all([
        getReports(),
        getStats(),
        getUsers(),
      ]);
      setReports(reps.data.reports);
      setStats(st.data);
      setUsers(us.data.users);
    } catch (err) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await updateReport(id, { status });
      fetchData();
    } catch (err) {
      setError('Failed to update status');
    }
  }

  function getBadge(status) {
    const map = {
      'Pending':     'badge-pending',
      'Assigned':    'badge-assigned',
      'In Progress': 'badge-progress',
      'Completed':   'badge-completed',
      'Rejected':    'badge-rejected',
    };
    return `badge ${map[status] || 'badge-pending'}`;
  }

  const filtered = filter === 'All' ? reports : reports.filter(r => r.status === filter);

  function formatLocation(r) {
    if (r.block) return `Dorm Block ${r.block} — Room ${r.room_number}`;
    if (r.building_name) return `${r.building_name} — ${r.room_number}`;
    return r.room_number || '—';
  }

  if (loading) return <><Navbar /><div className="spinner" /></>;

  return (
    <>
      <Navbar />
      <div className="page fade-in">
        <BackButton to="/" label="Home" />
        <div className="page-header">
          <h1>Admin Dashboard</h1>
          <p>View all reports, statuses, and users across the campus</p>
        </div>

        {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

        {/* Stats */}
        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-num">{stats.total}</div>
              <div className="stat-label">Total</div>
            </div>
            <div className="stat-card">
              <div className="stat-num" style={{ color: 'var(--warning)' }}>{stats.pending}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card">
              <div className="stat-num" style={{ color: 'var(--info)' }}>{stats.assigned}</div>
              <div className="stat-label">Assigned</div>
            </div>
            <div className="stat-card">
              <div className="stat-num" style={{ color: 'var(--info)' }}>{stats.in_progress}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-num" style={{ color: 'var(--success)' }}>{stats.completed}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-num" style={{ color: 'var(--danger)' }}>{stats.rejected}</div>
              <div className="stat-label">Rejected</div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          <button
            className={`btn ${tab === 'reports' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setTab('reports')}
          >
            Reports
          </button>
          <button
            className={`btn ${tab === 'users' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setTab('users')}
          >
            Users
          </button>
        </div>

        {/* Reports Tab */}
        {tab === 'reports' && (
          <>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {['All', 'Pending', 'Assigned', 'In Progress', 'Completed', 'Rejected'].map(f => (
                <button
                  key={f}
                  className={`btn ${filter === f ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '6px 14px', fontSize: '13px' }}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Code</th>
                      <th>Reporter</th>
                      <th>Role</th>
                      <th>Location</th>
                      <th>Issue</th>
                      <th>Category</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Update</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr><td colSpan="9" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No reports found.</td></tr>
                    ) : (
                      filtered.map(r => (
                        <tr key={r.id}>
                          <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{r.request_code}</td>
                          <td>{r.reporter_name}</td>
                          <td style={{ textTransform: 'capitalize' }}>{r.reporter_role}</td>
                          <td>{formatLocation(r)}</td>
                          <td>{r.title}</td>
                          <td>{r.category}</td>
                          <td>{r.priority}</td>
                          <td><span className={getBadge(r.status)}>{r.status}</span></td>
                          <td>
                            <select
                              value={r.status}
                              onChange={e => handleStatusChange(r.id, e.target.value)}
                              style={{ width: 'auto', padding: '6px 10px', fontSize: '13px' }}
                            >
                              <option>Pending</option>
                              <option>Assigned</option>
                              <option>In Progress</option>
                              <option>Completed</option>
                              <option>Rejected</option>
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Users Tab */}
        {tab === 'users' && (
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Block / Dept</th>
                    <th>Status</th>
                    <th>Last Login</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td>{u.full_name}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '13px' }}>{u.username}</td>
                      <td style={{ fontSize: '13px' }}>{u.email}</td>
                      <td style={{ textTransform: 'capitalize' }}>{u.role}</td>
                      <td>{u.assigned_block ? `Block ${u.assigned_block}` : (u.department || '—')}</td>
                      <td>
                        <span className={`badge ${u.status === 'active' ? 'badge-completed' : 'badge-rejected'}`}>
                          {u.status}
                        </span>
                      </td>
                      <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {u.last_login ? new Date(u.last_login).toLocaleDateString() : 'Never'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </>
  );
}