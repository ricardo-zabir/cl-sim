/**
 * Gauchão 2027 (Campeonato Gaúcho — Série A1). 12 clubes.
 *
 * Fonte: Regulamento Específico da Competição (REC) 2027, aprovado no Conselho
 * Técnico de 11/11/2026, e Tabela Básica da FGF (09/12/2026).
 *
 * Fórmula (REC arts. 8–17):
 * - Classificatória: grupos A e B com 6 clubes; cada um enfrenta os 6 do OUTRO
 *   grupo em turno único (6 rodadas, 36 jogos). Classificação por grupo.
 *   1º–4º → quartas; 5º–6º → Quadrangular 9º ao 12º.
 * - Quartas: jogo único dentro do grupo (1º×4º, 2º×3º), mando do 1º/2º;
 *   empate → pênaltis (art. 19).
 * - Semifinal: ida e volta, 1ª×4ª e 2ª×3ª campanha (Classificatória + quartas);
 *   2º jogo na casa da melhor campanha.
 * - Final: ida e volta; 2º jogo na casa da melhor campanha (Classif. + quartas + semi).
 * - Mata-mata (art. 19): pontos na fase → saldo → pênaltis (sem gol fora,
 *   sem prorrogação) = agregado + pênaltis → `vencedorConfrontoDuplo`.
 * - Troféu Farroupilha: eliminados das quartas, semis (1ª×4ª, 2ª×3ª campanha
 *   Classif. + quartas) e final em ida e volta; campeão = 5ª vaga na Copa do Brasil.
 * - Quadrangular 9º–12º: 5º e 6º de cada grupo, turno e returno (calendário fixo
 *   do art. 16), pontos zerados; os 2 últimos caem para a A2 2028.
 * - Desempate (art. 18): pts → vitórias → SG → GP → cartões → sorteio.
 *   Cartões e sorteio não são modeláveis: depois do GP, ordem alfabética.
 *
 * Suposição (REC não detalha): quartas empatadas e decididas nos pênaltis valem
 * 1 ponto para cada lado na campanha.
 *
 * Ids estáveis:
 * - Classificatória `gau-r{rodada}-{i}` → placar `{ casa, fora }`
 * - Quartas `gau-qf-{0..3}` → `{ a, b }` (a = mandante) + `gau-qf-N-pen` `{ a, b }`
 * - Semis `gau-sf-{0,1}`, final `gau-f-0`, Farroupilha `gau-tf-sf-{0,1}` / `gau-tf-f-0`
 *   → `${id}-ida` / `${id}-volta` `{ casa, fora }` + `${id}-pen` `{ a, b }` (sideA/sideB)
 * - Quadrangular `gau-q-r{rodada}-{0,1}` → `{ casa, fora }`
 */
import { vencedorConfrontoDuplo, vencedorFinal } from "./knockoutLogic";

export const GRUPOS_GAU = {
  A: ["Grêmio", "Caxias", "Guarany", "Passo Fundo", "Monsoon", "São José"],
  B: ["Internacional", "Juventude", "Brasil-Pel", "Ypiranga", "Novo Hamburgo", "São Luiz"],
};

export const TIMES_GAU = [...GRUPOS_GAU.A, ...GRUPOS_GAU.B];

/** Abreviações curtas para UI. */
export const ABREV_GAU = {
  Grêmio: "GRE",
  Caxias: "CAX",
  Guarany: "GUA",
  "Passo Fundo": "PFU",
  Monsoon: "MON",
  "São José": "SJO",
  Internacional: "INT",
  Juventude: "JUV",
  "Brasil-Pel": "BRA",
  Ypiranga: "YPI",
  "Novo Hamburgo": "NOH",
  "São Luiz": "SLU",
};

/** Clubes "do Interior" para o título de Campeão do Interior (art. 12: inclui São José e Monsoon). */
export const INTERIOR_GAU = TIMES_GAU.filter((n) => n !== "Grêmio" && n !== "Internacional");

export function grupoDoTimeGau(nome) {
  if (GRUPOS_GAU.A.includes(nome)) return "A";
  if (GRUPOS_GAU.B.includes(nome)) return "B";
  return null;
}

export const TOTAL_RODADAS_GAU = 6;

/** Datas-base da Tabela Básica FGF (horários ainda não definidos). */
export const DATAS_RODADAS_GAU = {
  1: "09 ou 10/01",
  2: "13 ou 14/01",
  3: "16 ou 17/01",
  4: "20 ou 21/01",
  5: "23 ou 24/01",
  6: "31/01",
};

/** Classificatória — Tabela Básica FGF (jogos nº 1–36, na ordem oficial). */
export const JOGOS_GAU = [
  // ——— Rodada 1 ———
  { id: "gau-r1-0", rodada: 1, casa: "São José", fora: "Internacional", estadio: "Francisco Novelletto", cidade: "Porto Alegre" },
  { id: "gau-r1-1", rodada: 1, casa: "Grêmio", fora: "Ypiranga", estadio: "Arena do Grêmio", cidade: "Porto Alegre" },
  { id: "gau-r1-2", rodada: 1, casa: "Passo Fundo", fora: "Novo Hamburgo", estadio: "Vermelhão da Serra", cidade: "Passo Fundo" },
  { id: "gau-r1-3", rodada: 1, casa: "Monsoon", fora: "Brasil-Pel", estadio: "Montanha dos Vinhedos", cidade: "Bento Gonçalves" },
  { id: "gau-r1-4", rodada: 1, casa: "Guarany", fora: "Juventude", estadio: "Estrela D'Alva", cidade: "Bagé" },
  { id: "gau-r1-5", rodada: 1, casa: "Caxias", fora: "São Luiz", estadio: "Centenário", cidade: "Caxias do Sul" },
  // ——— Rodada 2 ———
  { id: "gau-r2-0", rodada: 2, casa: "Brasil-Pel", fora: "Caxias", estadio: "Bento Freitas", cidade: "Pelotas" },
  { id: "gau-r2-1", rodada: 2, casa: "São Luiz", fora: "Passo Fundo", estadio: "19 de Outubro", cidade: "Ijuí" },
  { id: "gau-r2-2", rodada: 2, casa: "Internacional", fora: "Monsoon", estadio: "Beira-Rio", cidade: "Porto Alegre" },
  { id: "gau-r2-3", rodada: 2, casa: "Novo Hamburgo", fora: "Grêmio", estadio: "Estádio do Vale", cidade: "Novo Hamburgo" },
  { id: "gau-r2-4", rodada: 2, casa: "Juventude", fora: "São José", estadio: "Alfredo Jaconi", cidade: "Caxias do Sul" },
  { id: "gau-r2-5", rodada: 2, casa: "Ypiranga", fora: "Guarany", estadio: "Colosso da Lagoa", cidade: "Erechim" },
  // ——— Rodada 3 ———
  { id: "gau-r3-0", rodada: 3, casa: "Internacional", fora: "Guarany", estadio: "Beira-Rio", cidade: "Porto Alegre" },
  { id: "gau-r3-1", rodada: 3, casa: "São Luiz", fora: "Grêmio", estadio: "19 de Outubro", cidade: "Ijuí" },
  { id: "gau-r3-2", rodada: 3, casa: "Ypiranga", fora: "Monsoon", estadio: "Colosso da Lagoa", cidade: "Erechim" },
  { id: "gau-r3-3", rodada: 3, casa: "Novo Hamburgo", fora: "Caxias", estadio: "Estádio do Vale", cidade: "Novo Hamburgo" },
  { id: "gau-r3-4", rodada: 3, casa: "Brasil-Pel", fora: "São José", estadio: "Bento Freitas", cidade: "Pelotas" },
  { id: "gau-r3-5", rodada: 3, casa: "Juventude", fora: "Passo Fundo", estadio: "Alfredo Jaconi", cidade: "Caxias do Sul" },
  // ——— Rodada 4 ———
  { id: "gau-r4-0", rodada: 4, casa: "Guarany", fora: "Brasil-Pel", estadio: "Estrela D'Alva", cidade: "Bagé" },
  { id: "gau-r4-1", rodada: 4, casa: "Grêmio", fora: "Internacional", estadio: "Arena do Grêmio", cidade: "Porto Alegre" },
  { id: "gau-r4-2", rodada: 4, casa: "Monsoon", fora: "Novo Hamburgo", estadio: "Montanha dos Vinhedos", cidade: "Bento Gonçalves" },
  { id: "gau-r4-3", rodada: 4, casa: "Caxias", fora: "Juventude", estadio: "Centenário", cidade: "Caxias do Sul" },
  { id: "gau-r4-4", rodada: 4, casa: "São José", fora: "São Luiz", estadio: "Francisco Novelletto", cidade: "Porto Alegre" },
  { id: "gau-r4-5", rodada: 4, casa: "Passo Fundo", fora: "Ypiranga", estadio: "Vermelhão da Serra", cidade: "Passo Fundo" },
  // ——— Rodada 5 ———
  { id: "gau-r5-0", rodada: 5, casa: "Grêmio", fora: "Brasil-Pel", estadio: "Arena do Grêmio", cidade: "Porto Alegre" },
  { id: "gau-r5-1", rodada: 5, casa: "Guarany", fora: "São Luiz", estadio: "Estrela D'Alva", cidade: "Bagé" },
  { id: "gau-r5-2", rodada: 5, casa: "Passo Fundo", fora: "Internacional", estadio: "Vermelhão da Serra", cidade: "Passo Fundo" },
  { id: "gau-r5-3", rodada: 5, casa: "Caxias", fora: "Ypiranga", estadio: "Centenário", cidade: "Caxias do Sul" },
  { id: "gau-r5-4", rodada: 5, casa: "Monsoon", fora: "Juventude", estadio: "Montanha dos Vinhedos", cidade: "Bento Gonçalves" },
  { id: "gau-r5-5", rodada: 5, casa: "São José", fora: "Novo Hamburgo", estadio: "Francisco Novelletto", cidade: "Porto Alegre" },
  // ——— Rodada 6 ———
  { id: "gau-r6-0", rodada: 6, casa: "São Luiz", fora: "Monsoon", estadio: "19 de Outubro", cidade: "Ijuí" },
  { id: "gau-r6-1", rodada: 6, casa: "Novo Hamburgo", fora: "Guarany", estadio: "Estádio do Vale", cidade: "Novo Hamburgo" },
  { id: "gau-r6-2", rodada: 6, casa: "Internacional", fora: "Caxias", estadio: "Beira-Rio", cidade: "Porto Alegre" },
  { id: "gau-r6-3", rodada: 6, casa: "Juventude", fora: "Grêmio", estadio: "Alfredo Jaconi", cidade: "Caxias do Sul" },
  { id: "gau-r6-4", rodada: 6, casa: "Brasil-Pel", fora: "Passo Fundo", estadio: "Bento Freitas", cidade: "Pelotas" },
  { id: "gau-r6-5", rodada: 6, casa: "Ypiranga", fora: "São José", estadio: "Colosso da Lagoa", cidade: "Erechim" },
];

/**
 * Placares oficiais (partidas finalizadas), todas as fases, nos formatos do
 * cabeçalho. Vazio: 1ª rodada em 09/01/2027.
 */
export const PLACARES_OFICIAIS_GAU = {};

export function placarGauEhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_GAU, id);
}

export function jogosDaRodadaGau(rodada) {
  return JOGOS_GAU.filter((j) => j.rodada === rodada);
}

/** Próxima rodada da Classificatória com jogo sem placar (ou a última). */
export function rodadaPadraoGau(placares) {
  for (let r = 1; r <= TOTAL_RODADAS_GAU; r++) {
    if (jogosDaRodadaGau(r).some((j) => !placarCompleto(placares[j.id]))) return r;
  }
  return TOTAL_RODADAS_GAU;
}

// ——— Tabela ———

function placarCompleto(p) {
  return !!p && p.casa != null && p.fora != null;
}

function linhaVazia(nome) {
  return { nome, grupo: grupoDoTimeGau(nome), pts: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0 };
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

/** Art. 18: pts → vitórias → SG → GP → (cartões/sorteio → nome). */
export function compararCampanhaGau(a, b) {
  if (b.pts !== a.pts) return b.pts - a.pts;
  if (b.v !== a.v) return b.v - a.v;
  if (b.sg !== a.sg) return b.sg - a.sg;
  if (b.gp !== a.gp) return b.gp - a.gp;
  return a.nome.localeCompare(b.nome, "pt");
}

function ordenar(linhas) {
  return [...linhas].sort(compararCampanhaGau).map((l, i) => ({ ...l, pos: i + 1 }));
}

function mapaClassificatoria(placares) {
  const mapa = Object.fromEntries(TIMES_GAU.map((n) => [n, linhaVazia(n)]));
  for (const jogo of JOGOS_GAU) {
    const p = placares[jogo.id];
    if (!placarCompleto(p)) continue;
    aplicarResultado(mapa[jogo.casa], p.casa, p.fora);
    aplicarResultado(mapa[jogo.fora], p.fora, p.casa);
  }
  return mapa;
}

/**
 * Classificação da Classificatória por grupo.
 * @returns {{ A: Linha[], B: Linha[] }} Linha = { nome, grupo, pos, pts, j, v, e, d, gp, gc, sg }
 */
export function calcularTabelaGau(placares) {
  const mapa = mapaClassificatoria(placares);
  return {
    A: ordenar(GRUPOS_GAU.A.map((n) => mapa[n])),
    B: ordenar(GRUPOS_GAU.B.map((n) => mapa[n])),
  };
}

/** Zona da posição no grupo: 1–4 quartas, 5–6 Quadrangular do rebaixamento. */
export function zonaClassificacaoGau(pos) {
  return pos <= 4 ? "quartas" : "quadrangular";
}

export function classificatoriaConcluidaGau(placares) {
  return JOGOS_GAU.every((j) => placarCompleto(placares[j.id]));
}

// ——— Mata-mata ———

function timeKo(linha) {
  return { nome: linha.nome, grupo: linha.grupo, pos: linha.pos };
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
  const mapa = mapaClassificatoria(placares);
  for (const t of ties) somarConfronto(mapa, t, placares);
  return mapa;
}

/** Ordena times (TimeKO) pela campanha dada; devolve [{ time, campanha }]. */
function rankear(times, mapa) {
  return times
    .map((t) => ({ time: t, campanha: mapa[t.nome] }))
    .sort((x, y) => compararCampanhaGau(x.campanha, y.campanha));
}

/** Semis com re-sorteio por campanha: 1ª×4ª (idx 0) e 2ª×3ª (idx 1). */
function semisPorCampanha(prefixo, rotulos, times, mapa) {
  const r = rankear(times, mapa).map((x) => x.time);
  return [
    confrontoDuplo(`${prefixo}-0`, rotulos[0], r[0], r[3]),
    confrontoDuplo(`${prefixo}-1`, rotulos[1], r[1], r[2]),
  ];
}

function finalPorCampanha(id, rotulo, wa, wb, mapa) {
  const [melhor, pior] = rankear([wa, wb], mapa).map((x) => x.time);
  return confrontoDuplo(id, rotulo, melhor, pior);
}

/**
 * Chave completa (quartas, semis, final, Troféu Farroupilha), derivada dos placares.
 * Fases sem confronto definido vêm como vaga (`sideA/sideB: null`;
 * `pendingTie: true` se a fase anterior empatou nos pênaltis).
 */
export function montarChaveGau(placares) {
  const tabela = calcularTabelaGau(placares);
  const classificatoriaConcluida = classificatoriaConcluidaGau(placares);

  const rotQf = ["1º A x 4º A", "2º A x 3º A", "1º B x 4º B", "2º B x 3º B"];
  let qf;
  if (classificatoriaConcluida) {
    const t = (g, pos) => timeKo(tabela[g][pos - 1]);
    qf = [
      confrontoUnico("gau-qf-0", rotQf[0], t("A", 1), t("A", 4)),
      confrontoUnico("gau-qf-1", rotQf[1], t("A", 2), t("A", 3)),
      confrontoUnico("gau-qf-2", rotQf[2], t("B", 1), t("B", 4)),
      confrontoUnico("gau-qf-3", rotQf[3], t("B", 2), t("B", 3)),
    ];
  } else {
    qf = rotQf.map((r, i) => vaga(`gau-qf-${i}`, "unica", r));
  }

  const wQf = qf.map((t) => vencedorTie(t, placares));
  const qfOk = wQf.every(decidido);
  const qfPend = wQf.some((w) => w === "tie");
  const campQf = campanhas(placares, qf);

  const rotSf = ["1ª x 4ª campanha", "2ª x 3ª campanha"];
  const sf = qfOk
    ? semisPorCampanha("gau-sf", rotSf, wQf, campQf)
    : rotSf.map((r, i) => vaga(`gau-sf-${i}`, "duas", r, qfPend));

  const perdQf = qf.map((t, i) => perdedorTie(t, wQf[i]));
  const tfSf = qfOk
    ? semisPorCampanha("gau-tf-sf", rotSf, perdQf, campQf)
    : rotSf.map((r, i) => vaga(`gau-tf-sf-${i}`, "duas", r, qfPend));

  const wSf = sf.map((t) => vencedorTie(t, placares));
  const sfOk = wSf.every(decidido);
  const campSf = campanhas(placares, [...qf, ...sf]);
  const rotF = "Vencedor SF1 x Vencedor SF2";
  const f = sfOk
    ? finalPorCampanha("gau-f-0", rotF, wSf[0], wSf[1], campSf)
    : vaga("gau-f-0", "duas", rotF, wSf.some((w) => w === "tie"));

  const wTfSf = tfSf.map((t) => vencedorTie(t, placares));
  const tfSfOk = wTfSf.every(decidido);
  const campTf = campanhas(placares, [...qf, ...tfSf]);
  const tfF = tfSfOk
    ? finalPorCampanha("gau-tf-f-0", rotF, wTfSf[0], wTfSf[1], campTf)
    : vaga("gau-tf-f-0", "duas", rotF, wTfSf.some((w) => w === "tie"));

  const wF = vencedorTie(f, placares);
  const wTfF = vencedorTie(tfF, placares);

  return {
    tabela,
    classificatoriaConcluida,
    qf,
    sf,
    f,
    tfSf,
    tfF,
    vencedores: { qf: wQf, sf: wSf, tfSf: wTfSf },
    campeao: decidido(wF) ? wF : null,
    vice: decidido(wF) ? perdedorTie(f, wF) : null,
    campeaoFarroupilha: decidido(wTfF) ? wTfF : null,
    viceFarroupilha: decidido(wTfF) ? perdedorTie(tfF, wTfF) : null,
    /** Campanhas usadas nos mandos/ordenações (útil para tooltip). */
    campanhas: { qf: campQf, sf: campSf, tf: campTf },
  };
}

// ——— Quadrangular 9º ao 12º ———

/** Rótulos dos slots do art. 16. */
export const SLOTS_QUADRANGULAR_GAU = {
  "5a": "1º melhor 5º",
  "5b": "2º melhor 5º",
  "6a": "1º melhor 6º",
  "6b": "2º melhor 6º",
};

/** Calendário fixo do art. 16 (turno e returno). */
export const JOGOS_QUADRANGULAR_GAU = [
  { id: "gau-q-r1-0", rodada: 1, casaSlot: "6b", foraSlot: "5a" },
  { id: "gau-q-r1-1", rodada: 1, casaSlot: "6a", foraSlot: "5b" },
  { id: "gau-q-r2-0", rodada: 2, casaSlot: "5a", foraSlot: "6a" },
  { id: "gau-q-r2-1", rodada: 2, casaSlot: "5b", foraSlot: "6b" },
  { id: "gau-q-r3-0", rodada: 3, casaSlot: "6b", foraSlot: "6a" },
  { id: "gau-q-r3-1", rodada: 3, casaSlot: "5b", foraSlot: "5a" },
  { id: "gau-q-r4-0", rodada: 4, casaSlot: "6a", foraSlot: "6b" },
  { id: "gau-q-r4-1", rodada: 4, casaSlot: "5a", foraSlot: "5b" },
  { id: "gau-q-r5-0", rodada: 5, casaSlot: "6b", foraSlot: "5b" },
  { id: "gau-q-r5-1", rodada: 5, casaSlot: "6a", foraSlot: "5a" },
  { id: "gau-q-r6-0", rodada: 6, casaSlot: "5b", foraSlot: "6a" },
  { id: "gau-q-r6-1", rodada: 6, casaSlot: "5a", foraSlot: "6b" },
];

export const TOTAL_RODADAS_QUADRANGULAR_GAU = 6;

/**
 * Quadrangular do rebaixamento. Times só definidos com a Classificatória concluída
 * (antes disso `slots` = null e `casa`/`fora` dos jogos = null).
 * @returns {{
 *   pronto: boolean,
 *   slots: null | Record<"5a"|"5b"|"6a"|"6b", string>,
 *   jogos: { id, rodada, casaSlot, foraSlot, casa: string|null, fora: string|null }[],
 *   tabela: Linha[],          // pts só do Quadrangular; zona via zonaQuadrangularGau(pos)
 *   concluido: boolean,
 *   rebaixados: string[]      // 3º e 4º, só quando concluído
 * }}
 */
export function calcularQuadrangularGau(placares) {
  const pronto = classificatoriaConcluidaGau(placares);
  let slots = null;
  if (pronto) {
    const tab = calcularTabelaGau(placares);
    const [q5a, q5b] = [tab.A[4], tab.B[4]].sort(compararCampanhaGau);
    const [q6a, q6b] = [tab.A[5], tab.B[5]].sort(compararCampanhaGau);
    slots = { "5a": q5a.nome, "5b": q5b.nome, "6a": q6a.nome, "6b": q6b.nome };
  }
  const jogos = JOGOS_QUADRANGULAR_GAU.map((j) => ({
    ...j,
    casa: slots ? slots[j.casaSlot] : null,
    fora: slots ? slots[j.foraSlot] : null,
  }));
  if (!slots) return { pronto, slots, jogos, tabela: [], concluido: false, rebaixados: [] };

  const mapa = Object.fromEntries(Object.values(slots).map((n) => [n, linhaVazia(n)]));
  for (const j of jogos) {
    const p = placares[j.id];
    if (!placarCompleto(p)) continue;
    aplicarResultado(mapa[j.casa], p.casa, p.fora);
    aplicarResultado(mapa[j.fora], p.fora, p.casa);
  }
  const tabela = ordenar(Object.values(mapa));
  const concluido = jogos.every((j) => placarCompleto(placares[j.id]));
  return {
    pronto,
    slots,
    jogos,
    tabela,
    concluido,
    rebaixados: concluido ? tabela.slice(2).map((l) => l.nome) : [],
  };
}

/** 1–2 permanecem; 3–4 rebaixados para a A2 2028. */
export function zonaQuadrangularGau(pos) {
  return pos <= 2 ? "permanece" : "rebaixamento";
}

// ——— Classificação final (art. 17) e Campeão do Interior (art. 12) ———

/**
 * Classificação final 1–12. Posições ainda não definidas vêm com `nome: null`.
 * @returns {{ pos: number, nome: string|null, criterio: string }[]}
 */
export function classificacaoFinalGau(placares) {
  const chave = montarChaveGau(placares);
  const quad = calcularQuadrangularGau(placares);
  const linhas = [];
  const add = (nome, criterio) => linhas.push({ pos: linhas.length + 1, nome: nome || null, criterio });

  add(chave.campeao && chave.campeao.nome, "Campeão");
  add(chave.vice && chave.vice.nome, "Vice-campeão");

  const perdSf = chave.sf.map((t, i) => perdedorTie(t, chave.vencedores.sf[i]));
  const r34 = perdSf.every(Boolean) ? rankear(perdSf, chave.campanhas.sf).map((x) => x.time.nome) : [];
  add(r34[0], "Melhor eliminado na semifinal");
  add(r34[1], "2º eliminado na semifinal");

  add(chave.campeaoFarroupilha && chave.campeaoFarroupilha.nome, "Campeão do Troféu Farroupilha");
  add(chave.viceFarroupilha && chave.viceFarroupilha.nome, "Vice do Troféu Farroupilha");

  const perdTf = chave.tfSf.map((t, i) => perdedorTie(t, chave.vencedores.tfSf[i]));
  const r78 = perdTf.every(Boolean) ? rankear(perdTf, chave.campanhas.tf).map((x) => x.time.nome) : [];
  add(r78[0], "Melhor eliminado na semi do Farroupilha");
  add(r78[1], "2º eliminado na semi do Farroupilha");

  const q = quad.concluido ? quad.tabela.map((l) => l.nome) : [];
  ["1º", "2º", "3º", "4º"].forEach((o, i) => add(q[i], `${o} no Quadrangular`));
  return linhas;
}

/** Vagas/zonas da classificação final: 1–5 Copa do Brasil 2028 (5º = campeão do Farroupilha); 11–12 rebaixados. */
export function zonaFinalGau(pos) {
  if (pos <= 5) return "copaDoBrasil";
  if (pos >= 11) return "rebaixamento";
  return "meio";
}

/**
 * Campeão do Interior: clube do Interior mais bem colocado na classificação final,
 * excluídos campeão e vice (leitura do art. 12). `null` enquanto indefinido.
 */
export function campeaoInteriorGau(placares) {
  const final = classificacaoFinalGau(placares).slice(2);
  for (const l of final) {
    if (!l.nome) return null;
    if (INTERIOR_GAU.includes(l.nome)) return l.nome;
  }
  return null;
}
