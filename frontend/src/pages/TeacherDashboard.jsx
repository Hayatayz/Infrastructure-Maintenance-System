import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import { getReports, createReport } from '../api/api';
import axios from 'axios';

export default function TeacherDashboard() {
  const [reports, setReports]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const [form, setForm] = useState({
    building_name: '', room_number: '', title: '',
    category: 'Projector', priority: 'Medium', description: ''
  });

  useEffect(() => { fetchData(); }, []);

  async function fetchData() {
    try {
      const res = await getReports();
      setReports(res.data.reports);
    } catch { setError('Failed to load reports'); }
    finally { setLoading(false); }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      await createReport(form);
      setSuccess('Report submitted!');
      setShowForm(false);
      setForm({ building_name: '', room_number: '', title: '', category: 'Projector', priority: 'Medium', description: '' });
      fetchData();
    } catch (err) { setError(err.response?.data?.error || 'Failed to submit'); }
  }

  async function handleCancel(id) {
    if (!window.confirm('Cancel this report?')) return;
    try {
      await axios.delete(`http://localhost:8000/api/reports/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setSuccess('Report cancelled.');
      fetchData();
    } catch (err) { setError(err.response?.data?.error || 'Cannot cancel this report'); }
  }

  function getBadge(status) {
    const map = { 'Pending': 'badge-pending', 'Assigned': 'badge-assigned', 'In Progress': 'badge-progress', 'Completed': 'badge-completed', 'Rejected': 'badge-rejected' };
    return `badge ${map[status] || 'badge-pending'}`;
  }

  if (loading) return <><Navbar /><div className="spinner" /></>;

  return (
    <>
      <Navbar />
      <div className="page fade-in">
        <BackButton to="/" label="Home" />
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1>Classroom Reports</h1>
            <p>Report issues in classrooms and lecture halls</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : '+ New Report'}
          </button>
        </div>

        {success && <p style={{ color: 'var(--success)', marginBottom: '16px' }}>{success}</p>}
        {error   && <p className="error-msg" style={{ marginBottom: '16px' }}>{error}</p>}

        {showForm && (
          <div className="card fade-in" style={{ marginBottom: '28px' }}>
            <h2 style={{ fontSize: '16px', marginBottom: '20px' }}>Report Classroom Issue</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Building Name</label>
                  <input type="text" placeholder="e.g. Block 57" value={form.building_name} onChange={e => setForm({ ...form, building_name: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Room Code</label>
                  <input type="text" placeholder="e.g. 101" value={form.room_number} onChange={e => setForm({ ...form, room_number: e.target.value })} required />
                </div>
              </div>

              <div className="form-group">
                <label>Issue Title</label>
                <input type="text" placeholder="e.g. Projector Not Working" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    <option value="Projector">Projector</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Door & Key">Door & Key</option>
                    <option value="Network">Network</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Priority</label>
                  <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description (optional)</label>
                <textarea placeholder="Describe the issue..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>

              <button type="submit" className="btn btn-primary">Submit Report</button>
            </form>
          </div>
        )}

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th><th>Building</th><th>Room</th><th>Issue</th>
                  <th>Category</th><th>Priority</th><th>Status</th><th>Date</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr><td colSpan="9" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '32px' }}>No reports yet.</td></tr>
                ) : reports.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{r.request_code}</td>
                    <td>{r.building_name}</td>
                    <td>{r.room_number}</td>
                    <td>{r.title}</td>
                    <td>{r.category}</td>
                    <td>{r.priority}</td>
                    <td><span className={getBadge(r.status)}>{r.status}</span></td>
                    <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{new Date(r.reported_at).toLocaleDateString()}</td>
                    <td>
                      {['Pending', 'Rejected'].includes(r.status) && (
                        <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => handleCancel(r.id)}>
                          Cancel
                        </button>
                      )}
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