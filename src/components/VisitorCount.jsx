
import { useEffect, useState } from 'react';

export default function VisitorCount() {
  const [total, setTotal] = useState(null);

  async function loadTotal() {
    try {
      const response = await fetch('/api/stats', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Erro ao consultar visitantes.');
      }

      const data = await response.json();

      setTotal(data.total);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadTotal();

    window.addEventListener('visitsUpdated', loadTotal);

    return () => {
      window.removeEventListener('visitsUpdated', loadTotal);
    };
  }, []);

  if (total === null) {
    return null;
  }

  return (
    <span className="visitor-count">
      {total} visitantes contabilizados
    </span>
  );
}