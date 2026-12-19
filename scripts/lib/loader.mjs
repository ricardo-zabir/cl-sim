// Loader do Node para importar os módulos de src/ fora do CRA:
// - resolve imports relativos sem extensão (./escudos → ./escudos.js)
// - trata .js de src/ como ESM
// - imagens viram `export default "<caminho>"`
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const IMG = /\.(png|jpe?g|webp|svg|gif)$/i;

export async function resolve(specifier, context, next) {
  if (specifier.startsWith(".") && context.parentURL && !/\.[a-z]+$/i.test(specifier)) {
    const base = new URL(specifier, context.parentURL);
    const comJs = fileURLToPath(base) + ".js";
    if (existsSync(comJs)) return { url: pathToFileURL(comJs).href, shortCircuit: true };
  }
  return next(specifier, context);
}

export async function load(url, context, next) {
  if (IMG.test(url)) {
    return {
      format: "module",
      source: `export default ${JSON.stringify(fileURLToPath(url))};`,
      shortCircuit: true,
    };
  }
  if (url.includes("/src/") && url.endsWith(".js")) {
    return { ...(await next(url, { ...context, format: "module" })), format: "module" };
  }
  return next(url, context);
}
