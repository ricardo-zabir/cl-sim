/**
 * Placares oficiais oitavas/quartas/semis/final Sul-Americana 2026.
 * Chaves: `${tieId}-ida` / `-volta` (casa/fora = mandante/visitante) e `-pen` ({ a, b } = sideA/sideB).
 * Final (21/11, Barranquilla): Boca Juniors 2 x 0 Atlético-MG — Boca campeão.
 * Final é jogo único: `sula-f-0` → { a, b } = sideA (Boca) / sideB (Atlético-MG).
 */
export const PLACARES_OFICIAIS_SULA = {
  // Oitavas
  "sula-r16-0-ida": { casa: 3, fora: 1 },
  "sula-r16-0-volta": { casa: 0, fora: 4 },
  "sula-r16-1-ida": { casa: 1, fora: 1 },
  "sula-r16-1-volta": { casa: 3, fora: 1 },
  "sula-r16-2-ida": { casa: 0, fora: 0 },
  "sula-r16-2-volta": { casa: 1, fora: 4 },
  "sula-r16-3-ida": { casa: 0, fora: 0 },
  "sula-r16-3-volta": { casa: 1, fora: 1 },
  "sula-r16-3-pen": { a: 8, b: 7 },
  "sula-r16-4-ida": { casa: 0, fora: 1 },
  "sula-r16-4-volta": { casa: 2, fora: 2 },
  "sula-r16-5-ida": { casa: 2, fora: 1 },
  "sula-r16-5-volta": { casa: 0, fora: 0 },
  "sula-r16-6-ida": { casa: 0, fora: 1 },
  "sula-r16-6-volta": { casa: 2, fora: 1 },
  "sula-r16-7-ida": { casa: 6, fora: 1 },
  "sula-r16-7-volta": { casa: 1, fora: 0 },

  // Quartas
  "sula-qf-0-ida": { casa: 1, fora: 0 },
  "sula-qf-0-volta": { casa: 1, fora: 1 },
  "sula-qf-1-ida": { casa: 0, fora: 0 },
  "sula-qf-1-volta": { casa: 2, fora: 0 },
  "sula-qf-2-ida": { casa: 2, fora: 0 },
  "sula-qf-2-volta": { casa: 4, fora: 2 },
  "sula-qf-2-pen": { a: 1, b: 3 },
  "sula-qf-3-ida": { casa: 2, fora: 0 },
  "sula-qf-3-volta": { casa: 3, fora: 0 },

  // Semis
  "sula-sf-0-ida": { casa: 0, fora: 1 }, // Boca Juniors 0 x 1 Vasco
  "sula-sf-0-volta": { casa: 1, fora: 3 }, // Vasco 1 x 3 Boca Juniors
  "sula-sf-1-ida": { casa: 3, fora: 0 }, // Atlético-MG 3 x 0 Torque
  "sula-sf-1-volta": { casa: 2, fora: 0 }, // Torque 2 x 0 Atlético-MG

  // Final
  "sula-f-0": { a: 2, b: 0 }, // Boca Juniors 2 x 0 Atlético-MG
};

export function placarSulaEhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_SULA, id);
}
