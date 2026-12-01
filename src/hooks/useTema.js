
import { useEffect, useState } from "react";

// Tema claro/escuro. Guarda a escolha no localStorage e usa data-tema no <html>.
const ler = () => {
  try {
    const salvo = localStorage.getItem("tema");
    if (salvo === "claro" || salvo === "escuro") return salvo;
  } catch {}
  return "escuro";
};

export default function useTema() {
  const [tema, setTema] = useState(ler);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem("tema", tema);
    } catch {}
  }, [tema]);

  const alternar = () => setTema((t) => (t === "claro" ? "escuro" : "claro"));

  return [tema, alternar];
}
