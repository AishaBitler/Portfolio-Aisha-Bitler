# Portfólio · Aisha Oliveira (React + Vite)

Portfólio feito com React e Vite, com visual minimalista (menu flutuante, tema claro/escuro, linha do tempo e chat).

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/
```

## Onde mexer

- `src/data.js`: nome, e-mail, links, habilidades, projetos, formação e cursos.
- `src/styles.css`: as cores ficam no começo do arquivo, em `:root` (claro) e `:root[data-tema="escuro"]` (escuro).
- `src/components/Chat.jsx`: o assistente flutuante (responde por palavras-chave com o que está no `data.js`, sem IA real nem servidor).
- `src/components/`: um arquivo por seção (Hero, About, Education, Skills, Projects, Contact, Courses).

## Pendências

- Trocar o e-mail e os links de GitHub/LinkedIn em `data.js`.
- Colocar o link do CV (`cv` no `data.js`).
- Colocar a foto em `public/` e preencher `foto` no `data.js`.
- Os botões "Ver Projeto" ainda não apontam pra lugar nenhum.
