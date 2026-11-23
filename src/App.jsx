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
import Sobre from './pages/Sobre'
import Comissao from './pages/Comissao/comissao'
import Contato from './pages/Contato/contato'
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";

/* PATRIMÔNIOS */
import Material from './pages/Patrimonios/Material'
import Imaterial from './pages/Patrimonios/Imaterial'
import Natural from './pages/Patrimonios/Natural'

/* CATEGORIAS */
import Artigos from './pages/Categorias/Artigos/artigo'
import Jornais from './pages/Categorias/Jornais/jornais'
import Banners from './pages/Categorias/Banners/banners'
import Midias from './pages/Categorias/Midias/midias'

/* SCROLL TO TOP */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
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
    <CookieConsent />
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/Comissao/comissao" element={<Comissao />} />
          <Route path="/Contato/contato" element={<Contato />} />
           {/* POLÍTICA DE PRIVACIDADE */}
  <Route
    path="/politica-de-privacidade"
    element={<PoliticaPrivacidade />}
  />
          <Route path="/categorias/Artigos" element={<Artigos />} />
          <Route path="/categorias/jornais" element={<Jornais />} />
          <Route path="/categorias/Banners" element={<Banners />} />
          <Route path="/categorias/Midias" element={<Midias />} />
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