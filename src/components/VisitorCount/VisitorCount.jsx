import { useCallback, useEffect, useState } from 'react';
import './VisitorCount.css';

const API_URL =
  import.meta.env.VITE_API_URL ||
  'https://acervo-digital-leads-api.onrender.com/';

export default function VisitorCount() {
  const [stats, setStats] = useState(null);

  const loadStats = useCallback(async (signal) => {
    try {
      const response = await fetch(`${API_URL}/api/stats`, {
        credentials: 'include',
        headers: {
          Accept: 'application/json',
        },
        signal,
      });

      if (!response.ok) {
        throw new Error(
          `Erro ao consultar estatísticas: ${response.status}`
        );
      }

      const data = await response.json();
      setStats(data);

    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error(
          'Erro ao carregar estatísticas:',
          error
        );
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    loadStats(controller.signal);

    function handleVisitsUpdated() {
      if (!controller.signal.aborted) {
        loadStats(controller.signal);
      }
    }

    window.addEventListener(
      'visitsUpdated',
      handleVisitsUpdated
    );

    return () => {
      controller.abort();

      window.removeEventListener(
        'visitsUpdated',
        handleVisitsUpdated
      );
    };
  }, [loadStats]);

  if (!stats) {
    return null;
  }

  return (
    <div className="visitor-count">
      <p>
        Visitantes únicos históricos: {stats.lifetimeUniqueVisitors}
      </p>

      <p>
        Visitantes únicos nos últimos 30 dias: {stats.uniqueVisitorsLast30Days}
      </p>

      <p>
        Visualizações totais: {stats.totalPageViews}
      </p>

      <p>
        Visualizações nos últimos 30 dias: {stats.pageViewsLast30Days}
      </p>
    </div>
  );
}