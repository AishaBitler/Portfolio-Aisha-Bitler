// Cérebro do assistente do portfólio.
// Não usa IA generativa nem servidor: entende a pergunta (sem acento, com erros de digitação,
// com sinônimos) e monta a resposta a partir do que está no data.js.
// Se você adicionar projetos, cursos ou tecnologias no data.js, o assistente passa a conhecê-los sozinho.

// ---------- utilidades de texto ----------
const SUBSTITUICOES = [
  [/\bpower point\b/g, "powerpoint"],
  [/\bfront end\b/g, "frontend"],
  [/\bback end\b/g, "backend"],
  [/\bnode js\b/g, "nodejs"],
  [/\be mail\b/g, "email"],
  [/\bfull stack\b/g, "fullstack"],
];

const norm = (t) => {
  let s = String(t)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/(\w)\.(\w)/g, "$1$2") // node.js -> nodejs
    .replace(/[^a-z0-9+#\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  SUBSTITUICOES.forEach(([de, para]) => (s = s.replace(de, para)));
  return s;
};
const tokens = (t) => norm(t).split(" ").filter(Boolean);

// diferença de no máximo 1 letra (ajuda com erros de digitação)
const quase = (a, b) => {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let erros = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++erros > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else {
      i++;
      j++;
    }
  }
  return erros + (a.length - i) + (b.length - j) <= 1;
};

// palavra do usuário (t) combina com uma palavra-chave (c)?
const casa = (t, c) =>
  t === c ||
  (c.length >= 4 && t.startsWith(c)) || // "projetos" casa com "projet"
  (t.length >= 5 && c.length >= 5 && c.startsWith(t)) ||
  (t.length >= 5 && c.length >= 5 && quase(t, c));

// versão mais solta, usada só na busca dentro de projetos e cursos
const frouxo = (t, c) =>
  t === c || (t.length >= 3 && c.startsWith(t)) || (c.length >= 4 && t.startsWith(c)) || (t.length >= 5 && c.length >= 5 && quase(t, c));

const PARADAS = new Set(
  ("a o as os um uma uns umas de do da dos das em no na nos nas num numa por pra para com sem que e ou se ela dela dele ele eu voce vc me te " +
    "mais muito muita ja foi sao ser eh tem ter tinha tenho teve algum alguma alguns algumas qual quais quem como onde quando quanto quantos " +
    "quantas isso isto esse essa esses essas este esta aqui la ai tambem so ate sobre sua seu suas seus meu minha fez faz fazer fazem pode " +
    "posso poderia gostaria queria quero saber sabe diga fale falar conte mostre mostra mostrar existe ha eles elas ainda so sim nao favor " +
    "algo coisa coisas tipo assim entao mas").split(" ")
);
const GENERICAS = new Set("projeto projetos curso cursos certificado certificados site sites trabalho trabalhos portfolio".split(" "));
const uteis = (toks) => toks.filter((t) => !PARADAS.has(t) && !GENERICAS.has(t) && t.length > 1);

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const lista = (itens) => (itens.length <= 1 ? itens.join("") : itens.slice(0, -1).join(", ") + " e " + itens[itens.length - 1]);
const unicos = (itens) => [...new Set(itens)];
const sorteia = (itens) => itens[Math.floor(Math.random() * itens.length)];

// tecnologias que a pessoa pode perguntar e que NÃO estão no portfólio (pra responder com honestidade)
const TECNOLOGIAS_FORA = {
  react: "React", vue: "Vue", angular: "Angular", typescript: "TypeScript", ts: "TypeScript", c: "C", "c#": "C#", "c++": "C++",
  csharp: "C#", go: "Go", golang: "Go", rust: "Rust", kotlin: "Kotlin", swift: "Swift", flutter: "Flutter", django: "Django",
  flask: "Flask", laravel: "Laravel", mongodb: "MongoDB", docker: "Docker", linux: "Linux", aws: "AWS", tailwind: "Tailwind",
  bootstrap: "Bootstrap", sass: "Sass", nextjs: "Next.js", wordpress: "WordPress", photoshop: "Photoshop", illustrator: "Illustrator",
  firebase: "Firebase", express: "Express", spring: "Spring", ruby: "Ruby", sqlite: "SQLite", oracle: "Oracle",
};

const APELIDOS_TECNOLOGIA = { js: "javascript", node: "nodejs", postgres: "postgresql", git: "github", ia: null };

export function criarAssistente({ dados, nomeInstituicao }) {
  const nome = dados.nome;
  const curto = (id) => nomeInstituicao(id);

  // ---------- índices montados a partir do data.js ----------
  const tecnologias = new Map(); // chave normalizada -> nome bonito
  const registra = (n) => n && tecnologias.set(norm(n).replace(/\s/g, ""), n);
  dados.habilidades.forEach((h) => h.techs.forEach(([n]) => registra(n)));
  dados.projetos.forEach((p) => p.tecnologias.forEach(registra));
  dados.cursos.forEach((c) => (c.techs || []).forEach(registra));

  const categoriasDaTech = (n) => dados.habilidades.filter((h) => h.techs.some(([t]) => t === n)).map((h) => h.titulo);
  const projetosDaTech = (n) => dados.projetos.filter((p) => p.tecnologias.includes(n));
  const cursosDaTech = (n) => dados.cursos.filter((c) => (c.techs || []).includes(n));

  const instituicoes = unicos(dados.cursos.map((c) => c.instituicao));

  const detalhe = (rotulo) => dados.detalhes?.find(([r]) => norm(r) === norm(rotulo))?.[1];
  const linhaCurso = (c) => `• ${c.titulo} (${curto(c.instituicao)}${c.ano ? ", " + c.ano : ""})`;

  // ---------- montagem de respostas ----------
  const SUGESTOES_INICIAIS = ["Quais são os projetos?", "Quais habilidades ela tem?", "Quais cursos ela fez?", "Como entrar em contato?"];
  const r = (texto, extras = {}) => ({ texto, links: [], sugestoes: [], ...extras });
  const linkProjeto = (p) => {
    const links = [];
    if (p.link) links.push({ rotulo: "Ver projeto", href: p.link });
    if (p.github) links.push({ rotulo: "Código no GitHub", href: p.github });
    if (!links.length) links.push({ rotulo: "Ver na seção Projetos", href: "#projetos" });
    return links;
  };

  const descreveProjeto = (p, ctx) => {
    ctx.projeto = p;
    const sem = !p.link && !p.github;
    return r(
      `${p.nome}\n${p.descricao}\nTecnologias: ${lista(p.tecnologias)}.` + (sem ? "\nEste projeto ainda não tem link publicado no portfólio." : ""),
      { links: linkProjeto(p), sugestoes: ["Quais outros projetos?", "Qual projeto é o mais completo?"] }
    );
  };

  const listaProjetos = (ctx) => {
    ctx.projeto = null;
    return r(
      `A ${nome} tem ${plural(dados.projetos.length, "projeto", "projetos")} no portfólio:\n` +
        dados.projetos.map((p) => `• ${p.nome} (${p.tecnologias.slice(0, 3).join(", ")}${p.tecnologias.length > 3 ? "…" : ""})`).join("\n") +
        "\nPergunte por qualquer um deles para ver os detalhes e os links.",
      { links: [{ rotulo: "Ver seção Projetos", href: "#projetos" }], sugestoes: dados.projetos.slice(0, 3).map((p) => p.nome) }
    );
  };

  const listaCursos = (cursos, titulo, extras = {}) =>
    r(`${titulo}\n${cursos.slice(0, 6).map(linhaCurso).join("\n")}${cursos.length > 6 ? `\n… e mais ${cursos.length - 6}.` : ""}`, {
      links: [{ rotulo: "Ver cursos e certificados", href: "#cursos" }],
      sugestoes: ["Quais habilidades ela tem?", "Quais são os projetos?"],
      ...extras,
    });

  // ---------- busca livre (projetos e cursos) ----------
  const pesquisa = (itens, camposDe, palavras) =>
    itens
      .map((item) => {
        const campos = camposDe(item).map(([peso, texto]) => [peso, tokens(texto)]);
        const nota = palavras.reduce(
          (soma, t) => soma + campos.reduce((melhor, [peso, toks]) => Math.max(melhor, toks.some((c) => frouxo(t, c)) ? peso : 0), 0),
          0
        );
        return { item, nota };
      })
      .filter((x) => x.nota > 0)
      .sort((a, b) => b.nota - a.nota);

  const buscaProjetos = (palavras) => {
    const achados = pesquisa(
      dados.projetos,
      (p) => [[3, p.nome], [1, p.descricao + " " + p.tecnologias.join(" ")]],
      palavras
    );
    if (!achados.length) return [];
    return achados.filter((x) => x.nota >= achados[0].nota).slice(0, 3).map((x) => x.item);
  };
  const buscaCursos = (palavras) => {
    const achados = pesquisa(
      dados.cursos,
      (c) => [[3, c.titulo], [2, [c.area, ...(c.tags || []), ...(c.techs || [])].join(" ")], [1, curto(c.instituicao)]],
      palavras
    );
    if (!achados.length) return [];
    return achados.filter((x) => x.nota >= achados[0].nota * 0.5).slice(0, 8).map((x) => x.item);
  };

  const respostaBusca = (palavras, ctx, preferir) => {
    const ps = buscaProjetos(palavras);
    const cs = buscaCursos(palavras);
    const projetoPrimeiro = preferir === "projetos" || (preferir !== "cursos" && ps.length && !cs.length);
    if (ps.length && (projetoPrimeiro || !cs.length)) {
      if (ps.length === 1) return descreveProjeto(ps[0], ctx);
      ctx.projeto = null;
      return r("Estes projetos combinam com a sua pergunta:\n" + ps.map((p) => `• ${p.nome}: ${p.descricao}`).join("\n"), {
        links: [{ rotulo: "Ver seção Projetos", href: "#projetos" }],
        sugestoes: ps.map((p) => p.nome),
      });
    }
    if (cs.length) return listaCursos(cs, `Encontrei ${plural(cs.length, "curso relacionado", "cursos relacionados")}:`);
    if (ps.length) return respostaBusca(palavras, ctx, "projetos");
    return null;
  };

  // ---------- intenções (pontuação por palavras-chave) ----------
  const intents = [
    {
      id: "contato",
      chaves: ["contat", "email", "falar", "contrat", "vaga", "estagi", "oportunid", "whatsapp", "telefone", "orcamento", "parceria", "freela", "mensagem", "entrar"],
      frases: ["entrar em contato", "falar com ela"],
      resp: (texto) => {
        const negocio = /\b(vaga|estagi|contrat|oportunid|freela|parceria|orcamento)/.test(texto);
        return r(
          (negocio ? "Para oportunidades, propostas e parcerias, o" : "O") +
            ` jeito mais direto é o e-mail ${dados.email}. Você também pode usar o formulário na seção Contato${dados.linkedin ? " ou chamar pelo LinkedIn" : ""}.` +
            (/whatsapp|telefone/.test(texto) ? "\nTelefone e WhatsApp não estão divulgados no portfólio." : ""),
          {
            links: [
              { rotulo: "Enviar e-mail", href: "mailto:" + dados.email },
              { rotulo: "Abrir formulário", href: "#contato" },
              ...(dados.linkedin ? [{ rotulo: "LinkedIn", href: dados.linkedin }] : []),
            ],
            sugestoes: ["Onde ela mora?", "Tem currículo?"],
          }
        );
      },
    },
    {
      id: "redes",
      chaves: ["github", "linkedin", "rede", "redes", "social", "instagram", "insta", "repositor", "codigo"],
      resp: () => {
        const links = [
          dados.github && { rotulo: "GitHub", href: dados.github },
          dados.linkedin && { rotulo: "LinkedIn", href: dados.linkedin },
          dados.instagram && { rotulo: "Instagram", href: dados.instagram },
        ].filter(Boolean);
        return r(`Você encontra a ${nome} em ${lista(links.map((l) => l.rotulo))}. No GitHub ficam os códigos dos projetos.`, {
          links,
          sugestoes: ["Quais são os projetos?", "Como entrar em contato?"],
        });
      },
    },
    {
      id: "cv",
      chaves: ["cv", "curricul", "resume"],
      resp: () => {
        const arquivo = /^https?:|\.pdf$/i.test(dados.cv || "");
        return arquivo
          ? r("O currículo está disponível para baixar.", { links: [{ rotulo: "Baixar CV", href: dados.cv }] })
          : r('O botão "Baixar CV" fica no topo da página, na seção Início.', { links: [{ rotulo: "Ir para o início", href: "#inicio" }], sugestoes: ["Como entrar em contato?"] });
      },
    },
    {
      id: "cursos",
      chaves: ["curso", "certific", "capacit", "diploma", "treinament"],
      resp: () => {
        const porInst = instituicoes.map((id) => `${curto(id)} (${dados.cursos.filter((c) => c.instituicao === id).length})`);
        const tec = dados.cursos.filter((c) => c.categoria === "Tecnologia e Desenvolvimento");
        return r(
          `A ${nome} tem ${plural(dados.cursos.length, "curso/certificação", "cursos e certificações")}, de ${lista(porInst)}.` +
            (tec.length ? `\nNa área de tecnologia: ${lista(tec.slice(0, 4).map((c) => c.titulo))}${tec.length > 4 ? " e outros" : ""}.` : ""),
          {
            links: [{ rotulo: "Ver cursos e certificados", href: "#cursos" }],
            sugestoes: ["Cursos SENAI", "Tem curso de Excel?", "Quais habilidades ela tem?"],
          }
        );
      },
    },
    {
      id: "projetos",
      chaves: ["projet", "portfolio", "trabalh", "feitos", "exemplo", "desenvolveu"],
      resp: (_t, ctx) => listaProjetos(ctx),
      refina: "projetos",
    },
    {
      id: "habilidades",
      chaves: ["habilid", "skill", "tecnolog", "linguag", "stack", "ferrament", "sabe", "domin", "competenc", "especialid", "frontend", "backend", "fullstack", "programa"],
      resp: () => {
        const uso = {};
        dados.projetos.forEach((p) => p.tecnologias.forEach((t) => (uso[t] = (uso[t] || 0) + 1)));
        const top = Object.entries(uso).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t]) => t);
        return r(
          dados.habilidades.map((h) => `• ${h.titulo}: ${h.techs.map(([n]) => n).join(", ")}`).join("\n") +
            `\nNos projetos, as mais usadas são ${lista(top)}.`,
          { links: [{ rotulo: "Ver habilidades", href: "#habilidades" }], sugestoes: ["Ela sabe Python?", "Qual projeto usa Node.js?", "Quais cursos ela fez?"] }
        );
      },
    },
    {
      id: "formacao",
      chaves: ["formac", "estud", "escola", "faculdade", "tecnico", "ensino", "sesi", "graduac", "escolaridade", "estuda"],
      resp: () =>
        r(
          "Formação:\n" + dados.formacao.map((f) => `• ${f.titulo}${f.status ? " — " + f.status.toLowerCase() : ""}`).join("\n") +
            `\nAlém disso, ${plural(dados.cursos.length, "curso", "cursos")} e certificações.`,
          { links: [{ rotulo: "Ver formação", href: "#formacao" }, { rotulo: "Ver cursos", href: "#cursos" }], sugestoes: ["Quais cursos ela fez?", "Ela fala inglês?"] }
        ),
    },
    {
      id: "idiomas",
      chaves: ["ingles", "idioma", "lingua", "fluente", "fluencia"],
      resp: () => {
        const f = dados.formacao.find((x) => norm(x.titulo).includes("ingles"));
        return f
          ? r(`${f.titulo}${f.status ? " (" + f.status.toLowerCase() + ")" : ""}.\n${f.descricao}`, { links: [{ rotulo: "Ver formação", href: "#formacao" }] })
          : r("Não há informação sobre idiomas no portfólio.");
      },
    },
    {
      id: "local",
      chaves: ["mora", "morar", "cidade", "localiz", "endereco", "reside", "mogi", "paulo"],
      resp: () => r(`A ${nome} mora em ${dados.localizacao}.`, { links: [{ rotulo: "Ver contato", href: "#contato" }], sugestoes: ["Como entrar em contato?"] }),
    },
    {
      id: "hobbies",
      chaves: ["hobby", "hobbies", "gosta", "interess", "paixao", "passatempo", "lazer", "foto", "fotos", "video", "videos"],
      frases: ["alem do codigo", "tempo livre"],
      resp: () =>
        r(`${detalhe("Interesses") ? "Interesses: " + detalhe("Interesses") + ".\n" : ""}Na seção "Além do código..." do portfólio tem fotos e vídeos do dia a dia dela.`, {
          links: [{ rotulo: "Ver seção Sobre", href: "#sobre" }],
        }),
    },
    {
      id: "nome",
      chaves: ["chama", "sobrenome"],
      frases: ["nome completo", "qual o nome", "qual e o nome"],
      resp: () => r(`O nome completo dela é ${detalhe("Nome") || nome + " " + dados.sobrenome}.`),
    },
    {
      id: "site",
      chaves: ["react", "vite"],
      frases: ["quem fez o site", "quem criou o site", "feito com", "como foi feito", "como foi criado", "este site", "esse site", "esse portfolio", "este portfolio"],
      resp: () => r(`Este portfólio é feito com React e Vite, tem tema claro e escuro e este assistente, que responde com base no conteúdo do site.`, { sugestoes: ["Quais são os projetos?", "Quem é a " + nome + "?"] }),
    },
    {
      id: "sobre",
      chaves: ["quem", "apresent", "perfil", "biografia", "historia", "descrev"],
      frases: ["sobre ela", "sobre a " + norm(nome), "fale dela", "conta sobre", "me conte sobre"],
      resp: () =>
        r(
          `A ${nome} ${dados.sobrenome} é desenvolvedora web, ` +
            `cursa o técnico no SENAI Nami Jafet e é apaixonada por tecnologia, design e criatividade. Mora em ${dados.localizacao}.`,
          { links: [{ rotulo: "Ver seção Sobre", href: "#sobre" }], sugestoes: ["Quais são os projetos?", "Quais habilidades ela tem?", "Como entrar em contato?"] }
        ),
    },
  ];

  const pontuar = (texto, toks, intent) => {
    let p = 0;
    (intent.frases || []).forEach((f) => {
      if ((" " + texto + " ").includes(" " + norm(f) + " ")) p += 2;
    });
    intent.chaves.forEach((c) => {
      if (toks.some((t) => casa(t, c))) p += 1;
    });
    return p;
  };

  // ---------- resolvedores, na ordem em que são tentados ----------
  const contem = (toks, ...palavras) => palavras.some((p) => toks.some((t) => casa(t, p)));

  const conversa = (texto, toks) => {
    const frase = " " + texto + " ";
    if (toks.length <= 3 && (contem(toks, "oi", "ola", "opa", "eae", "hey", "hello") || /\b(bom dia|boa tarde|boa noite|tudo bem)\b/.test(texto)))
      return r(`Oi! Eu sou o assistente do portfólio da ${nome}. Sobre o que você quer saber?`, { sugestoes: SUGESTOES_INICIAIS });
    if (contem(toks, "obrigad", "obrigada", "valeu", "thanks", "brigad", "agradec"))
      return r(sorteia(["De nada! Se quiser saber mais alguma coisa, é só perguntar.", "Por nada! Posso ajudar com mais alguma coisa?"]), { sugestoes: ["Como entrar em contato?", "Ver projetos"] });
    if (/\b(tchau|adeus|flw|falou|ate logo|ate mais)\b/.test(frase))
      return r(`Até mais! Se quiser falar com a ${nome}, o contato fica no fim da página.`, { links: [{ rotulo: "Ir para Contato", href: "#contato" }] });
    if (contem(toks, "robo", "bot", "chatgpt", "gpt", "humano") || (contem(toks, "voce", "vc") && contem(toks, "ia")) || /\b(e uma ia|e ia|e real)\b/.test(frase))
      return r(
        "Sou um assistente automático deste portfólio: não uso IA generativa nem internet. Respondo com base no que está no site (projetos, habilidades, cursos, formação e contato). Se algo não estiver aqui, indico o e-mail.",
        { sugestoes: SUGESTOES_INICIAIS }
      );
    if (contem(toks, "ajuda", "ajudar", "comandos", "menu") || /\b(o que voce faz|o que posso perguntar|o que voce sabe)\b/.test(frase))
      return r(
        `Posso responder sobre a ${nome}: projetos, habilidades, cursos e certificados, formação, contato e redes.\nTambém entendo perguntas específicas, como:\n• "Ela usa Python?"\n• "Tem algum projeto de loja?"\n• "Quais cursos ela fez pelo SENAI?"\n• "Qual projeto é o mais completo?"`,
        { sugestoes: SUGESTOES_INICIAIS }
      );
    return null;
  };

  const quantidade = (toks) => {
    if (!toks.some((t) => t.startsWith("quant"))) return null;
    if (contem(toks, "projet")) return r(`A ${nome} tem ${plural(dados.projetos.length, "projeto", "projetos")} no portfólio.`, { links: [{ rotulo: "Ver projetos", href: "#projetos" }], sugestoes: ["Quais são os projetos?"] });
    if (contem(toks, "curso", "certific")) return r(`São ${plural(dados.cursos.length, "curso/certificação", "cursos e certificações")}.`, { links: [{ rotulo: "Ver cursos", href: "#cursos" }], sugestoes: ["Quais cursos ela fez?"] });
    if (contem(toks, "tecnolog", "ferrament", "linguag", "habilid"))
      return r(`Entre habilidades, projetos e cursos aparecem ${tecnologias.size} tecnologias e ferramentas diferentes.`, { links: [{ rotulo: "Ver habilidades", href: "#habilidades" }], sugestoes: ["Quais habilidades ela tem?"] });
    return null;
  };

  const recomendacao = (toks) => {
    const quer = contem(toks, "recomend", "favorit", "orgulh", "destaque") || (contem(toks, "melhor", "principal", "importante", "completo") && contem(toks, "projet"));
    if (!quer || !dados.projetos.length) return null;
    const maisCompleto = [...dados.projetos].sort((a, b) => b.tecnologias.length - a.tecnologias.length)[0];
    const online = dados.projetos.find((p) => p.link && p !== maisCompleto);
    return r(
      `Difícil escolher só um! Pelo volume de tecnologias, o mais completo é o ${maisCompleto.nome} (${lista(maisCompleto.tecnologias)}).` +
        (online ? `\nPara ver algo funcionando online, experimente o ${online.nome}.` : ""),
      { links: online ? linkProjeto(online) : [{ rotulo: "Ver projetos", href: "#projetos" }], sugestoes: [maisCompleto.nome, ...(online ? [online.nome] : [])] }
    );
  };

  const projetoCitado = (texto, toks) => {
    const candidatos = dados.projetos.filter((p) => {
      const nomeNorm = norm(p.nome);
      if ((" " + texto + " ").includes(" " + nomeNorm + " ")) return true;
      const palavras = tokens(p.nome).filter((t) => t.length >= 4 && !PARADAS.has(t) && !/^\d+$/.test(t));
      const primeira = palavras[0];
      const unicas = palavras.filter((t) => t.length >= 5 && dados.projetos.filter((o) => tokens(o.nome).includes(t)).length === 1);
      return (primeira && toks.some((t) => casa(t, primeira))) || unicas.some((u) => toks.some((t) => casa(t, u)));
    });
    return candidatos.length === 1 ? candidatos[0] : null;
  };

  const instituicaoCitada = (toks) => instituicoes.find((id) => toks.some((t) => t === id || (id.length >= 5 && casa(t, id))));

  const respostaInstituicao = (id) => {
    const cs = dados.cursos.filter((c) => c.instituicao === id);
    const form = id === "senai" ? dados.formacao.find((f) => norm(f.titulo).includes("senai")) : null;
    return listaCursos(cs, `${curto(id)}: ${plural(cs.length, "curso", "cursos")} na página Cursos.` + (form ? `\n${form.titulo}${form.status ? " (" + form.status.toLowerCase() + ")" : ""}.` : ""), {
      sugestoes: instituicoes.filter((i) => i !== id).slice(0, 3).map((i) => `Cursos ${curto(i)}`),
    });
  };

  const tecnologiaCitada = (toks) => {
    for (const t of toks) {
      const chave = t in APELIDOS_TECNOLOGIA ? APELIDOS_TECNOLOGIA[t] : t;
      if (chave && tecnologias.has(chave)) return { nome: tecnologias.get(chave) };
    }
    for (const t of toks) {
      if (TECNOLOGIAS_FORA[t] && !tecnologias.has(t)) return { fora: TECNOLOGIAS_FORA[t] };
    }
    // erro de digitação: "pythom", "javascrip"...
    for (const t of toks) {
      if (t.length < 5) continue;
      for (const [chave, nome] of tecnologias) if (chave.length >= 5 && quase(t, chave)) return { nome };
    }
    return null;
  };

  const respostaTecnologia = (tec, toks, ctx) => {
    if (tec.fora) {
      const todas = lista(unicos(dados.habilidades.flatMap((h) => h.techs.map(([n]) => n))).slice(0, 8));
      return r(`${tec.fora} não aparece no portfólio da ${nome}. Hoje ela trabalha com ${todas}, entre outras.`, {
        links: [{ rotulo: "Ver habilidades", href: "#habilidades" }],
        sugestoes: ["Quais habilidades ela tem?", "Como entrar em contato?"],
      });
    }
    const n = tec.nome;
    const cats = categoriasDaTech(n);
    const ps = projetosDaTech(n);
    const cs = cursosDaTech(n);
    const partes = [];
    if (cats.length || ps.length) {
      partes.push(`Sim, a ${nome} usa ${n}.`);
      if (cats.length) partes.push(`Está nas habilidades de ${lista(cats)}.`);
      if (ps.length) partes.push(`Aparece em ${plural(ps.length, "projeto", "projetos")}: ${lista(ps.map((p) => p.nome))}.`);
    } else {
      partes.push(`${n} aparece nos cursos dela, mas não nos projetos.`);
    }
    if (cs.length) partes.push(`Curso${cs.length > 1 ? "s" : ""} com ${n}: ${lista(cs.map((c) => c.titulo))}.`);
    const quer = contem(toks, "projet");
    if (quer && ps.length) ctx.projeto = ps.length === 1 ? ps[0] : null;
    return r(partes.join("\n"), {
      links: ps.length === 1 ? linkProjeto(ps[0]) : [{ rotulo: cats.length || ps.length ? "Ver habilidades" : "Ver cursos", href: cats.length || ps.length ? "#habilidades" : "#cursos" }],
      sugestoes: ps.length ? ps.slice(0, 3).map((p) => p.nome) : ["Quais cursos ela fez?"],
    });
  };

  // ---------- função principal ----------
  const responder = (pergunta, ctx) => {
    const texto = norm(pergunta);
    const toks = texto.split(" ").filter(Boolean);
    if (!toks.length) return r("Pode escrever sua pergunta que eu respondo!", { sugestoes: SUGESTOES_INICIAIS });

    // 1) conversa básica (oi, obrigado, tchau, "você é IA?", ajuda)
    const papo = conversa(texto, toks);
    if (papo) return papo;

    // 2) continuação do assunto: "e o link?", "tem github?" logo depois de falar de um projeto
    const PEDE_LINK = ["link", "links", "demo", "acessar", "github", "codigo", "repositorio", "ver", "abrir", "site"];
    if (ctx.projeto && toks.some((t) => PEDE_LINK.includes(t)) && toks.length <= 6 && !projetoCitado(texto, toks)) {
      const p = ctx.projeto;
      return r(p.link || p.github ? `Links de ${p.nome}:` : `${p.nome} ainda não tem link publicado.`, { links: linkProjeto(p), sugestoes: ["Quais outros projetos?"] });
    }
    if (ctx.projeto && /\b(outros?|mais|demais)\b/.test(texto) && contem(toks, "projet")) {
      const outros = dados.projetos.filter((p) => p !== ctx.projeto);
      ctx.projeto = null;
      return r("Os outros projetos são:\n" + outros.map((p) => `• ${p.nome}`).join("\n"), { links: [{ rotulo: "Ver seção Projetos", href: "#projetos" }], sugestoes: outros.slice(0, 3).map((p) => p.nome) });
    }

    // 3) números e recomendações
    const q = quantidade(toks) || recomendacao(toks);
    if (q) return q;

    // 4) algo específico citado: projeto, instituição ou tecnologia
    const projeto = projetoCitado(texto, toks);
    if (projeto) return descreveProjeto(projeto, ctx);

    const tec = tecnologiaCitada(toks);
    const inst = instituicaoCitada(toks);
    if (inst) return respostaInstituicao(inst);
    if (tec) {
      if (tec.nome && contem(toks, "projet") && !contem(toks, "sabe")) {
        const ps = projetosDaTech(tec.nome);
        if (ps.length) {
          ctx.projeto = ps.length === 1 ? ps[0] : null;
          return r(`Projetos com ${tec.nome}:\n` + ps.map((p) => `• ${p.nome}`).join("\n"), { links: [{ rotulo: "Ver seção Projetos", href: "#projetos" }], sugestoes: ps.slice(0, 3).map((p) => p.nome) });
        }
      }
      return respostaTecnologia(tec, toks, ctx);
    }

    // 5) intenção geral por palavras-chave (com busca mais fina quando sobram palavras úteis)
    const ranking = intents.map((it, i) => ({ it, i, nota: pontuar(texto, toks, it) })).filter((x) => x.nota > 0).sort((a, b) => b.nota - a.nota || a.i - b.i);
    const melhor = ranking[0]?.it;

    if (melhor) {
      const restantes = uteis(toks).filter((t) => !melhor.chaves.some((c) => casa(t, c)) && !(melhor.frases || []).some((f) => tokens(f).includes(t)));
      if ((melhor.id === "projetos" || melhor.id === "cursos") && restantes.length) {
        const busca = respostaBusca(restantes, ctx, melhor.id);
        if (busca) return busca;
      }
      return melhor.resp(texto, ctx);
    }

    // 6) nenhuma intenção: tenta achar nos projetos e cursos pelas palavras da pergunta
    const palavras = uteis(toks);
    if (palavras.length) {
      const busca = respostaBusca(palavras, ctx);
      if (busca) return busca;
    }

    // 7) não entendi
    return r(
      `Não achei isso no portfólio da ${nome}. Posso falar de projetos, habilidades, cursos, formação e contato. Para algo diferente, o melhor caminho é o e-mail.`,
      { links: [{ rotulo: "Enviar e-mail", href: "mailto:" + dados.email }], sugestoes: SUGESTOES_INICIAIS }
    );
  };

  return {
    responder,
    sugestoesIniciais: SUGESTOES_INICIAIS,
    boasVindas: () =>
      r(`Oi! Eu sou o assistente do portfólio da ${nome}. Posso falar sobre projetos, habilidades, cursos, formação e contato, e também responder coisas específicas como "ela usa Python?" ou "tem algum projeto de loja?".`, {
        sugestoes: SUGESTOES_INICIAIS,
      }),
  };
}