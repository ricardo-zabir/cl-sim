// Escudos por convenção: public/escudos/{id}.webp (WebP 128×128, fundo transparente).
//
// Uso (da raiz do repo):
//   npm run escudos -- --check              lista ids do registro sem escudo e arquivos sem id
//   npm run escudos -- --check --strict     idem, mas sai com código 1 se houver pendência
//   npm run escudos -- <arquivo> <id>       converte uma imagem (PNG/WebP/JPG) para public/escudos/<id>.webp
//   npm run escudos -- <arquivo> <id> --sobrescrever
//
// A conversão usa `sips` (macOS) para redimensionar (lado maior = 128) e completar
// o quadrado com transparência, e `cwebp` (libwebp: `brew install webp`) para gerar o WebP.
// O `--check` só precisa do Node.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const RAIZ = process.cwd();
const PASTA = path.join(RAIZ, "public", "escudos");
const LADO = 128;

const { TIMES, getTime, ID_VALIDO } = await import(
  pathToFileURL(path.join(RAIZ, "src", "data", "times", "index.js")).href
);

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const posicionais = args.filter((a) => !a.startsWith("--"));

function check() {
  const arquivos = existsSync(PASTA) ? readdirSync(PASTA).filter((f) => !f.startsWith(".")) : [];
  const ids = new Set(TIMES.map((t) => t.id));
  const faltando = TIMES.filter((t) => !arquivos.includes(`${t.id}.webp`));
  const orfaos = arquivos.filter((f) => !f.endsWith(".webp") || !ids.has(f.replace(/\.webp$/, "")));

  console.log(`Registro: ${TIMES.length} times · public/escudos: ${arquivos.length} arquivos`);
  if (faltando.length) {
    console.log(`\nSem escudo (${faltando.length}) — mostram placeholder:`);
    for (const t of faltando) console.log(`  ${t.id}  (${t.curto}, ${t.pais})`);
  } else {
    console.log("Sem escudo: nenhum");
  }
  if (orfaos.length) {
    console.log(`\nArquivos sem id no registro (${orfaos.length}):`);
    for (const f of orfaos) console.log(`  ${f}`);
  } else {
    console.log("Arquivos sem id: nenhum");
  }
  if (flags.has("--strict") && (faltando.length || orfaos.length)) process.exit(1);
}

function temComando(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function converter(arquivo, id) {
  if (!ID_VALIDO.test(id)) sair(`id inválido "${id}" (use slug minúsculo com hífens)`);
  if (!getTime(id)) sair(`id "${id}" não está no registro (src/data/times/). Cadastre o time antes.`);
  if (!existsSync(arquivo)) sair(`arquivo não encontrado: ${arquivo}`);
  const destino = path.join(PASTA, `${id}.webp`);
  if (existsSync(destino) && !flags.has("--sobrescrever")) {
    sair(`${path.relative(RAIZ, destino)} já existe (use --sobrescrever para trocar)`);
  }
  for (const cmd of ["sips", "cwebp"]) {
    if (!temComando(cmd)) {
      sair(`"${cmd}" não encontrado. sips vem com o macOS; cwebp: brew install webp`);
    }
  }
  const tmp = mkdtempSync(path.join(tmpdir(), "escudo-"));
  try {
    const png = path.join(tmp, "escudo.png");
    execFileSync("sips", ["-s", "format", "png", "-Z", String(LADO), arquivo, "--out", png], { stdio: "ignore" });
    execFileSync("sips", ["-p", String(LADO), String(LADO), png, "--out", png], { stdio: "ignore" });
    execFileSync("cwebp", ["-quiet", "-q", "90", "-alpha_q", "100", "-m", "6", png, "-o", destino]);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  console.log(`ok: ${path.relative(RAIZ, destino)} (${LADO}×${LADO})`);
}

function sair(msg) {
  console.error(`erro: ${msg}`);
  process.exit(1);
}

if (flags.has("--check")) check();
else if (posicionais.length === 2) converter(path.resolve(posicionais[0]), posicionais[1]);
else {
  console.log("Uso: npm run escudos -- --check [--strict] | <arquivo> <id> [--sobrescrever]");
  process.exit(1);
}
