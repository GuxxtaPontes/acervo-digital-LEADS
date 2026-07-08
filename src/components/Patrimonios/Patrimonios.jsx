import './patrimonios.css'
import { Link } from 'react-router-dom'

/* IMAGENS */
import materialImg from '../../assets/images/patrimonios/material.jpg'
import imaterialImg from '../../assets/images/patrimonios/imaterial.jpg'
import naturalImg from '../../assets/images/patrimonios/natural.jpg'

function Patrimonios() {

  const patrimonios = [

    {
      title: '1. PATRIMÔNIO MATERIAL',

      description:
        'Conjunto de bens físicos e históricos, como edificações, monumentos e objetos culturais preservados.',

      image: materialImg,

      link: '/patrimonios/material'
    },

    {
      title: '2. PATRIMÔNIO IMATERIAL',

      description:
        'Práticas culturais, tradições, conhecimentos e manifestações transmitidas entre gerações.',

      image: imaterialImg,

      link: '/patrimonios/imaterial'
    },

    {
      title: '3. PATRIMÔNIO NATURAL',

      description:
        'Florestas, paisagens, áreas naturais e ecossistemas importantes para a preservação ambiental.',

      image: naturalImg,

      link: '/patrimonios/natural'
    }

  ]

  return (

    <section
  id="patrimonios"
  className="patrimonios-section"
>

      <h2>
        Categorias do Acervo
      </h2>

      <div className="patrimonios-grid">

        {patrimonios.map((item, index) => (

          <Link
            to={item.link}
            className="patrimonio-card"
            key={index}
          >

            <img
              src={item.image}
              alt=""
            />

            <div className="patrimonio-content">

              <h3>
                {item.title}
              </h3>

              <p>
                {item.description}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </section>
  )
}

export default Patrimonios