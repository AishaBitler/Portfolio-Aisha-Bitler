import { useState } from "react";
import marcas, { achaMarca } from "../brands";

// Mini ícone de uma tecnologia (HTML, CSS, Java, Excel...).
// Se o nome não tiver ícone em brands.js, mostra o texto normal no lugar.
export function TechIcone({ nome }) {
  const chave = achaMarca(nome);
  const marca = chave && marcas[chave];

  if (!marca) return <span className="tech-texto">{nome}</span>;

  return (
    <span className="tech-mini" style={{ "--marca": marca.cor }} title={nome}>
      <svg viewBox={marca.vb || "0 0 24 24"} role="img" aria-label={nome}>
        <path d={marca.d} fillRule={marca.eo ? "evenodd" : undefined} />
      </svg>
    </span>
  );
}

// Logos das instituições (quadradinho de 40x40).
// - Oracle e Google: logos vetoriais reais, já embutidas aqui.
// - SENAI, Fundação Bradesco e Santander: coloque o arquivo oficial em public/galeria/ (senai.jpg, fundacao-bradesco.png, santander.png)
//   e o site usa ele sozinho. Enquanto o arquivo não existir, aparece um quadradinho provisório.
const instituicoes = {
  senai: {
    nome: "SENAI",
    curto: "SENAI",
    arquivo: "/galeria/senai.jpg",
    fundo: "#DA251C", // a imagem é toda vermelha: o quadradinho também fica vermelho, sem moldura branca
    provisorio: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#E2001A" />
        <text x="20" y="24" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
          SENAI
        </text>
      </svg>
    ),
  },
  bradesco: {
    nome: "Fundação Bradesco",
    curto: "Bradesco",
    arquivo: "/galeria/fundacao-bradesco.png",
    provisorio: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#CC092F" />
        <text x="20" y="25" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">
          FB
        </text>
      </svg>
    ),
  },
  santander: {
    nome: "Santander Open Academy",
    curto: "Santander",
    arquivo: "/galeria/santander.png",
    provisorio: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#EC0000" />
        <text x="20" y="23.5" textAnchor="middle" fontSize="6.4" fontWeight="800" fill="#fff">
          Santander
        </text>
      </svg>
    ),
  },
  gemini: {
    nome: "Gemini",
    curto: "Gemini",
    logo: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="grad-gemini" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#4285F4" />
            <stop offset="0.55" stopColor="#9B72CB" />
            <stop offset="1" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9.5" fill="#fff" stroke="#d9dde5" strokeWidth="1.5" />
        <svg x="8" y="8" width="24" height="24" viewBox="0 0 24 24">
          <path fill="url(#grad-gemini)" d={marcas.gemini.d} />
        </svg>
      </svg>
    ),
  },
  oracle: {
    nome: "Oracle Academy",
    curto: "Oracle",
    logo: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9.5" fill="#fff" stroke="#d9dde5" strokeWidth="1.5" />
        <svg x="3" y="3" width="34" height="34" viewBox="0 0 24 24">
          <path
            fill="#F80000"
            fillRule="evenodd"
            d="M7.957 18.912C4.117 18.912 1 15.803 1 11.962 1 8.12 4.117 5 7.957 5h8.087C19.886 5 23 8.12 23 11.962c0 3.841-3.114 6.95-6.956 6.95H7.957zm7.907-2.454c2.488 0 4.503-2.01 4.503-4.497 0-2.487-2.015-4.507-4.503-4.507H8.136c-2.487 0-4.504 2.02-4.504 4.507 0 2.488 2.017 4.497 4.504 4.497h7.728z"
          />
        </svg>
      </svg>
    ),
  },
  google: {
    nome: "Google",
    curto: "Google",
    logo: (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9.5" fill="#fff" stroke="#d9dde5" strokeWidth="1.5" />
        <svg x="9" y="9" width="22" height="22" viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
      </svg>
    ),
  },
};

export const nomeInstituicao = (id) => instituicoes[id]?.nome || id;
export const nomeCurto = (id) => instituicoes[id]?.curto || id;

// só o quadradinho da logo.
// `arquivo` pode ter extensão ("/galeria/santander.png": usa exatamente esse) ou não ("/logos/santander":
// aí tenta .svg, .png e .webp). Se nada carregar, mostra o provisório.
const EXTENSOES = [".svg", ".png", ".webp"];
const temExtensao = (caminho) => /\.[a-z0-9]{3,4}$/i.test(caminho);

// mesmo formato dos logos vetoriais (Oracle, Google...): quadrado de cantos arredondados (10/40 = 25%), fundo branco e borda fina
const ESTILO_LOGO = {
  boxSizing: "border-box",
  objectFit: "contain",
  padding: "3px",
  background: "#fff",
  border: "1.5px solid #d9dde5",
  borderRadius: "25%",
};

export function LogoInstituicao({ id }) {
  const inst = instituicoes[id];
  const [tentativa, setTentativa] = useState(0);
  if (!inst) return null;

  const candidatos = !inst.arquivo
    ? []
    : temExtensao(inst.arquivo)
      ? [inst.arquivo]
      : EXTENSOES.map((ext) => inst.arquivo + ext);

  if (tentativa < candidatos.length) {
    return (
      <img
        src={candidatos[tentativa]}
        alt=""
        style={inst.fundo ? { ...ESTILO_LOGO, padding: 0, background: inst.fundo, border: "none" } : ESTILO_LOGO}
        onError={() => setTentativa(tentativa + 1)}
      />
    );
  }
  return inst.logo || inst.provisorio;
}

// Logo + nome da instituição que deu o curso (`nome` troca o texto, ex.: "SENAI Nami Jafet")
export function Instituicao({ id, nome }) {
  if (!instituicoes[id]) return null;

  return (
    <div className="inst">
      <span className="inst-logo">
        <LogoInstituicao id={id} />
      </span>
      <span className="inst-nome">{nome || nomeInstituicao(id)}</span>
    </div>
  );
}