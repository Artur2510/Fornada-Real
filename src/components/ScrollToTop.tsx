import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * React Router não reseta o scroll ao navegar entre rotas (comportamento
 * padrão de SPA). Isso garante que toda navegação comece no topo da página.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
