import { useEffect, useMemo, useRef, useState } from "react";
import dados from "../data";
import Head from "./Head";
import Icon from "./Icon";
import { Instituicao, LogoInstituicao, TechIcone, nomeCurto } from "./Logos";

const TODAS = "todas";

// Janela que abre a imagem (ou PDF) do certificado. Esc fecha, ← → trocam de certificado.
function Certificado({ cursos, indice, aoMudar, aoFechar }) {
  const curso = cursos[indice];
  const [falhou, setFalhou] = useState(false);
  const fecharRef = useRef(null);
  const ehPdf = curso.certificado?.toLowerCase().endsWith(".pdf");

  useEffect(() => setFalhou(false), [indice]);

  useEffect(() => {
    const teclas = (e) => {
      if (e.key === "Escape") aoFechar();
      if (e.key === "ArrowRight" && indice < cursos.length - 1) aoMudar(indice + 1);
      if (e.key === "ArrowLeft" && indice > 0) aoMudar(indice - 1);
    };
    addEventListener("keydown", teclas);
    const overflowAntes = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // trava a rolagem da página por trás
    fecharRef.current?.focus();
    return () => {
      removeEventListener("keydown", teclas);
      document.body.style.overflow = overflowAntes;
    };
  }, [indice, cursos.length]);

  return (
    <div className="cert-fundo" onClick={aoFechar} role="dialog" aria-modal="true" aria-label={"Certificado: " + curso.titulo}>
      <div className="cert-janela" onClick={(e) => e.stopPropagation()}>
        <button ref={fecharRef} className="cert-fechar" onClick={aoFechar} aria-label="Fechar">
          <Icon nome="close" tamanho={20} />
        </button>

        <div className="cert-imagem">
          {falhou || !curso.certificado ? (
            <p className="cert-vazio">
              Certificado ainda não adicionado.
              <small>Coloque o arquivo em public{curso.certificado}</small>
            </p>
          ) : ehPdf ? (
            <iframe src={curso.certificado} title={"Certificado: " + curso.titulo} />
          ) : (
            <img src={curso.certificado} alt={"Certificado do curso " + curso.titulo} onError={() => setFalhou(true)} />
          )}
        </div>

        <div className="cert-legenda">
          <strong>{curso.titulo}</strong>
          <span>
            {curso.instituicaoNome || nomeCurto(curso.instituicao)}
            {curso.ano ? " · " + curso.ano : ""}
          </span>
        </div>

        {indice > 0 && (
          <button
            className="cert-seta cert-anterior"
            onClick={() => aoMudar(indice - 1)}
            aria-label="Certificado anterior"
            style={{ transform: "scaleX(-1)" }}
          >
            <Icon nome="chev" tamanho={22} />
          </button>
        )}
        {indice < cursos.length - 1 && (
          <button className="cert-seta cert-proximo" onClick={() => aoMudar(indice + 1)} aria-label="Próximo certificado">
            <Icon nome="chev" tamanho={22} />
          </button>
        )}
      </div>
    </div>
  );
}

export default function Courses() {
  const [instituicao, setInstituicao] = useState(TODAS);
  const [aberto, setAberto] = useState(null); // índice do certificado aberto (na lista filtrada)

  // botões de filtro montados a partir do data.js (com a contagem de cursos de cada instituição)
  const instituicoes = useMemo(() => {
    const contagem = {};
    dados.cursos.forEach((c) => (contagem[c.instituicao] = (contagem[c.instituicao] || 0) + 1));
    return Object.entries(contagem);
  }, []);

  const cursos = dados.cursos.filter((c) => instituicao === TODAS || c.instituicao === instituicao);

  // o botão aparece em cima e embaixo da página, por isso guardei numa variável
  const botaoVoltar = (
    <a className="btn btn-contorno" href="#formacao">
      Voltar para Formação
    </a>
  );

  return (
    <section id="cursos" className="pagina-cursos">
      <div className="container">
        <Head etiqueta="Formação e certificações" titulo="Meus cursos" />
        <div className="centro">{botaoVoltar}</div>

        {/* filtro por instituição, tudo em uma linha */}
        <div className="filtros">
          <div className="filtro-chips" role="group" aria-label="Filtrar por instituição">
            <button className={"chip" + (instituicao === TODAS ? " ativo" : "")} onClick={() => setInstituicao(TODAS)}>
              Todas ({dados.cursos.length})
            </button>
            {instituicoes.map(([id, total]) => (
              <button
                key={id}
                className={"chip" + (instituicao === id ? " ativo" : "")}
                onClick={() => setInstituicao(id)}
              >
                <span className="chip-logo">
                  <LogoInstituicao id={id} />
                </span>
                {nomeCurto(id)} ({total})
              </button>
            ))}
          </div>

          <p className="filtro-resumo" aria-live="polite">
            {cursos.length} {cursos.length === 1 ? "curso" : "cursos"}
          </p>
        </div>

        <div className="cursos-grid">
          {cursos.map(({ titulo, area, instituicao: inst, instituicaoNome, ano, techs = [], tags = [] }, i) => (
            <article key={titulo} className="curso">
              <div className="curso-topo">
                <Instituicao id={inst} nome={instituicaoNome} />
                {ano && <span className="curso-ano">{ano}</span>}
              </div>
              <h3>{titulo}</h3>
              <p className="curso-area">{area}</p>

              {/* linguagens e ferramentas viram mini ícones; o resto continua como texto */}
              {(techs.length > 0 || tags.length > 0) && (
                <div className="curso-rodape">
                  {techs.length > 0 && (
                    <div className="techs">
                      {techs.map((tech) => (
                        <TechIcone key={tech} nome={tech} />
                      ))}
                    </div>
                  )}
                  {tags.length > 0 && (
                    <div className="tags">
                      {tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <button className="btn btn-contorno btn-bloco curso-cert" onClick={() => setAberto(i)}>
                <Icon nome="eye" tamanho={15} />
                Ver certificado
              </button>
            </article>
          ))}
        </div>

        <div className="centro cursos-voltar-final">{botaoVoltar}</div>
      </div>

      {aberto !== null && cursos[aberto] && (
        <Certificado cursos={cursos} indice={aberto} aoMudar={setAberto} aoFechar={() => setAberto(null)} />
      )}
    </section>
  );
}