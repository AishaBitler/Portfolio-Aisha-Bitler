import { useEffect, useRef } from "react";

// Linha fina no topo da tela que avança conforme você rola o site.
export default function ProgressoRolagem() {
  const barra = useRef(null);

  useEffect(() => {
    let quadro = 0;

    const atualizar = () => {
      quadro = 0;
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      const p = total > 0 ? Math.min(Math.max(el.scrollTop / total, 0), 1) : 0;
      if (barra.current) barra.current.style.transform = `scaleX(${p})`;
    };

    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    };

    atualizar();
    addEventListener("scroll", aoRolar, { passive: true });
    addEventListener("resize", aoRolar);

    return () => {
      cancelAnimationFrame(quadro);
      removeEventListener("scroll", aoRolar);
      removeEventListener("resize", aoRolar);
    };
  }, []);

  return (
    <div className="progresso-rolagem" role="presentation" aria-hidden="true">
      <span ref={barra} />
    </div>
  );
}