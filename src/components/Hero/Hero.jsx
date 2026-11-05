
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import './hero.css'

/* IMAGENS */
import slide1 from '../../assets/images/hero/slide1.jpg'
import slide2 from '../../assets/images/hero/slide2.jpg'
import slide3 from '../../assets/images/hero/slide3.jpg'
import leadsLogo from '../../assets/images/Parceiros/logo1_recortada.png'

function Hero() {
  const slides = [
    {
      image: slide1,
      title: 'Explorar Material',
      link: '/patrimonios/material',
      alt: 'Patrimônio cultural material'
    },
    {
      image: slide2,
      title: 'Explorar Imaterial',
      link: '/patrimonios/imaterial',
      alt: 'Patrimônio cultural imaterial'
    },
    {
      image: slide3,
      title: 'Explorar Natural',
      link: '/patrimonios/natural',
      alt: 'Patrimônio natural'
    }
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  /* TROCA AUTOMÁTICA
     Reinicia o cronômetro quando o slide muda. */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [currentSlide, slides.length])

  /* PRÓXIMO SLIDE */
  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    )
  }

  /* SLIDE ANTERIOR */
  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    )
  }

  return (
    <section className="hero-container">

      {/* FUNDO DA ÁREA ESQUERDA */}
      <div className="hero-background" />

{/* DEFINIÇÃO DO RECORTE DA IMAGEM */}
      <svg
        className="hero-svg-definitions"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath
            id="heroImageClip"
            clipPathUnits="objectBoundingBox"
          >
            <path
              d="
                M 0.48 0
                C 0.38 0, 0.38 1, 0.48 1
                L 1 1
                L 1 0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* IMAGEM DO LADO DIREITO */}
      <img
        key={slides[currentSlide].image}
        src={slides[currentSlide].image}
        alt={slides[currentSlide].alt}
        className="hero-image"
      />

      {/* SOMBREAMENTO DA IMAGEM */}
      <div className="hero-image-overlay" />

{/* CONTEÚDO À ESQUERDA */}
      <div className="hero-left">

        {/* NOVA ESTRUTURA: LOGO + TEXTO LATERAL */}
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

        {/* O 'span' hero-eyebrow foi removido daqui */}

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
          <a
            href="#patrimonios"
            className="explore-button"
          >
            Explorar Patrimônios
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>

        {/* INDICADORES DOS SLIDES */}
        <div className="hero-pagination">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={`pagination-dot ${
                currentSlide === index ? 'active' : ''
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Ir para ${slide.title}`}
              aria-current={
                currentSlide === index ? 'true' : undefined
              }
            />
          ))}
        </div>

      </div>

{/* LINHA PRETA COM O NOVO CONTORNO */}
      <svg
        className="hero-curve"
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="
            M 480 0
            C 380 0, 380 700, 480 700
          "
        />
      </svg>

      {/* SETA ESQUERDA */}
      <button
        type="button"
        className="slider-button slider-button-left"
        onClick={prevSlide}
        aria-label="Imagem anterior"
      >
        ‹
      </button>

      {/* SETA DIREITA */}
      <button
        type="button"
        className="slider-button slider-button-right"
        onClick={nextSlide}
        aria-label="Próxima imagem"
      >
        ›
      </button>

      {/* BOTÃO DA CATEGORIA ATUAL */}
      <Link
        to={slides[currentSlide].link}
        className="image-link"
      >
        {slides[currentSlide].title}
        <span aria-hidden="true"> ↗</span>
      </Link>

    </section>
  )
}

export default Hero