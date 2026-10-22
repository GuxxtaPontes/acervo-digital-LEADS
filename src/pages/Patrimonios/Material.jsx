import React from 'react';
import './material.css';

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

const mapaImagens = {
    4: img4,
    7: img7,
    8: img8,
    9: img9,
    10: img10,
    11: img11,
    12: img12,
    13: img13,
    14: img14,
    19: img19,
    20: img20,
    33: img33    
};

const listaFotos = [
    { 
        id: 4, 
        titulo: "Cruz na Serra do Cachorro Deitado",
        ano: "2024", 
        imagem: img4, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 7, 
        titulo: "Capela do Santa Rita",
        ano: "2024", 
        imagem: img7, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 8, 
        titulo: "Capela do Santa Rita ",
        ano: "2024", 
        imagem: img8, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 9, 
        titulo: "Capela do Santa Rita",
        ano: "2024", 
        imagem: img9, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 10, 
        titulo: "Capelinha do Pântano",
        ano: "2024", 
        imagem: img10, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 11, 
        titulo: "Capelinha do Pântano",
        ano: "2024", 
        imagem: img11, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 12, 
        titulo: "Sino da Capelinha do Pântano",
        ano: "2024", 
        imagem: img12, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 13, 
        titulo: "Interior da Capelinha do Pântano",
        ano: "2024", 
        imagem: img13, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 14, 
        titulo: "Interior da Capelinha do Pântano",
        ano: "2024", 
        imagem: img14, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 19, 
        titulo: "Igreja do Lobo",
        ano: "2024", 
        imagem: img19, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 20, 
        titulo: "Manifestação Religiosa na Igreja do Lobo",
        ano: "2024", 
        imagem: img20, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 33, 
        titulo: "Casarão de madeira no Condomínio Chácaras do Tejuco",
        ano: "2024", 
        imagem: img33, 
        credito: "Bruno Matos Fernandes" 
    },
  ];

export default function Material() {
    
    console.log(listaFotos);
  
  return (
    <div className="page-midias-wrapper">
      <header className="header-midias">
        <h1>PATRIMÔNIO Material</h1>
        <p>Página destinada aos conteúdos relacionados ao patrimônio material.</p>
        <div className="filtros-midias">  
          <span>{listaFotos.length} itens encontrados</span>
        </div>
      </header>

      <div className="grid-fotos">
        {listaFotos.map((item) => (
          <a 
            key={item.id} 
            href={item.imagem} 
            target="_blank" 
            rel="noopener noreferrer"
            className="card-foto-link"
          >
            <div className="card-foto">
              <div className="container-imagem-foto">
                <img src={item.imagem} alt={item.titulo} />
              </div>
              <div className="legenda-foto">
                <h3>{item.titulo}</h3>
                <p className="meta-foto">
                  {item.ano} • {item.credito}
                </p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}