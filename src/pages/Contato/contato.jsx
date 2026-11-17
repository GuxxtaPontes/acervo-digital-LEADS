import { useState } from 'react'
import './contato.css'
import { FaEnvelope, FaInstagram, FaYoutube, FaCheck } from 'react-icons/fa'

const EMAIL_INSTITUCIONAL = 'contato@exemplo.com' // Substitua pelo e-mail oficial do projeto

const EQUIPE_PROGRAMACAO = [
  {
    nome: 'Gustavo Gabriel Pontes',
    cargo: 'Bolsista 2026 • Engenharia da Computação',
    email: 'gustavopontes0403@gmail.com' // Substitua pelo e-mail de contato
  },
  {
    nome: 'Manuela Maia Cardoso',
    cargo: 'Bolsista 2026 • Engenharia da Computação',
    email: 'manuela.email@exemplo.com' // Substitua pelo e-mail de contato
  },
  {
    nome: 'Henry Rodrigues D’Andrea',
    cargo: 'Bolsista 2026 • Engenharia da Computação',
    email: 'henry.email@exemplo.com' // Substitua pelo e-mail de contato
  }
]

function Contato() {
  const [emailCopiado, setEmailCopiado] = useState('')

  const handleCopiarEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email)
      setEmailCopiado(email)
      setTimeout(() => setEmailCopiado(''), 2500)
    } catch {
      const campoTemp = document.createElement('input')
      campoTemp.value = email
      document.body.appendChild(campoTemp)
      campoTemp.select()
      document.execCommand('copy')
      document.body.removeChild(campoTemp)
      setEmailCopiado(email)
      setTimeout(() => setEmailCopiado(''), 2500)
    }
  }

  const institucionalCopiado = emailCopiado === EMAIL_INSTITUCIONAL

  return (
    <div className="contato-container">
      {/* CONTATO INSTITUCIONAL */}
      <section className="contato-secao">
        <span className="contato-tag">UEMG • LEADS</span>
        <h1 className="contato-titulo">Entre em contato conosco</h1>
        <p className="contato-descricao">
          Dúvidas sobre o acervo, parcerias acadêmicas ou envio de materiais?
          Fale conosco pelos canais oficiais abaixo.
        </p>

        <div className="contato-links">
          <button
            type="button"
            onClick={() => handleCopiarEmail(EMAIL_INSTITUCIONAL)}
            className={`contato-link ${institucionalCopiado ? 'copiado' : ''}`}
            aria-label="Copiar e-mail institucional"
          >
            {institucionalCopiado ? <FaCheck /> : <FaEnvelope />}
            <span>{institucionalCopiado ? 'E-mail copiado!' : 'E-mail'}</span>
          </button>

          <a
            href="https://www.instagram.com/leads_uemg/"
            target="_blank"
            rel="noopener noreferrer"
            className="contato-link"
          >
            <FaInstagram />
            <span>Instagram</span>
          </a>

          <a
            href="https://www.youtube.com/@LEADS-UEMG"
            target="_blank"
            rel="noopener noreferrer"
            className="contato-link"
          >
            <FaYoutube />
            <span>YouTube</span>
          </a>
        </div>
      </section>

      {/* EQUIPE DE PROGRAMAÇÃO E SUPORTE TÉCNICO */}
      <section className="contato-dev-secao">
        <div className="contato-dev-header">
          <h2>Equipe de Programação</h2>
          <p>
            Para contatos profissionais, sugestões técnicas ou reporte de falhas
            (bugs) na plataforma, copie o e-mail de um dos desenvolvedores
            responsáveis:
          </p>
        </div>

        <div className="contato-dev-grid">
          {EQUIPE_PROGRAMACAO.map((dev) => {
            const foiCopiado = emailCopiado === dev.email

            return (
              <article key={dev.nome} className="contato-dev-card">
                <div>
                  <span className="contato-dev-badge">{dev.cargo}</span>
                  <h3>{dev.nome}</h3>
                </div>

                <div className="contato-dev-email-row">
                  <span className="contato-dev-email-texto">{dev.email}</span>
                  <button
                    type="button"
                    onClick={() => handleCopiarEmail(dev.email)}
                    className={`contato-copy-mini-btn ${
                      foiCopiado ? 'copiado' : ''
                    }`}
                    aria-label={`Copiar e-mail de ${dev.nome}`}
                  >
                    {foiCopiado ? 'Copiado!' : 'Copiar'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Contato