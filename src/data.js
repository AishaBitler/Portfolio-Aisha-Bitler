// Todos os textos do site ficam aqui. Pra mudar alguma coisa é só mexer neste arquivo.

const dados = {
  nome: "Aisha",
  sobrenome: "Bitler",
  email: "aisha.bitler@gmail.com",
  cv: "galeria/curriculo-aisha.docx", // TODO: trocar pelo link do CV em PDF
  foto: "/galeria/aisha (3).jpeg", // ex.: "/foto.jpg" (o arquivo tem que estar na pasta public/)
  github: "https://github.com/AishaBitler",
  linkedin: "https://www.linkedin.com/in/aisha-bitler-19a171369/",
  instagram: "https://www.instagram.com/aisha.bitler/", // TODO: link do Instagram (se vazio, o ícone some)
  // TODO: link do X/Twitter (se vazio, o ícone some)
  localizacao: "Mogi das Cruzes, SP", // aparece na seção de contato

  // frases que ficam sendo digitadas no Hero
  cargos: ["Desenvolvedora Web", "Técnica em Desenvolvimento de Sistemas", "Front-end e Back-end", "Apaixonada por design"],

  // os 3 cartõezinhos flutuantes ao lado da foto: [ícone, texto]
  chips: [
    ["cap", "Técnico em Desenvolvimento Web"],
    ["code", "HTML, CSS e JavaScript"],
    ["monitor", "Desenvolvedora Web"],
  ],

  // "Detalhes pessoais" da seção Sobre: [rótulo, valor]
  detalhes: [
    ["Nome", "Aisha Bitler Oliveira"],
    ["Localização", "Mogi das Cruzes, SP"],
    ["Formação", "Técnico no SENAI Nami Jafet"],
    ["Interesses", "Tecnologia, design e criatividade"],
  ],

  // Fotos e vídeos da seção "Além do código...".
  // Coloque os arquivos na pasta public/galeria/ e liste aqui. Exemplos:
  //   { tipo: "foto", arquivo: "/galeria/praia.jpg", legenda: "Fim de semana na praia" },
  //   { tipo: "video", arquivo: "/galeria/viagem.mp4", capa: "/galeria/viagem.jpg", legenda: "Viagem" },
  // (a "capa" do vídeo é opcional). Enquanto a lista estiver vazia aparecem paisagens de enfeite.
  galeria: [
  { tipo: "video", arquivo: "/galeria/port (1).mp4", legenda: "" },
  { tipo: "foto", arquivo: "/galeria/port (7).jpeg", legenda: "" },
  { tipo: "video", arquivo: "/galeria/port (2).mp4", legenda: "" },
  { tipo: "video", arquivo: "/galeria/port (3).mp4", legenda: "" },
  
],

  // Cada categoria tem suas ferramentas: [nome, logo]. As logos estão em src/brands.js
  habilidades: [
    { titulo: "Front-end", techs: [["HTML", "html"], ["CSS", "css"], ["JavaScript", "js"]] },
    { titulo: "Back-end", techs: [["Node.js", "node"], ["PHP", "php"], ["Python", "python"]] },
    { titulo: "Banco de Dados", techs: [["MySQL", "mysql"], ["XAMPP", "xampp"], ["PostgreSQL", "postgresql"]] },
    { titulo: "Ferramentas", techs: [["GitHub", "github"], ["Postman", "postman"], ["DartPad", "dartpad"], ["Trello", "trello"], ["Scrum", "scrum"]] },
    { titulo: "Design", techs: [["Figma", "figma"], ["Canva", "canva"]] },
  ],

  projetos: [
    {
      nome: "Sistema de Reconhecimento",
      descricao: "Plataforma de gestão escolar multimódulo, com cadastros, controle e acompanhamento.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Node.js", "JSON", "TensorFlow", "FaceAPI", "PostgreSQL"],
      icone: "db",
      gradiente: "linear-gradient(135deg,#3a0a12,#0b0b12 70%)",
      capa: "/galeria/sistema.png",
    },
    {
      nome: "Ristorante",
      descricao: "Site de pizzaria com cardápio digital e uso de API.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      icone: "phone",
      gradiente: "linear-gradient(135deg,#4a1a0a,#0b0b12 70%)",
      capa: "/galeria/massas.png",
      link: "https://aishabitler.github.io/Ristorante/",
      github: "https://github.com/AishaBitler/Ristorante",
    },
    {
      nome: "FISQUI 2026 — Fotografia",
      descricao: "Site educativo desenvolvido para o 3º ano B do SESI Milton Sobrosa Cordeiro.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      icone: "heart",
      gradiente: "linear-gradient(135deg,#2a0f3a,#0b0b12 70%)",
      capa: "/galeria/fotografia.png",
      link: "https://aishabitler.github.io/FISQUI2026---Fotografia/",
      github: "https://github.com/AishaBitler/FISQUI2026---Fotografia",
    },
    {
      nome: "Maré Alta",
      descricao: "Loja fictícia de moda praia que reúne estilo, conforto e elegância.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      icone: "bag",
      gradiente: "linear-gradient(135deg,#0a2a3a,#0b0b12 70%)",
      capa: "/galeria/mare.png",
      link: "https://aishabitler.github.io/Mar-Alta/",
      github: "https://github.com/AishaBitler/Mar-Alta",
    },
    {
      nome: "APIs Externas",
      descricao: "APIs Externas para visualização de CEP, Clima e Dólar",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      icone: "bag",
      gradiente: "linear-gradient(135deg,#0a2a3a,#0b0b12 70%)",
      capa: "/galeria/api.png",
      link: "https://aishabitler.github.io/APIs-Externas/",
      github: "https://github.com/AishaBitler/APIs-Externas",
    },
    {
      nome: "AB Makeup",
      descricao: "Plataforma de e-commerce de luxo acessível e inclusivo, com o objetivo principal de vender a linha de maquiagens.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      icone: "bag",
      gradiente: "linear-gradient(135deg,#0a2a3a,#0b0b12 70%)",
      capa: "/galeria/ab.png",
      link: "https://aishabitler.github.io/AB/",
      github: "https://github.com/AishaBitler/AB",
    },
    
  ],

  formacao: [
    {
      titulo: "Curso técnico no SENAI Nami Jafet",
      descricao: "Desenvolvimento web, do front-end ao back-end",
      status: "Em andamento",
    },
    {
      titulo: "Ensino Básico no SESI Milton Sobrosa Cordeiro",
      descricao: "Formação escolar com desenvolvimento de conhecimentos e habilidades acadêmicas.",
      status: "Em andamento",
    },
    {
      titulo: "Formação em Língua Inglesa - Nível Intermediário",
      descricao: "Desenvolvimento da comunicação, leitura, escrita e conversação em inglês.",
      status: "Em andamento",
    },
  ],

  // Cada curso tem:
  //  categoria: grupo do filtro "Área" (Tecnologia e Desenvolvimento, Gestão..., etc.)
  //  instituicao: "senai" | "oracle" | "bradesco" | "santander" | "google" | "gemini"  (logos em Logos.jsx)
  //  instituicaoNome: (opcional) texto que aparece no cartão, ex.: "SENAI Nami Jafet"
  //  certificado: imagem do certificado (coloque o arquivo em public/certificados/ com esse nome; pode ser .png, .jpg ou .pdf)
  //  ano, techs (viram mini ícones, nomes de src/brands.js) e tags (continuam como texto)
  cursos: [
    { titulo: "Java Foundations", certificado: "/galeria/certificados/Java Foundations.pdf", area: "Programação", categoria: "Tecnologia e Desenvolvimento", instituicao: "oracle", ano: 2026, techs: ["Java"] },
    { titulo: "Foundations Associate", certificado: "/galeria/certificados/Foundations Associate.pdf", area: "Tecnologia", categoria: "Tecnologia e Desenvolvimento", instituicao: "oracle", ano: 2026, tags: ["Certificação"] },
    { titulo: "Administração de Banco de Dados", certificado: "/galeria/certificados/Administrando Banco de Dados.pdf", area: "Banco de Dados", categoria: "Tecnologia e Desenvolvimento", instituicao: "bradesco", ano: 2026, techs: ["SQL"], tags: ["Modelagem"] },
    { titulo: "Por Dentro da Segurança Cibernética", certificado: "/galeria/certificados/Segurança Cibernética.pdf", area: "Segurança da Informação", categoria: "Tecnologia e Desenvolvimento", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2025, tags: ["Cibersegurança", "Proteção de Dados"] },
    { titulo: "Fluência: Fundamentos da Inteligência Artificial", certificado: "/galeria/certificados/Fundamentos  da Inteligência Artificial_.pdf", area: "Inteligência Artificial", categoria: "Tecnologia e Desenvolvimento", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2025, tags: ["IA", "Fundamentos"] },
    { titulo: "Ética na Inteligência Artificial", certificado: "/galeria/certificados/Ética na Inteligência Artificial.pdf", area: "Inteligência Artificial", categoria: "Tecnologia e Desenvolvimento", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2025, tags: ["Ética", "Tecnologia"] },
    { titulo: "Desvendando a Indústria 4.0", certificado: "/galeria/certificados/Desvendando a Indústria 4.0.pdf", area: "Tecnologia e Inovação", categoria: "Tecnologia e Desenvolvimento", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["Indústria 4.0", "Transformação Digital"] },
    { titulo: "Cidadania Digital e o Uso Consciente da Internet", certificado: "/galeria/certificados/Cidadania Digital e uso Consciente da Internet.pdf", area: "Tecnologia", categoria: "Tecnologia e Desenvolvimento", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["Cidadania Digital", "Segurança Digital"] },
    { titulo: "Capacita+: Construa com o Gemini", certificado: "/certificados/Capacita+.png", area: "Inteligência Artificial", categoria: "Tecnologia e Desenvolvimento", instituicao: "google", ano: 2026, techs: ["Gemini"], tags: ["IA Generativa"] },
    { titulo: "Gemini Academy para Universitários 2026", certificado: "/certificados/Google Gemini.png", area: "Inteligência Artificial", categoria: "Tecnologia e Desenvolvimento", instituicao: "gemini", ano: 2026, techs: ["Gemini"], tags: ["IA Generativa"] },
    { titulo: "Fundamentos da Gestão de Projetos Aplicados na Indústria", certificado: "/galeria/certificados/Fundamentos da Gestão de Projetos Aplicados na Indústria.pdf", area: "Gestão de Projetos", categoria: "Gestão, Inovação e Empreendedorismo", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["Planejamento", "Indústria"] },
    { titulo: "Design Thinking", certificado: "/galeria/certificados/Design Thinking.pdf", area: "Design e Inovação", categoria: "Gestão, Inovação e Empreendedorismo", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["Criatividade", "Resolução de Problemas"] },
    { titulo: "Empreender SENAI", certificado: "/galeria/certificados/Empreender SENAI.pdf", area: "Empreendedorismo", categoria: "Gestão, Inovação e Empreendedorismo", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["Negócios", "Inovação"] },
    { titulo: "Gestão do Tempo", certificado: "/galeria/certificados/Gestão do Tempo.pdf", area: "Gestão e Produtividade", categoria: "Gestão, Inovação e Empreendedorismo", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["Organização", "Planejamento"] },
    { titulo: "Geração de Valor Circular e Modelos de Negócios", certificado: "/galeria/certificados/Geração de Valor Circular e Modelos de Negócio.pdf", area: "Empreendedorismo", categoria: "Gestão, Inovação e Empreendedorismo", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["Economia Circular", "Sustentabilidade"] },
    { titulo: "Desvendando o ESG", certificado: "/galeria/certificados/Desvendando o ESG.pdf", area: "Sustentabilidade", categoria: "Gestão, Inovação e Empreendedorismo", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2026, tags: ["ESG", "Responsabilidade Ambiental"] },
    { titulo: "Desvendando a Descarbonização", certificado: "/galeria/certificados/Desvendando a Descarbonização.pdf", area: "Sustentabilidade", categoria: "Gestão, Inovação e Empreendedorismo", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2025, tags: ["Meio Ambiente", "Descarbonização"] },
    { titulo: "Excel Básico", certificado: "/galeria/certificados/Excel Básico.pdf", area: "Ferramentas Digitais", categoria: "Ferramentas Digitais e Comunicação", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2025, techs: ["Excel"], tags: ["Planilhas"] },
    { titulo: "Microsoft PowerPoint 2016 - Básico", certificado: "/galeria/certificados/Microsoft PowerPoint 2016 - Básico.pdf", area: "Ferramentas Digitais", categoria: "Ferramentas Digitais e Comunicação", instituicao: "bradesco", ano: 2026, techs: ["PowerPoint"], tags: ["Apresentações"] },
    { titulo: "Word na Prática", certificado: "/galeria/certificados/Word na Prática.pdf", area: "Ferramentas Digitais", categoria: "Ferramentas Digitais e Comunicação", instituicao: "bradesco", ano: 2026, techs: ["Word"], tags: ["Documentos"] },
    { titulo: "Fundamentos do Design Gráfico", certificado: "/galeria/certificados/Fundamentos do Design Gráfico.pdf", area: "Design Gráfico", categoria: "Ferramentas Digitais e Comunicação", instituicao: "bradesco", ano: 2026, tags: ["Design", "Comunicação Visual"] },
    { titulo: "Publicidade nas Redes Sociais", certificado: "/galeria/certificados/Publicidade nas Redes Sociais.pdf", area: "Marketing Digital", categoria: "Ferramentas Digitais e Comunicação", instituicao: "santander", ano: 2026, tags: ["Publicidade", "Redes Sociais"] },
    { titulo: "Storytelling para Marketing Digital", certificado: "/galeria/certificados/Storytelling para Marketing Digital.pdf", area: "Marketing Digital", categoria: "Ferramentas Digitais e Comunicação", instituicao: "santander", ano: 2026, tags: ["Storytelling", "Comunicação"] },
    { titulo: "Competência Transversal: Segurança no Trabalho", certificado: "/galeria/certificados/Segurança no Trabalho_.pdf", area: "Segurança do Trabalho", categoria: "Competências Transversais", instituicao: "senai", instituicaoNome: "SENAI Nami Jafet", ano: 2025, tags: ["Prevenção", "Segurança"] },
    { titulo: "Educação Financeira", certificado: "/galeria/certificados/Educação Financeira.pdf", area: "Finanças", categoria: "Competências Transversais", instituicao: "bradesco", ano: 2026, tags: ["Planejamento Financeiro", "Organização"] },
    { titulo: "Competência Transversal: Fundamentos de Logística", certificado: "/galeria/certificados/Competência Transversal - Fundamentos de Logística.pdf", area: "Logística", categoria: "Competências Transversais", instituicao: "senai", instituicaoNome: "SENAI São Paulo", ano: 2026, tags: ["Armazenamento", "Distribuição"] },
],
};

// itens do menu: [id da seção, texto que aparece]
export const menuLinks = [
  ["inicio", "Início"],
  ["sobre", "Sobre"],
  ["formacao", "Formação"],
  ["habilidades", "Habilidades"],
  ["projetos", "Projetos"],
  ["contato", "Contato"],
];

export const idsSecoes = menuLinks.map(([id]) => id);

export default dados;