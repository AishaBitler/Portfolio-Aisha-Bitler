import WebThreads from "./WebThreads";

// OPCIONAL: os mesmos fios do carregamento, bem suaves, por cima do site inteiro.
// Para ligar: no App.jsx, importe e coloque <LinhasFundo /> junto do <Loader />.
// Para ajustar: threadCount (quantidade), brightness/opacity (brilho) e speed.
export default function LinhasFundo() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 40,
        opacity: 0.8,
      }}
    >
      <WebThreads
        colors={["#ff007e", "#e4a1c2"]}
        coreColor="#ec4899"
        threadCount={5}
        spread={0.21}
        speed={0.27}
        taper={0.8}
        pinch={0.49}
        angle={2}
        glow={0.023}
        falloff={0.62}
        thickness={1.2}
        brightness={0.85}
        fade={0.17}
        grain={0.05}
        intro={false}
        shimmer
        dpr={1}
        mouseInteraction={false}
        pulseOnClick={false}
      />
    </div>
  );
}