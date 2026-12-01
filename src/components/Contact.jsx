import { useState } from "react";
import dados from "../data";
import Icon from "./Icon";

// "https://linkedin.com/AishaBitler" -> "/AishaBitler"
const arroba = (url) => "/" + url.replace(/\/+$/, "").split("/").pop();

export default function Contact() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");

  // Não tem backend, então o botão abre o programa de e-mail da pessoa
  // já com assunto e texto preenchidos (link mailto:)
  const enviar = (e) => {
    e.preventDefault();
    const assunto = encodeURIComponent("Contato pelo portfólio — " + nome);
    const corpo = encodeURIComponent(`${mensagem}\n\n${nome} (${email})`);
    location.href = `mailto:${dados.email}?subject=${assunto}&body=${corpo}`;
  };

  // linha de ícones de redes sociais: só aparecem as que têm link no data.js
  const redes = [
    ["insta", "Instagram", dados.instagram],
    ["in", "LinkedIn", dados.linkedin],
    ["git", "GitHub", dados.github],
    ["x", "X", dados.x],
  ].filter(([, , link]) => link);

  return (
    <section id="contato" className="contato">
      <div className="container contato-grid">
        <div className="contato-info reveal">
          <p className="etiqueta">Entre em contato</p>
          <h2>
            Vamos
            <br />
            <span>conversar?</span>
          </h2>
          <p className="contato-sub">Estou sempre aberta a novas oportunidades, projetos e conexões.</p>

          <ul className="contato-lista">
            <li>
              <a href={"mailto:" + dados.email}>
                <Icon nome="mail" tamanho={26} />
                {dados.email}
              </a>
            </li>
            <li>
              <span>
                <Icon nome="pin" tamanho={26} />
                {dados.localizacao}
              </span>
            </li>
            
          </ul>

          <div className="contato-redes">
            {redes.map(([icone, rotulo, link]) => (
              <a key={rotulo} href={link} target="_blank" rel="noopener" aria-label={rotulo}>
                <Icon nome={icone} tamanho={22} />
              </a>
            ))}
          </div>
        </div>

        <form className="contato-form reveal" onSubmit={enviar}>
          <input aria-label="Nome" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
          <input
            aria-label="E-mail"
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            aria-label="Mensagem"
            placeholder="Mensagem"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            required
          />
          <button className="btn btn-escuro btn-bloco" type="submit">
            Enviar mensagem
            <Icon nome="arr" tamanho={20} />
          </button>
        </form>
      </div>
    </section>
  );
}