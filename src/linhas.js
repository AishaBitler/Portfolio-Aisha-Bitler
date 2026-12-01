// Linhas de neon que correm pela tela, seguindo uma grade (estilo circuito).
// Usado pelo Loader (intenso) e pelo LinhasFundo (suave, no site todo).
//
//   const parar = iniciarLinhas(canvas, { densidade, alfa, velocidade, escuro });
//   parar(); // quando o componente sumir

const GRADE = 48; // distância entre as linhas da grade, em px
const DIRECOES = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const limita = (v, min, max) => Math.max(min, Math.min(max, v));

const hexParaRgb = (hex) => {
  const h = (hex || "").replace("#", "").trim();
  const cheio = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  if (!/^[0-9a-f]{6}$/i.test(cheio)) return null;
  return [0, 2, 4].map((i) => parseInt(cheio.slice(i, i + 2), 16));
};
const clareia = (rgb, t) => rgb.map((v) => Math.round(v + (255 - v) * t));
const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;

// comprimento de um caminho de segmentos retos (só horizontais/verticais)
const comprimento = (pts) => {
  let soma = 0;
  for (let i = 1; i < pts.length; i++) soma += Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]);
  return soma;
};

// "come" um pedaço do rabo da linha
const encurta = (pts, quanto) => {
  while (quanto > 0 && pts.length > 1) {
    const [x0, y0] = pts[0];
    const [x1, y1] = pts[1];
    const seg = Math.abs(x1 - x0) + Math.abs(y1 - y0);
    if (seg <= quanto) {
      pts.shift();
      quanto -= seg;
    } else {
      const f = quanto / seg;
      pts[0] = [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
      quanto = 0;
    }
  }
};

export function iniciarLinhas(cv, { densidade = 1, alfa = 1, velocidade = 1, escuro = () => true } = {}) {
  const ctx = cv.getContext("2d");
  const raiz = getComputedStyle(document.documentElement);
  const base = hexParaRgb(raiz.getPropertyValue("--acento")) || [246, 59, 168];
  // cor de destaque do site na maioria das linhas, com um toque de violeta e ciano
  const paleta = [base, base, base, clareia(base, 0.45), [167, 139, 250], [34, 211, 238]];

  let largura = 0;
  let altura = 0;
  let agentes = [];
  let raf = 0;
  let anterior = 0;

  const cria = () => {
    const x = Math.floor(Math.random() * (largura / GRADE + 1)) * GRADE;
    const y = Math.floor(Math.random() * (altura / GRADE + 1)) * GRADE;
    const [dx, dy] = DIRECOES[Math.floor(Math.random() * 4)];
    return {
      pts: [[x, y], [x, y]], // o último ponto é a "cabeça" da linha
      dx,
      dy,
      vel: (110 + Math.random() * 200) * velocidade,
      tamanho: 150 + Math.random() * 230, // comprimento do rastro
      resta: 500 + Math.random() * 1500, // quanto ainda vai andar antes de começar a apagar
      ate: GRADE, // distância até o próximo cruzamento
      cor: paleta[Math.floor(Math.random() * paleta.length)],
      espera: Math.random() * 1.6, // atraso pra não nascerem todas juntas
    };
  };

  const ajusta = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    largura = cv.clientWidth || innerWidth;
    altura = cv.clientHeight || innerHeight;
    cv.width = Math.round(largura * dpr);
    cv.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const qtd = Math.round(limita((largura * altura) / 30000, 12, 56) * densidade);
    agentes = Array.from({ length: Math.max(qtd, 4) }, cria);
  };

  const anda = (a, dt) => {
    if (a.espera > 0) {
      a.espera -= dt;
      return;
    }
    const passoTotal = a.vel * dt;

    if (a.resta > 0) {
      let cabeca = a.pts[a.pts.length - 1];
      let mover = Math.min(passoTotal, a.resta);
      a.resta -= mover;
      while (mover > 0) {
        const passo = Math.min(mover, a.ate);
        cabeca[0] += a.dx * passo;
        cabeca[1] += a.dy * passo;
        mover -= passo;
        a.ate -= passo;
        if (a.ate <= 1e-6) {
          a.ate = GRADE;
          cabeca[0] = Math.round(cabeca[0] / GRADE) * GRADE;
          cabeca[1] = Math.round(cabeca[1] / GRADE) * GRADE;
          if (Math.random() < 0.4) {
            // vira 90° para um dos lados
            const lado = Math.random() < 0.5 ? 1 : -1;
            const ndx = a.dy * lado;
            const ndy = -a.dx * lado;
            a.dx = ndx;
            a.dy = ndy;
            a.pts.push([cabeca[0], cabeca[1]]);
            cabeca = a.pts[a.pts.length - 1];
          }
        }
      }
      // saiu da tela: começa a apagar
      if (cabeca[0] < -GRADE || cabeca[0] > largura + GRADE || cabeca[1] < -GRADE || cabeca[1] > altura + GRADE) a.resta = 0;
      const sobra = comprimento(a.pts) - a.tamanho;
      if (sobra > 0) encurta(a.pts, sobra);
    } else {
      encurta(a.pts, passoTotal); // parou de andar: o rastro vai sumindo
    }
  };

  const desenha = (a, composicao) => {
    if (a.espera > 0 || a.pts.length < 2) return;
    const [tx, ty] = a.pts[0];
    const [hx, hy] = a.pts[a.pts.length - 1];
    const g = ctx.createLinearGradient(tx, ty, hx, hy);
    g.addColorStop(0, rgba(a.cor, 0));
    g.addColorStop(1, rgba(a.cor, 1));

    ctx.beginPath();
    ctx.moveTo(tx, ty);
    for (let i = 1; i < a.pts.length; i++) ctx.lineTo(a.pts[i][0], a.pts[i][1]);
    ctx.strokeStyle = g;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // 3 camadas: brilho largo, brilho médio e o núcleo fino
    const camadas = composicao === "lighter" ? [[9, 0.12], [4, 0.3], [1.4, 1]] : [[6, 0.08], [2.5, 0.25], [1.3, 0.85]];
    camadas.forEach(([espessura, forca]) => {
      ctx.globalAlpha = forca * alfa;
      ctx.lineWidth = espessura;
      ctx.stroke();
    });

    // pontinho brilhante na ponta
    ctx.globalAlpha = Math.min(1, alfa);
    ctx.shadowBlur = 14;
    ctx.shadowColor = rgba(a.cor, 1);
    ctx.fillStyle = composicao === "lighter" ? "#fff" : rgba(a.cor, 1);
    ctx.beginPath();
    ctx.arc(hx, hy, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  };

  const quadro = (agora) => {
    raf = requestAnimationFrame(quadro);
    const dt = Math.min((agora - (anterior || agora)) / 1000, 0.05);
    anterior = agora;

    const composicao = escuro() ? "lighter" : "source-over";
    ctx.clearRect(0, 0, largura, altura);
    ctx.globalCompositeOperation = composicao;

    agentes.forEach((a, i) => {
      anda(a, dt);
      desenha(a, composicao);
      if (a.espera <= 0 && a.resta <= 0 && comprimento(a.pts) < 2) agentes[i] = cria();
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  };

  ajusta();
  addEventListener("resize", ajusta);
  raf = requestAnimationFrame(quadro);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("resize", ajusta);
  };
}