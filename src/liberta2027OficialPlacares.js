/**
 * Placares oficiais Libertadores 2027. Nenhum jogo disputado ainda (19/12/2026).
 * Primeiro jogo: Fase 1, ida, semana de 03/02/2027.
 *
 * Formatos (ver `src/liberta2027.js`):
 * - Preliminares: `lib27-f{1|2|3}-N-ida` / `-volta` → { casa, fora } (mandante/visitante do jogo;
 *   a volta é na casa do mais bem ranqueado) e `lib27-f{fase}-N-pen` → { a, b } (sideA/sideB = ordem da chave).
 * - Grupos: `lib27-{grupo}-{0..11}` → { casa, fora } (ordem de `gerarJogos`; só depois do sorteio oficial de 17/03).
 * - Mata-mata: `r16-N` / `qf-N` / `sf-N` com `-ida` / `-volta` / `-pen`; final `f-0` → { a, b }.
 */
export const PLACARES_OFICIAIS_LIB27_PRELIM = {};

export const PLACARES_OFICIAIS_LIB27_GRUPOS = {};

export const PLACARES_OFICIAIS_LIB27_KO = {};

const tem = (mapa, id) => Object.prototype.hasOwnProperty.call(mapa, id);

export function placarLib27PrelimEhOficial(id) {
  return tem(PLACARES_OFICIAIS_LIB27_PRELIM, id);
}

export function placarLib27GrupoEhOficial(id) {
  return tem(PLACARES_OFICIAIS_LIB27_GRUPOS, id);
}

export function placarLib27KoEhOficial(id) {
  return tem(PLACARES_OFICIAIS_LIB27_KO, id);
}
