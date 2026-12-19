import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Leva a página ao topo ao navegar para outra rota (PUSH/REPLACE).
 * - Só reage ao pathname: trocar filtro na Home (?temporada=…) não rola.
 * - No voltar/avançar (POP) deixa o navegador restaurar a posição.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navType = useNavigationType();

  useLayoutEffect(() => {
    if (navType === "POP") return;
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
