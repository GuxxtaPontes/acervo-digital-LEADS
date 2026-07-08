import './Contato.css'
import { FaEnvelope, FaInstagram, FaYoutube } from 'react-icons/fa'

function Contato() {
  return (
    <div className="contato-container">
      <h1 className="contato-titulo">
        Entre em contato conosco
      </h1>

      <div className="contato-links">

        <a
          href="mailto:contato@exemplo.com"
          className="contato-link"
        >
          <FaEnvelope />
          <span>E-mail</span>
        </a>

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
    </div>
  )
}

export default Contato