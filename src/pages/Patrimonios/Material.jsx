import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import "./Material.css";

import img4 from '../../assets/images/mídias/Imagem4.jpg';
import img7 from '../../assets/images/mídias/Imagem7.jpg';
import img8 from '../../assets/images/mídias/Imagem8.jpg';
import img9 from '../../assets/images/mídias/Imagem9.jpg';
import img10 from '../../assets/images/mídias/Imagem10.jpg';
import img11 from '../../assets/images/mídias/Imagem11.jpg';
import img12 from '../../assets/images/mídias/Imagem12.jpg';
import img13 from '../../assets/images/mídias/Imagem13.jpg';
import img14 from '../../assets/images/mídias/Imagem14.jpg';
import img19 from '../../assets/images/mídias/Imagem19.jpg';
import img20 from '../../assets/images/mídias/Imagem20.jpg';
import img33 from '../../assets/images/mídias/Imagem33.jpg';

const listaFotos = [
  { 
    id: 4, 
    titulo: "Cruz na Serra do Cachorro Deitado",
    ano: "2024", 
    imagem: img4, 
    credito: "Bruno Matos Fernandes",
    cidade: "Ituiutaba - MG"
  },
  { 
    id: 7, 
    titulo: "Capela do Santa Rita",
    ano: "2024", 
    imagem: img7, 
    credito: "Bruno Matos Fernandes",
    cidade: "Ituiutaba - MG"
  },
  { 
    id: 8, 
    titulo: "Capela do Santa Rita",
    ano: "2024", 
    imagem: img8, 
    credito: "Bruno Matos Fernandes",
    cidade: "Ituiutaba - MG"
  },
  { 
    id: 9, 
    titulo: "Capela do Santa Rita",
    ano: "2024", 
    imagem: img9, 
    credito: "Bruno Matos Fernandes",
    cidade: "Ituiutaba - MG"
  },
  { 
    id: 10, 
    titulo: "Capelinha do Pântano",
    ano: "2024", 
    imagem: img10, 
    credito: "Bruno Matos Fernandes",
    cidade: "Monte Alegre de Minas - MG"
  },
  { 
    id: 11, 
    titulo: "Capelinha do Pântano",
    ano: "2024", 
    imagem: img11, 
    credito: "Bruno Matos Fernandes",
    cidade: "Monte Alegre de Minas - MG"
  },
  { 
    id: 12, 
    titulo: "Sino da Capelinha do Pântano",
    ano: "2024", 
    imagem: img12, 
    credito: "Bruno Matos Fernandes",
    cidade: "Monte Alegre de Minas - MG"
  },
  { 
    id: 13, 
    titulo: "Interior da Capelinha do Pântano",
    ano: "2024", 
    imagem: img13, 
    credito: "Bruno Matos Fernandes",
    cidade: "Monte Alegre de Minas - MG"
  },
  { 
    id: 14, 
    titulo: "Interior da Capelinha do Pântano",
    ano: "2024", 
    imagem: img14, 
    credito: "Bruno Matos Fernandes",
    cidade: "Monte Alegre de Minas - MG"
  },
  { 
    id: 19, 
    titulo: "Igreja do Lobo",
    ano: "2024", 
    imagem: img19, 
    credito: "Bruno Matos Fernandes",
    cidade: "Monte Alegre de Minas - MG"
  },
  { 
    id: 20, 
    titulo: "Manifestação Religiosa na Igreja do Lobo",
    ano: "2024", 
    imagem: img20, 
    credito: "Bruno Matos Fernandes",
    cidade: "Monte Alegre de Minas - MG"
  },
  { 
    id: 33, 
    titulo: "Casarão de madeira no Condomínio Chácaras do Tejuco",
    ano: "2024", 
    imagem: img33, 
    credito: "Bruno Matos Fernandes",
    cidade: "Ituiutaba - MG"
  }
];

export default function Material() {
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
    <div className="material-page">
      <div className="material-content">
        <header className="header-midias">
          <h1>PATRIMÔNIO MATERIAL</h1>
          <p>Reúne os bens culturais concretos, móveis e imóveis, de relevância histórica, arquitetônica e afetiva, incluindo capelas, igrejas, casarões e monumentos que testemunham a formação social e cultural de Ituiutaba e municípios vizinhos.</p>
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
        <div className="material-modal-overlay" onClick={() => setFotoAmpliada(null)}>
          <div className="material-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="material-fechar-modal" onClick={() => setFotoAmpliada(null)}>×</button>
            <img src={fotoAmpliada.imagem} alt={fotoAmpliada.titulo} className="material-modal-media" />
            <div className="material-modal-legenda">
              <h3>{fotoAmpliada.titulo}</h3>
              <p>{fotoAmpliada.ano} • {fotoAmpliada.credito}</p>
              {fotoAmpliada.cidade && (
                <p className="material-modal-cidade">{fotoAmpliada.cidade}</p>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}