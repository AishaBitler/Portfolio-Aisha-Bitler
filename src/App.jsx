import { useEffect, useState } from "react";
import dados from "./data";
import useSecaoAtiva from "./hooks/useSecaoAtiva";
import useReveal from "./hooks/useReveal";
import useTema from "./hooks/useTema";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Courses from "./components/Courses";
import Chat from "./components/Chat";
import VLibras from "./components/VLibras";
import ProgressoRolagem from "./components/ProgressoRolagem";



function Footer() {
  return (
    <footer>
      <div className="container">
        <span className="footer-logo">AB</span>
        <span>{"© " + new Date().getFullYear() + " " + dados.nome + " " + dados.sobrenome + " · Feito com ♥"}</span>
      </div>
    </footer>
  );
}

// Não uso react-router: são só duas "páginas", então olho o hash da URL.
// "#cursos" abre a página de cursos, qualquer outra coisa abre a home.
const pegarPagina = () => (location.hash === "#cursos" ? "cursos" : "home");

export default function App() {
  const [pagina, setPagina] = useState(pegarPagina);
  const [tema, alternarTema] = useTema();
  const secaoAtiva = useSecaoAtiva(pagina);

  // atualiza a página quando o hash muda (clicou num link, usou o botão voltar...)
  useEffect(() => {
    const aoMudarHash = () => setPagina(pegarPagina());
    addEventListener("hashchange", aoMudarHash);
    return () => removeEventListener("hashchange", aoMudarHash);
  }, []);

  // depois de trocar de página, ajusta o scroll
  useEffect(() => {
    if (pagina === "cursos") {
      scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    // voltando pra home: rola até a seção que está no hash (ex.: #formacao)
    const secao = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (secao) secao.scrollIntoView();
  }, [pagina]);

  // animações de entrada (roda de novo ao trocar de página)
  useReveal(pagina);

  return (
    <>
      <Loader />
       <ProgressoRolagem />
      <VLibras />
      {/* na página de cursos o menu marca "Formação" (índice 2) */}
      <Nav secaoAtiva={pagina === "cursos" ? 2 : secaoAtiva} tema={tema} alternarTema={alternarTema} />
      <main>
        {pagina === "cursos" ? (
          <Courses />
        ) : (
          <>
            <Hero />
            <Marquee />
            <About />
            <Education />
            <Skills />
            <Projects />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <Chat />
    </>
  );
}
