import dados from "../data";
import Head from "./Head";
import Foto from "./Foto";
import Gallery from "./Gallery";

export default function About() {
  return (
    <section id="sobre">
      <div className="container">
        <Head etiqueta="Conheça" titulo="Sobre mim" />

        <div className="sobre-grid">
          <div className="sobre-foto reveal">
            <Foto tamanhoIcone={160} />
          </div>

          <div className="sobre-texto reveal">
            <div className="sobre-colunas">
              <div>
                <h3>Quem sou eu</h3>
                <p>
                  Sou uma desenvolvedora apaixonada por tecnologia, sempre em busca de aprender e evoluir.
                  Tenho interesse em criar soluções inovadoras, trabalhar em equipe e desafiar meus limites.
                </p>
              </div>
              <div>
                <h3>Minha abordagem</h3>
                <p>
                  Priorizo código limpo, design responsivo e uma experiência intuitiva em cada projeto que
                  construo, do front-end ao back-end.
                </p>
              </div>
            </div>

            <h3 className="titulo-barra">Detalhes pessoais</h3>
            <dl className="detalhes">
              {dados.detalhes.map(([rotulo, valor]) => (
                <div key={rotulo}>
                  <dt>{rotulo}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {dados.galeria.length > 0 && (
          <div className="alem reveal">
            <div>
              <h3>Além do código...</h3>
              <p>
                Gosto de explorar o mundo além da tela, principalmente por meio do contato com a natureza. Trilhas, caminhadas e acampamentos despertam minha curiosidade, criatividade e vontade de conhecer coisas novas. Acredito que cada experiência traz aprendizados que levo para minha vida pessoal e profissional.
              </p>
            </div>
            <Gallery />
          </div>
        )}
      </div>
    </section>
  );
}
