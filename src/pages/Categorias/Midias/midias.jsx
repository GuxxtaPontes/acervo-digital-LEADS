import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './midias.css';

import capavid1 from '../../../assets/images/CapaVideo/capavid1.png';
import capavid2 from '../../../assets/images/CapaVideo/capavid2.png';
import capavid3 from '../../../assets/images/CapaVideo/capavid3.png';
import capavid4 from '../../../assets/images/CapaVideo/capavid4.png';
import capavid5 from '../../../assets/images/CapaVideo/capavid5.png';
import capavid6 from '../../../assets/images/CapaVideo/capavid6.png';

import vid1 from '../../../assets/videos/A_Vida_Na_Roça.mp4';
import vid2 from '../../../assets/videos/Arte_Transformando_Jovens.mp4';
import vid3 from '../../../assets/videos/Benzimento_Plantas_Medicinais.mp4';
import vid4 from '../../../assets/videos/Caminhos da Fé.mp4.publer.com.mp4';
import vid5 from '../../../assets/videos/Cannabis.mp4';
import vid6 from '../../../assets/videos/folia de reis.mp4';

import img1 from "../../../assets/images/mídias/Imagem1.jpg";
import img2 from '../../../assets/images/mídias/Imagem2.jpg';
import img3 from '../../../assets/images/mídias/Imagem3.jpg';
import img4 from '../../../assets/images/mídias/Imagem4.jpg';
import img5 from '../../../assets/images/mídias/Imagem5.jpg';
import img6 from '../../../assets/images/mídias/Imagem6.jpg';
import img7 from '../../../assets/images/mídias/Imagem7.jpg';
import img8 from '../../../assets/images/mídias/Imagem8.jpg';
import img9 from '../../../assets/images/mídias/Imagem9.jpg';
import img10 from '../../../assets/images/mídias/Imagem10.jpg';
import img11 from '../../../assets/images/mídias/Imagem11.jpg';
import img12 from '../../../assets/images/mídias/Imagem12.jpg';
import img13 from '../../../assets/images/mídias/Imagem13.jpg';
import img14 from '../../../assets/images/mídias/Imagem14.jpg';
import img15 from '../../../assets/images/mídias/Imagem15.jpg';
import img16 from '../../../assets/images/mídias/Imagem16.jpg';
import img17 from '../../../assets/images/mídias/Imagem17.jpg';
import img18 from '../../../assets/images/mídias/Imagem18.jpg';
import img19 from '../../../assets/images/mídias/Imagem19.jpg';
import img20 from '../../../assets/images/mídias/Imagem20.jpg';
import img21 from '../../../assets/images/mídias/Imagem21.jpg';
import img22 from '../../../assets/images/mídias/Imagem22.jpg';
import img23 from '../../../assets/images/mídias/Imagem23.jpg';
import img24 from '../../../assets/images/mídias/Imagem24.jpg';
import img25 from '../../../assets/images/mídias/Imagem25.jpg';
import img26 from '../../../assets/images/mídias/Imagem26.jpg';
import img27 from '../../../assets/images/mídias/Imagem27.jpg';
import img28 from '../../../assets/images/mídias/Imagem28.jpg';
import img29 from '../../../assets/images/mídias/Imagem29.jpg';
import img30 from '../../../assets/images/mídias/Imagem30.jpg';
import img31 from '../../../assets/images/mídias/Imagem31.jpg';
import img32 from '../../../assets/images/mídias/Imagem32.jpg';
import img33 from '../../../assets/images/mídias/Imagem33.jpg';
import img34 from '../../../assets/images/mídias/Imagem34.jpg';
import img35 from '../../../assets/images/mídias/Imagem35.jpg';
import img36 from '../../../assets/images/mídias/Imagem36.jpg';
import img37 from '../../../assets/images/mídias/Imagem37.jpg';
import img39 from '../../../assets/images/mídias/Imagem39.jpg';
import img40 from '../../../assets/images/mídias/Imagem40.jpg';
import img41 from '../../../assets/images/mídias/Imagem41.jpg';
import img42 from '../../../assets/images/mídias/Imagem42.jpg';
import img43 from '../../../assets/images/mídias/Imagem43.jpg';
import img44 from '../../../assets/images/mídias/Imagem44.jpg';
import img45 from '../../../assets/images/mídias/Imagem45.jpg';
import img46 from '../../../assets/images/mídias/Imagem46.jpg';
import img47 from '../../../assets/images/mídias/Imagem47.jpg';
import img48 from '../../../assets/images/mídias/Imagem48.jpg';
import img49 from '../../../assets/images/mídias/Imagem49.jpg';
import img50 from '../../../assets/images/mídias/Imagem50.jpg';
import img51 from '../../../assets/images/mídias/Imagem51.jpg';
import img52 from '../../../assets/images/mídias/Imagem52.jpg';
import img53 from '../../../assets/images/mídias/Imagem53.jpg';
import img54 from '../../../assets/images/mídias/Imagem54.jpg';
import img55 from '../../../assets/images/mídias/Imagem55.jpg';
import img56 from '../../../assets/images/mídias/Imagem56.jpg';
import img57 from '../../../assets/images/mídias/Imagem57.jpg';
import img58 from '../../../assets/images/mídias/Imagem58.jpg';
import img59 from '../../../assets/images/mídias/Imagem59.jpg';
import img61 from '../../../assets/images/mídias/Imagem61.jpg';
import img62 from '../../../assets/images/mídias/Imagem62.jpg';
import img63 from '../../../assets/images/mídias/Imagem63.jpg';
import img64 from '../../../assets/images/mídias/Imagem64.jpg';
import img66 from '../../../assets/images/mídias/Imagem66.jpg';
import img67 from '../../../assets/images/mídias/Imagem67.jpg';
import img68 from '../../../assets/images/mídias/Imagem68.jpg';
import img69 from '../../../assets/images/mídias/Imagem69.jpg';
import img70 from '../../../assets/images/mídias/Imagem70.jpg';
import img71 from '../../../assets/images/mídias/Imagem71.jpg';
import img72 from '../../../assets/images/mídias/Imagem72.jpg';
import img73 from '../../../assets/images/mídias/Imagem73.jpg';
import img74 from '../../../assets/images/mídias/Imagem74.jpg';
import img75 from '../../../assets/images/mídias/Imagem75.jpg';
import img76 from '../../../assets/images/mídias/Imagem76.jpg';
import img77 from '../../../assets/images/mídias/Imagem77.jpg';
import img78 from '../../../assets/images/mídias/Imagem78.jpg';
import img79 from '../../../assets/images/mídias/Imagem79.jpg';
import img80 from '../../../assets/images/mídias/Imagem80.jpg';
import img81 from '../../../assets/images/mídias/Imagem81.jpg';
import img82 from '../../../assets/images/mídias/Imagem82.jpg';
import img83 from '../../../assets/images/mídias/Imagem83.jpg';
import img84 from '../../../assets/images/mídias/Imagem84.jpg';
import img85 from '../../../assets/images/mídias/Imagem85.jpg';
import img86 from '../../../assets/images/mídias/Imagem86.jpg';
import img87 from '../../../assets/images/mídias/Imagem87.jpg';
import img88 from '../../../assets/images/mídias/Imagem88.jpg';
import img89 from '../../../assets/images/mídias/Imagem89.jpg';
import img90 from '../../../assets/images/mídias/Imagem90.jpg';
import img91 from '../../../assets/images/mídias/Imagem91.jpg';
import img92 from '../../../assets/images/mídias/Imagem92.jpg';
import img93 from '../../../assets/images/mídias/Imagem93.jpg';
import img94 from '../../../assets/images/mídias/Imagem94.jpg';
import img95 from '../../../assets/images/mídias/Imagem95.jpg';
import img96 from '../../../assets/images/mídias/Imagem96.jpg';
import img97 from '../../../assets/images/mídias/Imagem97.jpg';
import img98 from '../../../assets/images/mídias/Imagem98.jpg';
import img99 from '../../../assets/images/mídias/Imagem99.jpg';
import img100 from '../../../assets/images/mídias/Imagem100.jpg';
import img101 from '../../../assets/images/mídias/Imagem101.jpg';
import img102 from '../../../assets/images/mídias/Imagem102.jpg';
import img103 from '../../../assets/images/mídias/Imagem103.jpg';
import img104 from '../../../assets/images/mídias/Imagem104.jpg';
import img105 from '../../../assets/images/mídias/Imagem105.jpg';
import img106 from '../../../assets/images/mídias/Imagem106.jpg';

export default function Midias() {
  const [midiaAmpliada, setMidiaAmpliada] = useState(null);
  const videoRef = useRef(null);

  const fecharModal = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
    }
    setMidiaAmpliada(null);
  };

  useEffect(() => {
    if (!midiaAmpliada) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        fecharModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [midiaAmpliada]);

  const listaVideos = [
    { id: 1, titulo: "A vida na roça", ano: "2024", imagem: capavid1, arquivoVideo: vid1, tipo: "video", credito: "Acervo LEADS", cidade: "Queixada - MG" },
    { id: 2, titulo: "Arte transformando jovens", ano: "2024", imagem: capavid2, arquivoVideo: vid2, tipo: "video", credito: "Acervo LEADS", cidade: "Capinópolis - MG" },
    { id: 3, titulo: "Benzimento de plantas medicinais", ano: "2024", imagem: capavid3, arquivoVideo: vid3, tipo: "video", credito: "Acervo LEADS", cidade: "Santa Vitória - MG" },
    { id: 4, titulo: "Caminhos da fé", ano: "2024", imagem: capavid4, arquivoVideo: vid4, tipo: "video", credito: "Acervo LEADS", cidade: "Sete Placas - MG" },
    { id: 5, titulo: "Cannabis", ano: "2024", imagem: capavid5, arquivoVideo: vid5, tipo: "video", credito: "Acervo LEADS", cidade: "Ituiutaba - MG" },
    { id: 6, titulo: "Folia de reis", ano: "2024", imagem: capavid6, arquivoVideo: vid6, tipo: "video", credito: "Acervo LEADS", cidade: "Ituiutaba - MG" }
  ];

  const listaFotos = [
    { id: 1, titulo: "Serra do Corpo Seco vista pela Serra do Estande", ano: "2024", imagem: img1, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 2, titulo: "Vista no topo da Serra do Corpo Seco", ano: "2024", imagem: img2, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 3, titulo: "Serra do Corpo Seco vista pela Serra do Estande", ano: "2024", imagem: img3, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 4, titulo: "Cruz na Serra do Cachorro Deitado", ano: "2024", imagem: img4, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 5, titulo: "Serra do Estande vista pela Serra do Corpo Seco", ano: "2024", imagem: img5, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 6, titulo: "Alto da Serra da Mesa", ano: "2024", imagem: img6, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 7, titulo: "Capela do Santa Rita", ano: "2024", imagem: img7, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 8, titulo: "Capela do Santa Rita", ano: "2024", imagem: img8, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 9, titulo: "Capela do Santa Rita", ano: "2024", imagem: img9, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 10, titulo: "Capelinha do Pântano", ano: "2024", imagem: img10, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 11, titulo: "Capelinha do Pântano", ano: "2024", imagem: img11, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 12, titulo: "Sino da Capelinha do Pântano", ano: "2024", imagem: img12, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 13, titulo: "Interior da Capelinha do Pântano", ano: "2024", imagem: img13, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 14, titulo: "Interior da Capelinha do Pântano", ano: "2024", imagem: img14, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 15, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img15, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 16, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img16, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 17, titulo: "Procissão na Capelinha do Pântano", ano: "2024", imagem: img17, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 18, titulo: "Festa de Folia de Reis na Igreja do Lobo", ano: "2024", imagem: img18, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 19, titulo: "Igreja do Lobo", ano: "2024", imagem: img19, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 20, titulo: "Manifestação Religiosa na Igreja do Lobo", ano: "2024", imagem: img20, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 21, titulo: "Corredeiras no Ribeirão de Santa Rita", ano: "2024", imagem: img21, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 22, titulo: "Quedas d’água no Ribeirão de Santa Rita", ano: "2024", imagem: img22, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 23, titulo: "Quedas d’água no Ribeirão de Santa Rita", ano: "2024", imagem: img23, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 24, titulo: "Cachoeira no Ribeirão de Santa Rita", ano: "2024", imagem: img24, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 25, titulo: "Corredeiras no Ribeirão de Santa Rita", ano: "2024", imagem: img25, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 26, titulo: "Banhista no Ribeirão de Santa Rita", ano: "2024", imagem: img26, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 27, titulo: "Cachoeira da Venda Amarela em um dia de visitação", ano: "2024", imagem: img27, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 28, titulo: "Cachoeiras na barragem da Usina Salto de Moraes", ano: "2024", imagem: img28, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 29, titulo: "Cachoeiras na barragem da Usina Salto de Moraes", ano: "2024", imagem: img29, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 30, titulo: "Cachoeiras na barragem da Usina Salto de Moraes", ano: "2024", imagem: img30, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 31, titulo: "Cachoeiras na barragem da Usina Salto de Moraes", ano: "2024", imagem: img31, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 32, titulo: "Cachoeira na barragem da Usina Salto de Moraes ao entardecer", ano: "2024", imagem: img32, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
    { id: 33, titulo: "Casarão de madeira no Condomínio Chácaras do Tejuco", ano: "2024", imagem: img33, credito: "Bruno Matos Fernandes", cidade: "Ituiutaba - MG" },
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
    { id: 69, titulo: "Primeira cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img69, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 70, titulo: "Segunda cachoeira em córrego afluente do Rio Piedade", ano: "2024", imagem: img70, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 71, titulo: "Trilha por dentro do córrego do Pântano, afluente do Rio Piedade", ano: "2024", imagem: img71, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 72, titulo: "Primeira cachoeira em córrego do Pântano no Rio Piedade, Cachoeira do Palmito", ano: "2024", imagem: img72, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 73, titulo: "Primeira cachoeira em córrego do Pântano no Rio Piedade, Cachoeira do Palmito", ano: "2024", imagem: img73, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 74, titulo: "Segunda cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Pedra Caída", ano: "2024", imagem: img74, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 75, titulo: "Segunda cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Pedra Caída", ano: "2024", imagem: img75, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 76, titulo: "Segunda cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Pedra Caída", ano: "2024", imagem: img76, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 77, titulo: "Andorinhas descansando nas paredes da Cachoeira da Pedra Caída", ano: "2024", imagem: img77, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 78, titulo: "Terceira cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Onça", ano: "2024", imagem: img78, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 79, titulo: "Terceira Cachoeira em córrego do Pântano no Rio Piedade, Cachoeira da Onça", ano: "2024", imagem: img79, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 80, titulo: "Trilha no córrego das Poças, afluente do Rio Piedade", ano: "2024", imagem: img80, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 81, titulo: "Primeira cachoeira no córrego das Poças, afluente do Rio Piedade", ano: "2024", imagem: img81, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
    { id: 82, titulo: "Primeira cachoeira no córrego das Poças, afluente do Rio Piedade", ano: "2024", imagem: img82, credito: "Bruno Matos Fernandes", cidade: "Monte Alegre de Minas - MG" },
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

  const acervoCompleto = [...listaVideos, ...listaFotos];

  return (
    <div className="page-midias-wrapper">
      <div className="midias-content">
        <header className="header-midias">
          <h1>FOTOGRAFIAS E VÍDEOS</h1>
          <div className="filtros-midias">
            <span>{acervoCompleto.length} itens encontrados</span>
          </div>
        </header>

        <div className="grid-fotos">
          {acervoCompleto.map((item) => (
            <div 
              key={item.id + (item.tipo || 'foto')}
              className="card-foto-link"
              onClick={() => setMidiaAmpliada(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-foto">
                <div className="container-imagem-foto">
                  <img src={item.imagem} alt={item.titulo} />
                  {item.tipo === 'video' && (
                    <div className="icone-play-sobreposto">▶</div>
                  )}
                </div>
                <div className="legenda-foto">
                  <h3>{item.titulo}</h3>
                  <p className="meta-foto">
                    {item.tipo === 'video' ? 'VÍDEO • ' : ''}{item.ano} • {item.credito}
                  </p>
                  {item.cidade && (
                    <p className="meta-foto cidade-foto">{item.cidade}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {midiaAmpliada && createPortal(
        <div className="midias-modal-overlay" onClick={fecharModal}>
          <div className="midias-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="midias-fechar-modal" onClick={fecharModal}>×</button>
            
            {midiaAmpliada.tipo === 'video' ? (
              <video 
                ref={videoRef}
                src={midiaAmpliada.arquivoVideo} 
                controls 
                autoPlay 
                className="midias-modal-media"
              />
            ) : (
              <img 
                src={midiaAmpliada.imagem} 
                alt={midiaAmpliada.titulo} 
                className="midias-modal-media"
              />
            )}
            
            <div className="midias-modal-legenda">
              <h3>{midiaAmpliada.titulo}</h3>
              <p>
                {midiaAmpliada.tipo === 'video' ? 'VÍDEO • ' : ''}{midiaAmpliada.ano} • {midiaAmpliada.credito}
              </p>
              {midiaAmpliada.cidade && (
                <p className="midias-modal-cidade">{midiaAmpliada.cidade}</p>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}