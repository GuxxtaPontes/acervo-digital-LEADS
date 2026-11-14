import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import './navbar.css'
import logoAcervo from '../../assets/images/Parceiros/acervo.png'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const [formularioAtivo, setFormularioAtivo] = useState(false)

  // Identifica as páginas relacionadas ao menu SOBRE
  const rotasSobre = [
    '/sobre',
    '/categorias/artigos',
    '/categorias/jornais',
    '/categorias/banners',
    '/comissao/comissao',
    '/contato/contato'
  ]

  const caminhoAtual = location.pathname.toLowerCase()

  const sobreAtivo =
    rotasSobre.some((rota) => caminhoAtual.startsWith(rota)) ||
    (caminhoAtual === '/' && location.hash === '#sobre')

  const inicioAtivo = caminhoAtual === '/' && !sobreAtivo

  // Atualiza o destaque quando a rota mudar
  useEffect(() => {
    setFormularioAtivo(false)
  }, [location.pathname])

  // INÍCIO / LOGO: volta ao topo ou retorna à página principal
  const handleInicio = () => {
    setFormularioAtivo(false)

    if (location.pathname === '/') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    } else {
      navigate('/')

      setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        })
      }, 100)
    }
  }

  return (
    <nav className="navbar">
{/* LOGO CLICÁVEL (IMAGEM À ESQUERDA + TEXTO À DIREITA) */}
      <button
        type="button"
        onClick={handleInicio}
        className="logo"
        aria-label="Voltar para a página inicial do Acervo Digital UEMG"
      >
        <img
          src={logoAcervo}
          alt="Logo Acervo Digital UEMG"
          className="logo-img"
        />
      </button>

      {/* LINKS PRINCIPAIS */}
      <ul className="nav-links">
        {/* INÍCIO */}
        <li>
          <button
            type="button"
            onClick={handleInicio}
            className={`nav-button ${inicioAtivo ? 'active' : ''}`}
            aria-current={inicioAtivo ? 'page' : undefined}
          >
            INÍCIO
          </button>
        </li>

        {/* SOBRE E DROPDOWN */}
        <li className="dropdown">
          <button
            type="button"
            className={`nav-button dropdown-btn ${sobreAtivo ? 'active' : ''}`}
            aria-haspopup="true"
            aria-expanded="false"
            aria-current={sobreAtivo ? 'page' : undefined}
          >
            SOBRE
            <span className="dropdown-arrow">▾</span>
          </button>

          <ul className="dropdown-menu">
            <li>
              <Link
                to="/sobre"
                className={caminhoAtual === '/sobre' ? 'dropdown-active' : ''}
              >
                Sobre
              </Link>
            </li>

            <li>
              <Link to="/categorias/Artigos">Artigos</Link>
            </li>

            <li>
              <Link to="/categorias/Jornais">Jornais</Link>
            </li>

            <li>
              <Link to="/categorias/Banners">Banners</Link>
            </li>

            <li>
              <Link to="/Comissao/comissao">Comissão</Link>
            </li>

            <li>
              <Link to="/Contato/contato">Contato</Link>
            </li>
          </ul>
        </li>

        {/* FORMULÁRIO EXTERNO */}
        <li>
          <a
            href="https://tally.so/r/5BpVb6"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-button nav-form"
          >
            FORMULÁRIO
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar