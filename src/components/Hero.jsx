import { useEffect, useState } from "react";
import dados from "../data";
import Icon from "./Icon";
import Foto from "./Foto";

// Efeito de máquina de escrever: digita uma frase, espera, apaga e vai pra próxima
function useDigitando(frases) {
  const [texto, setTexto] = useState("");
  const [indice, setIndice] = useState(0);
  const [apagando, setApagando] = useState(false);

  useEffect(() => {
    // com "reduzir movimento" mostra a primeira frase inteira, parada
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTexto(frases[0]);
      return;
    }

    const frase = frases[indice % frases.length];
    let espera = apagando ? 35 : 75;

    if (!apagando && texto === frase) espera = 1600; // pausa com a frase completa
    if (apagando && texto === "") espera = 350;

    const t = setTimeout(() => {
      if (!apagando && texto === frase) setApagando(true);
      else if (apagando && texto === "") {
        setApagando(false);
        setIndice(indice + 1);
      } else {
        setTexto(frase.slice(0, texto.length + (apagando ? -1 : 1)));
      }
    }, espera);

    return () => clearTimeout(t);
  }, [texto, apagando, indice, frases]);

  return texto;
}

export default function Hero() {
  const digitado = useDigitando(dados.cargos);
  const cvEhLinkInterno = dados.cv[0] === "#";
  const cvEhPdf = dados.cv.toLowerCase().endsWith(".pdf");

  // props do botão "Baixar CV": PDF baixa o arquivo; link interno só rola; outro link abre em nova aba
  const propsCv = cvEhLinkInterno
  ? {}
  : cvEhPdf
  ? { download: "Curriculo-Aisha-Bitler.pdf" }
  : { target: "_blank", rel: "noopener" };

  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-texto">
          <h1>
            Olá, sou{" "}
            <span style={{ display: "block" }}>
              {dados.nome} {dados.sobrenome}
            </span>
          </h1>
          <p className="digitando" aria-label={dados.cargos.join(", ")}>
            <span aria-hidden="true">{digitado}</span>
            <i className="cursor" aria-hidden="true" />
          </p>
          <p className="hero-desc">
            Transformando ideias em experiências digitais por meio da tecnologia e criatividade. Gosto de
            aprender, experimentar e construir coisas que sejam úteis e bonitas.
          </p>

          <div className="hero-botoes">
            <a className="btn btn-escuro" href="#projetos">
              Ver projetos
              <Icon nome="arr" tamanho={16} />
            </a>
            <a className="btn btn-contorno" href={dados.cv} {...propsCv}>
              Baixar CV
              <Icon nome="dl" tamanho={16} />
            </a>
          </div>

          <div className="conectar">
            <span className="rotulo">Conectar</span>
            <div className="redes">
              {dados.instagram && (
                <a href={dados.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                  <Icon nome="insta" tamanho={20} />
                </a>
              )}
              <a href={dados.github} target="_blank" rel="noopener" aria-label="GitHub">
                <Icon nome="git" tamanho={20} />
              </a>
              <a href={dados.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
                <Icon nome="in" tamanho={20} />
              </a>
              <a href={"mailto:" + dados.email} aria-label="E-mail">
                <Icon nome="mail" tamanho={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="foto-redonda">
            <Foto tamanhoIcone={150} />
          </div>
          <ul className="chips">
            {dados.chips.map(([icone, texto]) => (
              <li key={texto}>
                <span className="chip-icone">
                  <Icon nome={icone} tamanho={18} />
                </span>
                {texto}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}