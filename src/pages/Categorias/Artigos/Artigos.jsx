import React, { useState } from 'react';
import './artigos.css';

// 1. Verifique se estes imports estão funcionando (3 níveis de pasta)
import CapaA1 from '../../../assets/images/CapaArtigo/A1.png';
import CapaC from '../../../assets/images/CapaArtigo/C.png';
import CapaRedes from '../../../assets/images/CapaArtigo/redes.png';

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
      titulo: "GESTÃO E DESENVOLVIMENTO RURAL: O TURISMO COMO ALTERNATIVA DE TRABALHO E RENDA PARA JOVENS EM ÁREAS RURAIS EM ITUIUTABA (MG).",
      autor: "Batista, Elicardo Heber de Almeida; Guedes, Ana Cecília; Franco, Alessandra Aparecida; Lopes, José Ricardo Ferreira; Morais, Murilo Didonet de; Castro, Rosa Betânia Rodrigues de.",
      imagem: CapaA1,
      resumo: "As relações entre campo e cidade passaram por intensas transformações, impulsionando novas dinâmicas econômicas e espaciais. Dentre essas mudanças, destaca-se a expansão do agronegócio, que provoca alterações significativas no espaço rural, especialmente no mercado de trabalho, na economia e nas dinâmicas populacionais. Um dos efeitos mais evidentes é o êxodo de jovens dos espaços rurais, seja como local de residência ou de atuação profissional. Este artigo, com base em revisão bibliográfica, questionários e entrevistas semiestruturadas, discute o turismo rural como alternativa à lógica excludente e do agronegócio, visando à permanência dos jovens no campo. Os dados revelam que o turismo rural pode gerar oportunidades econômicas, especialmente para jovens e mulheres, além de fortalecer o tecido social local, com a gestão das propriedades para além do agrícola (produção animal e vegetal) direcionadas para atividades não agrícolas, como exemplo emblemático o turismo rural. Contudo, seu desenvolvimento depende de políticas públicas eficazes, de estratégias de capacitação e gestão. O estudo tem como recorte espacial Ituiutaba (MG), onde essas práticas apresentam potencial para promover um desenvolvimento rural mais sustentável e inclusivo.",
      linkPdf: "/artigos/PDF/artigo A1.pdf" 
    },
    {
      id: 2,
      titulo: "Turismo rural: em busca do empoderamento feminino e do incentivo à permanência dos jovens no espaço rural.",
      autor: "Guedes, Ana Cecília; Batista, Elicardo de Almeida Almeida;  Castro, Rosa Betânia Rodrigues de; Souza, Lana Kainy Torres; Freita, Cristhyane Millena de; Lopes, Lúcia Helena Ferreira ; Medeiros, Julia Oliveira.",
      imagem: CapaC,
      resumo: "O turismo rural pode ser proposto como uma prática sustentável e uma alternativa de diversificação econômica em regiões rurais, especialmente em comunidades como Ituiutaba, Minas Gerais, e seus arredores. Nesse contexto, destaca-se este estudo que tem como objetivo investigar de que forma o turismo rural pode contribuir para o desenvolvimento local, com um enfoque especial na inclusão e na valorização de mulheres e de jovens no meio rural. Para o desenvolvimento deste estudo, de natureza quali-quantitativa, foram aplicados 50 questionários com mulheres agricultoras e jovens de Ituiutaba-MG e região. Analisaram-se os benefícios socioeconômicos do turismo rural para esses grupos, ressaltando aspectos como o fortalecimento da economia local, a redução da migração rural-urbana e a criação de novas oportunidades de trabalho e renda. O resultado dos dados coletados indica que, quando bem planejado e gerido de forma estratégica, o turismo rural pode ser uma ferramenta essencial para o desenvolvimento sustentável e para a equidade social em comunidades rurais.",
      linkPdf: "/artigos/PDF/artigo C.pdf"
    },
    {
      id: 3,
      titulo: "PARA ALÉM DO AGRÍCOLA: TURISMO RURAL AS ALTERNATIVAS PARA JOVENS DO CAMPO EM ITUIUTABA (MG).",
      autor: "Guedes, Ana Cecília; Batista, Elicardo Heber de Almeida; Medeiros, Julia Oliveira.",
      imagem: CapaRedes,
      resumo: "O turismo rural pode ser proposto como uma prática sustentável e uma alternativa de diversificação econômica em regiões rurais, especialmente em comunidades como Ituiutaba, Minas Gerais, e seus arredores. Nesse contexto, destaca-se este estudo que tem como objetivo investigar de que forma o turismo rural pode contribuir para o desenvolvimento local, com um enfoque especial na inclusão e na valorização de mulheres e de jovens no meio rural...",
      linkPdf: "/artigos/PDF/artigo redes.pdf"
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