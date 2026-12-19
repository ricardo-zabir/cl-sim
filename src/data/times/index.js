/**
 * Registro único de times (clubes e seleções).
 *
 * O `id` é estável e independe do nome exibido: é ele que identifica o escudo
 * (`public/escudos/{id}.webp`) e, a partir da Etapa 4 da #17, os jogos e chaves.
 *
 * Regra de id: slug minúsculo com hífens, sem acento. Homônimos levam sufixo de
 * cidade ou país em todos os casos (`independiente-avellaneda`, `nacional-uru`,
 * `river-plate-arg`, `universidad-catolica-chi`). `barcelona` = FC Barcelona;
 * `barcelona-sc` = equatoriano. Seleções usam o slug do nome em português.
 *
 * @typedef {Object} Time
 * @property {string} id      Slug estável, único entre clubes e seleções.
 * @property {string} nome    Nome completo de exibição.
 * @property {string} curto   Nome curto (o que aparece na tabela/chave).
 * @property {string} [abrev] Sigla de 3 letras, quando existir.
 * @property {string} pais    Código FIFA de 3 letras do país.
 * @property {"selecao"} [tipo] Presente só em seleções; ausente = clube.
 */
import ARGENTINA from "./argentina";
import BRASIL from "./brasil";
import CONMEBOL from "./conmebol";
import SELECOES from "./selecoes";
import UEFA from "./uefa";

/** @type {readonly Time[]} */
export const TIMES = [...BRASIL, ...ARGENTINA, ...CONMEBOL, ...UEFA, ...SELECOES];

export const ID_VALIDO = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** @type {Map<string, Time>} */
const POR_ID = new Map();
for (const t of TIMES) {
  if (POR_ID.has(t.id)) throw new Error(`Registro de times: id duplicado "${t.id}"`);
  POR_ID.set(t.id, t);
}

/**
 * @param {string | null | undefined} id
 * @returns {Time | null}
 */
export function getTime(id) {
  return (id && POR_ID.get(id)) || null;
}
