import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './natural.css'; 

import img1 from '../../assets/images/mídias/Imagem1.jpg';
import img2 from '../../assets/images/mídias/Imagem2.jpg';
import img3 from '../../assets/images/mídias/Imagem3.jpg';
import img5 from '../../assets/images/mídias/Imagem5.jpg';
import img6 from '../../assets/images/mídias/Imagem6.jpg';
import img21 from '../../assets/images/mídias/Imagem21.jpg';
import img22 from '../../assets/images/mídias/Imagem22.jpg';
import img23 from '../../assets/images/mídias/Imagem23.jpg';
import img24 from '../../assets/images/mídias/Imagem24.jpg';
import img25 from '../../assets/images/mídias/Imagem25.jpg';
import img26 from '../../assets/images/mídias/Imagem26.jpg';
import img27 from '../../assets/images/mídias/Imagem27.jpg';
import img29 from '../../assets/images/mídias/Imagem29.jpg';
import img32 from '../../assets/images/mídias/Imagem32.jpg';
import img34 from '../../assets/images/mídias/Imagem34.jpg';
import img35 from '../../assets/images/mídias/Imagem35.jpg';
import img36 from '../../assets/images/mídias/Imagem36.jpg';
import img37 from '../../assets/images/mídias/Imagem37.jpg';
import img39 from '../../assets/images/mídias/Imagem39.jpg';
import img40 from '../../assets/images/mídias/Imagem40.jpg';
import img41 from '../../assets/images/mídias/Imagem41.jpg';
import img42 from '../../assets/images/mídias/Imagem42.jpg';
import img43 from '../../assets/images/mídias/Imagem43.jpg';
import img44 from '../../assets/images/mídias/Imagem44.jpg';
import img45 from '../../assets/images/mídias/Imagem45.jpg';
import img46 from '../../assets/images/mídias/Imagem46.jpg';
import img47 from '../../assets/images/mídias/Imagem47.jpg';
import img48 from '../../assets/images/mídias/Imagem48.jpg';
import img49 from '../../assets/images/mídias/Imagem49.jpg';
import img50 from '../../assets/images/mídias/Imagem50.jpg';
import img51 from '../../assets/images/mídias/Imagem51.jpg';
import img52 from '../../assets/images/mídias/Imagem52.jpg';
import img53 from '../../assets/images/mídias/Imagem53.jpg';
import img54 from '../../assets/images/mídias/Imagem54.jpg';
import img55 from '../../assets/images/mídias/Imagem55.jpg';
import img56 from '../../assets/images/mídias/Imagem56.jpg';
import img57 from '../../assets/images/mídias/Imagem57.jpg';
import img58 from '../../assets/images/mídias/Imagem58.jpg';
import img59 from '../../assets/images/mídias/Imagem59.jpg';
import img61 from '../../assets/images/mídias/Imagem61.jpg';
import img62 from '../../assets/images/mídias/Imagem62.jpg';
import img63 from '../../assets/images/mídias/Imagem63.jpg';
import img64 from '../../assets/images/mídias/Imagem64.jpg';
import img66 from '../../assets/images/mídias/Imagem66.jpg';
import img67 from '../../assets/images/mídias/Imagem67.jpg';
import img68 from '../../assets/images/mídias/Imagem68.jpg';
import img71 from '../../assets/images/mídias/Imagem71.jpg';
import img72 from '../../assets/images/mídias/Imagem72.jpg';
import img74 from '../../assets/images/mídias/Imagem74.jpg';
import img75 from '../../assets/images/mídias/Imagem75.jpg';
import img77 from '../../assets/images/mídias/Imagem77.jpg';
import img78 from '../../assets/images/mídias/Imagem78.jpg';
import img79 from '../../assets/images/mídias/Imagem79.jpg';
import img80 from '../../assets/images/mídias/Imagem80.jpg';
import img81 from '../../assets/images/mídias/Imagem81.jpg';
import img83 from '../../assets/images/mídias/Imagem83.jpg';
import img84 from '../../assets/images/mídias/Imagem84.jpg';
import img85 from '../../assets/images/mídias/Imagem85.jpg';
import img86 from '../../assets/images/mídias/Imagem86.jpg';
import img87 from '../../assets/images/mídias/Imagem87.jpg';
import img88 from '../../assets/images/mídias/Imagem88.jpg';
import img89 from '../../assets/images/mídias/Imagem89.jpg';
import img90 from '../../assets/images/mídias/Imagem90.jpg';
import img91 from '../../assets/images/mídias/Imagem91.jpg';
import img92 from '../../assets/images/mídias/Imagem92.jpg';
import img93 from '../../assets/images/mídias/Imagem93.jpg';
import img94 from '../../assets/images/mídias/Imagem94.jpg';
import img95 from '../../assets/images/mídias/Imagem95.jpg';
import img96 from '../../assets/images/mídias/Imagem96.jpg';
import img97 from '../../assets/images/mídias/Imagem97.jpg';
import img98 from '../../assets/images/mídias/Imagem98.jpg';
import img99 from '../../assets/images/mídias/Imagem99.jpg';
import img100 from '../../assets/images/mídias/Imagem100.jpg';
import img101 from '../../assets/images/mídias/Imagem101.jpg';
import img102 from '../../assets/images/mídias/Imagem102.jpg';
import img103 from '../../assets/images/mídias/Imagem103.jpg';
import img104 from '../../assets/images/mídias/Imagem104.jpg';
import img105 from '../../assets/images/mídias/Imagem105.jpg';
import img106 from '../../assets/images/mídias/Imagem106.jpg';

const listaFotos = [
  { id: 1, titulo: "Serra do Corpo Seco vista pela Serra do Estande", ano: "2024", imagem: img1, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 2, titulo: "Vista no topo da Serra do Corpo Seco", ano: "2024", imagem: img2, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 3, titulo: "Serra do Corpo Seco vista pela Serra do Estande", ano: "2024", imagem: img3, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 5, titulo: "Serra do Estande vista pela Serra do Corpo Seco", ano: "2024", imagem: img5, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 6, titulo: "Alto da Serra da Mesa", ano: "2024", imagem: img6, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 21, titulo: "Corredeiras no Ribeirão de Santa Rita", ano: "2024", imagem: img21, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 22, titulo: "Quedas d’água no Ribeirão de Santa Rita", ano: "2024", imagem: img22, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 23, titulo: "Quedas d’água no Ribeirão de Santa Rita", ano: "2024", imagem: img23, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 24, titulo: "Cachoeira no Ribeirão de Santa Rita", ano: "2024", imagem: img24, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 25, titulo: "Corredeiras no Ribeirão de Santa Rita", ano: "2024", imagem: img25, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 26, titulo: "Banhista no Ribeirão de Santa Rita", ano: "2024", imagem: img26, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 27, titulo: "Cachoeira da Venda Amarela em um dia de visitação", ano: "2024", imagem: img27, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 29, titulo: "Cachoeiras na barragem da Usina Salto de Moraes", ano: "2024", imagem: img29, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 32, titulo: "Cachoeira na barragem da Usina Salto de Moraes ao entardecer", ano: "2024", imagem: img32, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 34, titulo: "Cachoeiras do Salto do Rio da Prata", ano: "2024", imagem: img34, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 35, titulo: "Cachoeiras do Salto do Rio da Prata", ano: "2024", imagem: img35, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 36, titulo: "Cachoeiras do Salto do Rio da Prata", ano: "2024", imagem: img36, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 37, titulo: "Cachoeiras do Salto do Rio da Prata", ano: "2024", imagem: img37, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 39, titulo: "Cachoeira no Salto do Rio da Prata", ano: "2024", imagem: img39, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 40, titulo: "Ponte no Salto do Rio da Prata", ano: "2024", imagem: img40, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 41, titulo: "Visitação no Salto do Rio da Prata", ano: "2024", imagem: img41, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 42, titulo: "Visitação no Salto do Rio da Prata", ano: "2024", imagem: img42, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 43, titulo: "Cachoeira no córrego dos pilões", ano: "2024", imagem: img43, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 44, titulo: "Cachoeira no córrego dos pilões", ano: "2024", imagem: img44, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 45, titulo: "Cachoeira no córrego dos pilões", ano: "2024", imagem: img45, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
  { id: 46, titulo: "Cachoeira Cascalho Rico", ano: "2024", imagem: img46, credito: "Bruno Matos Fernandes", cidade: "" },
  { id: 47, titulo: "Cachoeira Cascalho Rico", ano: "2024", imagem: img47, credito: "Bruno Matos Fernandes", cidade: "" },
  { id: 48, titulo: "Rio Piedade", ano: "2024", imagem: img48, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 49, titulo: "Rio Piedade", ano: "2024", imagem: img49, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 50, titulo: "Primeira cachoeira no curso do Rio Piedade", ano: "2024", imagem: img50, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 51, titulo: "Segunda cachoeira no curso do Rio Piedade", ano: "2024", imagem: img51, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 52, titulo: "Segunda cachoeira no curso do Rio Piedade", ano: "2024", imagem: img52, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 53, titulo: "Cachoeira Roosevelt, terceira no curso do Rio Piedade", ano: "2024", imagem: img53, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 54, titulo: "Cachoeira do Lobo", ano: "2024", imagem: img55, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 55, titulo: "Cachoeira do Lobo com prática de rapel", ano: "2024", imagem: img54, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 56, titulo: "Cachoeira escondida em córrego afluente do Rio Piedade", ano: "2024", imagem: img56, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 57, titulo: "Cachoeira do Lago", ano: "2024", imagem: img57, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 58, titulo: "Cachoeira do Lago, primeira queda", ano: "2024", imagem: img58, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 59, titulo: "Cachoeira do Lago, segunda queda", ano: "2024", imagem: img59, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 61, titulo: "Primeira cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img61, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 62, titulo: "Segunda cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img62, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 63, titulo: "Terceira cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img63, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 64, titulo: "Terceira cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img64, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 66, titulo: "Quarta cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img66, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 67, titulo: "Quinta cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img67, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 68, titulo: "Quinta cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img68, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 71, titulo: "Trilha por dentro do córrego do Pântano, afluente do Rio Piedade", ano: "2024", imagem: img71, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 72, titulo: "Primeira cachoeira em córrego do Pântano no Rio Piedade, Cachoeira do Palmito", ano: "2024", imagem: img72, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 74, titulo: "Segunda cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Pedra Caída", ano: "2024", imagem: img74, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 75, titulo: "Segunda cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Pedra Caída", ano: "2024", imagem: img75, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 77, titulo: "Andorinhas descansando nas paredes da Cachoeira da Pedra Caída", ano: "2024", imagem: img77, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 78, titulo: "Terceira cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Onça", ano: "2024", imagem: img78, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 79, titulo: "Terceira Cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Onça", ano: "2024", imagem: img79, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 80, titulo: "Trilha no córrego das Poças, afluente do Rio Piedade", ano: "2024", imagem: img80, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 81, titulo: "Primeira cachoeira no córrego das Poças, afluente do Rio Piedade", ano: "2024", imagem: img81, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 83, titulo: "Segunda cachoeira no córrego das Poças, afluente do Rio Piedade", ano: "2024", imagem: img83, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 84, titulo: "Terceira cachoeira no córrego das Poças, afluente do Rio Piedade", ano: "2024", imagem: img84, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 85, titulo: "Reserva florestal Fazenda Gana", ano: "2024", imagem: img85, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 86, titulo: "Primeira cachoeira na Fazenda Gana", ano: "2024", imagem: img86, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 87, titulo: "Cachoeira da Sucuri Infinita na Fazenda Gana", ano: "2024", imagem: img87, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 88, titulo: "Cachoeira da Sucuri Infinita na Fazenda Gana", ano: "2024", imagem: img88, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 89, titulo: "Cachoeira da Sucuri Infinita na Fazenda Gana vista do alto da queda", ano: "2024", imagem: img89, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 90, titulo: "Cachoeira Brilhante na Fazenda Gana", ano: "2024", imagem: img90, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 91, titulo: "Primeira queda da Cachoeira das Sete Quedas", ano: "2024", imagem: img91, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 92, titulo: "Segunda queda da Cachoeira das Sete Quedas", ano: "2024", imagem: img92, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 93, titulo: "Terceira queda da Cachoeira das Sete Quedas", ano: "2024", imagem: img93, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 94, titulo: "Terceira queda da Cachoeira das Sete Quedas vista de cima", ano: "2024", imagem: img94, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 95, titulo: "Quarta queda da Cachoeira das Sete Quedas", ano: "2024", imagem: img95, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 96, titulo: "Quinta queda da Cachoeira das Sete Quedas vista do topo", ano: "2024", imagem: img96, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 97, titulo: "Quinta queda da Cachoeira das Sete Quedas", ano: "2024", imagem: img97, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 98, titulo: "Gruta da Cachoeira das Sete Quedas", ano: "2024", imagem: img98, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 99, titulo: "Sexta queda da Cachoeira das Sete Quedas", ano: "2024", imagem: img99, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 100, titulo: "Sétima queda da Cachoeira das Sete Quedas, vista do topo mostrando uma janela para o céu", ano: "2024", imagem: img100, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 101, titulo: "Sétima queda da Cachoeira das Sete Quedas, vista do topo mostrando uma janela para o céu", ano: "2024", imagem: img101, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 102, titulo: "Sétima queda da Cachoeira das Sete Quedas", ano: "2024", imagem: img102, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 103, titulo: "Cachoeira da Passarinha vista do topo", ano: "2024", imagem: img103, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 104, titulo: "Cachoeira da Passarinha vista do topo", ano: "2024", imagem: img104, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 105, titulo: "Cachoeira do Rio Bonito", ano: "2024", imagem: img105, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" },
  { id: 106, titulo: "Prática de rapel na Cachoeira do Rio Bonito", ano: "2024", imagem: img106, credito: "Bruno Matos Fernandes", cidade: "Tupaciguara - MG" }
];

export default function Natural() {
  const [fotoAmpliada, setFotoAmpliada] = useState(null);
  
  useEffect(() => {
    if (!fotoAmpliada) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setFotoAmpliada(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fotoAmpliada]);

  return (
    <div className="natural-page">
      <div className="natural-content">
        <header className="header-midias">
          <h1>PATRIMÔNIO NATURAL</h1>
          <p>Abrange as formações geológicas, paisagens, recursos hídricos e ecossistemas de importância ambiental, cênica e científica, como serras, cachoeiras, ribeirões e áreas de preservação que compõem a biodiversidade e o potencial turístico regional.</p>
          <div className="filtros-midias">
            <span>{listaFotos.length} itens encontrados</span>
          </div>
        </header>

        <div className="grid-fotos">
          {listaFotos.map((item) => (
            <div 
              key={item.id} 
              className="card-foto-link"
              onClick={() => setFotoAmpliada(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-foto">
                <div className="container-imagem-foto">
                  <img src={item.imagem} alt={item.titulo} />
                </div>
                <div className="legenda-foto">
                  <h3>{item.titulo}</h3>
                  <p className="meta-foto">{item.ano} • {item.credito}</p>
                  {item.cidade && (
                    <p className="meta-foto cidade-foto">{item.cidade}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {fotoAmpliada && createPortal(
        <div className="natural-modal-overlay" onClick={() => setFotoAmpliada(null)}>
          <div className="natural-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="natural-fechar-modal" onClick={() => setFotoAmpliada(null)}>×</button>
            <img src={fotoAmpliada.imagem} alt={fotoAmpliada.titulo} className="natural-modal-media" />
            <div className="natural-modal-legenda">
              <h3>{fotoAmpliada.titulo}</h3>
              <p>{fotoAmpliada.ano} • {fotoAmpliada.credito}</p>
              {fotoAmpliada.cidade && (
                <p className="natural-modal-cidade">{fotoAmpliada.cidade}</p>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}