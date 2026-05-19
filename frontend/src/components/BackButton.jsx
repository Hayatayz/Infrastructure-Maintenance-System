import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackButton({ to, label = 'Back' }) {
  const navigate = useNavigate();

  function handleClick() {
    if (to) navigate(to);
    else navigate(-1);
  }

  return (
    <button
      type="button"
      className="btn btn-outline back-btn"
      onClick={handleClick}
      style={{ padding: '6px 14px', fontSize: '13px', marginBottom: '16px' }}
    >
      <ArrowLeft size={16} />
      {label}
    </button>
  );
}
