import { useEffect } from "react";

// Faz os elementos com a classe "reveal" aparecerem suavemente quando entram na tela.
// `dependencia` serve pra rodar de novo quando a página troca (home <-> cursos).
export default function useReveal(dependencia) {
  useEffect(() => {
    const elementos = document.querySelectorAll(".reveal:not(.visivel)");

    // sem suporte ou com "reduzir movimento": mostra tudo direto
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elementos.forEach((el) => el.classList.add("visivel"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [dependencia]);
}
