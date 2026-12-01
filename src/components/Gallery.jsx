import dados from "../data";

// Fotos e vídeos da seção "Além do código...".
// Os vídeos tocam sozinhos (mudos e em loop) e não abrem em tela cheia.
export default function Gallery() {
  if (dados.galeria.length === 0) return null;

  return (
    <div className="galeria">
      {dados.galeria.map((item) => (
        <div key={item.arquivo} className="galeria-item">
          {item.tipo === "video" ? (
            <video
              src={item.arquivo}
              poster={item.capa}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={item.legenda || "Vídeo"}
            />
          ) : (
            <img src={item.arquivo} alt={item.legenda || ""} loading="lazy" />
          )}
        </div>
      ))}
    </div>
  );
}
