import { useState } from "react";
import dados from "../data";
import Icon from "./Icon";

// Foto da Aisha. Se não tiver foto (ou o arquivo não existir) mostra um ícone no lugar.
export default function Foto({ tamanhoIcone = 120 }) {
  const [erro, setErro] = useState(false);

  if (!dados.foto || erro) {
    return (
      <span className="foto-vazia">
        <Icon nome="user" tamanho={tamanhoIcone} />
      </span>
    );
  }

  return (
    <img
      src={dados.foto}
      alt={dados.nome + " " + dados.sobrenome}
      onError={() => setErro(true)}
    />
  );
}
