// Cada ícone é uma lista de formas SVG: [tag, atributos].
// Desenhei tudo em 24x24 só com traço (sem preenchimento).
const formas = {
  html: [["polyline", { points: "8 8 4 12 8 16" }], ["polyline", { points: "16 8 20 12 16 16" }], ["line", { x1: 14, y1: 5, x2: 10, y2: 19 }]],
  css: [["path", { d: "M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.1 17 3 12 3z" }], ["circle", { cx: 7.5, cy: 11, r: 1 }], ["circle", { cx: 10.5, cy: 7, r: 1 }], ["circle", { cx: 15, cy: 7.5, r: 1 }]],
  js: [["path", { d: "M9 4c-2 0-3 1-3 3v2c0 1.2-.6 2-2 3 1.4 1 2 1.8 2 3v2c0 2 1 3 3 3" }], ["path", { d: "M15 4c2 0 3 1 3 3v2c0 1.2.6 2 2 3-1.4 1-2 1.8-2 3v2c0 2-1 3-3 3" }]],
  react: [["ellipse", { cx: 12, cy: 12, rx: 10, ry: 4 }], ["ellipse", { cx: 12, cy: 12, rx: 10, ry: 4, transform: "rotate(60 12 12)" }], ["ellipse", { cx: 12, cy: 12, rx: 10, ry: 4, transform: "rotate(120 12 12)" }], ["circle", { cx: 12, cy: 12, r: 1.6, fill: "currentColor" }]],
  node: [["path", { d: "M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1z" }], ["circle", { cx: 12, cy: 12, r: 2.2 }]],
  db: [["ellipse", { cx: 12, cy: 6, rx: 7, ry: 3 }], ["path", { d: "M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" }], ["path", { d: "M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" }]],
  api: [["rect", { x: 3, y: 4, width: 18, height: 16, rx: 3 }], ["polyline", { points: "7 10 10 13 7 16" }], ["line", { x1: 12, y1: 16, x2: 17, y2: 16 }]],
  figma: [["path", { d: "M9 3h3a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6z" }], ["path", { d: "M9 9h3a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6z" }], ["path", { d: "M9 15h3v3a3 3 0 1 1-3-3z" }], ["circle", { cx: 15, cy: 12, r: 3 }]],
  git: [["circle", { cx: 6, cy: 5, r: 2 }], ["circle", { cx: 6, cy: 19, r: 2 }], ["circle", { cx: 18, cy: 9, r: 2 }], ["line", { x1: 6, y1: 7, x2: 6, y2: 17 }], ["path", { d: "M18 11c0 3-2 5-6 5H8" }]],
  code: [["rect", { x: 3, y: 4, width: 18, height: 16, rx: 2.5 }], ["line", { x1: 3, y1: 9, x2: 21, y2: 9 }], ["path", { d: "M10 14l-2 2 2 2M14 14l2 2-2 2" }]],
  layers: [["path", { d: "M12 3l9 5-9 5-9-5z" }], ["path", { d: "M3 13l9 5 9-5" }]],
  mail: [["rect", { x: 3, y: 5, width: 18, height: 14, rx: 3 }], ["path", { d: "M4 7l8 6 8-6" }]],
  in: [["rect", { x: 3, y: 3, width: 18, height: 18, rx: 4 }], ["path", { d: "M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" }]],
  cap: [["path", { d: "M2 9l10-5 10 5-10 5z" }], ["path", { d: "M6 11v5c3 2.5 9 2.5 12 0v-5" }]],
  pin: [["path", { d: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" }], ["circle", { cx: 12, cy: 10, r: 2.5 }]],
  heart: [["path", { d: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" }]],
  bolt: [["path", { d: "M13 2L4 14h7l-1 8 9-12h-7z" }]],
  dl: [["path", { d: "M12 4v10M8 10l4 4 4-4M5 19h14" }]],
  arr: [["path", { d: "M5 12h14M13 6l6 6-6 6" }]],
  ext: [["path", { d: "M7 17L17 7M9 7h8v8" }]],
  phone: [["rect", { x: 7, y: 2.5, width: 10, height: 19, rx: 2.5 }], ["line", { x1: 11, y1: 18.5, x2: 13, y2: 18.5 }]],
  bag: [["path", { d: "M5 8h14l-1 12H6z" }], ["path", { d: "M9 8V6a3 3 0 0 1 6 0v2" }]],
  user: [["circle", { cx: 12, cy: 8, r: 4 }], ["path", { d: "M4 21c0-4 3.6-7 8-7s8 3 8 7" }]],
  play: [["path", { d: "M8 5l11 7-11 7z", fill: "currentColor" }]],
  close: [["path", { d: "M6 6l12 12M18 6L6 18" }]],
  sun: [["circle", { cx: 12, cy: 12, r: 4 }], ["path", { d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" }]],
  moon: [["path", { d: "M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" }]],
  send: [["path", { d: "M21 3L10 14M21 3l-7 18-4-7-7-4z" }]],
  chat: [["path", { d: "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" }], ["path", { d: "M8 10h8M8 13h5" }]],
  clock: [["circle", { cx: 12, cy: 12, r: 9 }], ["path", { d: "M12 7v5l3 2" }]],
  monitor: [["rect", { x: 3, y: 4, width: 18, height: 12, rx: 2 }], ["path", { d: "M8 20h8M12 16v4" }]],
  insta: [["rect", { x: 3, y: 3, width: 18, height: 18, rx: 5 }], ["circle", { cx: 12, cy: 12, r: 4 }], ["circle", { cx: 17.5, cy: 6.5, r: 0.8, fill: "currentColor" }]],
  php: [["ellipse", { cx: 12, cy: 12, rx: 10, ry: 6 }], ["path", { d: "M7 15V9h2a1.7 1.7 0 0 1 0 3.4H7M12 15V9M12 11h2.5a1.5 1.5 0 0 1 0 3M16 14h.01" }]],
  python: [["path", { d: "M12 3c-4 0-4 1.5-4 3v2h4v1H6c-2 0-3 1.5-3 4s1 4 3 4h1v-2.5C7 12 8 11 10 11h4c1.5 0 2-1 2-2V6c0-2-2-3-4-3z" }], ["path", { d: "M12 21c4 0 4-1.5 4-3v-2h-4v-1h6c2 0 3-1.5 3-4s-1-4-3-4h-1v2.5C17 12 16 13 14 13h-4c-1.5 0-2 1-2 2v3c0 2 2 3 4 3z" }]],
  server: [["rect", { x: 3, y: 4, width: 18, height: 6, rx: 2 }], ["rect", { x: 3, y: 14, width: 18, height: 6, rx: 2 }], ["path", { d: "M7 7h.01M7 17h.01" }]],
  target: [["circle", { cx: 12, cy: 12, r: 9 }], ["circle", { cx: 12, cy: 12, r: 5 }], ["circle", { cx: 12, cy: 12, r: 1.2, fill: "currentColor" }]],
  board: [["rect", { x: 3, y: 3, width: 18, height: 18, rx: 3 }], ["rect", { x: 7, y: 7, width: 3.5, height: 9, rx: 1 }], ["rect", { x: 13.5, y: 7, width: 3.5, height: 5, rx: 1 }]],
  loop: [["path", { d: "M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3" }], ["path", { d: "M18 3v4h-4M6 21v-4h4" }]],
  canva: [["circle", { cx: 12, cy: 12, r: 9 }], ["path", { d: "M15.5 9.5a4 4 0 1 0 0 5" }]],
  eye: [["path", { d: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" }], ["circle", { cx: 12, cy: 12, r: 3 }]],
  chev: [["path", { d: "M9 5l7 7-7 7" }]],
  x: [["path", { d: "M4 4h4.5l11.5 16h-4.5z" }], ["path", { d: "M20 4l-6.6 6.9M4 20l6.7-7" }]],
};

export default function Icon({ nome, tamanho = 22, cor }) {
  return (
    <svg
      className="icone"
      viewBox="0 0 24 24"
      width={tamanho}
      height={tamanho}
      style={cor ? { color: cor } : undefined}
      aria-hidden="true"
    >
      {formas[nome].map(([Tag, atributos], i) => (
        <Tag key={i} {...atributos} />
      ))}
    </svg>
  );
}