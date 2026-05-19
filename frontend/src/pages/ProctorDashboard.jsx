import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import { getReports, updateReport, getStats } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function ProctorDashboard() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [filter, setFilter]   = useState('All');

  useEffect(() => { fetchData(); }, []);

  async function fetchData() {
    try {
      const [reps, st] = await Promise.all([getReports(), getStats()]);
      setReports(reps.data.reports);
      setStats(st.data);
    } catch { setError('Failed to load data'); }
    finally { setLoading(false); }
  }

  async function handleStatusChange(id, status) {
    try {
      await updateReport(id, { status });
      fetchData();
    } catch { setError('Failed to update status'); }
  }

  function getBadge(status) {
    const map = { 'Pending': 'badge-pending', 'Assigned': 'badge-assigned', 'In Progress': 'badge-progress', 'Completed': 'badge-completed', 'Rejected': 'badge-rejected' };
    return `badge ${map[status] || 'badge-pending'}`;
  }

  const filtered = filter === 'All' ? reports : reports.filter(r => r.status === filter);

  if (loading) return <><Navbar /><div className="spinner" /></>;

  return (
    <>
      <Navbar />
      <div className="page fade-in">
        <BackButton to="/" label="Home" />
        <div className="page-header">
          <h1>Block {user?.assigned_block} — Proctor Dashboard</h1>
          <p>Managing dorm reports for Block {user?.assigned_block}</p>
        </div>

        {error && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

        {stats && (
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-num">{reports.length}</div><div className="stat-label">My Block Total</div></div>
            <div className="stat-card"><div className="stat-num" style={{ color: 'var(--warning)' }}>{reports.filter(r => r.status === 'Pending').length}</div><div className="stat-label">Pending</div></div>
            <div className="stat-card"><div className="stat-num" style={{ color: 'var(--info)' }}>{reports.filter(r => r.status === 'In Progress').length}</div><div className="stat-label">In Progress</div></div>
            <div className="stat-card"><div className="stat-num" style={{ color: 'var(--success)' }}>{reports.filter(r => r.status === 'Completed').length}</div><div className="stat-label">Completed</div></div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {['All', 'Pending', 'Assigned', 'In Progress', 'Completed', 'Rejected'].map(f => (
            <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '6px 14px', fontSize: '13px' }} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Code</th><th>Student</th><th>Student ID</th><th>Room</th><th>Issue</th><th>Category</th><th>Priority</th><th>Status</th><th>Update</th></tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="9" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No reports for Block {user?.assigned_block}.</td></tr>
                ) : filtered.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{r.request_code}</td>
                    <td>{r.reporter_name}</td>
                    <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{r.student_id_num}</td>
                    <td>Block {r.block} — {r.room_number}</td>
                    <td>{r.title}</td>
                    <td>{r.category}</td>
                    <td>{r.priority}</td>
                    <td><span className={getBadge(r.status)}>{r.status}</span></td>
                    <td>
                      <select value={r.status} onChange={e => handleStatusChange(r.id, e.target.value)} style={{ width: 'auto', padding: '6px 10px', fontSize: '13px' }}>
                        <option>Pending</option>
                        <option>Assigned</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                        <option>Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}