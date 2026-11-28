import React, { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'

import './App.css'

/* COMPONENTES */
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Patrimonios from './components/Patrimonios/Patrimonios'
import Categorias from './components/Categorias/Categorias'
import VisitorCount from './components/VisitorCount'
import Parceiros from './components/Parceiros/Parceiros'
import Footer from './components/Footer/Footer'
import CookieConsent from './components/CookieConsent/CookieConsent';

/* PÁGINAS */
import QuemSomos from './pages/QuemSomos/QuemSomos'
import Comissao from './pages/Comissao/Comissao'
import Contato from './pages/Contato/Contato'
import PoliticaPrivacidade from './pages/PoliticaPrivacidade'
import TermosCondicoes from "./pages/TermosCondicoes";

/* PATRIMÔNIOS */
import Material from './pages/Patrimonios/Material'
import Imaterial from './pages/Patrimonios/Imaterial'
import Natural from './pages/Patrimonios/Natural'

/* CATEGORIAS */
import Artigos from './pages/Categorias/Artigos/Artigos'
import Jornais from './pages/Categorias/Jornais/Jornais'
import Banners from './pages/Categorias/Banners/Banners'
import Midias from './pages/Categorias/Midias/Midias'

/* SCROLL TO TOP */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/* HOME */
function Home() {
  return (
    <>
      <Hero />
      <Patrimonios />
      <Categorias />
      <Parceiros />
      <Footer />
    </>
  )
}

/* APP */
function App() {
  return (
    <BrowserRouter>
    
      <ScrollToTop />
      <CookieConsent />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quem-somos" element={<QuemSomos />} />
          <Route path="/comissao" element={<Comissao />} />
          <Route path="/contato" element={<Contato />} />

          {/* POLÍTICA DE PRIVACIDADE */}
          <Route
            path="/politica-de-privacidade"
            element={<PoliticaPrivacidade />}
          />
          <Route
            path="/termos-e-condicoes"
            element={<TermosCondicoes />}
          />

          {/* CATEGORIAS */}
          <Route path="/categorias/artigos" element={<Artigos />} />
          <Route path="/categorias/jornais" element={<Jornais />} />
          <Route path="/categorias/banners" element={<Banners />} />
          <Route path="/categorias/midias" element={<Midias />} />

          {/* PATRIMÔNIOS */}
          <Route path="/patrimonios/material" element={<Material />} />
          <Route path="/patrimonios/imaterial" element={<Imaterial />} />
          <Route path="/patrimonios/natural" element={<Natural />} />
        </Routes>
      </main>

      <footer>
        <VisitorCount />
      </footer>
    </BrowserRouter>
  )
}

export default App