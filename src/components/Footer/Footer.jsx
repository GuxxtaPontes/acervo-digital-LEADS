import './footer.css'
import { FaFacebookF, FaLinkedin, FaInstagram } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-redes">
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
      </div>

      <nav className="footer-links" aria-label="Links institucionais">
        <a href="/contato/contato">Suporte</a>
        <a href="/acessibilidade">Acessibilidade</a>
        <a href="/politica-de-privacidade">Política de Privacidade</a>
        <a href="/termos-e-condicoes">Termos e Condições</a>
      </nav>
    </footer>
  )
}

export default Footer