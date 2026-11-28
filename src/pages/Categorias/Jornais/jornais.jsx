import React from 'react';
import './jornais.css';

import NoitesJuninas from '../../../assets/images/Jornais/reportagem 1.jpg';
import FestasFolclóricas from '../../../assets/images/Jornais/reportagem 2.jpg';
import DesfileDeModa from '../../../assets/images/Jornais/reportagem 3.jpg';
import ItuiutabaClubeCarnaval from '../../../assets/images/Jornais/reportagem 4.jpg';
import FestivalRotaryClube from '../../../assets/images/Jornais/reportagem 5.jpg';
import RitmosEstádioJuventude from '../../../assets/images/Jornais/reportagem 6.jpg';
import Carnaval1961 from '../../../assets/images/Jornais/reportagem 7.jpg';
import MaiorFestaPopular from '../../../assets/images/Jornais/reportagem 9.jpg';
import GrandeObraAssistencial from '../../../assets/images/Jornais/reportagem 10.jpg';
import FraternidadeExecuta from '../../../assets/images/Jornais/reportagem 11.jpg';
import ItuiutabaVanguarda from '../../../assets/images/Jornais/reportagem 12.jpg';
import ItuiutabaCultural from '../../../assets/images/Jornais/reportagem 13.jpg';
import FestaIpê from '../../../assets/images/Jornais/reportagem 14.jpg';
import RuralistasCapinópolis from '../../../assets/images/Jornais/reportagem 15.jpg';
import PlantasCâncer from '../../../assets/images/Jornais/reportagem 16.jpg';
import ItuiutabaTurismoNacional from '../../../assets/images/Jornais/reportagem 17.jpg';
import CebolaTrombose from '../../../assets/images/Jornais/reportagem 18.jpg';
import ItuiutabaCeleiro from '../../../assets/images/Jornais/reportagem 19.jpg';
import BailePipoca from '../../../assets/images/Jornais/reportagem 20.jpg';
import FestaItuiutaba from '../../../assets/images/Jornais/reportagem 21.jpg';
import PrimeiraSemanaFolclore from '../../../assets/images/Jornais/reportagem 22.jpg';
import BailePipoca2 from '../../../assets/images/Jornais/reportagem 23.jpg';
import IVConcursoContos from '../../../assets/images/Jornais/reportagem 24.jpg';
import SemanaFazendeiro from '../../../assets/images/Jornais/reportagem 25.jpg';
import FestivalSertanejo from '../../../assets/images/Jornais/reportagem 26.jpg';
import XIVExposiçãoUberlândia from '../../../assets/images/Jornais/reportagem 27.jpg';
import PanoramaSocial from '../../../assets/images/Jornais/reportagem 28.jpg';
import FazendaLaterza from '../../../assets/images/Jornais/reportagem 29.jpg';
import MissItuiutaba72 from '../../../assets/images/Jornais/reportagem 30.jpg';
import FestaSãoBenedito from '../../../assets/images/Jornais/reportagem 31.jpg';
import SociedadeIpê from '../../../assets/images/Jornais/reportagem 32.jpg';
import SociedadeIpê2 from '../../../assets/images/Jornais/reportagem 33.jpg';
import ProblemasCidadeGrande from '../../../assets/images/Jornais/reportagem 34.jpg';
import LiteraturaFestaItuiutaba from '../../../assets/images/Jornais/reportagem 35.jpg';
import TurismoMonteAlegre from '../../../assets/images/Jornais/reportagem 36.jpg';
import ArtesãosFeiraCalçadão from '../../../assets/images/Jornais/reportagem 37.jpg';
import PorcelanaFoco from '../../../assets/images/Jornais/reportagem 38.jpg';
import MúsicasIIFestiferas from '../../../assets/images/Jornais/reportagem 39.jpg';
import PraçaContadaDança from '../../../assets/images/Jornais/reportagem 40.jpg';
import ChurrascoFlorentino from '../../../assets/images/Jornais/reportagem 41.jpg';
import CachoeiraDouradaTurístico from '../../../assets/images/Jornais/reportagem 42.jpg';
import CarnavalTurismoCachoeiraDourada from '../../../assets/images/Jornais/reportagem 43.jpg';
import PousadaDaIlha from '../../../assets/images/Jornais/Reportagem 44.jpg';
import PousadaDaIlhaTuristas from '../../../assets/images/Jornais/reportagem 45.jpg';
import ICLançaCartão from '../../../assets/images/Jornais/reportagem 46.jpg';
import CachoeiraDouradaRecursosTurismo from '../../../assets/images/Jornais/reportagem 47.jpg';
import EulerAdministraçãoCachoeiraDourada from '../../../assets/images/Jornais/reportagem 48.jpg';
import TurismoRuralMinas from '../../../assets/images/Jornais/reportagem 49.jpg';
import FeiraArtesanatoDiaDasMães from '../../../assets/images/Jornais/reportagem 50.jpg';
import AraguariTurismoNacional from '../../../assets/images/Jornais/reportagem 51.jpg';
import CachoeiraDouradaInvestimentosTurismo from '../../../assets/images/Jornais/reportagem 52.jpg';

export default function Jornais() {
  const listaJornais = [
    {
      id: 1,
      data: "Noitadas Juninas",
      imagem: NoitesJuninas,
      linkPdf: "/jornais/PDF/1.pdf"
    },
    {
      id: 2,
      data: "Festas Folclóricas",
      imagem: FestasFolclóricas,
      linkPdf: "/jornais/PDF/2.pdf"
    },
    {
      id: 3,
      data: "SHOW E DESFILE DE MODAS EM BENEFÍCIO DA BIBLIOTECA DA ESCOLA RUI BARBOSA",
      imagem: DesfileDeModa,
      linkPdf: "/jornais/PDF/3.pdf"
    },
    {
      id: 4,
      data: "ITUIUTABA CLUBE - CARNAVAL: 15-16-17 e 18 de fevereiro",
      imagem: ItuiutabaClubeCarnaval,
      linkPdf: "/jornais/PDF/4.pdf"
    },
    {
      id: 5,
      data: "Bem sucedido festival do Rotary Clube local",
      imagem: FestivalRotaryClube,
      linkPdf: "/jornais/PDF/5.pdf"
    },
    {
      id: 6,
      data: "Festival de ritmos no Estádio da Juventude",
      imagem: RitmosEstádioJuventude,
      linkPdf: "/jornais/PDF/6.pdf"
    },
    {
      id: 7,
      data: "FRAQUÍSSIMO O CARNAVAL DE 1961 EM ITUIUTABA",
      imagem: Carnaval1961,
      linkPdf: "/jornais/PDF/7.pdf"
    },
    {
      id: 8,
      data: "Começa hoje a maior festa popular do Brasil",
      imagem: MaiorFestaPopular,
      linkPdf: "/jornais/PDF/9.pdf"
    },
    {
      id: 9,
      data: "Fraternidade espírita cristã executa em Ituiutaba grande obra assistencial",
      imagem: GrandeObraAssistencial,
      linkPdf: "/jornais/PDF/10.pdf"
    },
    {
      id: 10,
      data: "Fraternidade espírita cristã executa...",
      imagem: FraternidadeExecuta,
      linkPdf: "/jornais/PDF/11.pdf"
    },
    {
      id: 11,
      data: "Ituiutaba na Vanguarda Cultural",
      imagem: ItuiutabaVanguarda,
      linkPdf: "/jornais/PDF/12.pdf"
    },
    {
      id: 12,
      data: "Ituiutaba na Vanguarda Cultural 2",
      imagem: ItuiutabaCultural,
      linkPdf: "/jornais/PDF/13.pdf"
    },
    {
      id: 13,
      data: "Grande festa no Ipê",
      imagem: FestaIpê,
      linkPdf: "/jornais/PDF/14.pdf"
    },
    {
      id: 14,
      data: "Encontro ruralistas de Capinópolis",
      imagem: RuralistasCapinópolis,
      linkPdf: "/jornais/PDF/15.pdf"
    },
    {
      id: 15,
      data: "Plantas que curariam o câncer",
      imagem: PlantasCâncer,
      linkPdf: "/jornais/PDF/16.pdf"
    },
    {
      id: 16,
      data: "Ituiutaba se projeta no turismo nacional",
      imagem: ItuiutabaTurismoNacional,
      linkPdf: "/jornais/PDF/17.pdf"
    },
    {
      id: 17,
      data: "Cebola pode prevenir trombose coronária",
      imagem: CebolaTrombose,
      linkPdf: "/jornais/PDF/18.pdf"
    },
    {
      id: 18,
      data: "Ituiutaba, Celeiro de Cultura",
      imagem: ItuiutabaCeleiro,
      linkPdf: "/jornais/PDF/19.pdf"
    },
    {
      id: 19,
      data: "Baile da Pipoca",
      imagem: BailePipoca,
      linkPdf: "/jornais/PDF/20.pdf"
    },
    {
      id: 20,
      data: "Festa cultural em Ituiutaba",
      imagem: FestaItuiutaba,
      linkPdf: "/jornais/PDF/21.pdf"
    },
    {
      id: 21,
      data: "Primeira semana do folclore",
      imagem: PrimeiraSemanaFolclore,
      linkPdf: "/jornais/PDF/22.pdf"
    },
    {
      id: 22,
      data: "Baile da Pipoca /2",
      imagem: BailePipoca2,
      linkPdf: "/jornais/PDF/23.pdf"
    },
    {
      id: 23,
      data: "IV Concurso Nacional de contos",
      imagem: IVConcursoContos,
      linkPdf: "/jornais/PDF/24.pdf"
    },
    {
      id: 24,
      data: "43ª Semana do Fazendeiro",
      imagem: SemanaFazendeiro,
      linkPdf: "/jornais/PDF/25.pdf"
    },
    {
      id: 25,
      data: "Eles & Elas na sociedade: Festival de Música Sertaneja",
      imagem: FestivalSertanejo,
      linkPdf: "/jornais/PDF/26.pdf"
    },
    {
      id: 26,
      data: "Bienal Agropecuária -- XIV Exposição em Uberlândia",
      imagem: XIVExposiçãoUberlândia,
      linkPdf: "/jornais/PDF/27.pdf"
    },
    {
      id: 27,
      data: "Panorama Social. Tópicos do Carnaval",
      imagem: PanoramaSocial,
      linkPdf: "/jornais/PDF/28.pdf"
    },
    {
      id: 28,
      data: "Proveitosa excursão à fazenda do Sr. Germano Laterza",
      imagem: FazendaLaterza,
      linkPdf: "/jornais/PDF/29.pdf"
    },
    {
      id: 29,
      data: "Miss Ituiutaba 72",
      imagem: MissItuiutaba72,
      linkPdf: "/jornais/PDF/30.pdf"
    },
    {
      id: 30,
      data: "Festa de São Benedito",
      imagem: FestaSãoBenedito,
      linkPdf: "/jornais/PDF/31.pdf"
    },
    {
      id: 31,
      data: "SOCIEDADE Ipê destaca você",
      imagem: SociedadeIpê,
      linkPdf: "/jornais/PDF/32.pdf"
    },
    {
      id: 32,
      data: "SOCIEDADE Ipê destaca você",
      imagem: SociedadeIpê2,
      linkPdf: "/jornais/PDF/33.pdf"
    },
    {
      id: 33,
      data: "Problemas de cidade grande",
      imagem: ProblemasCidadeGrande,
      linkPdf: "/jornais/PDF/34.pdf"
    },
    {
      id: 34,
      data: "Literatura viu festa em Ituiutaba",
      imagem: LiteraturaFestaItuiutaba,
      linkPdf: "/jornais/PDF/35.pdf"
    },
    {
      id: 35,
      data: "Turismo em Monte Alegre",
      imagem: TurismoMonteAlegre,
      linkPdf: "/jornais/PDF/36.pdf"
    },
    {
      id: 36,
      data: "Falam os artesãos da Feira do Calçadão",
      imagem: ArtesãosFeiraCalçadão,
      linkPdf: "/jornais/PDF/37.pdf"
    },
    {
      id: 37,
      data: "Porcelana em foco",
      imagem: PorcelanaFoco,
      linkPdf: "/jornais/PDF/38.pdf"
    },
    {
      id: 38,
      data: "AS 12 MÚSICAS DO II FESTIFERAS",
      imagem: MúsicasIIFestiferas,
      linkPdf: "/jornais/PDF/39.pdf"
    },
    {
      id: 39,
      data: "A PRAÇA CONTADA ATRAVÉS DA DANÇA",
      imagem: PraçaContadaDança,
      linkPdf: "/jornais/PDF/40.pdf"
    },
    {
      id: 40,
      data: "Churrasco na Fazenda do Sr. José Florentino Franco",
      imagem: ChurrascoFlorentino,
      linkPdf: "/jornais/PDF/41.pdf"
    },
    {
      id: 41,
      data: "Cachoeira Dourada em busca do desenvolvimento turístico",
      imagem: CachoeiraDouradaTurístico,
      linkPdf: "/jornais/PDF/42.pdf"
    },
    {
      id: 42,
      data: "Carnaval embala turismo de Cachoeira Dourada",
      imagem: CarnavalTurismoCachoeiraDourada,
      linkPdf: "/jornais/PDF/43.pdf"
    },
    {
      id: 43,
      data: "Pousada da Ilha: Natureza, Conforto e Sossego",
      imagem: PousadaDaIlha,
      linkPdf: "/jornais/PDF/44.pdf"
    },
    {
      id: 45,
      data: "Pousada da Ilha pronta para os turistas",
      imagem: PousadaDaIlhaTuristas,
      linkPdf: "/jornais/PDF/45.pdf"
    },
    {
      id: 46,
      data: "IC lança cartão de lazer e turismo",
      imagem: ICLançaCartão,
      linkPdf: "/jornais/PDF/46.pdf"
    },
    {
      id: 47,
      data: "Cachoeira Dourada quer que políticos consigam recursos para o Turismo",
      imagem: CachoeiraDouradaRecursosTurismo,
      linkPdf: "/jornais/PDF/47.pdf"
    },
    {
      id: 48,
      data: "José Euler consegue racionalizar administração de Cachoeira Dourada",
      imagem: EulerAdministraçãoCachoeiraDourada,
      linkPdf: "/jornais/PDF/48.pdf"
    },
    {
      id: 49,
      data: "Turismo rural é opção de negócios para Minas",
      imagem: TurismoRuralMinas,
      linkPdf: "/jornais/PDF/49.pdf"
    },
    {
      id: 50,
      data: "Feira de artesanato mostra opções de presentes para o dia das mães",
      imagem: FeiraArtesanatoDiaDasMães,
      linkPdf: "/jornais/PDF/50.pdf"
    },
    {
      id: 51,
      data: "Araguari se destaca no cenário turístico nacional",
      imagem: AraguariTurismoNacional,
      linkPdf: "/jornais/PDF/51.pdf"
    },
    {
      id: 52,
      data: "Cachoeira Dourada prevê mais investimentos em turismo",
      imagem: CachoeiraDouradaInvestimentosTurismo,
      linkPdf: "/jornais/PDF/52.pdf"
    }
  ];

  return (
    <div className="page-jornais-wrapper">
      <header className="header-jornais">
        <h1>JORNAIS</h1>
        <p>
          Páginas e recortes de época para explorar notícias históricas relacionadas ao patrimônio cultural, ao cotidiano e ao turismo rural da região.
        </p>
      </header>

      <div className="grid-jornais">
        {listaJornais.map((jornal) => (
          <a
            key={jornal.id}
            href={jornal.linkPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="card-jornal"
          >
            <div className="capa-jornal-container">
              <img src={jornal.imagem} alt={`Jornal ${jornal.data}`} />
            </div>
            <div className="info-jornal">
              <p className="data-jornal">{jornal.data}</p>
              {jornal.pagina && <p className="pagina-jornal">{jornal.pagina}</p>}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}