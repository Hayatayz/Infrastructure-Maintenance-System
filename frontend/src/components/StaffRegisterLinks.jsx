import { useNavigate } from 'react-router-dom';

const STAFF_ROLES = [
  { label: 'Teacher', path: '/register/teacher', desc: 'Report classroom issues' },
  { label: 'Proctor', path: '/register/proctor', desc: 'Manage dorm block reports' },
  { label: 'Key Office', path: '/register/key_officer', desc: 'Issue keys & verify teacher reports' },
];

export default function StaffRegisterLinks({ compact = false }) {
  const navigate = useNavigate();

  if (compact) {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
        {STAFF_ROLES.map((r) => (
          <button
            key={r.path}
            type="button"
            className="btn btn-outline"
            style={{ fontSize: '12px', padding: '6px 12px' }}
            onClick={() => navigate(r.path)}
          >
            {r.label} register
          </button>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
      <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text)', textAlign: 'center', marginBottom: '4px' }}>
        Staff registration (choose your role)
      </p>
      {STAFF_ROLES.map((r) => (
        <button
          key={r.path}
          type="button"
          className="btn btn-outline"
          style={{ width: '100%', flexDirection: 'column', alignItems: 'flex-start', padding: '12px 16px', height: 'auto' }}
          onClick={() => navigate(r.path)}
        >
          <span style={{ fontWeight: '600' }}>{r.label}</span>
          <span style={{ fontSize: '12px', fontWeight: '400', color: 'var(--text-muted)', marginTop: '2px' }}>{r.desc}</span>
        </button>
      ))}
    </div>
  );
}
