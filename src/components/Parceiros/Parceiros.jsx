import './parceiros.css'

import logo1 from '../../assets/images/parceiros/logo1.png'
import logo2 from '../../assets/images/parceiros/logo2.png'

function Parceiros() {
  const parceiros = [
    {
      nome: 'Parceiro 1',
      imagem: logo1,
      link: 'https://www.instagram.com/leads_uemg/'
    },
    {
      nome: 'Parceiro 2',
      imagem: logo2,
      link: 'https://www.uemg.br/'
    }
  ]

  return (
    <main className="parceiros-page">
      <section className="parceiros-container">
        <div className="parceiros-painel">
          {parceiros.map((parceiro, index) => (
            <a
              key={parceiro.nome}
              href={parceiro.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`parceiro-card parceiro-card-${index + 1}`}
              aria-label={`Visitar ${parceiro.nome}`}
            >
              <img
                src={parceiro.imagem}
                alt={parceiro.nome}
                className="parceiro-logo"
              />
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Parceiros