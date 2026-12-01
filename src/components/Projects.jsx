import { useEffect, useRef, useState } from "react";
import dados from "../data";
import Head from "./Head";
import Icon from "./Icon";
import { TechIcone } from "./Logos";

const ESPACO = 24; // tem que ser igual ao "gap" do .carrossel-trilho no CSS
const VELOCIDADE = 28; // px por segundo (quanto maior, mais rápido o carrossel anda)
const PAUSA_APOS_MEXER = 2500; // ms parado depois que a pessoa usa seta, bolinha ou arrasta

export default function Projects() {
  const carrosselRef = useRef(null);
  const trilhoRef = useRef(null);
  const posicaoRef = useRef(0); // posição exata (com casas decimais) do carrossel
  const pausaAteRef = useRef(0); // até quando o automático fica parado
  const pausadoRef = useRef(false); // mouse/foco em cima
  const visivelRef = useRef(false); // carrossel está na tela?

  const [indice, setIndice] = useState(0);
  const [paginas, setPaginas] = useState(1);
  const [noInicio, setNoInicio] = useState(true);
  const [noFim, setNoFim] = useState(false);

  // largura de um cartão + o espaço entre eles = quanto o carrossel anda por vez
  const passo = () => trilhoRef.current.querySelector(".projeto").offsetWidth + ESPACO;

  // atualiza bolinhas e setas (as setas apagam nas pontas, porque não tem loop)
  const medir = () => {
    const el = trilhoRef.current;
    const maximo = el.scrollWidth - el.clientWidth;
    const total = maximo <= 2 ? 1 : Math.round(maximo / passo()) + 1;
    setPaginas(total);
    setIndice(Math.min(total - 1, Math.round(el.scrollLeft / passo())));
    setNoInicio(el.scrollLeft <= 2);
    setNoFim(el.scrollLeft >= maximo - 2);
  };

  const segurarAutomatico = () => (pausaAteRef.current = performance.now() + PAUSA_APOS_MEXER);

  const mover = (direcao) => {
    segurarAutomatico();
    trilhoRef.current.scrollBy({ left: direcao * passo(), behavior: "smooth" });
  };

  const irPara = (i) => {
    const el = trilhoRef.current;
    segurarAutomatico();
    el.scrollTo({ left: Math.min(i * passo(), el.scrollWidth - el.clientWidth), behavior: "smooth" });
  };

  useEffect(() => {
    medir();
    addEventListener("resize", medir);
    return () => removeEventListener("resize", medir);
  }, []);

  // só anda quando o carrossel está na tela (senão a pessoa chegaria e ele já teria acabado)
  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => (visivelRef.current = entrada.isIntersecting), {
      threshold: 0.3,
    });
    observador.observe(carrosselRef.current);
    return () => observador.disconnect();
  }, []);

  // Movimento contínuo: a cada quadro anda um pouquinho pra direita, sem pular de cartão em cartão.
  // Quando chega no último projeto ele PARA (não volta pro começo).
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = trilhoRef.current;
    let quadro;
    let ultimo = performance.now();
    posicaoRef.current = el.scrollLeft;

    const animar = (agora) => {
      const segundos = Math.min(agora - ultimo, 64) / 1000;
      ultimo = agora;

      const maximo = el.scrollWidth - el.clientWidth;
      const parado = pausadoRef.current || !visivelRef.current || agora < pausaAteRef.current;

      if (parado) {
        posicaoRef.current = el.scrollLeft; // acompanha o que a pessoa fez
      } else if (posicaoRef.current < maximo - 0.5) {
        if (Math.abs(el.scrollLeft - posicaoRef.current) > 2) posicaoRef.current = el.scrollLeft;
        posicaoRef.current = Math.min(maximo, posicaoRef.current + VELOCIDADE * segundos);
        el.scrollLeft = posicaoRef.current;
      }

      quadro = requestAnimationFrame(animar);
    };

    quadro = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(quadro);
  }, []);

  return (
    <section id="projetos">
      <div className="container">
        <Head
          etiqueta="Portfólio"
          titulo="Projetos selecionados"
          subtitulo="Alguns dos projetos que desenvolvi, mostrando minhas habilidades na prática."
        />

        <div
          className="carrossel reveal"
          ref={carrosselRef}
          onMouseEnter={() => (pausadoRef.current = true)}
          onMouseLeave={() => (pausadoRef.current = false)}
          onFocus={() => (pausadoRef.current = true)}
          onBlur={() => (pausadoRef.current = false)}
        >
          <div
            className="carrossel-trilho"
            ref={trilhoRef}
            onScroll={medir}
            onPointerDown={segurarAutomatico}
            onWheel={segurarAutomatico}
          >
            {dados.projetos.map((projeto, i) => (
              <article key={i} className="projeto">
                <div className="capa" style={{ background: projeto.gradiente }}>
                  {projeto.capa ? (
                    <img
                      src={projeto.capa}
                      alt={`Capa do projeto ${projeto.nome}`}
                      loading="lazy"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  ) : null}
                  <Icon nome={projeto.icone} tamanho={56} />
                </div>

                <div className="projeto-corpo">
                  <h3>{projeto.nome}</h3>
                  <p>{projeto.descricao}</p>

                  {/* mini ícones das tecnologias (passe o mouse em cima pra ver o nome) */}
                  <div className="techs">
                    {projeto.tecnologias.map((tecnologia) => (
                      <TechIcone key={tecnologia} nome={tecnologia} />
                    ))}
                  </div>

                  {/* cada botão só aparece se o link estiver preenchido no data.js */}
                  <div className="projeto-links">
                    {projeto.link && (
                      <a className="btn btn-contorno btn-bloco" href={projeto.link} target="_blank" rel="noopener">
                        Ver projeto
                        <Icon nome="ext" tamanho={14} />
                      </a>
                    )}
                    {projeto.github && (
                      <a className="btn btn-contorno btn-bloco" href={projeto.github} target="_blank" rel="noopener">
                        <Icon nome="git" tamanho={14} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="carrossel-controles">
            <button
              className="carrossel-seta"
              onClick={() => mover(-1)}
              disabled={noInicio}
              aria-label="Projeto anterior"
              style={{ transform: "scaleX(-1)" }}
            >
              <Icon nome="chev" tamanho={20} />
            </button>

            <div className="carrossel-bolinhas">
              {Array.from({ length: paginas }, (_, i) => (
                <button
                  key={i}
                  className={i === indice ? "ativa" : ""}
                  onClick={() => irPara(i)}
                  aria-label={"Ir para a posição " + (i + 1)}
                />
              ))}
            </div>

            <button className="carrossel-seta" onClick={() => mover(1)} disabled={noFim} aria-label="Próximo projeto">
              <Icon nome="chev" tamanho={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}