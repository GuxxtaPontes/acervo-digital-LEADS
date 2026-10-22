import React from 'react';
import './imaterial.css';

import img15 from '../../assets/images/mídias/Imagem15.jpg';
import img16 from '../../assets/images/mídias/Imagem16.jpg';
import img17 from '../../assets/images/mídias/Imagem17.jpg';
import img18 from '../../assets/images/mídias/Imagem18.jpg';


const mapaImagens = {
    15: img15,
    16: img16,
    17: img17,
    18: img18
};

const listaFotos = [
    { 
        id: 15, 
        titulo: "Procissão na Capelinha do Pântano",
        ano: "2024", 
        imagem: img15, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 16, 
        titulo: "Procissão na Capelinha do Pântano", 
        ano: "2024", 
        imagem: img16, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 17, 
        titulo: "Procissão na Capelinha do Pântano", 
        ano: "2024", 
        imagem: img17, 
        credito: "Bruno Matos Fernandes" 
    },
    { 
        id: 18, 
        titulo: "Festa de Folia de Reis na Igreja do Lobo",
        ano: "2024", 
        imagem: img18, 
        credito: "Bruno Matos Fernandes" 
    }
];

export default function Imaterial() {
    
    console.log(listaFotos);
  
  return (
    <div className="page-midias-wrapper">
      <header className="header-midias">
        <h1>PATRIMÔNIO Imaterial</h1>
        <p>Página destinada aos conteúdos relacionados ao patrimônio imaterial.</p>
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