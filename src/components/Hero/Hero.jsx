import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import './hero.css'

/* IMAGENS */
import slide1 from '../../assets/images/hero/slide1.jpg'
import slide2 from '../../assets/images/hero/slide2.jpg'
import slide3 from '../../assets/images/hero/slide3.jpg'
import leadsLogo from '../../assets/images/Parceiros/leads_recortada.png'

/* =========================================================
   DADOS CONSTANTES (Agora com controlo de enquadramento)
========================================================= */
const SLIDES_DATA = [
  {
    image: slide2,
    title: 'Explorar Imaterial',
    link: '/patrimonios/imaterial',
    alt: 'Patrimônio cultural imaterial',
    estilo: {} // Deixe vazio para imagens que já estão boas
  },
    {
    image: slide1,
    title: 'Explorar Material',
    link: '/patrimonios/material',
    alt: 'Patrimônio cultural material',
    estilo: { transform: 'scale(1) translateX(12%)' }
  },
  {
    image: slide3,
    title: 'Explorar Natural',
    link: '/patrimonios/natural',
    alt: 'Patrimônio natural',
    estilo: {} 
  }
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  /* TROCA AUTOMÁTICA: Reinicia o cronômetro quando o slide muda. */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === SLIDES_DATA.length - 1 ? 0 : prev + 1
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [currentSlide]) /* Removido SLIDES_DATA.length pois é constante */

  return (
    <section className="hero-container">

{/* FUNDO DA ÁREA ESQUERDA */}
      <div className="hero-background" />

      {/* =========================================
          NOVA ESTRUTURA DA IMAGEM
      ========================================= */}
      <div className="hero-image-wrapper">
        <img
          key={SLIDES_DATA[currentSlide].image}
          src={SLIDES_DATA[currentSlide].image}
          alt={SLIDES_DATA[currentSlide].alt}
          className="hero-image"
          style={SLIDES_DATA[currentSlide].estilo} 
        />
      </div>

      {/* SOMBREAMENTO DA IMAGEM */}
      <div className="hero-image-overlay" />

      {/* CONTEÚDO À ESQUERDA */}
      <div className="hero-left">

        {/* LOGO + TEXTO LATERAL */}
        <div className="hero-leads-container">
          <img 
            src={leadsLogo} 
            alt="Logo LEADS" 
            className="hero-leads-icon" 
          />
          <div className="hero-leads-text">
            Laboratório de Estudos em<br />
            Agricultura, Desenvolvimento<br />
            e Sustentabilidade
          </div>
        </div>

        <h1>
          BEM-VINDO
          <br />
          AO ACERVO
          <br />
          DIGITAL
        </h1>

        <p>
          Explore artigos, pesquisas e conteúdos
          que preservam a história, a cultura e
          a memória em um único lugar.
        </p>

        <div className="hero-buttons">
          <a href="#patrimonios" className="explore-button">
            Explorar Patrimônios
            <span aria-hidden="true"> ↗</span>
          </a>
         
          <a href="#categorias" className="explore-button">
            Explorar Categorias
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>

      </div>

      {/* BOTÃO DA CATEGORIA ATUAL */}
      <Link
        to={SLIDES_DATA[currentSlide].link}
        className="image-link"
      >
        {SLIDES_DATA[currentSlide].title}
        <span aria-hidden="true"> ↗</span>
      </Link>

      {/* MINIATURAS VERTICAIS NO CANTO DIREITO */}
      <div className="hero-thumbnails-container">
        {SLIDES_DATA.map((slide, index) => (
          <button
            key={index}
            className={`hero-thumbnail-btn ${currentSlide === index ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Mudar para: ${slide.title}`}
          >
            <img src={slide.image} alt={slide.title} />
          </button>
        ))}
      </div>

    </section>
  )
}