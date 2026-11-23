
import { useEffect, useState } from 'react';
import './CookieConsent.css';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function registerVisit() {
    const response = await fetch('/api/visits', {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Não foi possível registrar a visita.');
    }

    window.dispatchEvent(new Event('visitsUpdated'));
  }

  async function checkConsent() {
    try {
      const response = await fetch('/api/consent', {
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Erro ao consultar preferências.');
      }

      const data = await response.json();

      if (data.preference === 'accepted') {
        await registerVisit();
        setVisible(false);
      } else if (data.preference === 'rejected') {
        setVisible(false);
      } else {
        setVisible(true);
      }
    } catch (error) {
      console.error(error);
      setVisible(true);
      setError('Não foi possível consultar suas preferências.');
    }
  }

  async function chooseConsent(preference) {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/consent', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ preference }),
      });

      if (!response.ok) {
        throw new Error('Não foi possível salvar sua preferência.');
      }

      if (preference === 'accepted') {
        await registerVisit();
      }

      setVisible(false);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkConsent();
  }, []);

  if (!visible) {
    return (
      <button
        className="cookie-preferences-button"
        onClick={() => setVisible(true)}
      >
        Preferências de cookies
      </button>
    );
  }

  return (
    <div className="cookie-banner">
      <div className="cookie-content">
        <h2>Privacidade e Cookies</h2>

        <p>
          Este site utiliza cookies necessários para armazenar
          suas preferências. Com sua autorização, também utiliza
          um identificador para contabilizar visitantes.
          Você pode recusar ou alterar sua escolha posteriormente.
        </p>

        <a href="/politica-de-privacidade">
          Política de Privacidade
        </a>

        {error && (
          <p className="cookie-error">{error}</p>
        )}

        <div className="cookie-actions">
          <button
            onClick={() => chooseConsent('rejected')}
            disabled={loading}
            className="cookie-reject"
          >
            Recusar
          </button>

          <button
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