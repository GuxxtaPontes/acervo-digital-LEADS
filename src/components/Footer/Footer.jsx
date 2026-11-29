import './footer.css';
import { FaInstagram } from 'react-icons/fa';
import VisitorCount from '../VisitorCount/VisitorCount';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-redes">
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
      </div>

      <VisitorCount />

      <nav className="footer-links" aria-label="Links institucionais">
        <a href="/contato">Suporte</a>
        <a href="/politica-de-privacidade">Política de Privacidade</a>
        <a href="/termos-e-condicoes">Termos e Condições</a>
      </nav>
    </footer>
  );
}

export default Footer;