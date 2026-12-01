import dados from "../data";

// Faixa de texto grande que corre na horizontal (entre o Hero e o Sobre)
export default function Marquee() {
  const frase = `Olá, eu sou ${dados.nome} · ${dados.cargos[0]} · `;
  // repete várias vezes; a animação anda metade do caminho e recomeça sem pulo
  const repetida = Array.from({ length: 8 }, (_, i) => <span key={i}>{frase}</span>);

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-trilho">{repetida}</div>
    </div>
  );
}
