
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import './hero.css'

/* IMAGENS */
import slide1 from '../../assets/images/hero/slide1.jpg'
import slide2 from '../../assets/images/hero/slide2.jpg'
import slide3 from '../../assets/images/hero/slide3.jpg'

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
                M 0.54 0
                C 0.51 0.06, 0.48 0.15, 0.47 0.22
                C 0.46 0.27, 0.49 0.30, 0.49 0.36
                C 0.50 0.43, 0.49 0.47, 0.46 0.53
                C 0.43 0.60, 0.40 0.66, 0.38 0.73
                C 0.36 0.78, 0.38 0.83, 0.38 0.89
                C 0.38 0.94, 0.39 0.98, 0.42 1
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

        <span className="hero-eyebrow">
          ACERVO DIGITAL · UEMG
        </span>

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
            M 540 0
            C 510 42, 480 105, 470 154
            C 460 189, 490 210, 490 252
            C 500 301, 490 329, 460 371
            C 430 420, 400 462, 380 511
            C 360 546, 380 581, 380 623
            C 380 658, 390 686, 420 700
          "
        />
      </svg>

      {/* CANTOS DECORATIVOS */}
      <div
        className="hero-corner hero-corner-top-left"
        aria-hidden="true"
      />

      <div
        className="hero-corner hero-corner-top-right"
        aria-hidden="true"
      />

      <div
        className="hero-corner hero-corner-bottom-left"
        aria-hidden="true"
      />

      <div
        className="hero-corner hero-corner-bottom-right"
        aria-hidden="true"
      />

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