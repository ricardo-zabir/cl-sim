/**
 * Placares oficiais do mata-mata do Torneo Clausura 2026.
 * Mata-mata completo: oitavas (20–25/11), quartas (28–29/11), semis (06/12)
 * e final (12/12, La Plata) — River campeão.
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

  // Quartas
  "cla-qf-0": { a: 0, b: 1 }, // Instituto 0 x 1 River
  "cla-qf-1": { a: 1, b: 1 }, // Vélez 1 x 1 Independiente (prorrogação)
  "cla-qf-1-pen": { a: 1, b: 3 }, // Vélez 1 x 3 Independiente nos pênaltis
  "cla-qf-2": { a: 2, b: 2 }, // Rosario Central 2 x 2 Barracas Central (prorrogação)
  "cla-qf-2-pen": { a: 3, b: 2 }, // Rosario Central 3 x 2 Barracas Central nos pênaltis
  "cla-qf-3": { a: 1, b: 0 }, // Boca Juniors 1 x 0 Gimnasia (prorrogação; 0 x 0 no tempo normal)

  // Semis
  "cla-sf-0": { a: 6, b: 1 }, // River 6 x 1 Independiente
  "cla-sf-1": { a: 2, b: 0 }, // Rosario Central 2 x 0 Boca Juniors

  // Final (12/12, La Plata — campo neutro)
  "cla-f-0": { a: 0, b: 0 }, // River 0 x 0 Rosario Central (prorrogação)
  "cla-f-0-pen": { a: 4, b: 2 }, // River 4 x 2 Rosario Central nos pênaltis
};

export function placarClausuraEhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_CLAUSURA, id);
}
