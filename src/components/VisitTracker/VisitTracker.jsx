import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const API_URL = (
  import.meta.env.VITE_API_URL ||
  'https://acervo-digital-leads-api.onrender.com'
).replace(/\/+$/, '');

const CONSENT_STORAGE_KEY = 'acervo_cookie_consent';
const VISITOR_STORAGE_KEY = 'acervo_visitor_id';

function lerStorage(chave) {
  try {
    return window.localStorage.getItem(chave);
  } catch {
    return null;
  }
}

function salvarStorage(chave, valor) {
  try {
    window.localStorage.setItem(chave, valor);
  } catch {
    // Ignora caso o navegador restrinja o armazenamento local.
  }
}

export default function VisitTracker() {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState(() =>
    lerStorage(CONSENT_STORAGE_KEY)
  );
  const lastVisitKeyRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function loadConsent() {
      const localPreference = lerStorage(CONSENT_STORAGE_KEY);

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
        const serverPreference = data.preference ?? data.consent;
        const effectivePreference =
          serverPreference === 'accepted' || serverPreference === 'rejected'
            ? serverPreference
            : localPreference;

        if (
          effectivePreference === 'accepted' ||
          effectivePreference === 'rejected'
        ) {
          salvarStorage(CONSENT_STORAGE_KEY, effectivePreference);
        }

        if (active) {
          setConsent(effectivePreference ?? null);
        }
      } catch (error) {
        console.error('Erro ao consultar consentimento:', error);

        if (active) {
          setConsent(localPreference ?? null);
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

    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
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
        const visitorId =
          consent === 'accepted' ? lerStorage(VISITOR_STORAGE_KEY) : null;

        const response = await fetch(`${API_URL}/api/visits`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            page: pathname,
            consent,
            visitorId,
          }),
        });

        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }

        const data = await response.json();

        if (consent === 'accepted' && data.visitorId) {
          salvarStorage(VISITOR_STORAGE_KEY, data.visitorId);
        }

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