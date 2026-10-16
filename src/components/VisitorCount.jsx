import { useEffect, useState } from 'react';

export default function VisitorCount() {
  const [total, setTotal] = useState(null);

  useEffect(() => {
    fetch('/api/visits', { credentials: 'include' })
      .then(r => r.json())
      .then(d => setTotal(d.total))
      .catch(() => {});
  }, []);

  if (total === null) return null;
  return <span className="visitor-count">👥 {total} visitantes</span>;
}   