/**
 * Copa do Mundo Feminina da FIFA 2027 (Brasil, 24/06 a 25/07/2027): dados e lógica.
 *
 * Fontes (sempre a FIFA; a tabela da ESPN inverte o mando em 25 jogos e erra a sede do M26):
 * - REG: Regulamento, março/2026 (art. 12 formato e chave, 13 desempate, 14 prorrogação/pênaltis)
 *   https://digitalhub.fifa.com/asset/1b63b1c0-3612-40ed-8ef2-ab281e6f8f41/Regulations-for-the-FIFA-Women-s-World-Cup-2027_EN.pdf
 * - TAB: Match Schedule v6, 11/12/2026
 *   https://digitalhub.fifa.com/asset/5e47cb18-859f-4402-8dcc-5da558f96999/FWWC27_Match_Schedule_11_12_2026.pdf
 *
 * Estado em 26/12/2026: nenhum jogo disputado; três vagas saem da repescagem (23/02 a 06/03/2027).
 * A FIFA publica a versão final da tabela depois dela: reconferir horários e sedes.
 *
 * Placares: grupos `wcf27-{G}-{i}` = { casa, fora }; mata-mata `wcf27-r16-N` / `-qf-N` / `-sf-N` /
 * `-3p-0` / `-f-0` = { a, b } (já com a prorrogação) e `${id}-pen` = { a, b }.
 */
import { vencedorFinal } from "./knockoutLogic";

export const LETRAS_GRUPOS_WCF27 = ["A", "B", "C", "D", "E", "F", "G", "H"];

/** Repescagem: a vencedora ocupa a posição `pos` do `grupo` (PO3 é E2, não E4). */
export const REPESCAGEM_WCF27 = [
  { id: "wcf27-po-1", grupo: "A", pos: 4, times: ["Áustria", "El Salvador"] },
  { id: "wcf27-po-2", grupo: "D", pos: 4, times: ["Venezuela", "África do Sul"] },
  { id: "wcf27-po-3", grupo: "E", pos: 2, times: ["Haiti", "Gana"] },
];

/** Preencher quando a repescagem terminar. Ex.: { "wcf27-po-1": "Áustria" } trava a escolha. */
export const VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27 = {};

/** Posições 1 a 4 de cada grupo no sorteio (TAB); vaga da repescagem = id do confronto. */
export const GRUPOS_WCF27 = {
  A: ["Brasil", "Nova Zelândia", "Coreia do Norte", "wcf27-po-1"],
  B: ["Inglaterra", "Marrocos", "Colômbia", "Dinamarca"],
  C: ["Espanha", "Austrália", "Malawi", "Argentina"],
  D: ["Canadá", "China", "Itália", "wcf27-po-2"],
  E: ["Alemanha", "wcf27-po-3", "Coreia do Sul", "Noruega"],
  F: ["França", "Islândia", "Camarões", "Jamaica"],
  G: ["Japão", "México", "Holanda", "Argélia"],
  H: ["Estados Unidos", "Filipinas", "Irlanda", "Suécia"],
};

const REPESCAGEM_POR_ID = Object.fromEntries(REPESCAGEM_WCF27.map((r) => [r.id, r]));

/** As 29 classificadas e as 6 da repescagem. */
export const SELECOES_WCF27 = [
  ...Object.values(GRUPOS_WCF27)
    .flat()
    .filter((n) => !REPESCAGEM_POR_ID[n]),
  ...REPESCAGEM_WCF27.flatMap((r) => r.times),
];

/**
 * Ranking feminino da FIFA, edição de 07/12/2026 (último critério de desempate modelado).
 * ATUALIZAR ANTES DA COPA: vale a edição mais recente na época (a próxima sai em 08/03/2027).
 * https://inside.fifa.com/fifa-world-ranking/women
 */
export const DATA_RANKING_FIFA_WCF27 = "2026-12-07";
export const RANKING_FIFA_WCF27 = {
  Espanha: 1,
  Inglaterra: 2,
  Alemanha: 3,
  "Estados Unidos": 4,
  "Japão": 5,
  "França": 6,
  Brasil: 7,
  "Canadá": 8,
  Holanda: 9,
  "Suécia": 10,
  Dinamarca: 11,
  "Coreia do Norte": 12,
  Noruega: 13,
  "Itália": 14,
  "Austrália": 15,
  "Islândia": 16,
  Irlanda: 17,
  China: 19,
  "Coreia do Sul": 20,
  "Colômbia": 22,
  "Áustria": 23,
  "México": 28,
  Argentina: 29,
  "Nova Zelândia": 33,
  Jamaica: 35,
  Filipinas: 39,
  Venezuela: 42,
  Haiti: 45,
  "África do Sul": 49,
  Gana: 55,
  "Camarões": 60,
  Marrocos: 65,
  "Argélia": 73,
  "El Salvador": 77,
  Malawi: 99,
};

export const ESTADIOS_WCF27 = {
  "Belo Horizonte": "Mineirão",
  "Brasília": "Mané Garrincha",
  Fortaleza: "Castelão",
  "Porto Alegre": "Beira-Rio",
  Recife: "Arena de Pernambuco",
  "Rio de Janeiro": "Maracanã",
  Salvador: "Fonte Nova",
  "São Paulo": "Arena Itaquera",
};

export const TOTAL_RODADAS_WCF27 = 3;

/** Posições no grupo por índice de jogo (REG 12.5): 1×2, 3×4 | 1×3, 4×2 | 4×1, 2×3. */
const ORDEM_JOGOS = [
  [1, 2],
  [3, 4],
  [1, 3],
  [4, 2],
  [4, 1],
  [2, 3],
];

/** Por grupo, na ordem de ORDEM_JOGOS: [nº do jogo na FIFA, data, hora de Brasília, cidade] (TAB). */
const AGENDA_GRUPOS = {
  A: [
    [1, "2027-06-24", "16:00", "Rio de Janeiro"],
    [2, "2027-06-25", "20:00", "Salvador"],
    [18, "2027-06-29", "20:00", "São Paulo"],
    [17, "2027-06-29", "13:00", "Recife"],
    [34, "2027-07-04", "19:00", "Brasília"],
    [33, "2027-07-04", "19:00", "Salvador"],
  ],
  B: [
    [4, "2027-06-25", "16:00", "São Paulo"],
    [3, "2027-06-25", "13:00", "Brasília"],
    [19, "2027-06-30", "18:00", "Belo Horizonte"],
    [20, "2027-06-30", "15:00", "Porto Alegre"],
    [36, "2027-07-05", "16:00", "Rio de Janeiro"],
    [35, "2027-07-05", "16:00", "Recife"],
  ],
  C: [
    [5, "2027-06-26", "15:00", "Belo Horizonte"],
    [6, "2027-06-26", "18:00", "Porto Alegre"],
    [22, "2027-07-01", "14:00", "Brasília"],
    [21, "2027-06-30", "21:00", "Rio de Janeiro"],
    [37, "2027-07-05", "19:00", "Belo Horizonte"],
    [38, "2027-07-05", "19:00", "Porto Alegre"],
  ],
  D: [
    [8, "2027-06-26", "21:00", "Rio de Janeiro"],
    [7, "2027-06-26", "12:30", "Fortaleza"],
    [24, "2027-07-01", "17:00", "São Paulo"],
    [23, "2027-07-01", "20:00", "Recife"],
    [39, "2027-07-06", "20:00", "Fortaleza"],
    [40, "2027-07-06", "20:00", "Brasília"],
  ],
  E: [
    [9, "2027-06-27", "12:30", "Recife"],
    [10, "2027-06-27", "21:00", "Brasília"],
    [25, "2027-07-02", "16:00", "Fortaleza"],
    [26, "2027-07-02", "19:00", "Salvador"],
    [42, "2027-07-07", "14:00", "Belo Horizonte"],
    [41, "2027-07-07", "14:00", "Recife"],
  ],
  F: [
    [11, "2027-06-27", "15:30", "Salvador"],
    [12, "2027-06-27", "18:00", "São Paulo"],
    [28, "2027-07-03", "16:00", "Porto Alegre"],
    [27, "2027-07-02", "13:00", "Belo Horizonte"],
    [44, "2027-07-07", "17:00", "Rio de Janeiro"],
    [43, "2027-07-07", "17:00", "Salvador"],
  ],
  G: [
    [14, "2027-06-28", "18:00", "Belo Horizonte"],
    [13, "2027-06-28", "15:00", "Fortaleza"],
    [30, "2027-07-03", "20:00", "Rio de Janeiro"],
    [29, "2027-07-03", "13:00", "Recife"],
    [46, "2027-07-08", "16:00", "São Paulo"],
    [45, "2027-07-08", "16:00", "Fortaleza"],
  ],
  H: [
    [15, "2027-06-28", "21:00", "Porto Alegre"],
    [16, "2027-06-29", "16:00", "Salvador"],
    [32, "2027-07-04", "16:00", "São Paulo"],
    [31, "2027-07-04", "13:00", "Fortaleza"],
    [47, "2027-07-08", "21:00", "Brasília"],
    [48, "2027-07-08", "21:00", "Porto Alegre"],
  ],
};

/**
 * Os 48 jogos de grupo. `casa`/`fora` = nome ou id da repescagem; para exibir, use
 * `jogosDoGrupoWcf27` / `jogosDaRodadaWcf27`, que já resolvem a vaga.
 */
export const JOGOS_WCF27 = LETRAS_GRUPOS_WCF27.flatMap((grupo) =>
  AGENDA_GRUPOS[grupo].map(([fifa, data, hora, cidade], i) => ({
    id: `wcf27-${grupo}-${i}`,
    grupo,
    rodada: Math.floor(i / 2) + 1,
    casa: GRUPOS_WCF27[grupo][ORDEM_JOGOS[i][0] - 1],
    fora: GRUPOS_WCF27[grupo][ORDEM_JOGOS[i][1] - 1],
    fifa,
    data,
    hora,
    cidade,
    estadio: ESTADIOS_WCF27[cidade],
  }))
);

/** Placares oficiais (grupos e mata-mata). Vazio: a Copa começa em 24/06/2027. */
export const PLACARES_OFICIAIS_WCF27 = {};

export function placarWcf27EhOficial(id) {
  return Object.prototype.hasOwnProperty.call(PLACARES_OFICIAIS_WCF27, id);
}

const golOk = (n) => Number.isInteger(n) && n >= 0;
const placarCompleto = (p) => Boolean(p) && golOk(p.casa) && golOk(p.fora);

/* ——— Repescagem ——— */

export function repescagemWcf27EhOficial(poId) {
  return Boolean(VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27[poId]);
}

/** Estado inicial das escolhas: { [poId]: nome | null }, já com as oficiais. */
export function escolhasIniciaisWcf27() {
  return Object.fromEntries(
    REPESCAGEM_WCF27.map((r) => [r.id, VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27[r.id] || null])
  );
}

/** Vencedora da vaga (a oficial prevalece) ou null; nome de fora do confronto é ignorado. */
export function vencedoraRepescagemWcf27(poId, escolhas = {}) {
  const conf = REPESCAGEM_POR_ID[poId];
  if (!conf) return null;
  const nome = VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27[poId] || escolhas[poId];
  return conf.times.includes(nome) ? nome : null;
}

export function repescagemDefinidaWcf27(escolhas) {
  return REPESCAGEM_WCF27.every((r) => vencedoraRepescagemWcf27(r.id, escolhas));
}

/** Slot do grupo → { nome, aberta, repescagem? }; vaga aberta tem nome "Áustria ou El Salvador". */
function resolverSlot(slot, escolhas) {
  const conf = REPESCAGEM_POR_ID[slot];
  if (!conf) return { nome: slot, aberta: false };
  const vencedora = vencedoraRepescagemWcf27(slot, escolhas);
  return { nome: vencedora || conf.times.join(" ou "), aberta: !vencedora, repescagem: slot };
}

/** { A: [{ nome, aberta, repescagem? } x4], … } nas posições do sorteio. */
export function resolverGruposWcf27(escolhas) {
  return Object.fromEntries(
    LETRAS_GRUPOS_WCF27.map((g) => [g, GRUPOS_WCF27[g].map((s) => resolverSlot(s, escolhas))])
  );
}

/* ——— Jogos de grupo ——— */

/** Jogo com os nomes resolvidos; `liberado` = false enquanto envolver vaga aberta. */
function resolverJogo(jogo, escolhas) {
  const casa = resolverSlot(jogo.casa, escolhas);
  const fora = resolverSlot(jogo.fora, escolhas);
  return {
    ...jogo,
    casa: casa.nome,
    fora: fora.nome,
    casaAberta: casa.aberta,
    foraAberta: fora.aberta,
    liberado: !casa.aberta && !fora.aberta,
  };
}

/** Os 6 jogos do grupo, na ordem dos ids. */
export function jogosDoGrupoWcf27(grupo, escolhas) {
  return JOGOS_WCF27.filter((j) => j.grupo === grupo).map((j) => resolverJogo(j, escolhas));
}

/** Os 2 jogos da rodada (1 a 3) do grupo, em ordem cronológica. */
export function jogosDaRodadaWcf27(grupo, rodada, escolhas) {
  return jogosDoGrupoWcf27(grupo, escolhas)
    .filter((j) => j.rodada === rodada)
    .sort((a, b) => `${a.data} ${a.hora}`.localeCompare(`${b.data} ${b.hora}`) || a.fifa - b.fifa);
}

/** Jogos que "Simular grupo" pode preencher: liberados, não oficiais e com algum lado vazio. */
export function jogosSimulaveisWcf27(grupo, placares, escolhas) {
  return jogosDoGrupoWcf27(grupo, escolhas).filter(
    (j) => j.liberado && !placarWcf27EhOficial(j.id) && !placarCompleto(placares[j.id])
  );
}

/** Primeira rodada do grupo com jogo sem placar (vaga aberta também conta como pendente). */
export function rodadaPadraoWcf27(grupo, placares, escolhas) {
  const pendente = jogosDoGrupoWcf27(grupo, escolhas).find(
    (j) => !j.liberado || !placarCompleto(placares[j.id])
  );
  return pendente ? pendente.rodada : TOTAL_RODADAS_WCF27;
}

/* ——— Classificação e desempate (REG 13.1) ——— */

/** Soma pts/v/e/d/gp/gc/sg/j dos `nomes` nos jogos entre eles que já valem. */
function somar(nomes, jogos, placares) {
  const mapa = new Map(
    nomes.map((nome) => [nome, { pts: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0 }])
  );
  for (const jogo of jogos) {
    const p = placares[jogo.id];
    const casa = mapa.get(jogo.casa);
    const fora = mapa.get(jogo.fora);
    if (!jogo.liberado || !casa || !fora || !placarCompleto(p)) continue;
    for (const [linha, gp, gc] of [
      [casa, p.casa, p.fora],
      [fora, p.fora, p.casa],
    ]) {
      linha.j += 1;
      linha.gp += gp;
      linha.gc += gc;
      linha.sg = linha.gp - linha.gc;
      if (gp > gc) {
        linha.v += 1;
        linha.pts += 3;
      } else if (gp === gc) {
        linha.e += 1;
        linha.pts += 1;
      } else {
        linha.d += 1;
      }
    }
  }
  return mapa;
}

const compararPtsSgGp = (a, b) => b.pts - a.pts || b.sg - a.sg || b.gp - a.gp;
const posRanking = (nome) => RANKING_FIFA_WCF27[nome] ?? 999;

/**
 * Ordena seleções empatadas em pontos.
 * a–c) pontos, saldo e gols só nos jogos entre elas; se separar parte, reaplica a–c apenas entre
 * as que continuam iguais. Sem separação nenhuma: d) saldo geral, e) gols gerais, g) ranking da
 * FIFA, sem reiniciar. f) conduta (cartões) não é modelada.
 */
function desempatar(linhas, jogos, placares) {
  if (linhas.length < 2) return linhas;
  const direto = somar(
    linhas.map((l) => l.nome),
    jogos,
    placares
  );
  const cmpDireto = (a, b) => compararPtsSgGp(direto.get(a.nome), direto.get(b.nome));
  const blocos = agrupar([...linhas].sort(cmpDireto), cmpDireto);
  if (blocos.length > 1) return blocos.flatMap((b) => desempatar(b, jogos, placares));
  return [...linhas].sort(
    (a, b) =>
      b.sg - a.sg ||
      b.gp - a.gp ||
      posRanking(a.nome) - posRanking(b.nome) ||
      a.nome.localeCompare(b.nome, "pt")
  );
}

/** Lista ordenada → blocos de itens consecutivos iguais segundo `cmp`. */
function agrupar(lista, cmp) {
  const blocos = [];
  for (const item of lista) {
    const ultimo = blocos[blocos.length - 1];
    if (ultimo && cmp(ultimo[0], item) === 0) ultimo.push(item);
    else blocos.push([item]);
  }
  return blocos;
}

/**
 * Classificação do grupo (4 linhas). Jogos de vaga aberta não contam, mesmo com placar guardado.
 * @returns {{ nome, aberta, pos, pts, j, v, e, d, gp, gc, sg }[]}
 */
export function calcularTabelaWcf27(grupo, placares, escolhas) {
  const times = resolverGruposWcf27(escolhas)[grupo];
  const jogos = jogosDoGrupoWcf27(grupo, escolhas);
  const totais = somar(
    times.map((t) => t.nome),
    jogos,
    placares
  );
  const cmpPts = (a, b) => b.pts - a.pts;
  const linhas = times
    .map((t) => ({ nome: t.nome, aberta: t.aberta, ...totais.get(t.nome) }))
    .sort(cmpPts);
  return agrupar(linhas, cmpPts)
    .flatMap((bloco) => desempatar(bloco, jogos, placares))
    .map((l, i) => ({ ...l, pos: i + 1 }));
}

/** 1º e 2º → "oitavas"; 3º e 4º → null (eliminadas). */
export function zonaClassificacaoWcf27(pos) {
  return pos <= 2 ? "oitavas" : null;
}

/** Mata-mata liberado: as 3 vagas definidas e os 48 jogos com placar. */
export function gruposConcluidosWcf27(placares, escolhas) {
  return (
    repescagemDefinidaWcf27(escolhas) && JOGOS_WCF27.every((j) => placarCompleto(placares[j.id]))
  );
}

/* ——— Mata-mata (REG 12.7 a 12.11; datas da TAB) ——— */

const vagaKo = (id, fifa, data, hora, cidade, extra) => ({
  id,
  tipo: "unica",
  fifa,
  data,
  hora,
  cidade,
  estadio: ESTADIOS_WCF27[cidade],
  ...extra,
});

/** Na ordem visual da chave (pares 0+1, 2+3…), que não é a dos números da FIFA. */
const OITAVAS = [
  vagaKo("wcf27-r16-0", 49, "2027-07-10", "20:00", "Fortaleza", { a: "1A", b: "2B" }),
  vagaKo("wcf27-r16-1", 50, "2027-07-10", "16:00", "Recife", { a: "1C", b: "2D" }),
  vagaKo("wcf27-r16-2", 53, "2027-07-12", "16:00", "Porto Alegre", { a: "1E", b: "2F" }),
  vagaKo("wcf27-r16-3", 54, "2027-07-12", "20:00", "Salvador", { a: "1G", b: "2H" }),
  vagaKo("wcf27-r16-4", 51, "2027-07-11", "13:00", "Belo Horizonte", { a: "1B", b: "2A" }),
  vagaKo("wcf27-r16-5", 52, "2027-07-11", "17:00", "São Paulo", { a: "1D", b: "2C" }),
  vagaKo("wcf27-r16-6", 55, "2027-07-13", "14:00", "Fortaleza", { a: "1F", b: "2E" }),
  vagaKo("wcf27-r16-7", 56, "2027-07-13", "18:00", "Brasília", { a: "1H", b: "2G" }),
];
const QUARTAS = [
  vagaKo("wcf27-qf-0", 57, "2027-07-16", "20:00", "Belo Horizonte"),
  vagaKo("wcf27-qf-1", 58, "2027-07-16", "16:00", "Rio de Janeiro"),
  vagaKo("wcf27-qf-2", 59, "2027-07-17", "17:00", "Fortaleza"),
  vagaKo("wcf27-qf-3", 60, "2027-07-17", "13:00", "São Paulo"),
];
const SEMIS = [
  vagaKo("wcf27-sf-0", 61, "2027-07-20", "16:00", "São Paulo"),
  vagaKo("wcf27-sf-1", 62, "2027-07-21", "16:00", "Rio de Janeiro"),
];
const TERCEIRO = vagaKo("wcf27-3p-0", 63, "2027-07-24", "16:00", "São Paulo");
const FINAL = vagaKo("wcf27-f-0", 64, "2027-07-25", "16:00", "Rio de Janeiro");

const IDS_KO = new Set(
  [...OITAVAS, ...QUARTAS, ...SEMIS, TERCEIRO, FINAL].flatMap((t) => [t.id, `${t.id}-pen`])
);

const rotuloSlot = (s) => `${s[0]}º ${s[1]}`;
const decidido = (v) => Boolean(v) && v !== "tie";

function perdedora(tie, vencedora) {
  if (!decidido(vencedora)) return null;
  return vencedora.nome === tie.sideA.nome ? tie.sideB : tie.sideA;
}

/** As 16 classificadas por slot ("1A" → { nome, grupo, pos }) ou null se os grupos não acabaram. */
export function classificadasWcf27(placares, escolhas) {
  if (!gruposConcluidosWcf27(placares, escolhas)) return null;
  const slots = {};
  for (const grupo of LETRAS_GRUPOS_WCF27) {
    for (const { nome, pos } of calcularTabelaWcf27(grupo, placares, escolhas).slice(0, 2)) {
      slots[`${pos}${grupo}`] = { nome, grupo, pos };
    }
  }
  return slots;
}

/** Texto estável com as 16 classificadas e suas posições; null com os grupos incompletos. */
export function assinaturaClassificadasWcf27(placares, escolhas) {
  const slots = classificadasWcf27(placares, escolhas);
  if (!slots) return null;
  return LETRAS_GRUPOS_WCF27.flatMap((g) => [`1${g}`, `2${g}`])
    .map((s) => `${s}:${slots[s].nome}`)
    .join("|");
}

/**
 * A chave zera só se a lista ou a posição das 16 mudar. `anterior` = última assinatura não nula:
 * apagar um placar de grupo no meio da edição (assinatura null) não zera nada.
 */
export function deveZerarChaveWcf27(anterior, atual) {
  return Boolean(anterior) && Boolean(atual) && anterior !== atual;
}

/** Placares sem os do mata-mata (os oficiais ficam); mesma referência se não havia nada a zerar. */
export function zerarMataMataWcf27(placares) {
  const manter = Object.entries(placares).filter(
    ([id]) => !IDS_KO.has(id) || placarWcf27EhOficial(id)
  );
  return manter.length === Object.keys(placares).length ? placares : Object.fromEntries(manter);
}

/**
 * Chave completa. Cada confronto: { id, tipo: "unica", fifa, data, hora, cidade, estadio, rotulo,
 * sideA, sideB, pendingTie }, com sides { nome, grupo, pos } ou null. `pendingTie` = um dos
 * confrontos anteriores está empatado também nos pênaltis.
 */
export function montarChaveWcf27(placares, escolhas) {
  const slots = classificadasWcf27(placares, escolhas);
  const vencedora = (t) => (t.sideA && t.sideB ? vencedorFinal(t, placares) : null);

  const r16 = OITAVAS.map(({ a, b, ...t }) => ({
    ...t,
    rotulo: `${rotuloSlot(a)} × ${rotuloSlot(b)}`,
    sideA: slots ? slots[a] : null,
    sideB: slots ? slots[b] : null,
    pendingTie: false,
  }));

  const proxima = (fase, vencs, prefixo) =>
    fase.map((t, i) => {
      const [wa, wb] = [vencs[i * 2], vencs[i * 2 + 1]];
      return {
        ...t,
        rotulo: `Vencedora ${prefixo}${i * 2 + 1} × Vencedora ${prefixo}${i * 2 + 2}`,
        sideA: decidido(wa) ? wa : null,
        sideB: decidido(wb) ? wb : null,
        pendingTie: wa === "tie" || wb === "tie",
      };
    });

  const wR16 = r16.map(vencedora);
  const qf = proxima(QUARTAS, wR16, "O");
  const wQf = qf.map(vencedora);
  const sf = proxima(SEMIS, wQf, "Q");
  const wSf = sf.map(vencedora);
  const [f] = proxima([FINAL], wSf, "S");
  const terceiro = {
    ...TERCEIRO,
    rotulo: "Perdedora S1 × Perdedora S2",
    sideA: perdedora(sf[0], wSf[0]),
    sideB: perdedora(sf[1], wSf[1]),
    pendingTie: f.pendingTie,
  };
  const wF = vencedora(f);
  const w3 = vencedora(terceiro);

  return {
    liberada: Boolean(slots),
    r16,
    qf,
    sf,
    terceiro,
    f,
    campea: decidido(wF) ? wF : null,
    vice: perdedora(f, wF),
    terceiraColocada: decidido(w3) ? w3 : null,
  };
}
