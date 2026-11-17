import React from 'react'
import './quemsomos.css'

const COORDENACAO = [
  {
    nome: 'Ana Cecília Guedes',
    cargo: 'Coordenadora',
    descricao:
      'TextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTexto',
    lattes: 'http://lattes.cnpq.br/2476569262852824' // Substitua pelo link completo do Lattes
  },
  {
    nome: 'Elicardo Heber de Almeida Batista',
    cargo: 'Subcoordenador',
    descricao:
      'TextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTextoTexto',
    lattes: 'http://lattes.cnpq.br/8783870712473018' // Substitua pelo link completo do Lattes
  }
]

const EQUIPE = [
  {
    nome: 'Gustavo Gabriel Pontes',
    curso: 'Graduando em Engenharia da Computação',
    vinculo: 'Bolsista 2026',
    ativo: true,
    lattes: 'https://lattes.cnpq.br/9839958654450238' // Substitua pelo link completo do Lattes
  },
  {
    nome: 'Manuela Maia Cardoso',
    curso: 'Graduanda em Engenharia da Computação',
    vinculo: 'Bolsista 2026',
    ativo: true,
    lattes: 'http://lattes.cnpq.br/5111706613575446' // Substitua pelo link completo do Lattes
  },
  {
    nome: 'Henry Rodrigues D’Andrea',
    curso: 'Graduando em Engenharia da Computação',
    vinculo: 'Bolsista 2026',
    ativo: true,
    lattes: 'http://lattes.cnpq.br/1496259624630579' // Substitua pelo link completo do Lattes
  },
  {
    nome: 'Júlia Oliveira Medeiros',
    curso: 'Graduanda em Engenharia Agronômica',
    vinculo: 'Bolsista 2025',
    ativo: false,
    lattes: 'https://lattes.cnpq.br/' // Substitua pelo link completo do Lattes
  },
  {
    nome: 'Bruno Matos Fernandes',
    curso: 'Graduando em Engenharia Agronômica',
    vinculo: 'Bolsista 2024',
    ativo: false,
    lattes: 'https://lattes.cnpq.br/' // Substitua pelo link completo do Lattes
  }
]

function QuemSomos() {
  return (
    <section className="quem-somos-page">
      <div className="quem-somos-container">
        {/* CABEÇALHO E DESCRIÇÃO DO ACERVO */}
        <header className="quem-somos-header">
          <span className="quem-somos-tag">UEMG  • LEADS</span>
          <h1>Quem Somos</h1>
          <div className="quem-somos-divider" />

          <div className="quem-somos-intro">
            <p>
              O <strong>Acervo Digital UEMG</strong> é uma iniciativa vinculada ao{' '}
              <strong>
                Laboratório de Estudos em Agricultura, Desenvolvimento e
                Sustentabilidade (LEADS)
              </strong>
              , dedicada à preservação, catalogação e difusão da memória
              histórica, cultural e ambiental regional.
            </p>
            <p>
              A plataforma reúne artigos científicos, jornais históricos,
              banners, mídias e registros dos patrimônios material, imaterial e
              natural, democratizando o acesso ao conhecimento produzido pela
              universidade e fortalecendo o vínculo entre pesquisa acadêmica e
              comunidade.
            </p>
          </div>
        </header>

        {/* COORDENAÇÃO */}
        <div className="quem-somos-bloco">
          <h2 className="quem-somos-subtitulo">Coordenação</h2>

          <div className="coordenacao-grid">
            {COORDENACAO.map((membro) => (
              <article key={membro.nome} className="coordenacao-card">
                <div className="card-topo">
                  <span className="cargo-badge">{membro.cargo}</span>
                  <h3>{membro.nome}</h3>
                </div>

                <p className="coordenacao-bio">{membro.descricao}</p>

                <a
                  href={membro.lattes}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lattes-link"
                >
                  Currículo Lattes
                  <span aria-hidden="true"> ↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* EQUIPE DE BOLSISTAS E EX-BOLSISTAS */}
        <div className="quem-somos-bloco">
          <h2 className="quem-somos-subtitulo">Equipe de Pesquisa</h2>

          <div className="equipe-grid">
            {EQUIPE.map((membro) => (
              <article key={membro.nome} className="equipe-card">
                <div className="equipe-card-conteudo">
                  <span
                    className={`vinculo-badge ${
                      membro.ativo ? 'ativo' : 'egresso'
                    }`}
                  >
                    {membro.vinculo}
                  </span>

                  <h3>{membro.nome}</h3>
                  <p className="equipe-curso">{membro.curso}</p>
                </div>

                <a
                  href={membro.lattes}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lattes-link"
                >
                  Currículo Lattes
                  <span aria-hidden="true"> ↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuemSomos