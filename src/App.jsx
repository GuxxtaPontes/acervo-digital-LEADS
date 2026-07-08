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

/* PÁGINAS */
import Sobre from './pages/Sobre'
import Comissao from './pages/Comissao/comissao'
import Contato from './pages/Contato/contato'

/* PATRIMÔNIOS */
import Material from './pages/Patrimonios/Material'
import Imaterial from './pages/Patrimonios/Imaterial'
import Natural from './pages/Patrimonios/Natural'

/* CATEGORIAS */
import Artigos from './pages/Categorias/Artigos/artigo'
import Jornais from './pages/Categorias/Jornais/jornais'
import Banners from './pages/Categorias/Banners/banners'
import Midias from './pages/Categorias/Midias/midias'

/* COMPONENTE AUXILIAR PARA FORÇAR O SCROLL PARA O TOPO */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // Executa o scroll toda vez que o caminho da URL mudar

  return null;
}

/* HOME - Apenas o conteúdo da página inicial */
function Home() {
  return (
    <>
      <Hero />
      <Patrimonios />
      <Categorias />
    </>
  )
}

/* APP - Estrutura Principal */
function App() {
  return (
    <BrowserRouter>
      {/* O ScrollToTop monitora as rotas e redefine o scroll para o topo */}
      <ScrollToTop />

      {/* Navbar fixa em todas as páginas */}
      <Navbar />
      
      {/* O main com classe garante que o conteúdo não fique sob a Navbar */}
      <main className="main-content">
        <Routes>
          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* SOBRE */}
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/Comissao/comissao" element={<Comissao />} />
          <Route path="/Contato/contato" element={<Contato />} />

          {/* ARTIGOS */}
          <Route path="/categorias/Artigos" element={<Artigos />} />

          {/* JORNAIS */}
          <Route path="/categorias/jornais" element={<Jornais />} />

          {/* BANNERS */}
          <Route path="/categorias/Banners" element={<Banners />} />

          {/* MÍDIAS */}
          <Route path="/categorias/Midias" element={<Midias />} />

          {/* PATRIMÔNIOS */}
          <Route path="/patrimonios/material" element={<Material />} />
          <Route path="/patrimonios/imaterial" element={<Imaterial />} />
          <Route path="/patrimonios/natural" element={<Natural />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App