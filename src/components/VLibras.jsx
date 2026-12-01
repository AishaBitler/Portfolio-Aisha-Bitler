import { useEffect } from "react";
import "./VLibras.css";

const URL_APP = "https://vlibras.gov.br/app";
const URL_SCRIPT = `${URL_APP}/vlibras-plugin.js`;
const FILTRO = "hue-rotate(110deg) saturate(1.6) brightness(1.05)"; // azul -> rosa

let iniciado = false; // evita criar o widget duas vezes (React StrictMode)

// percorre os elementos, entrando também em shadow DOM
function* todos(raiz) {
  if (raiz.shadowRoot) yield* todos(raiz.shadowRoot);
  for (const el of raiz.querySelectorAll("*")) {
    yield el;
    if (el.shadowRoot) yield* todos(el.shadowRoot);
  }
}

// acha o botão do VLibras (pequeno, fixo, no canto direito) e pinta de rosa.
// Retorna true quando conseguiu.
const pintarBotao = () => {
  const host = document.querySelector("[vw]");
  if (!host) return false;

  for (const el of todos(host)) {
    const r = el.getBoundingClientRect();
    const tamanhoDeBotao = r.width >= 32 && r.width <= 80 && r.height >= 32 && r.height <= 80;
    if (!tamanhoDeBotao || r.right < window.innerWidth - 100) continue;
    if (getComputedStyle(el).position !== "fixed") continue;

    el.style.setProperty("filter", FILTRO, "important");
    return true;
  }
  return false;
};

export default function VLibras() {
  useEffect(() => {
    const iniciar = () => {
      if (iniciado || !window.VLibras) return;
      iniciado = true;
      new window.VLibras.Widget(URL_APP);
    };

    if (window.VLibras) {
      iniciar();
    } else {
      let script = document.getElementById("vlibras-script");
      if (!script) {
        script = document.createElement("script");
        script.id = "vlibras-script";
        script.src = URL_SCRIPT;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", iniciar);
    }

    // o botão é criado depois do carregamento: tenta pintar até conseguir (máx. ~20s)
    let tentativas = 0;
    const intervalo = setInterval(() => {
      tentativas += 1;
      if (pintarBotao() || tentativas > 25) clearInterval(intervalo);
    }, 800);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div vw="true" className="enabled">
      <div vw-access-button="true" className="active"></div>
      <div vw-plugin-wrapper="true">
        <div className="vw-plugin-top-wrapper"></div>
      </div>
    </div>
  );
}