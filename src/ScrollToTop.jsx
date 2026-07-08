import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Força o navegador a ir para a coordenada (0, 0) no topo esquerdo da tela
    window.scrollTo(0, 0);
  }, [pathname]); // Esse efeito roda toda vez que o caminho da rota (pathname) mudar

  return null; // Ele não renderiza nada visualmente, funciona apenas no background
}