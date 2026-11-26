import './Parceiros.css'

import logo1 from '../../assets/images/parceiros/leads.png'
import logo2 from '../../assets/images/parceiros/uemg.png'
// Importe aqui as novas logos quando quiser adicioná-las:
// import logoCepdomp from '../../assets/images/parceiros/cepdomp.png'

function Parceiros() {
  const parceiros = [
    {
      nome: 'LEADS UEMG',
      imagem: logo1,
      link: 'https://www.instagram.com/leads_uemg/'
    },
    {
      nome: 'UEMG',
      imagem: logo2,
      link: 'https://www.uemg.br/'
    }
  ]

  // Adicione aqui os objetos das logos de apoio (aparecerão abaixo do texto)
  const apoios = [
    // {
    //   nome: 'CEPDOMP/UFU',
    //   imagem: logoCepdomp,
    //   link: 'https://www.ufu.br/'
    // }
  ]

  return (
    <main className="parceiros-page">
      {/* CAIXA PRINCIPAL CENTRALIZADA (LEADS E UEMG) */}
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

      {/* BLOCO INFERIOR: TEXTO DE AGRADECIMENTO + ESPAÇO PARA LOGOS */}
      <div className="parceiros-rodape-info">
        <div className="parceiros-agradecimento">
          <p>
            Agradecemos à{' '}
            <strong>Universidade do Estado de Minas Gerais (UEMG)</strong>, pelo
            apoio por meio dos Editais PAPq/UEMG 2024, 2025 e 2026 e do Edital
            PQ/UEMG nº 13/2024, e ao{' '}
            <strong>
              Centro de Pesquisa e Documentação de História Contemporânea do
              Pontal (CEPDOMP/UFU)
            </strong>
            , pela contribuição à pesquisa documental e à preservação da memória
            e do patrimônio cultural regional.
          </p>
        </div>

        <div className="parceiros-apoio-logos">
          {apoios.map((apoio) =>
            apoio.link ? (
              <a
                key={apoio.nome}
                href={apoio.link}
                target="_blank"
                rel="noopener noreferrer"
                className="apoio-logo-link"
                aria-label={`Visitar ${apoio.nome}`}
              >
                <img
                  src={apoio.imagem}
                  alt={apoio.nome}
                  className="apoio-logo-img"
                />
              </a>
            ) : (
              <img
                key={apoio.nome}
                src={apoio.imagem}
                alt={apoio.nome}
                className="apoio-logo-img"
              />
            )
          )}
        </div>
      </div>
    </main>
  )
}

export default Parceiros