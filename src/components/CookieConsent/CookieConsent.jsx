import { useEffect, useState } from 'react';
import './CookieConsent.css';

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

function removerStorage(chave) {
  try {
    window.localStorage.removeItem(chave);
  } catch {
    // Ignora caso o navegador restrinja o armazenamento local.
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [error, setError] = useState('');

  async function checkConsent() {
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
        throw new Error('Erro ao consultar preferências.');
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
        setVisible(false);
      } else {
        setVisible(true);
      }

      setError('');
    } catch (err) {
      console.error('Erro ao consultar consentimento:', err);

      if (localPreference === 'accepted' || localPreference === 'rejected') {
        setVisible(false);
        setError('');
      } else {
        setVisible(true);
        setError('Não foi possível consultar suas preferências.');
      }
    } finally {
      setInitialized(true);
    }
  }

  async function chooseConsent(preference) {
    setLoading(true);
    setError('');

    try {
      const existingVisitorId = lerStorage(VISITOR_STORAGE_KEY);

      const response = await fetch(`${API_URL}/api/consent`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          preference,
          visitorId: existingVisitorId,
        }),
      });

      if (!response.ok) {
        throw new Error('Não foi possível salvar sua preferência.');
      }

      const data = await response.json();

      salvarStorage(CONSENT_STORAGE_KEY, preference);

      if (preference === 'accepted' && data.visitorId) {
        salvarStorage(VISITOR_STORAGE_KEY, data.visitorId);
      } else if (preference === 'rejected') {
        removerStorage(VISITOR_STORAGE_KEY);
      }

      setVisible(false);

      // Informa ao VisitTracker que a escolha foi alterada.
      window.dispatchEvent(new Event('consentUpdated'));
    } catch (err) {
      console.error('Erro ao salvar consentimento:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkConsent();
  }, []);

  if (!initialized) {
    return null;
  }

  if (!visible) {
    return (
      <button
        type="button"
        className="cookie-preferences-button"
        onClick={() => {
          setError('');
          setVisible(true);
        }}
      >
        Preferências de cookies
      </button>
    );
  }

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
    >
      <div className="cookie-content">
        <h2 id="cookie-title">Privacidade e Cookies</h2>

        <p id="cookie-description">
          Este site utiliza cookies necessários para armazenar
          suas preferências. Com sua autorização, também utiliza
          um identificador para contabilizar visitantes.
          Você pode recusar ou alterar sua escolha posteriormente.
        </p>

        <a href="/politica-de-privacidade">
          Política de Privacidade
        </a>

        {error && (
          <p className="cookie-error" role="alert">
            {error}
          </p>
        )}

        <div className="cookie-actions">
          <button
            type="button"
            onClick={() => chooseConsent('rejected')}
            disabled={loading}
            className="cookie-reject"
          >
            Recusar
          </button>

          <button
            type="button"
            onClick={() => chooseConsent('accepted')}
            disabled={loading}
            className="cookie-accept"
          >
            {loading ? 'Salvando...' : 'Aceitar'}
          </button>
        </div>
      </div>
    </div>
  );
}