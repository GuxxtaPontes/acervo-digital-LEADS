import React, { useState } from 'react';
import './artigos.css';

// 1. Verifique se estes imports estão funcionando (3 níveis de pasta)
import CapaA1 from '../../../assets/images/CapaArtigo/A1.png';
import CapaC from '../../../assets/images/CapaArtigo/C.png';
import CapaRedes from '../../../assets/images/CapaArtigo/redes.png';
import ArtigoD from '../../../assets/images/CapaArtigo/TURISMO RURAL, EMPODERAMENTO FEMININO E PERMANÊNCIA DOS JOVENS NO CAMPO.png';
import ArtigoE from '../../../assets/images/CapaArtigo/PARA ALÉM DO PRODUTIVISMO DA PRODUÇÃO AGRÍCOLA.png';
import ArtigoF from '../../../assets/images/CapaArtigo/ArtigoEventoComputacao.png';
import ArtigoG from '../../../assets/images/CapaArtigo/ArtigoUFUGustavo.png';
import ArtigoH from '../../../assets/images/CapaArtigo/ArtigoUFUHenry.png';

const ArtigoCard = ({ dados }) => {
  const [aberto, setAberto] = useState(false);

  return (
    <article className="card-artigo-container">
      <div className="capa-artigo">
        <img src={dados.imagem} alt="Capa do artigo" />
      </div>

      <div className="conteudo-artigo">
        <span className="tag-item">ITEM</span>
        
        {/* TITULO: Sem limites de caracteres aqui */}
        <h2 className="titulo-artigo">
          {dados.titulo}
        </h2>
        
        {/* AUTOR: Aparecerá completo conforme estiver na lista */}
        <p className="autor-artigo">
          {dados.autor}
        </p>

        <details onToggle={(e) => setAberto(e.target.open)}>
          <summary className="btn-mostrar">
            {aberto ? '▲ Fechar' : '▼ Mostrar mais'}
          </summary>
          
          <div className="resumo-completo">
            {/* RESUMO: Texto integral aqui */}
            <p>{dados.resumo}</p>
            
            <a 
              href={dados.linkPdf} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-pdf"
            >
              Acessar Artigo (PDF)
            </a>
          </div>
        </details>
      </div>
    </article>
  );
};

export default function Artigos() {
  const listaDeArtigos = [
    {
      id: 1,
      titulo: "ACERVO DIGITAL E VALORIZAÇÃO DO PATRIMÔNIO CULTURAL RURAL: TECNOLOGIA E ACESSO À INFORMAÇÃO EM ITUIUTABA (MG).",
      autor: "Pontes, Gustavo Gabriel;  D’Andrea, Henry Rodrigues; Cardoso, Manuela Maia; Guedes, Ana Cecília.",
      imagem: ArtigoF,
      resumo: "Este artigo analisa as potencialidades de um acervo digital para ampliar o acesso à informação e valorizar o patrimônio cultural e turístico rural de Ituiutaba (MG). A pesquisa, vinculada ao projeto “Inovação digital na preservação das tradições culturais rurais de Ituiutaba – MG” (PQ/UEMG 13/2024), configura-se como estudo de caso descritivo, de abordagem qualiquantitativa, organizado em duas frentes: diagnóstico das percepções da população e apresentação da plataforma desenvolvida pelo LEADS. O diagnóstico considerou 79 participantes que responderam a questionários aplicados entre junho e agosto de 2026. Os resultados indicaram que 51% não conheciam potenciais atrativos de turismo rural na região. Entre as atividades de maior interesse, destacaram-se os tours em fazendas históricas e as visitas a cachoeiras, ambos com 14% das citações; nas respostas abertas, as cachoeiras concentraram 60% das menções. O acervo reúne conteúdos sobre patrimônios naturais, materiais e imateriais, além de artigos, banners, jornais e registros relacionados à região. Conclui-se que a plataforma apresenta potencial para organizar e divulgar informações patrimoniais, embora seu impacto ainda não possa ser mensurado, pois não havia sido lançada ao público no período analisado.",
      linkPdf: "/artigos/PDF/ArtigoEventoComputacao.pdf"
    },
    {
      id: 2,
      titulo: "TURISMO RURAL, EMPODERAMENTO FEMININO E PERMANÊNCIA DOS JOVENS NO CAMPO: EVIDÊNCIAS DE 2024 E PERSPECTIVAS EM ITUIUTABA-MG.",
      autor: "Guedes, Ana Cecília; Batista, Elicardo Heber de Almeida; Castro, Rosa Betânia Rodrigues de; Freita, Cristhyane Millena de; Lopes, Lúcia Helena Ferreira; Franco, Alessandra Aparecida.",
      imagem: ArtigoD,
      resumo: "Este artigo analisa o turismo rural como alternativa de empoderamento feminino e permanência dos jovens no campo em Ituiutaba-MG e região. A abordagem quali-quantitativa retoma pesquisa de 2024, publicada em 2025, com 50 participantes, complementada por levantamento exploratório e descritivo de 2026, com 78 adultos, 32 vinculados a propriedades rurais. Em 2024, cerca de 30% identificaram diferenciais produtivos. Em 2026, 13 dos 32 reconheceram potencial turístico; 21 de 31 respostas indicaram interesse baixo ou nulo em ofertá-lo. Nove dos 12 jovens vinculados visitaram atrativos, mas apenas quatro considerariam ofertar turismo; 17 das 19 mulheres vinculadas apresentaram participação baixa ou nula. As oportunidades dependem de planejamento participativo, capacitação, infraestrutura e autonomia dos sujeitos.",
      linkPdf: "/artigos/PDF/TURISMO RURAL, EMPODERAMENTO FEMININO E PERMANÊNCIA DOS JOVENS NO CAMPO.pdf"
    },
    {
      id: 3,
      titulo: "Mapeamento de rotas de turismo rural sustentável para inclusão de jovens e mulheres no campo.",
      autor: "Pontes, Gustavo Gabriel; Guedes, Ana Cecília.",
      imagem: ArtigoG,
      resumo: "Este artigo analisa as potencialidades de um acervo digital para ampliar o acesso à informação e valorizar o patrimônio cultural e turístico rural de Ituiutaba (MG). A pesquisa, vinculada ao projeto “Inovação digital na preservação das tradições culturais rurais de Ituiutaba – MG” (PQ/UEMG 13/2024), configura-se como estudo de caso descritivo, de abordagem qualiquantitativa, organizado em duas frentes: diagnóstico das percepções da população e apresentação da plataforma desenvolvida pelo LEADS. O diagnóstico considerou 79 participantes que responderam a questionários aplicados entre junho e agosto de 2026. Os resultados indicaram que 51% não conheciam potenciais atrativos de turismo rural na região. Entre as atividades de maior interesse, destacaram-se os tours em fazendas históricas e as visitas a cachoeiras, ambos com 14% das citações; nas respostas abertas, as cachoeiras concentraram 60% das menções. O acervo reúne conteúdos sobre patrimônios naturais, materiais e imateriais, além de artigos, banners, jornais e registros relacionados à região. Conclui-se que a plataforma apresenta potencial para organizar e divulgar informações patrimoniais, embora seu impacto ainda não possa ser mensurado, pois não havia sido lançada ao público no período analisado.",
      linkPdf: "/artigos/PDF/ArtigoUFUGustavo.pdf"
    },
    {
      id: 4,
      titulo: "PATRIMÔNIO CULTURAL IMATERIAL E RURALIDADES EM ITUIUTABA (MG): SABERES, MEMÓRIAS E TURISMO RURAL COMO ESTRATÉGIAS DE VALORIZAÇÃO TERRITORIAL.",
      autor: "D’Andrea, Henry Rodrigues; Guedes, Ana Cecília.",
      imagem: ArtigoH,
      resumo: "O espaço rural de Ituiutaba (MG), historicamente marcado pela produção agropecuária e pela expansão do agronegócio, reúne práticas, memórias e saberes que constituem importante patrimônio cultural imaterial. Este trabalho objetiva analisar como saberes tradicionais, práticas alimentares, técnicas artesanais e memórias associadas aos modos de vida rurais podem contribuir para a valorização cultural e territorial, considerando o turismo rural como possibilidade de articulação entre patrimônio, identidade e desenvolvimento. A pesquisa apresenta abordagem qualitativa e articula levantamento documental em acervos históricos aos resultados de pesquisas de campo desenvolvidas no âmbito do projeto ao qual o estudo se vincula. Os resultados evidenciam que práticas e conhecimentos associados à culinária, ao artesanato, às narrativas familiares e aos modos de vida constituem referências culturais capazes de ampliar a compreensão do rural para além de sua função produtiva. Conclui-se que sua valorização, articulada ao turismo rural, pode favorecer a preservação da memória, o reconhecimento das identidades locais e a diversificação das possibilidades de desenvolvimento territorial.",
      linkPdf: "/artigos/PDF/ArtigoUFUHenry.pdf" 
    },
    {
      id: 5,
      titulo: "GESTÃO E DESENVOLVIMENTO RURAL: O TURISMO COMO ALTERNATIVA DE TRABALHO E RENDA PARA JOVENS EM ÁREAS RURAIS EM ITUIUTABA (MG).",
      autor: "Batista, Elicardo Heber de Almeida; Guedes, Ana Cecília; Franco, Alessandra Aparecida; Lopes, José Ricardo Ferreira; Morais, Murilo Didonet de; Castro, Rosa Betânia Rodrigues de.",
      imagem: CapaA1,
      resumo: "As relações entre campo e cidade passaram por intensas transformações, impulsionando novas dinâmicas econômicas e espaciais. Dentre essas mudanças, destaca-se a expansão do agronegócio, que provoca alterações significativas no espaço rural, especialmente no mercado de trabalho, na economia e nas dinâmicas populacionais. Um dos efeitos mais evidentes é o êxodo de jovens dos espaços rurais, seja como local de residência ou de atuação profissional. Este artigo, com base em revisão bibliográfica, questionários e entrevistas semiestruturadas, discute o turismo rural como alternativa à lógica excludente e do agronegócio, visando à permanência dos jovens no campo. Os dados revelam que o turismo rural pode gerar oportunidades econômicas, especialmente para jovens e mulheres, além de fortalecer o tecido social local, com a gestão das propriedades para além do agrícola (produção animal e vegetal) direcionadas para atividades não agrícolas, como exemplo emblemático o turismo rural. Contudo, seu desenvolvimento depende de políticas públicas eficazes, de estratégias de capacitação e gestão. O estudo tem como recorte espacial Ituiutaba (MG), onde essas práticas apresentam potencial para promover um desenvolvimento rural mais sustentável e inclusivo.",
      linkPdf: "/artigos/PDF/artigo A1.pdf" 
    },
    {
      id: 6,
      titulo: "PARA ALÉM DO PRODUTIVISMO DA PRODUÇÃO AGRÍCOLA: TURISMO RURAL E GEOTURISMO COMO ESTRATÉGIA PARA PERMANÊNCIA DE JOVENS NOS ESPAÇOS RURAIS COMO ESPAÇOS DE MORADA E TRABALHO.",
      autor: "Guedes, Ana Cecília; Batista, Elicardo Heber de Almeida; Fernades, Bruno Matos; Oliveira, Flávio Victor de.",
      imagem: ArtigoE,
      resumo: "O objetivo deste artigo é refletir sobre os processos socioespaciais no meio rural brasileiro no contexto de transição de um progressivo declínio das  atividades  agrícolas  à  sua identificação  enquanto  um  espaço  de   consumo com enfoque no turismo rural. Nesse cenário, o turismo rural e o geoturismo surgem como alternativas promissoras de diversificação econômica sustentável. Este estudo analisa o potencial do turismo em áreas  rurais para estimular o desenvolvimento rural, visando a criação de mecanismos que favoreçam a permanência de jovens no campo em Ituiutaba-MG. A pesquisa utilizou uma abordagem qualitativa descritiva, integrando mapeamento digital por meio das ferramentas Google Earth e Maps, análise de registros em redes sociais e pesquisa bibliográfica comparada. O trabalho de campo envolveu a aplicação de 50 entrevistas semiestruturadas com mulheres e jovens rurais até 30 anos, além do levantamento de indicadores socioeconômicos em bases públicas como o IBGE. Os resultados permitiram o mapeamento de 12 roteiros turísticos estratégicos distribuídos entre Ituiutaba (6), Monte Alegre de Minas (3) e Tupaciguara (3), focados em recursos naturais, religiosidade e gastronomia. Identificou-se que 30% das unidades produtivas possuem diferenciais como cachoeiras e produção artesanal de queijos e cachaças. A inserção no turismo fortalece a autonomia financeira feminina e atrai a juventude através do uso de novas tecnologias para gestão, agendamentos e divulgação digital. Foi produzido um acervo de 60 gigabytes de registros audiovisuais para impulsionar a divulgação regional. Conclui-se que a valorização de ativos naturais e culturais é um instrumento eficaz para a redução das disparidades sociais e do êxodo rural, e dentro desse, os jovens. Ressalta-se, contudo, a necessidade de políticas públicas mais assertivas que garantam suporte técnico, infraestrutura e acesso a crédito para assegurar a sustentabilidade desses modelos econômicos alternativos.",
      linkPdf: "/artigos/PDF/PARA ALÉM DO PRODUTIVISMO DA PRODUÇÃO AGRÍCOLA.pdf"
    },
    {
      id: 7,
      titulo: "PARA ALÉM DO AGRÍCOLA: TURISMO RURAL AS ALTERNATIVAS PARA JOVENS DO CAMPO EM ITUIUTABA (MG).",
      autor: "Guedes, Ana Cecília; Batista, Elicardo Heber de Almeida; Medeiros, Julia Oliveira.",
      imagem: CapaRedes,
      resumo: "O turismo rural pode ser proposto como uma prática sustentável e uma alternativa de diversificação econômica em regiões rurais, especialmente em comunidades como Ituiutaba, Minas Gerais, e seus arredores. Nesse contexto, destaca-se este estudo que tem como objetivo investigar de que forma o turismo rural pode contribuir para o desenvolvimento local, com um enfoque especial na inclusão e na valorização de mulheres e de jovens no meio rural...",
      linkPdf: "/artigos/PDF/artigo redes.pdf"
    },
    {
      id: 8,
      titulo: "Turismo rural: em busca do empoderamento feminino e do incentivo à permanência dos jovens no espaço rural.",
      autor: "Guedes, Ana Cecília; Batista, Elicardo de Almeida Almeida; Castro, Rosa Betânia Rodrigues de; Souza, Lana Kainy Torres; Freita, Cristhyane Millena de; Lopes, Lúcia Helena Ferreira ; Medeiros, Julia Oliveira.",
      imagem: CapaC,
      resumo: "O turismo rural pode ser proposto como uma prática sustentável e uma alternativa de diversificação econômica em regiões rurais, especialmente em comunidades como Ituiutaba, Minas Gerais, e seus arredores. Nesse contexto, destaca-se este estudo que tem como objetivo investigar de que forma o turismo rural pode contribuir para o desenvolvimento local, com um enfoque especial na inclusão e na valorização de mulheres e de jovens no meio rural. Para o desenvolvimento deste estudo, de natureza quali-quantitativa, foram aplicados 50 questionários com mulheres agricultoras e jovens de Ituiutaba-MG e região. Analisaram-se os benefícios socioeconômicos do turismo rural para esses grupos, ressaltando aspectos como o fortalecimento da economia local, a redução da migração rural-urbana e a criação de novas oportunidades de trabalho e renda. O resultado dos dados coletados indica que, quando bem planejado e gerido de forma estratégica, o turismo rural pode ser uma ferramenta essencial para o desenvolvimento sustentável e para a equidade social em comunidades rurais.",
      linkPdf: "/artigos/PDF/artigo C.pdf"
    }
  ];

  return (
    <div className="page-artigos-wrapper">
      <header className="header-artigos">
        <h1>ARTIGOS</h1>
        <p>Página destinada aos artigos do acervo digital.</p>
      </header>

      <div className="lista-artigos-grid">
        {listaDeArtigos.map(artigo => (
          <ArtigoCard key={artigo.id} dados={artigo} />
        ))}
      </div>
    </div>
  );
}