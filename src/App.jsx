
import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import './App.css';

/* COMPONENTES */
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Patrimonios from './components/Patrimonios/Patrimonios';
import Categorias from './components/Categorias/Categorias';
import VisitorCount from './components/VisitorCount/VisitorCount';
import Parceiros from './components/Parceiros/Parceiros';
import Footer from './components/Footer/Footer';
import CookieConsent from './components/CookieConsent/CookieConsent';

/* PÁGINAS */
import QuemSomos from './pages/QuemSomos/QuemSomos';
import Comissao from './pages/Comissao/Comissao';
import Contato from './pages/Contato/Contato';
import PoliticaPrivacidade from './pages/PoliticaPrivacidade/PoliticaPrivacidade';
import TermosCondicoes from './pages/TermosCondicoes';
import Admin from './pages/Admin/Admin';

/* PATRIMÔNIOS */
import Material from './pages/Patrimonios/Material';
import Imaterial from './pages/Patrimonios/Imaterial';
import Natural from './pages/Patrimonios/Natural';

/* CATEGORIAS */
import Artigos from './pages/Categorias/Artigos/Artigos';
import Jornais from './pages/Categorias/Jornais/Jornais';
import Banners from './pages/Categorias/Banners/Banners';
import Midias from './pages/Categorias/Midias/Midias';

/* SCROLL TO TOP */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/* REGISTRO DE VISITAS */
function VisitTracker() {
  const { pathname } = useLocation();

  useEffect(() => {
    const controller = new AbortController();

    async function registerVisit() {
      try {
        const consentResponse = await fetch('/api/consent', {
          method: 'GET',
          credentials: 'include',
          headers: {
            Accept: 'application/json',
          },
          signal: controller.signal,
        });

        if (!consentResponse.ok) {
          return;
        }

        const consentData = await consentResponse.json();

        const preference =
          consentData.preference ?? consentData.consent;

        if (preference !== 'accepted') {
          return;
        }

        const response = await fetch('/api/visits', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            page: pathname,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Não foi possível registrar a visita.');
        }

        window.dispatchEvent(new Event('visitsUpdated'));
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Erro no registro da visita:', error);
        }
      }
    }

    registerVisit();

    window.addEventListener('consentUpdated', registerVisit);

    return () => {
      controller.abort();
      window.removeEventListener('consentUpdated', registerVisit);
    };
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
  );
}

/* APP */
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CookieConsent />
      <VisitTracker />

      <Navbar />

      <main className="main-content">
        <Routes>
          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* ADMINISTRAÇÃO */}
          <Route path="/admin" element={<Admin />} />

          {/* PÁGINAS INSTITUCIONAIS */}
          <Route path="/quem-somos" element={<QuemSomos />} />
          <Route path="/comissao" element={<Comissao />} />
          <Route path="/contato" element={<Contato />} />

          {/* POLÍTICA DE PRIVACIDADE E TERMOS */}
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

      {/* CONTADOR DE VISITANTES */}
      <footer>
        <VisitorCount />
      </footer>
    </BrowserRouter>
  );
}

export default App;