/**
 * Paulistão 2027 (Campeonato Paulista — Série A1). 16 clubes.
 *
 * Fonte: Regulamento Específico da Competição (REC) Série A1 2027 da FPF
 * (https://futebolpaulista.com.br/Repositorio/Noticia/33619/9551_0.pdf) e
 * Tabela Básica da 1ª fase (https://futebolpaulista.com.br/Repositorio/Noticia/33618/33618_0.pdf).
 *
 * Fórmula (REC arts. 5º, 9º–16):
 * - Primeira fase: turno único contra 8 adversários sorteados por potes (os 3 do
 *   próprio pote + 5 de outros potes), em CLASSIFICAÇÃO GERAL ÚNICA (8 rodadas,
 *   64 jogos). 1º–8º → quartas; 15º–16º rebaixados à A2 2028.
 * - Quartas: jogo único, 1º×8º, 2º×7º, 3º×6º, 4º×5º; mando do melhor colocado
 *   (art. 11). Empate → pênaltis (art. 16 §1º).
 * - Semifinal: jogo único, 1ª×4ª e 2ª×3ª campanha (somatória das fases
 *   anteriores); mando da melhor campanha (arts. 12–13). Empate → pênaltis.
 * - Final: o REC (art. 14) admite jogo único ou ida e volta. Modelada SEMPRE em
 *   ida e volta (decisão do mantenedor): melhor campanha acumulada faz o 2º jogo
 *   em casa (art. 15 §2º); agregado + pênaltis, sem gol fora → `vencedorConfrontoDuplo`.
 * - Desempate (art. 16): pts → vitórias → SG → GP → cartões → sorteio.
 *   Cartões e sorteio não são modeláveis: depois do GP, ordem alfabética.
 * - Campanha (art. 16 §4º): pontos acumulados em todas as fases, mesmos critérios.
 *   Suposição: jogo empatado e decidido nos pênaltis vale 1 ponto para cada lado.
 *
 * Ids estáveis:
 * - Primeira fase `pau-r{rodada}-{i}` → placar `{ casa, fora }`
 * - Quartas `pau-qf-{0..3}` e semis `pau-sf-{0,1}` → `{ a, b }` (a = mandante)
 *   + `${id}-pen` `{ a, b }`
 * - Final `pau-f-0` → `pau-f-0-ida` / `pau-f-0-volta` `{ casa, fora }`
 *   + `pau-f-0-pen` `{ a, b }` (sideA/sideB)
 */
import { vencedorConfrontoDuplo, vencedorFinal } from "./knockoutLogic";

/** Potes do sorteio (art. 5º §1º). Só definem os adversários; a tabela é única. */
export const POTES_PAU = {
  A: ["Palmeiras", "São Paulo", "Corinthians", "Santos"],
  B: ["Novorizontino", "Portuguesa", "Red Bull Bragantino", "Capivariano"],
  C: ["Guarani", "Botafogo-SP", "Mirassol", "Primavera"],
  D: ["São Bernardo", "Noroeste", "Juventus", "Ferroviária"],
};

export const TIMES_PAU = [...POTES_PAU.A, ...POTES_PAU.B, ...POTES_PAU.C, ...POTES_PAU.D];

/** Abreviações curtas para UI. */
export const ABREV_PAU = {
  Palmeiras: "PAL",
  "São Paulo": "SAO",
  Corinthians: "COR",
  Santos: "SAN",
  Novorizontino: "NOV",
  Portuguesa: "LUS",
  "Red Bull Bragantino": "RBB",
  Capivariano: "CAV",
  Guarani: "GUA",
  "Botafogo-SP": "BFC",
  Mirassol: "MIR",
  Primavera: "PRI",
  "São Bernardo": "SBE",
  Noroeste: "ECN",
  Juventus: "JUV",
  Ferroviária: "FER",
};

export function poteDoTimePau(nome) {
  for (const [pote, times] of Object.entries(POTES_PAU)) {
    if (times.includes(nome)) return pote;
  }
  return null;
}

export const TOTAL_RODADAS_PAU = 8;

/** Datas-base da Tabela Básica FPF (rodadas podem ser desmembradas). */
export const DATAS_RODADAS_PAU = {
  1: "10/01",
  2: "13/01",
  3: "17/01",
  4: "20/01",
  5: "24/01",
  6: "31/01",
  7: "06/02",
  8: "14/02",
};

/** [casa, fora] por rodada, na ordem da Tabela Básica FPF. */
const TABELA_BASICA = {
  1: [
    ["Juventus", "São Bernardo"],
    ["Capivariano", "Palmeiras"],
    ["Corinthians", "Novorizontino"],
    ["Primavera", "Botafogo-SP"],
    ["Ferroviária", "Portuguesa"],
    ["Red Bull Bragantino", "Noroeste"],
    ["Santos", "Guarani"],
    ["São Paulo", "Mirassol"],
  ],
  2: [
    ["Botafogo-SP", "Juventus"],
    ["Noroeste", "Corinthians"],
    ["Guarani", "Red Bull Bragantino"],
    ["Mirassol", "Ferroviária"],
    ["Novorizontino", "Capivariano"],
    ["Palmeiras", "Santos"],
    ["Portuguesa", "São Paulo"],
    ["São Bernardo", "Primavera"],
  ],
  3: [
    ["Botafogo-SP", "Guarani"],
    ["Capivariano", "São Bernardo"],
    ["Primavera", "Palmeiras"],
    ["Ferroviária", "Noroeste"],
    ["Novorizontino", "Red Bull Bragantino"],
    ["Portuguesa", "Mirassol"],
    ["Santos", "Juventus"],
    ["São Paulo", "Corinthians"],
  ],
  4: [
    ["Juventus", "Ferroviária"],
    ["Corinthians", "Capivariano"],
    ["Noroeste", "Primavera"],
    ["Guarani", "Palmeiras"],
    ["Mirassol", "Botafogo-SP"],
    ["Red Bull Bragantino", "Portuguesa"],
    ["Santos", "São Paulo"],
    ["São Bernardo", "Novorizontino"],
  ],
  5: [
    ["Botafogo-SP", "Novorizontino"],
    ["Capivariano", "Red Bull Bragantino"],
    ["Corinthians", "Santos"],
    ["Guarani", "Noroeste"],
    ["Mirassol", "Primavera"],
    ["Palmeiras", "Ferroviária"],
    ["Portuguesa", "Juventus"],
    ["São Bernardo", "São Paulo"],
  ],
  6: [
    ["Juventus", "Mirassol"],
    ["Noroeste", "São Bernardo"],
    ["Primavera", "Capivariano"],
    ["Ferroviária", "Guarani"],
    ["Novorizontino", "Portuguesa"],
    ["Palmeiras", "Corinthians"],
    ["Red Bull Bragantino", "Santos"],
    ["São Paulo", "Botafogo-SP"],
  ],
  7: [
    ["Juventus", "Novorizontino"],
    ["Capivariano", "Noroeste"],
    ["Corinthians", "Primavera"],
    ["Guarani", "Mirassol"],
    ["Red Bull Bragantino", "Ferroviária"],
    ["Santos", "Portuguesa"],
    ["São Bernardo", "Botafogo-SP"],
    ["São Paulo", "Palmeiras"],
  ],
  8: [
    ["Botafogo-SP", "Corinthians"],
    ["Noroeste", "Juventus"],
    ["Primavera", "Guarani"],
    ["Ferroviária", "São Bernardo"],
    ["Mirassol", "Santos"],
    ["Novorizontino", "São Paulo"],
    ["Palmeiras", "Red Bull Bragantino"],
    ["Portuguesa", "Capivariano"],
  ],
};

/** Primeira fase — 64 jogos `{ id, rodada, casa, fora }`. */
export const JOGOS_PAU = Object.entries(TABELA_BASICA).flatMap(([r, jogos]) =>
  jogos.map(([casa, fora], i) => ({ id: `pau-r${r}-${i}`, rodada: Number(r), casa, fora }))
);

/**
 * Placares oficiais (partidas finalizadas), todas as fases, nos formatos do
 * cabeçalho. Vazio: 1ª rodada em 10/01/2027.
 */
export const PLACARES_OFICIAIS_PAU = {};

export function placarPauEhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_PAU, id);
}

export function jogosDaRodadaPau(rodada) {
  return JOGOS_PAU.filter((j) => j.rodada === rodada);
}

/** Próxima rodada da primeira fase com jogo sem placar (ou a última). */
export function rodadaPadraoPau(placares) {
  for (let r = 1; r <= TOTAL_RODADAS_PAU; r++) {
    if (jogosDaRodadaPau(r).some((j) => !placarCompleto(placares[j.id]))) return r;
  }
  return TOTAL_RODADAS_PAU;
}

// ——— Tabela ———

function placarCompleto(p) {
  return !!p && p.casa != null && p.fora != null;
}

function linhaVazia(nome) {
  return { nome, pote: poteDoTimePau(nome), pts: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0 };
}

function aplicarResultado(linha, gp, gc) {
  linha.j += 1;
  linha.gp += gp;
  linha.gc += gc;
  linha.sg = linha.gp - linha.gc;
  if (gp > gc) {
    linha.v += 1;
    linha.pts += 3;
  } else if (gp < gc) {
    linha.d += 1;
  } else {
    linha.e += 1;
    linha.pts += 1;
  }
}

/** Art. 16: pts → vitórias → SG → GP → (cartões/sorteio → nome). */
export function compararCampanhaPau(a, b) {
  if (b.pts !== a.pts) return b.pts - a.pts;
  if (b.v !== a.v) return b.v - a.v;
  if (b.sg !== a.sg) return b.sg - a.sg;
  if (b.gp !== a.gp) return b.gp - a.gp;
  return a.nome.localeCompare(b.nome, "pt");
}

function mapaPrimeiraFase(placares) {
  const mapa = Object.fromEntries(TIMES_PAU.map((n) => [n, linhaVazia(n)]));
  for (const jogo of JOGOS_PAU) {
    const p = placares[jogo.id];
    if (!placarCompleto(p)) continue;
    aplicarResultado(mapa[jogo.casa], p.casa, p.fora);
    aplicarResultado(mapa[jogo.fora], p.fora, p.casa);
  }
  return mapa;
}

/**
 * Classificação geral da primeira fase.
 * @returns {Linha[]} Linha = { nome, pote, pos, pts, j, v, e, d, gp, gc, sg }
 */
export function calcularTabelaPau(placares) {
  const mapa = mapaPrimeiraFase(placares);
  return Object.values(mapa)
    .sort(compararCampanhaPau)
    .map((l, i) => ({ ...l, pos: i + 1 }));
}

/** Zona da posição: 1–8 quartas, 15–16 rebaixamento, demais null. */
export function zonaClassificacaoPau(pos) {
  if (pos <= 8) return "quartas";
  if (pos >= 15) return "rebaixamento";
  return null;
}

export function primeiraFaseConcluidaPau(placares) {
  return JOGOS_PAU.every((j) => placarCompleto(placares[j.id]));
}

// ——— Mata-mata ———

function timeKo(linha) {
  return { nome: linha.nome, pos: linha.pos };
}

function vaga(id, tipo, rotulo, pendingTie = false) {
  return { id, tipo, rotulo, sideA: null, sideB: null, ida: null, volta: null, pendingTie };
}

/** Jogo único: sideA = mandante. */
function confrontoUnico(id, rotulo, casa, fora) {
  return { id, tipo: "unica", rotulo, sideA: casa, sideB: fora };
}

/** Ida e volta: sideA = melhor campanha, faz o 2º jogo em casa. */
function confrontoDuplo(id, rotulo, melhor, pior) {
  return {
    id,
    tipo: "duas",
    rotulo,
    sideA: melhor,
    sideB: pior,
    ida: { mandante: pior, visitante: melhor },
    volta: { mandante: melhor, visitante: pior },
  };
}

function decidido(v) {
  return !!v && v !== "tie";
}

function vencedorTie(tie, placares) {
  if (!tie.sideA || !tie.sideB) return null;
  return tie.tipo === "unica" ? vencedorFinal(tie, placares) : vencedorConfrontoDuplo(tie, placares);
}

function perdedorTie(tie, venc) {
  if (!decidido(venc)) return null;
  return venc.nome === tie.sideA.nome ? tie.sideB : tie.sideA;
}

/** Soma à campanha os jogos (preenchidos) de um confronto. */
function somarConfronto(mapa, tie, placares) {
  if (!tie.sideA || !tie.sideB) return;
  if (tie.tipo === "unica") {
    const p = placares[tie.id];
    if (!p || p.a == null || p.b == null) return;
    aplicarResultado(mapa[tie.sideA.nome], p.a, p.b);
    aplicarResultado(mapa[tie.sideB.nome], p.b, p.a);
    return;
  }
  for (const [suf, jogo] of [["ida", tie.ida], ["volta", tie.volta]]) {
    const p = placares[`${tie.id}-${suf}`];
    if (!placarCompleto(p)) continue;
    aplicarResultado(mapa[jogo.mandante.nome], p.casa, p.fora);
    aplicarResultado(mapa[jogo.visitante.nome], p.fora, p.casa);
  }
}

function campanhas(placares, ties) {
  const mapa = mapaPrimeiraFase(placares);
  for (const t of ties) somarConfronto(mapa, t, placares);
  return mapa;
}

/** Ordena times (TimeKO) pela campanha acumulada. */
function rankear(times, mapa) {
  return [...times].sort((x, y) => compararCampanhaPau(mapa[x.nome], mapa[y.nome]));
}

/**
 * Chave completa (quartas, semis, final), derivada dos placares.
 * Fases sem confronto definido vêm como vaga (`sideA/sideB: null`;
 * `pendingTie: true` se a fase anterior empatou nos pênaltis).
 */
export function montarChavePau(placares) {
  const tabela = calcularTabelaPau(placares);
  const primeiraFaseConcluida = primeiraFaseConcluidaPau(placares);

  const rotQf = ["1º x 8º", "2º x 7º", "3º x 6º", "4º x 5º"];
  const qf = primeiraFaseConcluida
    ? rotQf.map((r, i) =>
        confrontoUnico(`pau-qf-${i}`, r, timeKo(tabela[i]), timeKo(tabela[7 - i]))
      )
    : rotQf.map((r, i) => vaga(`pau-qf-${i}`, "unica", r));

  const wQf = qf.map((t) => vencedorTie(t, placares));
  const qfOk = wQf.every(decidido);
  const campSf = campanhas(placares, qf);

  const rotSf = ["1ª x 4ª campanha", "2ª x 3ª campanha"];
  let sf;
  if (qfOk) {
    const r = rankear(wQf, campSf);
    sf = [
      confrontoUnico("pau-sf-0", rotSf[0], r[0], r[3]),
      confrontoUnico("pau-sf-1", rotSf[1], r[1], r[2]),
    ];
  } else {
    sf = rotSf.map((r, i) => vaga(`pau-sf-${i}`, "unica", r, wQf.some((w) => w === "tie")));
  }

  const wSf = sf.map((t) => vencedorTie(t, placares));
  const sfOk = wSf.every(decidido);
  const campF = campanhas(placares, [...qf, ...sf]);
  const rotF = "Vencedor SF1 x Vencedor SF2";
  let f;
  if (sfOk) {
    const [melhor, pior] = rankear(wSf, campF);
    f = confrontoDuplo("pau-f-0", rotF, melhor, pior);
  } else {
    f = vaga("pau-f-0", "duas", rotF, wSf.some((w) => w === "tie"));
  }

  const wF = vencedorTie(f, placares);

  return {
    tabela,
    primeiraFaseConcluida,
    qf,
    sf,
    f,
    vencedores: { qf: wQf, sf: wSf, f: wF },
    campeao: decidido(wF) ? wF : null,
    vice: decidido(wF) ? perdedorTie(f, wF) : null,
    /** 15º e 16º, só com a primeira fase concluída. */
    rebaixados: primeiraFaseConcluida ? tabela.slice(14).map(timeKo) : [],
    /** Campanhas acumuladas usadas nos mandos (útil para tooltip). */
    campanhas: { sf: campSf, f: campF },
  };
}
