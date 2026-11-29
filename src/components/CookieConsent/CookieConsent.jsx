
import { useEffect, useState } from 'react';
import './CookieConsent.css';

const API_URL = (
  import.meta.env.VITE_API_URL ||
  'https://acervo-digital-leads-api.onrender.com'
).replace(/\/+$/, '');

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [error, setError] = useState('');

  async function checkConsent() {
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

      // Compatibilidade com os dois nomes de resposta.
      const preference = data.preference ?? data.consent;

      if (preference === 'accepted' || preference === 'rejected') {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setError('');
    } catch (error) {
      console.error('Erro ao consultar consentimento:', error);
      setVisible(true);
      setError('Não foi possível consultar suas preferências.');
    } finally {
      setInitialized(true);
    }
  }

  async function chooseConsent(preference) {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/consent`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ preference }),
      });

      if (!response.ok) {
        throw new Error('Não foi possível salvar sua preferência.');
      }

      setVisible(false);

      // Informa ao VisitTracker que a escolha foi alterada.
      window.dispatchEvent(new Event('consentUpdated'));
    } catch (error) {
      console.error('Erro ao salvar consentimento:', error);
      setError(error.message);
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