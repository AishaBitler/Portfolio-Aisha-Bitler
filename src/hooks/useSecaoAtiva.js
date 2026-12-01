import { useEffect, useState } from "react";
import { idsSecoes } from "../data";

// Descobre qual seção está aparecendo na tela.
// Serve pro menu destacar o link certo e pro contador "01 / 06" do Hero.
export default function useSecaoAtiva(pagina) {
  const [indiceAtivo, setIndiceAtivo] = useState(0);

  useEffect(() => {
    // a "janela" de observação é só uma faixa fininha no meio da tela,
    // assim a seção só conta como ativa quando passa pelo meio
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setIndiceAtivo(idsSecoes.indexOf(entrada.target.id));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    idsSecoes.forEach((id) => {
      const secao = document.getElementById(id);
      if (secao) observador.observe(secao);
    });

    return () => observador.disconnect();
  }, [pagina]);

  return indiceAtivo;
}
