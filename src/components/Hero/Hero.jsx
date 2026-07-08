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
      link: '/patrimonios/material'
    },

    {
      image: slide2,
      title: 'Explorar Imaterial',
      link: '/patrimonios/imaterial'
    },

    {
      image: slide3,
      title: 'Explorar Natural',
      link: '/patrimonios/natural'
    }

  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  /* TROCA AUTOMÁTICA */
  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      )

    }, 4000)

    return () => clearInterval(interval)

  }, [slides.length])

  /* PRÓXIMO */
  const nextSlide = () => {

    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    )
  }

  /* ANTERIOR */
  const prevSlide = () => {

    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    )
  }

  return (

    <section className="hero-container">

      {/* LADO ESQUERDO */}
      <div className="hero-left">

        <h1>
          BEM-
          <br />
          VINDO AO
          <br />
          ACERVO
        </h1>

        <p>
          Explore artigos, pesquisas e conteúdos
          organizados em um único lugar.
        </p>

        <div className="hero-buttons">

          <a
            href="#patrimonios"
            className="explore-button"
          >
            Explorar Categorias
          </a>

        </div>

      </div>

      {/* LADO DIREITO */}
      <div className="hero-right">

        {/* BOTÃO ESQUERDO */}
        <button
          className="slider-button left"
          onClick={prevSlide}
        >
          ❮
        </button>

        {/* IMAGEM */}
        <img
          src={slides[currentSlide].image}
          alt=""
          className="hero-image"
        />

        {/* BOTÃO DA IMAGEM */}
        <Link
          to={slides[currentSlide].link}
          className="image-link"
        >
          {slides[currentSlide].title}
        </Link>

        {/* BOTÃO DIREITO */}
        <button
          className="slider-button right"
          onClick={nextSlide}
        >
          ❯
        </button>

      </div>

    </section>
  )
}

export default Hero