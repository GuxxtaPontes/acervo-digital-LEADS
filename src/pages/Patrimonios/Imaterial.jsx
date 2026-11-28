import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './imaterial.css';

import img15 from '../../assets/images/mídias/Imagem15.jpg';
import img16 from '../../assets/images/mídias/Imagem16.jpg';
import img17 from '../../assets/images/mídias/Imagem17.jpg';
import img18 from '../../assets/images/mídias/Imagem18.jpg';

const listaFotos = [
  { id: 15, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img15, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 16, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img16, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 17, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img17, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
  { id: 18, titulo: "Festa de Folia de Reis na Igreja do Lobo", ano: "2024", imagem: img18, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" }
];

export default function Imaterial() {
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
    <div className="imaterial-page">
      <div className="imaterial-content">
        <header className="header-midias">
          <h1>PATRIMÔNIO IMATERIAL</h1>
          <p>Compreende os saberes, as celebrações, as formas de expressão e as práticas culturais transmitidas de geração em geração — como festas religiosas, folias de reis, procissões e manifestações populares que preservam a identidade e a memória coletiva da região.</p>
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
        <div className="imaterial-modal-overlay" onClick={() => setFotoAmpliada(null)}>
          <div className="imaterial-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="imaterial-fechar-modal" onClick={() => setFotoAmpliada(null)}>×</button>
            <img src={fotoAmpliada.imagem} alt={fotoAmpliada.titulo} className="imaterial-modal-media" />
            <div className="imaterial-modal-legenda">
              <h3>{fotoAmpliada.titulo}</h3>
              <p>{fotoAmpliada.ano} • {fotoAmpliada.credito}</p>
              {fotoAmpliada.cidade && (
                <p className="imaterial-modal-cidade">{fotoAmpliada.cidade}</p>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}