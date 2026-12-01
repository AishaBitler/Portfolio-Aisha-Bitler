import { useEffect, useRef } from "react";
import dados from "../data";
import Head from "./Head";
import Icon from "./Icon";

// Linha do tempo vertical, com os cartões alternando esquerda/direita.
// Um brilho vai descendo pela linha conforme a pessoa rola a página e
// acende a bolinha de cada formação quando chega nela.
const FOLGA_FINAL = 48; // = padding-bottom do último item (a linha para na última bolinha)

export default function Education() {
  const listaRef = useRef(null);
  const brilhoRef = useRef(null);

  useEffect(() => {
    const atualizar = () => {
      const lista = listaRef.current;
      const brilho = brilhoRef.current;
      if (!lista || !brilho) return;

      const caixa = lista.getBoundingClientRect();
      // o brilho acompanha um ponto um pouco abaixo do meio da tela
      const alvo = innerHeight * 0.55;
      const altura = Math.max(0, Math.min(caixa.height - FOLGA_FINAL, alvo - caixa.top));

      brilho.style.height = altura + "px";
      brilho.style.opacity = altura > 0 ? 1 : 0;

      // acende as bolinhas que o brilho já passou
      lista.querySelectorAll(".timeline-ponto").forEach((ponto) => {
        const y = ponto.getBoundingClientRect().top - caixa.top + 8; // 8 = metade da bolinha
        ponto.classList.toggle("aceso", y <= altura);
      });
    };

    atualizar();
    addEventListener("scroll", atualizar, { passive: true });
    addEventListener("resize", atualizar);
    return () => {
      removeEventListener("scroll", atualizar);
      removeEventListener("resize", atualizar);
    };
  }, []);

  return (
    <section id="formacao">
      <div className="container">
        <Head etiqueta="Trajetória" titulo="Formação acadêmica" />

        <ol className="timeline" ref={listaRef}>
          <li className="timeline-brilho" ref={brilhoRef} aria-hidden="true" />

          {dados.formacao.map(({ titulo, descricao, status }, i) => (
            <li key={titulo} className={"timeline-item reveal " + (i % 2 === 0 ? "esq" : "dir")}>
              <span className="timeline-ponto" aria-hidden="true" />
              <article className="timeline-card">
                <span className="timeline-status">{status}</span>
                <h3>{titulo}</h3>
                <p>{descricao}</p>
              </article>
            </li>
          ))}
        </ol>

        <div className="centro reveal">
          <a className="btn btn-escuro" href="#cursos">
            Visualizar cursos
            <Icon nome="arr" tamanho={16} />
          </a>
        </div>
      </div>
    </section>
  );
}