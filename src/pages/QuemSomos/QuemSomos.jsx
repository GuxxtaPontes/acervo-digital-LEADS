import React from 'react'
import './quemsomos.css'

const COORDENACAO = [
  {
    nome: 'Ana Cecília Guedes',
    cargo: 'Coordenadora',
    descricao:
      'Pós-doutorado em Agroecossistemas pela Universidade Federal de Santa Catarina, Doutora Agroecossistemas pela Universidade Federal de Santa Catariana. Mestra em Extensão Rural pela Universidade Federal de Santa Maria. Especialista em Gestão Pública pela Faculdade Focus. Engenheira Agrônoma formada pela Universidade Federal de Santa Maria. Tecnóloga em Processos Gerenciais pelo Centro Universitário Internacional Uninter.Professora da Universidade do Estado de Minas Gerais (UEMG), Unidade Ituiutaba. Subchefe do Departamento de Ciências Humanas e Sociais Aplicadas.Dedica-se aos temas: questão agrária, mercado de terras, economia rural, administração rural, empreendedorismo, gestão políticas públicas, desenvolvimento rural e sustentável, cooperativismo, sustentabilidade, extensão rural, agroecologia, turismo rural, mulheres rurais, segurança e soberania alimentar e educação do campo.',
    lattes: 'http://lattes.cnpq.br/2476569262852824' // Substitua pelo link completo do Lattes
  },
  {
    nome: 'Elicardo Heber de Almeida Batista',
    cargo: 'Subcoordenador',
    descricao:
      'Doutor em Geografia pela Universidade Estadual Paulista- FCT/UNESP. Mestre pelo Programa de Pós-Graduação de Ciências Sociais em Desenvolvimento, Agricultura e Sociedade na Universidade Federal Rural do Rio de Janeiro - CPDA/UFRRJ. Graduado em Geografia pela Universidade Estadual de Montes Claros - UNIMONTES. É professor do Departamento de Ciências Humanas e Sociais Aplicadas (DCS) da Universidade do Estado de Minas Gerais (UEMG Unidade Ituiutaba) e foi coordenador de curso (2020-2023) e nova eleição para Coordenador de curso para o biênio 2026-2028 na mesma Universidade. É professor permanente no Programa de Pós-Graduação em Geografia PPGEP na Universidade Federal de Uberlândia (Mestrado Acadêmico - ICHPO/UFU). É Membro em âmbito nacional da Rede de Pesquisadores de Pequenas Cidades (MIKRIPOLI). É professor membro do Núcleo de Estudos, Pesquisas e Extensão em Ecologia, Agrobiodiversidade e Agroecologia (NEPEEA UEMG Unidade Ituiutaba). É professor coordenador do Laboratório de Estudos em Agricultura, Desenvolvimento e Sustentabilidade (LEADS - UEMG Unidade Ituiutaba). Foi pesquisador visitante no Centro de Estudos de Geografia e Ordenamento do Território (CEGOT) sediado na Universidade de Coimbra (UC) em Portugal. Tem experiência nas áreas de Ciências Sociais e Geografia, com ênfase nos estudos rurais, atuando principalmente nos seguintes temas: políticas públicas, políticas sociais, mobilidade espacial e migração, pobreza, desenvolvimento regional, desenvolvimento rural, relação campo e pequenas cidades e lugar.',
    lattes: 'http://lattes.cnpq.br/8783870712473018' // Substitua pelo link completo do Lattes
  }
]

const EQUIPE = [
  {
    nome: 'Gustavo Gabriel Pontes',
    curso: 'Graduando em Engenharia da Computação',
    vinculo: 'Bolsista 2026',
    ativo: true,
    lattes: 'http://lattes.cnpq.br/9839958654450238' // Substitua pelo link completo do Lattes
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
    nome: 'Bruno Matos Fernandes',
    curso: 'Graduando em Engenharia Agronômica',
    vinculo: 'Bolsista 2025',
    ativo: false,
    lattes: 'http://lattes.cnpq.br/5385626196445253' // Substitua pelo link completo do Lattes
  },
  {
    nome: 'Júlia Oliveira Medeiros',
    curso: 'Graduanda em Engenharia Agronômica',
    vinculo: 'Bolsista 2024/25',
    ativo: false,
    lattes: 'http://lattes.cnpq.br/8540383082061862' // Substitua pelo link completo do Lattes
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
        {/* AGRADECIMENTO / APOIO INSTITUCIONAL */}
        <div className="quem-somos-bloco quem-somos-agradecimento">
          <h2 className="quem-somos-agradecimento-titulo">
            Agradecimento/ Apoio institucional
          </h2>
          <div className="quem-somos-agradecimento-divider" />

          <div className="quem-somos-agradecimento-box">
            <p>
              Agradecemos à{' '}
              <strong>Universidade do Estado de Minas Gerais (UEMG)</strong>,
              pelo apoio por meio dos Editais PAPq/UEMG 2024, 2025 e 2026 e do
              Edital PQ/UEMG nº 13/2024, e ao{' '}
              <strong>
                Centro de Pesquisa e Documentação de História Contemporânea do
                Pontal (CEPDOMP/UFU)
              </strong>
              , pela contribuição à pesquisa documental e à preservação da
              memória e do patrimônio cultural regional.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default QuemSomos