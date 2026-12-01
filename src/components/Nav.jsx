import { useState } from "react";
import { menuLinks } from "../data";
import Icon from "./Icon";

// Menu "pílula" flutuante no topo, com botão de tema claro/escuro
export default function Nav({ secaoAtiva, tema, alternarTema }) {
  // só importa no celular, onde o menu abre e fecha
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-pilula">
        <a className="nav-logo" href="#inicio" aria-label="Início">
          AB
        </a>

        <ul className={menuAberto ? "aberto" : ""}>
          {menuLinks.map(([id, texto], indice) => (
            <li key={id}>
              <a
                href={"#" + id}
                className={indice === secaoAtiva ? "ativo" : ""}
                onClick={() => setMenuAberto(false)}
              >
                {texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-acoes">
          <button
            className="btn-icone"
            onClick={alternarTema}
            aria-label={tema === "claro" ? "Ativar tema escuro" : "Ativar tema claro"}
          >
            <Icon nome={tema === "claro" ? "sun" : "moon"} tamanho={18} />
          </button>
          <button
            className="btn-menu"
            aria-expanded={menuAberto}
            onClick={() => setMenuAberto(!menuAberto)}
          >
            {menuAberto ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>
    </nav>
  );
}
