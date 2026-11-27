/**
 * Placares oficiais do mata-mata do Torneo Clausura 2026.
 * Oitavas completas (20–25/11). Quartas (28–29/11) ainda não jogadas — editáveis.
 *
 * Chaves: `cla-r16-N` / `cla-qf-N` / `cla-sf-N` / `cla-f-0` → { a, b }
 * Pênaltis: `${id}-pen` → { a, b }
 * Placar inclui prorrogação (t.s.) quando houve.
 */
export const PLACARES_OFICIAIS_CLAUSURA = {
  // Oitavas
  "cla-r16-0": { a: 2, b: 1 }, // Instituto 2 x 1 Huracán
  "cla-r16-1": { a: 3, b: 1 }, // River 3 x 1 Lanús
  "cla-r16-2": { a: 1, b: 2 }, // Argentinos Juniors 1 x 2 Independiente
  "cla-r16-3": { a: 2, b: 2 }, // Vélez 2 x 2 Belgrano (prorrogação)
  "cla-r16-3-pen": { a: 3, b: 1 }, // Vélez 3 x 1 Belgrano nos pênaltis
  "cla-r16-4": { a: 3, b: 1 }, // Rosario Central 3 x 1 Gimnasia Mendoza
  "cla-r16-5": { a: 0, b: 1 }, // Defensa y Justicia 0 x 1 Barracas Central
  "cla-r16-6": { a: 2, b: 0 }, // Boca Juniors 2 x 0 Independiente Rivadavia
  "cla-r16-7": { a: 4, b: 2 }, // Gimnasia 4 x 2 Newell's (prorrogação; 2 x 2 no tempo normal)
};

export function placarClausuraEhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_CLAUSURA, id);
}
