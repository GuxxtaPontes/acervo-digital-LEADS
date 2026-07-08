import './navbar.css'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const handleInicio = () => {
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
      <div className="logo">
        <h1>ACERVO DIGITAL</h1>
        <p>UEMG</p>
      </div>

      <ul className="nav-links">
        <li>
          <button
            onClick={handleInicio}
            className="nav-button"
          >
            INÍCIO
          </button>
        </li>

        <li className="dropdown">
          <button className="nav-button dropdown-btn">
            SOBRE ▾
          </button>

          <ul className="dropdown-menu">
            <li>
              <Link to="/sobre">Sobre</Link>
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

        <li>
          <a
            href="https://tally.so/r/5BpVb6"
            target="_blank"
            rel="noopener noreferrer"
          >
            FORMULÁRIO
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar