import React, { useState } from 'react';
import './banners.css';

import CapaAna from "../../../assets/images/CapaBanners/ana ceci.png";
import CapaJulia from "../../../assets/images/CapaBanners/Julia.png";
import CapaBruno from "../../../assets/images/CapaBanners/Bruno.png";

const BannerCard = ({ dados }) => {
  const [aberto, setAberto] = useState(false);

  return (
    <article className="card-banner-container">
      <div className="capa-banner">
        {/* Agora o src recebe a variável importada */}
        <img src={dados.imagem} alt="Miniatura do Banner" />
      </div>

      <div className="conteudo-banner">
        <span className="tag-banner">BANNER</span>
        <h2 className="titulo-banner">{dados.titulo}</h2>
        <p className="autor-banner">{dados.autor}</p>

        <details onToggle={(e) => setAberto(e.target.open)}>
          <summary className="btn-mostrar-banner">
            {aberto ? '▲ Fechar' : '▼ Mostrar detalhes'}
          </summary>
          
          <div className="detalhes-banner">
            <p>{dados.descricao}</p>
            {/* O link agora está limpo para o navegador ler */}
            <a href={dados.linkPdf} target="_blank" rel="noopener noreferrer" className="btn-acessar-banner">
              Visualizar Banner (PDF)
            </a>
          </div>
        </details>
      </div>
    </article>
  );
};

export default function Banners() {
  const listaDeBanners = [
    {
      id: 1,
      titulo: "MEMÓRIA, TURISMO RURAL E DESENVOLVIMENTO TERRITORIAL: MAPEAMENTO CULTURAL EM ITUIUTABA (MG) E REGIÃO.",
      autor: "Cecilia, Ana Guedes.",
      imagem: CapaAna,
      descricao: "O projeto, tem como objetivo mapear e sistematizar práticas culturais, patrimônios naturais e potenciais turísticos em Ituiutaba e região, articulando memória, turismo rural e desenvolvimento territorial.",
      // DICA: Comece com / e evite espaços se puder, mas o navegador costuma converter espaços em %20
      linkPdf: "/banners/PDF/banner - ana cecilia.pdf" 
    },
    {
      id: 2,
      titulo: "Mapeamento de potenciais empreendimentos rurais: Uma estratégia de empoderamento para as mulheres e incentivo de permanência de jovens do campo.",
      autor: "Matos, Bruno Fernandes; Cecilia, Ana Guedes.",
      imagem: CapaJulia, 
      descricao: "O projeto tem objetivo de mapear alternativas para a criação de um modelo econômico alternativo, fundamentado na valorização dos recursos naturais e culturais locais...",
      linkPdf: "/banners/PDF/Banner Julia patrimônio cultural 17.11.pdf"
    },
    {
      id: 3,
      titulo: "Turismo rural e patrimônio cultural: Mapeamento de práticas e memórias em Ituiutaba-MG e região.",
      autor: "Oliveira, Julia Medeiros; Cecília, Ana Guedes.",
      imagem: CapaBruno,
      descricao: "Turismo rural como alternativa de desenvolvimento rural.",
      linkPdf: "/banners/PDF/banner bruno.pdf"
    }
  ];

  return (
    <div className="page-banners-wrapper">
      <header className="header-banners">
        <h1>BANNERS</h1>
        <p>Exposição digital de banners e materiais informativos.</p>
      </header>

      <div className="lista-banners-grid">
        {listaDeBanners.map(banner => (
          <BannerCard key={banner.id} dados={banner} />
        ))}
      </div>
    </div>
  );
}