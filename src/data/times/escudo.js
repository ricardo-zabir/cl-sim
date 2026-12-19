/**
 * Escudos por convenção: `public/escudos/{id}.webp` (WebP 128×128, fundo transparente).
 * Adicionar escudo = soltar o arquivo (veja `npm run escudos`), sem import.
 * Não há manifesto em runtime: arquivo ausente deve cair no placeholder via `onError`.
 */

/**
 * URL do escudo de um time do registro.
 * @param {string | null | undefined} id
 * @returns {string | null} `null` quando não há id (ex.: vaga "A definir").
 */
export function escudoSrc(id) {
  if (!id) return null;
  return `${process.env.PUBLIC_URL || ""}/escudos/${id}.webp`;
}
