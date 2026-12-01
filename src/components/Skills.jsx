import { useEffect, useMemo, useRef } from "react";
import dados from "../data";
import Head from "./Head";
import marcas from "../brands";

// Layout em órbita: bloco </> no centro e as ferramentas (campo `techs` do data.js) girando em volta.
// - gira sozinho, devagar
// - o mouse em cima de um cartão faz o giro parar
// - segurar e puxar para os lados gira para onde você puxar (e continua nesse sentido ao soltar)

const CX = 50; // centro horizontal do anel, em % da largura
const CY = 55; // centro vertical do anel, em % da altura
const BASE = 0.14; // velocidade do giro automático (radianos por segundo, ~45s por volta)
const SENSIBILIDADE = 4; // quanto gira ao arrastar de ponta a ponta do palco (radianos)

const ESTRELAS = [[12, 30], [30, 20], [87, 18], [94, 44], [7, 64], [72, 90], [24, 90], [58, 12]];
const ANEIS = [[1.07, 0.22, "-4deg"], [1, 0.45, "-3deg"], [0.8, 0.25, "2deg"]]; // [tamanho, brilho, giro]

// junta as ferramentas de todas as categorias, sem repetir e só as que têm ícone
const todasAsTechs = () => {
  const vistos = new Set();
  return dados.habilidades
    .flatMap(({ techs }) => techs)
    .filter(([nome, icone]) => marcas[icone] && !vistos.has(nome) && vistos.add(nome));
};

// escolhe o giro inicial do anel para nenhum cartão começar em cima do bloco central ou do pedestal
const melhorGiro = (qtd) => {
  let melhor = 0;
  let folga = -1;
  for (const g of [0, 0.25, 0.5, 0.75]) {
    let min = 180;
    for (let i = 0; i < qtd; i++) {
      const a = -90 + (360 / qtd) * (i + g);
      const dTopo = Math.abs((((a + 90 + 180) % 360) + 360) % 360 - 180);
      const dBase = Math.abs((((a - 90 + 180) % 360) + 360) % 360 - 180);
      min = Math.min(min, dTopo, dBase);
    }
    if (min > folga) {
      folga = min;
      melhor = g;
    }
  }
  return melhor;
};

// distribui as ferramentas no(s) anel(éis): guarda o ângulo inicial (t0) e o raio de cada uma
function montar(techs) {
  const n = techs.length;
  const doisAneis = n > 12;
  const fora = doisAneis ? Math.ceil(n * 0.6) : n;
  const aneis = [{ qtd: fora, rx: 43, ry: 33 }];
  if (doisAneis) aneis.push({ qtd: n - fora, rx: 27, ry: 20 });

  const itens = [];
  let k = 0;
  aneis.forEach(({ qtd, rx, ry }) => {
    const giro = melhorGiro(qtd);
    for (let i = 0; i < qtd; i++) {
      const [nome, icone] = techs[k];
      itens.push({
        nome,
        icone,
        rx,
        ry,
        t0: ((-90 + (360 / qtd) * (i + giro)) * Math.PI) / 180,
        atraso: (-(k * 0.7) % 6).toFixed(1) + "s", // atraso da flutuação
      });
      k += 1;
    }
  });
  return itens;
}

// posição, tamanho e inclinação de um cartão para um giro `rot` (radianos)
function posicao(it, rot) {
  const t = it.t0 + rot;
  const fundo = (Math.sin(t) + 1) / 2; // 0 = atrás (topo), 1 = na frente (embaixo)
  return {
    x: CX + it.rx * Math.cos(t),
    y: CY + it.ry * Math.sin(t),
    s: 0.86 + 0.24 * fundo,
    r: Math.cos(t) * -6,
    z: Math.round(fundo * 10) + 1,
  };
}

export default function Skills() {
  const itens = useMemo(() => montar(todasAsTechs()), []);
  const palco = useRef(null);
  const elementos = useRef([]);
  const estado = useRef({ rot: 0, vel: 0, dir: 1, sobre: false, arrastando: false });

  useEffect(() => {
    const palcoEl = palco.current;
    if (!palcoEl) return;

    const celular = matchMedia("(max-width: 900px)");
    const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");
    const e = estado.current;
    let visivel = false;
    let quadro = 0;
    let ultimo = 0;

    // tamanho do palco, medido só quando muda (ler a cada quadro trava)
    let largura = palcoEl.clientWidth;
    let altura = palcoEl.clientHeight;

    // move os cartões só com transform: não recalcula o layout a cada quadro
    const pintar = () => {
      itens.forEach((it, i) => {
        const el = elementos.current[i];
        if (!el) return;
        if (celular.matches) {
          el.style.left = el.style.top = el.style.transform = ""; // no celular vale a grade do CSS
          return;
        }
        const p = posicao(it, e.rot);
        el.style.left = el.style.top = "0px";
        el.style.transform = `translate3d(${(p.x * largura) / 100}px, ${(p.y * altura) / 100}px, 0) translate(-50%, -50%) scale(${p.s}) rotate(${p.r}deg)`;
        if (el.style.zIndex !== String(p.z)) el.style.zIndex = p.z;
      });
    };

    const tamanho = new ResizeObserver(() => {
      largura = palcoEl.clientWidth;
      altura = palcoEl.clientHeight;
      pintar();
    });
    tamanho.observe(palcoEl);

    const passo = (agora) => {
      quadro = 0;
      const dt = Math.min((agora - ultimo) / 1000, 0.05);
      ultimo = agora;

      if (!e.arrastando) {
        // mouse em cima: freia até parar; senão volta à velocidade normal, no último sentido puxado
        const alvo = e.sobre ? 0 : e.dir * BASE;
        e.vel += (alvo - e.vel) * (1 - Math.exp(-dt / 0.5));
        e.rot += e.vel * dt;
      }
      if (!celular.matches) pintar();
      if (visivel) quadro = requestAnimationFrame(passo);
    };

    const iniciar = () => {
      if (quadro || !visivel) return;
      ultimo = performance.now();
      quadro = requestAnimationFrame(passo);
    };

    // só anima enquanto o palco está na tela
    const observador = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      if (visivel) iniciar();
      else {
        cancelAnimationFrame(quadro);
        quadro = 0;
      }
    });
    observador.observe(palcoEl);

    // ---------- arrastar ----------
    let ultimoX = 0;
    let ultimoT = 0;
    let sinal = 1;

    const descer = (ev) => {
      if (celular.matches || (ev.pointerType === "mouse" && ev.button !== 0)) return;
      const r = palcoEl.getBoundingClientRect();
      // puxar a parte de cima ou a de baixo do anel inverte o sentido, como numa roda de verdade
      sinal = ev.clientY - r.top < r.height * (CY / 100) ? 1 : -1;
      e.arrastando = true;
      e.vel = 0;
      ultimoX = ev.clientX;
      ultimoT = performance.now();
      palcoEl.setPointerCapture(ev.pointerId);
      palcoEl.classList.add("arrastando");
    };

    const mover = (ev) => {
      if (!e.arrastando) return;
      const agora = performance.now();
      const drot = ((sinal * (ev.clientX - ultimoX)) / (palcoEl.clientWidth || 1)) * SENSIBILIDADE;
      e.rot += drot;
      const dt = Math.max((agora - ultimoT) / 1000, 0.001);
      e.vel = e.vel * 0.6 + (drot / dt) * 0.4; // velocidade suavizada, para a inércia
      ultimoX = ev.clientX;
      ultimoT = agora;
    };

    const soltar = (ev) => {
      if (!e.arrastando) return;
      e.arrastando = false;
      palcoEl.classList.remove("arrastando");
      if (palcoEl.hasPointerCapture(ev.pointerId)) palcoEl.releasePointerCapture(ev.pointerId);
      // se parou de mexer antes de soltar, não tem inércia
      if (performance.now() - ultimoT > 100) e.vel = 0;
      e.vel = Math.max(-3, Math.min(3, e.vel));
      if (Math.abs(e.vel) > 0.05) e.dir = e.vel > 0 ? 1 : -1; // continua girando para onde puxou
    };

    palcoEl.addEventListener("pointerdown", descer);
    palcoEl.addEventListener("pointermove", mover);
    palcoEl.addEventListener("pointerup", soltar);
    palcoEl.addEventListener("pointercancel", soltar);

    return () => {
      cancelAnimationFrame(quadro);
      observador.disconnect();
      tamanho.disconnect();
      palcoEl.removeEventListener("pointerdown", descer);
      palcoEl.removeEventListener("pointermove", mover);
      palcoEl.removeEventListener("pointerup", soltar);
      palcoEl.removeEventListener("pointercancel", soltar);
    };
  }, [itens]);

  return (
    <section id="habilidades">
      <div className="container">
        <Head
          etiqueta="Competências"
          titulo="Habilidades"
          subtitulo="As tecnologias que uso pra construir interfaces bonitas, responsivas e interativas."
        />

        <div className="orbita reveal" ref={palco}>
          {ANEIS.map(([tamanho, brilho, giro]) => (
            <span
              key={tamanho}
              className="orbita-anel"
              aria-hidden="true"
              style={{ "--rx": String(43 * tamanho), "--ry": String(33 * tamanho), "--op": String(brilho), "--giro": giro }}
            />
          ))}

          <span className="orbita-brilho" aria-hidden="true" />

          {ESTRELAS.map(([x, y], i) => (
            <i
              key={i}
              className="orbita-estrela"
              aria-hidden="true"
              style={{ "--x": String(x), "--y": String(y), "--d": i * 0.6 + "s" }}
            />
          ))}

          <span className="orbita-base" aria-hidden="true" />

          <div className="orbita-centro" aria-hidden="true">
            <div className="orbita-bloco">
              <svg viewBox="0 0 48 48">
                <polyline points="16,14 6,24 16,34" />
                <polyline points="32,14 42,24 32,34" />
                <line x1="28" y1="10" x2="20" y2="38" />
              </svg>
            </div>
          </div>

          <ul className="orbita-lista">
            {itens.map((it, i) => {
              const p = posicao(it, 0);
              return (
                <li
                  key={it.nome}
                  className="orbita-item"
                  ref={(el) => (elementos.current[i] = el)}
                  style={{
                    "--x": p.x.toFixed(2),
                    "--y": p.y.toFixed(2),
                    "--s": p.s.toFixed(3),
                    "--r": p.r.toFixed(1) + "deg",
                    "--z": String(p.z),
                  }}
                >
                  <div
                    className="orbita-card"
                    style={{ "--marca": marcas[it.icone].cor, "--d": it.atraso }}
                    onPointerEnter={(ev) => {
                      if (ev.pointerType === "mouse") estado.current.sobre = true;
                    }}
                    onPointerLeave={() => {
                      estado.current.sobre = false;
                    }}
                  >
                    <svg viewBox="0 0 24 24" role="img" aria-label={it.nome}>
                      <path d={marcas[it.icone].d} />
                    </svg>
                    <span>{it.nome}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}