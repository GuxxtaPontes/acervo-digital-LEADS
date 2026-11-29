import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const API_URL = (
  import.meta.env.VITE_API_URL ||
  'https://acervo-digital-leads-api.onrender.com'
).replace(/\/+$/, '');

export default function VisitTracker() {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState(null);
  const lastVisitKeyRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function loadConsent() {
      try {
        const response = await fetch(`${API_URL}/api/consent`, {
          method: 'GET',
          credentials: 'include',
          headers: {
            Accept: 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }

        const data = await response.json();

        if (active) {
          setConsent(data.preference ?? data.consent ?? null);
        }
      } catch (error) {
        console.error('Erro ao consultar consentimento:', error);

        if (active) {
          setConsent(null);
        }
      }
    }

    window.addEventListener('consentUpdated', loadConsent);

    loadConsent();

    return () => {
      active = false;
      window.removeEventListener('consentUpdated', loadConsent);
    };
  }, []);

  useEffect(() => {
    if (consent !== 'accepted' && consent !== 'rejected') {
      return;
    }

    const visitKey = `${consent}:${pathname}`;

    if (lastVisitKeyRef.current === visitKey) {
      return;
    }

    lastVisitKeyRef.current = visitKey;

    let active = true;

    async function registerVisit() {
      try {
        const response = await fetch(`${API_URL}/api/visits`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            page: pathname,
          }),
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }

        const data = await response.json();

        console.log(
          data.anonymous
            ? 'Contagem anônima registrada.'
            : 'Visita registrada:',
          data
        );
      } catch (error) {
        console.error('Erro ao registrar visita:', error);

        if (active && lastVisitKeyRef.current === visitKey) {
          lastVisitKeyRef.current = null;
        }
      }
    }

    registerVisit();

    return () => {
      active = false;
    };
  }, [consent, pathname]);

  return null;
}