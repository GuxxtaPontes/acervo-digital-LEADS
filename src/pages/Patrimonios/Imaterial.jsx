import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './imaterial.css';

import img15 from '../../assets/images/mídias/Imagem15.jpg';
import img16 from '../../assets/images/mídias/Imagem16.jpg';
import img17 from '../../assets/images/mídias/Imagem17.jpg';
import img18 from '../../assets/images/mídias/Imagem18.jpg';

const listaFotos = [
    { id: 15, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img15, credito: "Bruno Matos Fernandes" },
    { id: 16, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img16, credito: "Bruno Matos Fernandes" },
    { id: 17, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img17, credito: "Bruno Matos Fernandes" },
    { id: 18, titulo: "Festa de Folia de Reis na Igreja do Lobo", ano: "2024", imagem: img18, credito: "Bruno Matos Fernandes" }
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
          <p>Página destinada aos conteúdos relacionados ao patrimônio imaterial.</p>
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
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {fotoAmpliada && createPortal(
        <div className="modal-overlay" onClick={() => setFotoAmpliada(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="fechar-modal" onClick={() => setFotoAmpliada(null)}>&times;</button>
            <img src={fotoAmpliada.imagem} alt={fotoAmpliada.titulo} />
            <div className="modal-legenda">
              <h3>{fotoAmpliada.titulo}</h3>
              <p>{fotoAmpliada.ano} • {fotoAmpliada.credito}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}