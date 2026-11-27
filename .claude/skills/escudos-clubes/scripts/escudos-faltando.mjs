// Lista os clubes de uma competição e diz quais estão sem escudo.
// Uso (da raiz do repo):
//   node --no-warnings --loader ./.claude/skills/escudos-clubes/scripts/loader.mjs \
//        .claude/skills/escudos-clubes/scripts/escudos-faltando.mjs <competicao>
// Competições: brasileirao, libertadores, sul-americana, copa-do-brasil, clausura, champions, mundial
import { readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SRC = path.resolve("src");
const imp = (f) => import(pathToFileURL(path.join(SRC, f)).href);
const dosPares = (pares) => pares.flatMap(([a, b]) => [a, b]);

const COMPETICOES = {
  brasileirao: {
    helper: ["escudosCopaBrasil.js", "escudoCopaPorNome"],
    times: async () => (await imp("brasileiraoSerieA2026.js")).TIMES_BRA,
  },
  libertadores: {
    helper: ["escudos.js", "escudosPorNome"], // objeto, não função
    // grupos ficam dentro da página (que importa React): lê por regex
    times: async () => {
      const src = readFileSync(path.join(SRC, "pages/CopaLibertadoresSimulator.js"), "utf8");
      const bloco = src.match(/const grupos = \{([\s\S]*?)\n\};/)[1];
      return [...bloco.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    },
  },
  "sul-americana": {
    helper: ["escudosSulAmericana.js", "escudoSulaPorNome"],
    times: async () => dosPares((await imp("sulaChaveamento.js")).CONFRONTOS_OITAVAS_SULA),
  },
  "copa-do-brasil": {
    helper: ["escudosCopaBrasil.js", "escudoCopaPorNome"],
    times: async () => dosPares((await imp("copaBrasilChaveamento.js")).CONFRONTOS_OITAVAS_COPA),
  },
  clausura: {
    helper: ["escudosClausura.js", "escudoClausuraPorNome"],
    times: async () => dosPares((await imp("clausuraChaveamento.js")).CONFRONTOS_OITAVAS_CLAUSURA),
  },
  champions: {
    helper: ["escudosChampionsLeague.js", "escudoUCLPorNome"],
    times: async () => (await imp("uclLiga2627.js")).TIMES_UCL_LIGA,
  },
  mundial: {
    helper: ["escudosWorldCup2026.js", "escudoWC2026PorNome"],
    times: async () => Object.values((await imp("wc2026Grupos.js")).gruposWC2026).flat(),
  },
};

const nome = process.argv[2];
const comp = COMPETICOES[nome];
if (!comp) {
  console.error(`Competição desconhecida: ${nome}\nOpções: ${Object.keys(COMPETICOES).join(", ")}`);
  process.exit(1);
}

const [arquivo, exportado] = comp.helper;
const mod = await imp(arquivo);
const h = mod[exportado];
const buscar = typeof h === "function" ? h : (n) => h[n] || null;

const times = [...new Set((await comp.times()).map((t) => (typeof t === "string" ? t : t.nome)))];
const faltando = [];
for (const t of times) {
  const src = buscar(t);
  if (src) console.log(`ok       ${t}  →  ${path.relative(process.cwd(), src)}`);
  else faltando.push(t);
}
for (const t of faltando) console.log(`FALTANDO ${t}`);
console.log(`\n${times.length} clubes, ${faltando.length} sem escudo (helper: src/${arquivo} → ${exportado})`);
