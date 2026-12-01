import { useEffect, useMemo, useRef, useState } from "react";
import dados from "../data";
import Icon from "./Icon";
import { nomeInstituicao } from "./Logos";
import { criarAssistente } from "../assistente";
import "./chat-extra.css";

// A inteligência do assistente fica em src/assistente.js.
// Aqui fica só a janela do chat: mensagens, sugestões clicáveis, links e digitação.

const hora = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

export default function Chat() {
  const assistente = useMemo(() => criarAssistente({ dados, nomeInstituicao }), []);
  const novaConversa = () => [{ de: "bot", hora: hora(), ...assistente.boasVindas() }];

  const [aberto, setAberto] = useState(false);
  const [digitando, setDigitando] = useState(false);
  const [texto, setTexto] = useState("");
  const [mensagens, setMensagens] = useState(novaConversa);

  const fimRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const contextoRef = useRef({ projeto: null }); // lembra do último projeto citado ("e o link?")

  // rola até a última mensagem
  useEffect(() => {
    fimRef.current?.scrollIntoView({ block: "end" });
  }, [mensagens, digitando, aberto]);

  // limpa o timer se o componente sumir
  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Esc fecha o chat; ao abrir, o cursor já vai pro campo de texto
  useEffect(() => {
    if (!aberto) return;
    inputRef.current?.focus();
    const teclas = (e) => e.key === "Escape" && setAberto(false);
    addEventListener("keydown", teclas);
    return () => removeEventListener("keydown", teclas);
  }, [aberto]);

  const perguntar = (pergunta) => {
    pergunta = pergunta.trim();
    if (!pergunta || digitando) return;

    const resposta = assistente.responder(pergunta, contextoRef.current);
    setMensagens((m) => [...m, { de: "eu", texto: pergunta, hora: hora() }]);
    setTexto("");
    setDigitando(true);

    // quanto maior a resposta, mais tempo "digitando" (entre 0,5 e 1,4 s)
    const espera = Math.min(500 + resposta.texto.length * 5, 1400);
    timerRef.current = setTimeout(() => {
      setMensagens((m) => [...m, { de: "bot", hora: hora(), ...resposta }]);
      setDigitando(false);
      inputRef.current?.focus();
    }, espera);
  };

  const enviar = (e) => {
    e.preventDefault();
    perguntar(texto);
  };

  const limpar = () => {
    clearTimeout(timerRef.current);
    contextoRef.current = { projeto: null };
    setDigitando(false);
    setMensagens(novaConversa());
  };

  // no celular o chat cobre a página: fecha ao tocar num link que leva a uma seção
  const aoClicarLink = (href) => {
    if (href.startsWith("#") && innerWidth < 640) setAberto(false);
  };

  const ultima = mensagens.length - 1;

  return (
    <>
      {aberto && (
        <div className="chat" role="dialog" aria-label="Assistente">
          <header className="chat-topo">
            <span className="chat-avatar">IA</span>
            <div>
              <b>Assistente da {dados.nome}</b>
              <small>
                <i /> Online
              </small>
            </div>
            <button className="chat-limpar" onClick={limpar} title="Começar uma nova conversa">
              Limpar
            </button>
            <button className="chat-fechar" onClick={() => setAberto(false)} aria-label="Fechar chat">
              <Icon nome="close" tamanho={18} />
            </button>
          </header>

          <div className="chat-corpo" role="log" aria-live="polite">
            {mensagens.map((m, i) => (
              <div key={i} className={"msg-grupo " + m.de}>
                <div className={"msg " + m.de}>
                  {m.texto}
                  {m.links?.length > 0 && (
                    <span className="msg-links">
                      {m.links.map((l) => {
                        const externo = /^https?:/.test(l.href);
                        return (
                          <a
                            key={l.href + l.rotulo}
                            className="msg-link"
                            href={l.href}
                            target={externo ? "_blank" : undefined}
                            rel={externo ? "noopener noreferrer" : undefined}
                            onClick={() => aoClicarLink(l.href)}
                          >
                            {l.rotulo}
                            {externo ? " ↗" : ""}
                          </a>
                        );
                      })}
                    </span>
                  )}
                  <small>{m.hora}</small>
                </div>

                {/* sugestões de perguntas: só na última mensagem do assistente */}
                {i === ultima && m.de === "bot" && !digitando && m.sugestoes?.length > 0 && (
                  <div className="chat-sugestoes">
                    {m.sugestoes.map((s) => (
                      <button key={s} className="chat-sugestao" onClick={() => perguntar(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {digitando && (
              <div className="msg bot pontos" aria-label="Digitando">
                <i />
                <i />
                <i />
              </div>
            )}
            <div ref={fimRef} />
          </div>

          <form className="chat-form" onSubmit={enviar}>
            <input
              ref={inputRef}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Pergunte sobre projetos, cursos, contato..."
              aria-label="Sua pergunta"
              maxLength={200}
            />
            <button type="submit" aria-label="Enviar" disabled={!texto.trim() || digitando}>
              <Icon nome="send" tamanho={18} />
            </button>
          </form>
        </div>
      )}

      <button className="chat-botao" onClick={() => setAberto(!aberto)} aria-label={aberto ? "Fechar chat" : "Abrir chat"}>
        <Icon nome="chat" tamanho={24} />
        <span className="chat-selo">IA</span>
      </button>
    </>
  );
}