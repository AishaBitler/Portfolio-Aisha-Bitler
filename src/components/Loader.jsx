import { useEffect, useRef, useState } from "react";
import dados from "../data";
import WebThreads from "./WebThreads";
import "./Loader.css";

// Tela de carregamento: fios de neon (WebThreads) pela tela inteira,
// com o nome aparecendo no meio e uma barra de progresso brilhante.

const NOME = `${dados.nome} ${dados.sobrenome}`.toUpperCase();
const TEMPO = 6000; // duração da contagem, em ms
const SAIDA = 1000; // duração do fade de saída, em ms

export default function Loader() {
  const [p, setP] = useState(0); // progresso de 0 a 1
  const [fase, setFase] = useState("carregando"); // carregando -> saindo -> fim
  const faseRef = useRef("carregando");
  const timers = useRef([]);
  const quadro = useRef(0);

  const sair = () => {
    if (faseRef.current !== "carregando") return;
    faseRef.current = "saindo";
    cancelAnimationFrame(quadro.current);
    setP(1);
    setFase("saindo");
    timers.current.push(
      setTimeout(() => {
        faseRef.current = "fim";
        setFase("fim");
      }, SAIDA)
    );
  };

  // contagem de 0 a 100%
  useEffect(() => {
    const inicio = performance.now();

    const passo = (agora) => {
      const t = Math.min((agora - inicio) / TEMPO, 1);
      setP(-(Math.cos(Math.PI * t) - 1) / 2); // começa e termina devagar
      if (t < 1) quadro.current = requestAnimationFrame(passo);
      else timers.current.push(setTimeout(sair, 300));
    };
    quadro.current = requestAnimationFrame(passo);

    return () => {
      cancelAnimationFrame(quadro.current);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  // trava a rolagem só enquanto carrega; qualquer tecla pula a animação
  useEffect(() => {
    if (fase !== "carregando") {
      document.body.style.overflow = ""; // libera a rolagem do site
      return;
    }
    document.body.style.overflow = "hidden";
    addEventListener("keydown", sair);
    return () => {
      removeEventListener("keydown", sair);
      document.body.style.overflow = "";
    };
  }, [fase]);

  if (fase === "fim") return null;

  return (
    <div
      className={"ld" + (fase === "saindo" ? " saindo" : "")}
      role="status"
      aria-label="Carregando portfólio"
      onClick={sair}
    >
      <div className="ld-linhas" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
        <WebThreads
          colors={["#ff007e", "#e4a1c2"]}
          coreColor="#ec4899"
          threadCount={5}
          spread={0.21}
          speed={0.27}
          taper={0.8}
          position={0.46}
          pinch={0.49}
          angle={2}
          glow={0.023}
          falloff={0.64}
          thickness={1.35}
          brightness={0.65}
          depth={0.17}
          pulses={0.26}
          grain={0.065}
          mouseStrength={0.41}
          pulseOnClick={false}
          shimmer
        />
      </div>

      <div className="ld-centro">
        <div className="ld-nome" aria-hidden="true">
          {[...NOME].map((letra, i) => (
            <span key={i} className="ld-letra" style={{ animationDelay: 0.2 + i * 0.07 + "s" }}>
              {letra}
            </span>
          ))}
        </div>
        <div className="ld-sub">Portfólio</div>

        <div className="ld-barra" aria-hidden="true">
          <span style={{ transform: `scaleX(${p})` }} />
        </div>
        <div className="ld-pct" aria-hidden="true">
          {String(Math.round(p * 100)).padStart(3, "0")}
        </div>
      </div>

      <div className="ld-dica" aria-hidden="true">
        clique ou aperte uma tecla para pular
      </div>
    </div>
  );
}