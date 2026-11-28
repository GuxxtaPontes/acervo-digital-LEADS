import "./Categorias.css";
import { Link } from 'react-router-dom'

function Categorias() {

  const categorias = [

    {
      title: 'ARTIGOS',
      link: '/categorias/Artigos'
    },

        {
      title: 'BANNERS',
      link: '/categorias/Banners'
    },

    {
      title: 'JORNAIS',
      link: '/categorias/Jornais'
    },

    {
      title: 'MÍDIAS',
      link: '/categorias/Midias'
    }

  ]

  return (

    <section
  id="categorias"
  className="categorias-section"
>

      <div className="categorias-header">

        <h2>
          CATEGORIAS
        </h2>

        <p>
          Navegue pelas categorias do acervo digital.
        </p>

      </div>

      <div className="categorias-grid">

        {categorias.map((item, index) => (

          <Link
            to={item.link}
            className="categoria-card"
            key={index}
          >

            <div className="categoria-icon">
              ⛁
            </div>

            <h3>
              {item.title}
            </h3>

          </Link>

        ))}

      </div>

    </section>

  )
}

export default Categorias