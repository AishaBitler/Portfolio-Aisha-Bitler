// Liga cada curso do src/data.js ao arquivo de certificado que está na pasta de certificados.
// Funciona com qualquer nome de arquivo (com acento, espaço, maiúscula) e qualquer extensão (.pdf, .png, .jpg...).
//
// Como usar (na pasta do projeto, onde fica o package.json):
//   node ajustar-certificados.mjs          -> ajusta o src/data.js (guarda uma cópia em src/data.js.bak)
//   node ajustar-certificados.mjs --ver    -> só mostra o que mudaria, sem alterar nada

import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { parse } from "node:path";

const SO_VER = process.argv.includes("--ver");
const ARQUIVO_DADOS = "src/data.js";

// pastas onde os certificados podem estar: [pasta no disco, caminho usado no site]
const PASTAS = [
  ["public/galeria/certificados", "/galeria/certificados/"],
  ["public/certificados", "/certificados/"],
];

const achaPasta = () =>
  PASTAS.map(([disco, site]) => ({ disco, site, arquivos: existsSync(disco) ? readdirSync(disco).filter((f) => !f.startsWith(".")) : [] }))
    .sort((a, b) => b.arquivos.length - a.arquivos.length)[0];

const pasta = achaPasta();
if (!existsSync(ARQUIVO_DADOS)) {
  console.error(`Não achei ${ARQUIVO_DADOS}. Rode este comando na pasta do projeto (onde fica o package.json).`);
  process.exit(1);
}
if (!pasta.arquivos.length) {
  console.error("Não achei arquivos de certificado em public/galeria/certificados nem em public/certificados.");
  process.exit(1);
}

// ---------- comparação de nomes ----------
const PARADAS = new Set("de da do das dos e o a as os na no nas nos em para por com um uma ao".split(" "));
const palavras = (texto) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((p) => p && !PARADAS.has(p));

// duas palavras "são a mesma" se forem iguais ou começarem igual (administração ~ administrando, negócio ~ negócios)
const mesma = (a, b) => {
  if (a === b) return true;
  const menor = Math.min(a.length, b.length);
  if (menor < 5) return false;
  let i = 0;
  while (i < menor && a[i] === b[i]) i++;
  return i >= Math.max(5, Math.ceil(menor * 0.7));
};

const nota = (a, b) => {
  const [curta, longa] = a.length <= b.length ? [a, b] : [b, a];
  if (!curta.length) return 0;
  const acertos = curta.filter((p) => longa.some((q) => mesma(p, q))).length;
  return acertos / curta.length + (0.1 * acertos) / longa.length;
};

// ---------- lê o data.js ----------
const original = readFileSync(ARQUIVO_DADOS, "utf8");
const quebra = original.includes("\r\n") ? "\r\n" : "\n";
const linhas = original.split(/\r?\n/);

const cursos = [];
linhas.forEach((linha, indice) => {
  const titulo = linha.match(/titulo:\s*"([^"]+)"/)?.[1];
  const certificado = linha.match(/certificado:\s*"([^"]*)"/)?.[1];
  if (titulo && certificado !== undefined) cursos.push({ indice, titulo, certificado, palavras: palavras(titulo) });
});

const arquivos = pasta.arquivos.map((nome) => ({ nome, palavras: palavras(parse(nome).name) }));

// ---------- casa cursos com arquivos (os pares mais parecidos primeiro; cada arquivo só é usado uma vez) ----------
const pares = [];
cursos.forEach((c, ci) => arquivos.forEach((f, fi) => pares.push({ ci, fi, nota: nota(c.palavras, f.palavras) })));
pares.sort((a, b) => b.nota - a.nota);

const escolhido = new Map(); // curso -> arquivo
const usados = new Set();
for (const p of pares) {
  if (p.nota < 0.65) break;
  if (escolhido.has(p.ci) || usados.has(p.fi)) continue;
  escolhido.set(p.ci, p.fi);
  usados.add(p.fi);
}

// ---------- aplica ----------
const caminho = (nome) => pasta.site + (/[#%?]/.test(nome) ? encodeURI(nome).replace(/#/g, "%23").replace(/\?/g, "%3F") : nome);

console.log(`Pasta: ${pasta.disco}  (${arquivos.length} arquivos, ${cursos.length} cursos)\n`);
const semArquivo = [];
cursos.forEach((c, ci) => {
  const fi = escolhido.get(ci);
  if (fi === undefined) {
    semArquivo.push(c);
    return;
  }
  const novo = caminho(arquivos[fi].nome);
  linhas[c.indice] = linhas[c.indice].replace(/(certificado:\s*")[^"]*(")/, (_m, a, b) => a + novo.replace(/\$/g, "$$$$") + b);
  console.log(`OK   ${c.titulo}\n       -> ${arquivos[fi].nome}`);
});

if (semArquivo.length) {
  console.log("\nCursos SEM arquivo correspondente (ficaram como estavam):");
  semArquivo.forEach((c) => console.log(`  - ${c.titulo}   (atual: ${c.certificado})`));
}
const sobras = arquivos.filter((_f, fi) => !usados.has(fi));
if (sobras.length) {
  console.log("\nArquivos da pasta que não combinaram com nenhum curso:");
  sobras.forEach((f) => console.log(`  - ${f.nome}`));
}

if (SO_VER) {
  console.log("\n(modo --ver: nada foi alterado)");
} else {
  copyFileSync(ARQUIVO_DADOS, ARQUIVO_DADOS + ".bak");
  writeFileSync(ARQUIVO_DADOS, linhas.join(quebra), "utf8");
  console.log(`\nPronto! ${escolhido.size} cursos atualizados em ${ARQUIVO_DADOS} (cópia de segurança: ${ARQUIVO_DADOS}.bak).`);
}