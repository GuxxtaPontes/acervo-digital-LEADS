import Acessibilidade from "../Acessibilidade";
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import './navbar.css'
import logoAcervo from '../../assets/images/Parceiros/acervo.png'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const [acervoAberto, setAcervoAberto] = useState(false)
  const dropdownRef = useRef(null)

  const caminhoAtual = location.pathname.toLowerCase()

  // Destaque do botão ativo conforme a rota atual
  const inicioAtivo = caminhoAtual === '/'
  const quemSomosAtivo = caminhoAtual.startsWith('/quem-somos')
  const acervoAtivo =
    caminhoAtual.startsWith('/categorias') ||
    caminhoAtual.startsWith('/patrimonios')
  const contatoAtivo = caminhoAtual.startsWith('/contato')

  // Fecha o menu ao trocar de página
  useEffect(() => {
    setAcervoAberto(false)
  }, [location.pathname])

  // Fecha o menu ao clicar fora dele ou pressionar Esc
  useEffect(() => {
    const handleClickFora = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAcervoAberto(false)
      }
    }

    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setAcervoAberto(false)
      }
    }

    document.addEventListener('mousedown', handleClickFora)
    document.addEventListener('keydown', handleEsc)

    return () => {
      document.removeEventListener('mousedown', handleClickFora)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  // Abre/fecha ao passar ou tirar o mouse (apenas em desktop)
  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse') {
      setAcervoAberto(true)
    }
  }

  const handlePointerLeave = (e) => {
    if (e.pointerType === 'mouse') {
      setAcervoAberto(false)
    }
  }

  // INÍCIO / LOGO: volta ao topo ou retorna à página principal
  const handleInicio = () => {
    setAcervoAberto(false)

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
      {/* LOGO CLICÁVEL */}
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
        {/* 1. INÍCIO */}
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

        {/* 2. QUEM SOMOS */}
        <li>
          <Link
            to="/quem-somos"
            className={`nav-button ${quemSomosAtivo ? 'active' : ''}`}
            aria-current={quemSomosAtivo ? 'page' : undefined}
          >
            QUEM SOMOS
          </Link>
        </li>

        {/* 3. NOSSO ACERVO (Abre no hover e alterna no clique) */}
        <li
          ref={dropdownRef}
          className={`dropdown ${acervoAberto ? 'open' : ''}`}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        >
          <button
            type="button"
            onClick={() => setAcervoAberto((prev) => !prev)}
            className={`nav-button dropdown-btn ${acervoAtivo ? 'active' : ''}`}
            aria-haspopup="true"
            aria-expanded={acervoAberto}
            aria-current={acervoAtivo ? 'page' : undefined}
          >
            NOSSO ACERVO
            <span className="dropdown-arrow">▾</span>
          </button>

          <ul className="dropdown-menu">
            <li>
              <Link
                to="/categorias/artigos"
                onClick={() => setAcervoAberto(false)}
                className={
                  caminhoAtual === '/categorias/artigos' ? 'dropdown-active' : ''
                }
              >
                Artigos
              </Link>
            </li>

            <li>
              <Link
                to="/categorias/banners"
                onClick={() => setAcervoAberto(false)}
                className={
                  caminhoAtual === '/categorias/banners' ? 'dropdown-active' : ''
                }
              >
                Banners
              </Link>
            </li>

            <li>
              <Link
                to="/categorias/jornais"
                onClick={() => setAcervoAberto(false)}
                className={
                  caminhoAtual === '/categorias/jornais' ? 'dropdown-active' : ''
                }
              >
                Jornais
              </Link>
            </li>

            <li>
              <Link
                to="/categorias/midias"
                onClick={() => setAcervoAberto(false)}
                className={
                  caminhoAtual === '/categorias/midias' ? 'dropdown-active' : ''
                }
              >
                Mídias
              </Link>
            </li>
          </ul>
        </li>

        {/* 4. CONTATO */}
        <li>
          <Link
            to="/contato"
            className={`nav-button ${contatoAtivo ? 'active' : ''}`}
            aria-current={contatoAtivo ? 'page' : undefined}
          >
            CONTATO
          </Link>
        </li>
      </ul>
      <div className="nav-accessibility">
        <Acessibilidade />
      </div>

    </nav>
  )
}

export default Navbar