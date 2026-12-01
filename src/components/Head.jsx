// Cabeçalho que se repete nas seções: etiqueta pequena + título grande centralizado
export default function Head({ etiqueta, titulo, subtitulo }) {
  return (
    <header className="head reveal">
      <div className="etiqueta">{etiqueta}</div>
      <h2>{titulo}</h2>
      {subtitulo && <p className="subtitulo">{subtitulo}</p>}
    </header>
  );
}
