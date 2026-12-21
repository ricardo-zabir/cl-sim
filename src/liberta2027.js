/**
 * CONMEBOL Libertadores 2027 — dados e lógica (preliminares, sorteio dos grupos, fase de grupos).
 *
 * Estado em 19/12/2026: 47 classificados definidos (16/12); fases 1 e 2 sorteadas em 17/12/2026
 * (fase 3 = cuadro fixo); potes do sorteio dos grupos publicados; sorteio dos grupos em 17/03/2027.
 * Nenhum jogo disputado (primeiro jogo: 03/02/2027).
 *
 * Fontes:
 * - Chaves F1/F2/F3: La Nación (17/12/2026), Prensafútbol, ESPN, Diario de Cuyo.
 * - Potes: Diario de Cuyo (17/12/2026).
 * - Ranking: PDF oficial "Ranking de Clubes de la CONMEBOL 2027", emitido em 14/12/2026
 *   https://cdn.conmebol.com/wp-content/uploads/2026/12/Ranking-de-Clubes-Conmebol-2027.pdf
 *
 * Mata-mata (oitavas em diante): a página usa `sortearOitavas` + `montarChaveamento` de
 * `knockoutLogic.js` (ids `r16-N` / `qf-N` / `sf-N` / `f-0`). Quando sair o sorteio oficial das
 * oitavas, entram pares fixos (como em `libertaOficialOitavas.js`).
 */

/** Nome no código → país (código FIFA). Os 47 classificados. */
export const PAIS_LIB27 = {
  // Brasil
  Palmeiras: "BRA",
  Flamengo: "BRA",
  Cruzeiro: "BRA",
  Fluminense: "BRA",
  Bahia: "BRA",
  "Grêmio": "BRA",
  "Athletico-PR": "BRA",
  Santos: "BRA",
  // Argentina
  "Boca Juniors": "ARG",
  "River Plate": "ARG",
  "Rosario Central": "ARG",
  Platense: "ARG",
  "Argentinos Juniors": "ARG",
  Belgrano: "ARG",
  "Independiente Rivadavia": "ARG",
  // Bolívia
  "Bolívar": "BOL",
  "Always Ready": "BOL",
  "The Strongest": "BOL",
  "Real Potosí": "BOL",
  // Chile
  "Colo-Colo": "CHI",
  "Universidad de Chile": "CHI",
  "Coquimbo Unido": "CHI",
  "Everton (CHI)": "CHI",
  // Colômbia
  Junior: "COL",
  "Santa Fe": "COL",
  "América de Cali": "COL",
  "Atlético Nacional": "COL",
  // Equador
  "Independiente del Valle": "ECU",
  "Macará": "ECU",
  Aucas: "ECU",
  "U. Católica (ECU)": "ECU",
  // Paraguai
  Olimpia: "PAR",
  "Nacional (PAR)": "PAR",
  Libertad: "PAR",
  Recoleta: "PAR",
  // Peru
  Universitario: "PER",
  "Alianza Lima": "PER",
  "Sport Huancayo": "PER",
  Melgar: "PER",
  // Uruguai
  "Peñarol": "URU",
  "Liverpool (URU)": "URU",
  "Montevideo City Torque": "URU",
  Nacional: "URU",
  // Venezuela
  Carabobo: "VEN",
  Metropolitanos: "VEN",
  "Deportivo Táchira": "VEN",
  "Deportivo La Guaira": "VEN",
};

/**
 * Ranking de Clubes da CONMEBOL 2027 (emitido em 14/12/2026) — só os clubes das preliminares,
 * usado para o mando da Fase 1 e da Fase 3: o mais bem ranqueado (menor `pos`) faz a VOLTA em casa.
 * Fonte: https://cdn.conmebol.com/wp-content/uploads/2026/12/Ranking-de-Clubes-Conmebol-2027.pdf
 */
export const RANKING_CONMEBOL_2027 = {
  Nacional: { pos: 10, pts: 5408.4 },
  "Athletico-PR": { pos: 19, pts: 3776.7 },
  Libertad: { pos: 23, pts: 3515 },
  Santos: { pos: 24, pts: 3382.6 },
  "Atlético Nacional": { pos: 30, pts: 2574.4 },
  "América de Cali": { pos: 33, pts: 2312.8 },
  "The Strongest": { pos: 46, pts: 1646.3 },
  "Deportivo Táchira": { pos: 56, pts: 1159.8 },
  Melgar: { pos: 57, pts: 1114.2 },
  "Montevideo City Torque": { pos: 59, pts: 991.5 },
  "Coquimbo Unido": { pos: 61, pts: 961.4 },
  "U. Católica (ECU)": { pos: 65, pts: 866.3 },
  "Independiente Rivadavia": { pos: 69, pts: 720 },
  "Deportivo La Guaira": { pos: 90, pts: 442.4 },
  Aucas: { pos: 114, pts: 309 },
  Recoleta: { pos: 116, pts: 303 },
  "Everton (CHI)": { pos: 128, pts: 240.2 },
  "Sport Huancayo": { pos: 161, pts: 127.6 },
  "Real Potosí": { pos: 206, pts: 52 },
};

/* ------------------------------------------------------------------ */
/* Preliminares (Fase 1 → Fase 2 → Fase 3)                             */
/* ------------------------------------------------------------------ */

/**
 * Lado de um confronto preliminar: nome do clube (string) ou `{ vencedor: "<id do confronto>" }`.
 * `a`/`b` = ordem da chave publicada; viram `sideA`/`sideB` (pênaltis `{ a, b }` seguem essa ordem).
 *
 * Mando (Manual de Clubes CONMEBOL Libertadores 2026, itens 2.2.1.2, 2.2.1.4 e 2.2.1.5; o de 2027
 * ainda não saiu):
 * - F1 (`mando: "ranking"`): bolillero 2 (pior ranking) manda a ida; o melhor ranqueado faz a volta.
 * - F2 (`mando: "a"`): manda a ida o time do bolillero 2 = lado `a` — os de pior ranking E os
 *   vencedores E1/E2/E3, qualquer que seja o ranking deles (2.2.1.4). Ex.: se Nacional (10º) vencer a
 *   E2, ainda assim manda a ida contra o Táchira. Conferido em 2025 (Alianza Lima, vindo da F1,
 *   mandou a ida contra o Boca).
 * - F3 (`mando: "ranking"`): "Jugarán como locales en el primer partido, los equipos que tienen menor
 *   ubicación en el Ranking de clubes" (2.2.1.5 c). Conferido na F3 real de 2026 (Botafogo,
 *   Sporting Cristal, Medellín e Tolima, os mais bem ranqueados, fizeram a volta em casa) e de 2025.
 * Manual: https://cdn.conmebol.com/wp-content/uploads/2025/12/CL-2026-Manual-de-Clubes-ESP-Feb26.pdf
 */
export const PRELIM_F1 = [
  { id: "lib27-f1-0", rotulo: "E1", mando: "ranking", a: "Real Potosí", b: "Melgar" },
  { id: "lib27-f1-1", rotulo: "E2", mando: "ranking", a: "Deportivo La Guaira", b: "Nacional" },
  { id: "lib27-f1-2", rotulo: "E3", mando: "ranking", a: "Recoleta", b: "U. Católica (ECU)" },
];

export const PRELIM_F2 = [
  { id: "lib27-f2-0", rotulo: "C1", mando: "a", a: "Coquimbo Unido", b: "América de Cali" },
  { id: "lib27-f2-1", rotulo: "C2", mando: "a", a: { vencedor: "lib27-f1-0" }, b: "Athletico-PR" },
  { id: "lib27-f2-2", rotulo: "C3", mando: "a", a: { vencedor: "lib27-f1-1" }, b: "Deportivo Táchira" },
  { id: "lib27-f2-3", rotulo: "C4", mando: "a", a: "Aucas", b: "Montevideo City Torque" },
  { id: "lib27-f2-4", rotulo: "C5", mando: "a", a: { vencedor: "lib27-f1-2" }, b: "Libertad" },
  { id: "lib27-f2-5", rotulo: "C6", mando: "a", a: "Independiente Rivadavia", b: "The Strongest" },
  { id: "lib27-f2-6", rotulo: "C7", mando: "a", a: "Sport Huancayo", b: "Atlético Nacional" },
  { id: "lib27-f2-7", rotulo: "C8", mando: "a", a: "Everton (CHI)", b: "Santos" },
];

/** Fase 3 sem sorteio: C1×C8, C2×C7, C3×C6, C4×C5. Vencedores = G1..G4 (pote 4). */
export const PRELIM_F3 = [
  { id: "lib27-f3-0", rotulo: "G1", mando: "ranking", a: { vencedor: "lib27-f2-0" }, b: { vencedor: "lib27-f2-7" } },
  { id: "lib27-f3-1", rotulo: "G2", mando: "ranking", a: { vencedor: "lib27-f2-1" }, b: { vencedor: "lib27-f2-6" } },
  { id: "lib27-f3-2", rotulo: "G3", mando: "ranking", a: { vencedor: "lib27-f2-2" }, b: { vencedor: "lib27-f2-5" } },
  { id: "lib27-f3-3", rotulo: "G4", mando: "ranking", a: { vencedor: "lib27-f2-3" }, b: { vencedor: "lib27-f2-4" } },
];

const PRELIM_TODOS = [...PRELIM_F1, ...PRELIM_F2, ...PRELIM_F3];
const ROTULO_POR_ID = Object.fromEntries(PRELIM_TODOS.map((c) => [c.id, c.rotulo]));

/** Placeholders do pote 4, na ordem G1..G4 (= vencedores de `PRELIM_F3`). */
export const SLOTS_FASE3 = PRELIM_F3.map((c) => `Vencedor ${c.rotulo}`);

export function slotFase3(nome) {
  return SLOTS_FASE3.includes(nome);
}

function timeKO(nome) {
  return { nome, grupo: null, grpPts: 0, grpSG: 0, grpGP: 0, grpGC: 0 };
}

function rankPos(nome) {
  return RANKING_CONMEBOL_2027[nome]?.pos ?? Infinity;
}

function golsNoJogo(placar, mandante, nome) {
  if (!placar || placar.casa == null || placar.fora == null) return null;
  return mandante === nome ? placar.casa : placar.fora;
}

/** Vencedor de um confronto ida/volta já montado (null = indefinido; "tie" = pênaltis empatados). */
function vencedorDuplo(tie, placares) {
  if (!tie.sideA || !tie.sideB) return null;
  const ida = placares[`${tie.id}-ida`];
  const volta = placares[`${tie.id}-volta`];
  const a = tie.sideA.nome;
  const b = tie.sideB.nome;
  const idaM = tie.ida.mandante.nome;
  const voltaM = tie.volta.mandante.nome;
  const gA1 = golsNoJogo(ida, idaM, a);
  const gB1 = golsNoJogo(ida, idaM, b);
  const gA2 = golsNoJogo(volta, voltaM, a);
  const gB2 = golsNoJogo(volta, voltaM, b);
  if ([gA1, gB1, gA2, gB2].some((g) => g == null)) return null;
  const agA = gA1 + gA2;
  const agB = gB1 + gB2;
  if (agA !== agB) return agA > agB ? tie.sideA : tie.sideB;
  const pen = placares[`${tie.id}-pen`];
  if (!pen || pen.a == null || pen.b == null) return null;
  if (pen.a === pen.b) return "tie";
  return pen.a > pen.b ? tie.sideA : tie.sideB;
}

/**
 * Monta F1, F2 e F3 a partir dos placares.
 *
 * Cada confronto: `{ id, rotulo, tipo: "duas", sideA, sideB, ida, volta, rotuloA, rotuloB, pendingTie }`
 * - `sideA`/`sideB`: `{ nome, grupo: null, grpPts: 0, ... }` (formato TimeKO do knockoutLogic) ou
 *   `null` enquanto o lado depende de outro confronto; `rotuloA`/`rotuloB` = "Vencedor E1" etc.
 * - `ida`/`volta`: `{ mandante, visitante }` (regra de mando por fase: ver `PRELIM_F1`); `null` se faltar lado.
 * - Compatível com `vencedorConfrontoDuplo` / `agregadoConfronto` de `knockoutLogic.js`.
 *
 * Placares: `${id}-ida` / `${id}-volta` → `{ casa, fora }` (mandante/visitante daquele jogo);
 * `${id}-pen` → `{ a, b }` (sideA/sideB).
 *
 * @returns {{ f1: object[], f2: object[], f3: object[], classificados: (string|null)[] }}
 *   `classificados[i]` = nome do vencedor de G(i+1), ou null se indefinido.
 */
export function montarPreliminares2027(placares = {}) {
  const vencedores = {};

  const montar = (spec) => {
    const lado = (x) => {
      if (typeof x === "string") return { time: timeKO(x), rotulo: x };
      const w = vencedores[x.vencedor];
      const rotulo = `Vencedor ${ROTULO_POR_ID[x.vencedor]}`;
      if (w && w !== "tie") return { time: timeKO(w.nome), rotulo };
      return { time: null, rotulo, pendingTie: w === "tie" };
    };
    const A = lado(spec.a);
    const B = lado(spec.b);
    const tie = {
      id: spec.id,
      rotulo: spec.rotulo,
      tipo: "duas",
      sideA: A.time,
      sideB: B.time,
      rotuloA: A.rotulo,
      rotuloB: B.rotulo,
      ida: null,
      volta: null,
      pendingTie: Boolean(A.pendingTie || B.pendingTie),
    };
    if (A.time && B.time) {
      const aIda =
        spec.mando === "a" || rankPos(A.time.nome) > rankPos(B.time.nome);
      const ida = aIda ? A.time : B.time;
      const volta = aIda ? B.time : A.time;
      tie.ida = { mandante: ida, visitante: volta };
      tie.volta = { mandante: volta, visitante: ida };
    }
    vencedores[spec.id] = vencedorDuplo(tie, placares);
    return tie;
  };

  const f1 = PRELIM_F1.map(montar);
  const f2 = PRELIM_F2.map(montar);
  const f3 = PRELIM_F3.map(montar);
  const classificados = PRELIM_F3.map((c) => {
    const w = vencedores[c.id];
    return w && w !== "tie" ? w.nome : null;
  });

  return { f1, f2, f3, classificados };
}

/* ------------------------------------------------------------------ */
/* Potes e sorteio dos grupos                                          */
/* ------------------------------------------------------------------ */

/** Campeão da Libertadores 2026: vai para A1. */
export const CAMPEAO_2026 = "Palmeiras";

/** Potes do sorteio de 17/03/2027 (Diario de Cuyo, 17/12/2026). Pote 4 inclui G1..G4. */
export const POTES_2027 = [
  [
    "Palmeiras",
    "Flamengo",
    "Boca Juniors",
    "River Plate",
    "Peñarol",
    "Fluminense",
    "Independiente del Valle",
    "Olimpia",
  ],
  [
    "Grêmio",
    "Bolívar",
    "Cruzeiro",
    "Colo-Colo",
    "Universitario",
    "Junior",
    "Rosario Central",
    "Alianza Lima",
  ],
  [
    "Universidad de Chile",
    "Santa Fe",
    "Argentinos Juniors",
    "Always Ready",
    "Platense",
    "Bahia",
    "Carabobo",
    "Liverpool (URU)",
  ],
  ["Nacional (PAR)", "Macará", "Metropolitanos", "Belgrano", ...SLOTS_FASE3],
];

export const LETRAS_GRUPOS = ["A", "B", "C", "D", "E", "F", "G", "H"];

/**
 * Grupos oficiais (sorteio de 17/03/2027). `null` até o sorteio: a página usa o sorteio simulado
 * (`estadoInicialSorteio2027` …). Formato: `{ A: [pote1, pote2, pote3, pote4], …, H }`.
 */
export const GRUPOS_OFICIAIS_2027 = null;

/** Todos os G1..G4 definidos? Só então o sorteio dos grupos é liberado. */
export function preliminaresConcluidas2027(classificados) {
  return Array.isArray(classificados) && classificados.length === 4 && classificados.every(Boolean);
}

/**
 * Potes com os nomes reais dos vencedores da Fase 3 no lugar de "Vencedor G1..G4".
 * @param {(string|null)[]} classificados `montarPreliminares2027(...).classificados`
 * @returns {{ potes: string[][], viaFase3: string[] } | null} `null` enquanto faltar algum G1..G4.
 *   `viaFase3` = clubes vindos da Fase 3 (isentos da regra de país).
 */
export function resolverPotes2027(classificados) {
  if (!preliminaresConcluidas2027(classificados)) return null;
  return potesComFase3(classificados);
}

function potesComFase3(fase3) {
  return {
    potes: [...POTES_2027.slice(0, 3).map((p) => [...p]), [...POTES_2027[3].slice(0, 4), ...fase3]],
    viaFase3: [...fase3],
  };
}

/**
 * Regra de país: dois clubes do mesmo país não dividem grupo, salvo se um deles vier da Fase 3.
 * @param {(string|null)[]} grupo times já no grupo (null = vaga)
 */
function podeEntrar(grupo, nome, viaFase3) {
  if (viaFase3.includes(nome)) return true;
  const pais = PAIS_LIB27[nome];
  return !grupo.some((x) => x && !viaFase3.includes(x) && PAIS_LIB27[x] === pais);
}

/** Existe forma de alocar todos os `restantes` (potes a partir de `pote`) sem violar regras? */
function completavel(grupos, restantes, pote, viaFase3) {
  // próximo pote com times
  let p = pote;
  while (p <= 4 && restantes[p].length === 0) p++;
  if (p > 4) return true;
  const [time, ...resto] = restantes[p];
  const outros = { ...restantes, [p]: resto };
  for (const letra of LETRAS_GRUPOS) {
    const g = grupos[letra];
    if (g[p - 1] !== null || !podeEntrar(g, time, viaFase3)) continue;
    g[p - 1] = time;
    const ok = completavel(grupos, outros, p, viaFase3);
    g[p - 1] = null;
    if (ok) return true;
  }
  return false;
}

function clonarGrupos(grupos) {
  return Object.fromEntries(LETRAS_GRUPOS.map((l) => [l, [...grupos[l]]]));
}

/** Primeiro grupo (A→H) sem time do pote, sem conflito de país e que mantém o sorteio completável. */
function grupoPara(estado, time) {
  const p = estado.poteAtual;
  const restantes = {
    ...estado.restantes,
    [p]: estado.restantes[p].filter((t) => t !== time),
  };
  for (const letra of LETRAS_GRUPOS) {
    const g = estado.grupos[letra];
    if (g[p - 1] !== null || !podeEntrar(g, time, estado.viaFase3)) continue;
    const tentativa = clonarGrupos(estado.grupos);
    tentativa[letra][p - 1] = time;
    if (completavel(tentativa, restantes, p, estado.viaFase3)) return letra;
  }
  return null;
}

/**
 * Estado inicial do sorteio interativo (serializável; guarde em `useState`).
 * Palmeiras (campeão 2026) já em A1.
 *
 * @param {{ potes: string[][], viaFase3: string[] }} potesResolvidos retorno de `resolverPotes2027`
 * @returns {{
 *   grupos: Record<string, (string|null)[]>,   // A..H → [pote1, pote2, pote3, pote4], null = vaga
 *   poteAtual: 1|2|3|4|null,                    // null quando concluido
 *   restantes: Record<1|2|3|4, string[]>,       // bolinhas ainda no pote
 *   viaFase3: string[],
 *   potes: string[][],                          // potes originais (para devolver bolinhas na ordem)
 *   historico: { time: string, pote: number, grupo: string }[],
 *   ultimo: { time: string, pote: number, grupo: string } | null,
 *   concluido: boolean,
 * }}
 */
export function estadoInicialSorteio2027(potesResolvidos) {
  const { potes, viaFase3 } = potesResolvidos;
  const grupos = Object.fromEntries(LETRAS_GRUPOS.map((l) => [l, [null, null, null, null]]));
  grupos.A[0] = CAMPEAO_2026;
  const restantes = {
    1: potes[0].filter((t) => t !== CAMPEAO_2026),
    2: [...potes[1]],
    3: [...potes[2]],
    4: [...potes[3]],
  };
  const inicial = {
    grupos,
    poteAtual: 1,
    restantes,
    viaFase3: [...viaFase3],
    potes: potes.map((p) => [...p]),
    historico: [{ time: CAMPEAO_2026, pote: 1, grupo: "A" }],
    ultimo: null,
    concluido: false,
  };
  return avancarPote(inicial);
}

function avancarPote(estado) {
  let p = estado.poteAtual;
  while (p !== null && p <= 4 && estado.restantes[p].length === 0) p++;
  if (p === null || p > 4) return { ...estado, poteAtual: null, concluido: true };
  return { ...estado, poteAtual: p };
}

/**
 * Sorteia uma bolinha do pote atual e aloca no primeiro grupo válido (A→H).
 * Retorna um NOVO estado (o recebido não é alterado); `estado.ultimo` = o que acabou de sair.
 * Estado concluído é devolvido sem mudança.
 */
export function sortearProximo2027(estado, rng = Math.random) {
  if (estado.concluido) return estado;
  const bolinhas = estado.restantes[estado.poteAtual];
  return sortearTime2027(estado, bolinhas[Math.floor(rng() * bolinhas.length)]);
}

/**
 * Aloca o time escolhido (precisa estar em `restantes[poteAtual]`) no primeiro grupo válido (A→H),
 * com a mesma regra/viabilidade de `sortearProximo2027`. Qualquer bolinha do pote atual é válida:
 * como o estado é sempre completável, existe grupo para ela.
 * @throws se o sorteio já acabou ou o time não está no pote atual.
 */
export function sortearTime2027(estado, nome) {
  if (estado.concluido) throw new Error("sortearTime2027: sorteio já concluído");
  const p = estado.poteAtual;
  const bolinhas = estado.restantes[p];
  if (!bolinhas.includes(nome)) {
    throw new Error(`sortearTime2027: ${nome} não está no pote ${p}`);
  }
  const letra = grupoPara(estado, nome);
  if (!letra) throw new Error(`sortearTime2027: sem grupo válido para ${nome}`);
  const grupos = clonarGrupos(estado.grupos);
  grupos[letra][p - 1] = nome;
  const sorteio = { time: nome, pote: p, grupo: letra };
  return avancarPote({
    ...estado,
    grupos,
    restantes: { ...estado.restantes, [p]: bolinhas.filter((t) => t !== nome) },
    historico: [...estado.historico, sorteio],
    ultimo: sorteio,
  });
}

/** Há bolinha para desfazer? (Palmeiras em A1 não conta.) */
export function podeDesfazer2027(estado) {
  return Boolean(estado) && estado.historico.length > 1;
}

/**
 * Desfaz a última bolinha: tira o time do grupo, devolve ao pote (na ordem original),
 * volta `poteAtual` para o pote dele, `ultimo` = anterior do histórico (ou null), `concluido = false`.
 * Sem nada para desfazer (só Palmeiras), devolve o mesmo estado.
 */
export function desfazerUltimo2027(estado) {
  if (!podeDesfazer2027(estado)) return estado;
  const historico = estado.historico.slice(0, -1);
  const { time, pote, grupo } = estado.historico[estado.historico.length - 1];
  const grupos = clonarGrupos(estado.grupos);
  grupos[grupo][pote - 1] = null;
  const volta = new Set([...estado.restantes[pote], time]);
  return {
    ...estado,
    grupos,
    restantes: {
      ...estado.restantes,
      [pote]: estado.potes[pote - 1].filter((t) => volta.has(t)),
    },
    poteAtual: pote,
    historico,
    ultimo: historico.length > 1 ? historico[historico.length - 1] : null,
    concluido: false,
  };
}

/** Completa o pote atual (bolinha a bolinha, mesma regra). */
export function sortearPoteAtual2027(estado, rng = Math.random) {
  if (estado.concluido) return estado;
  const pote = estado.poteAtual;
  let e = estado;
  while (!e.concluido && e.poteAtual === pote) e = sortearProximo2027(e, rng);
  return e;
}

/** Completa o sorteio inteiro. */
export function sortearTudo2027(estado, rng = Math.random) {
  let e = estado;
  while (!e.concluido) e = sortearProximo2027(e, rng);
  return e;
}

/** `{ A: [4 nomes], …, H }` quando concluído; `null` antes. */
export function gruposDoSorteio2027(estado) {
  if (!estado?.concluido) return null;
  return clonarGrupos(estado.grupos);
}

/**
 * Sorteio completo de uma vez (atalho). Assinaturas aceitas:
 * - `sortearGrupos2027(potesResolvidos, rng?)` — com os vencedores reais da Fase 3;
 * - `sortearGrupos2027(rng?)` — legado: pote 4 com os placeholders "Vencedor G1..G4".
 */
export function sortearGrupos2027(potesResolvidos, rng = Math.random) {
  if (typeof potesResolvidos === "function" || potesResolvidos == null) {
    rng = potesResolvidos || Math.random;
    potesResolvidos = potesComFase3(SLOTS_FASE3);
  }
  return gruposDoSorteio2027(sortearTudo2027(estadoInicialSorteio2027(potesResolvidos), rng));
}

/**
 * Troca os placeholders "Vencedor Gn" pelo clube classificado (se já definido).
 * Útil só para grupos sorteados com placeholders (`sortearGrupos2027()` legado).
 * @param {Record<string, string[]>} grupos
 * @param {(string|null)[]} classificados `montarPreliminares2027(...).classificados`
 */
export function resolverGrupos2027(grupos, classificados) {
  const porSlot = Object.fromEntries(SLOTS_FASE3.map((s, i) => [s, classificados?.[i] || s]));
  return Object.fromEntries(
    Object.entries(grupos).map(([g, times]) => [g, times.map((t) => porSlot[t] ?? t)])
  );
}

/* ------------------------------------------------------------------ */
/* Fase de grupos (copiado da Libertadores 2026)                       */
/* ------------------------------------------------------------------ */

export const JOGOS_POR_RODADA_GRUPO = 2;
export const TOTAL_RODADAS_GRUPO = 6;

/** Id estável do jogo `i` (0..11, ordem de `gerarJogos`) do grupo. Rodada = floor(i/2)+1. */
export function chaveJogoGrupo(grupo, i) {
  return `lib27-${grupo}-${i}`;
}

/** Tabela de jogos do grupo pela posição [1,2,3,4] (mesma ordem da Liberta 2026). */
export function gerarJogos(times) {
  const [A1, A2, A3, A4] = times;
  return [
    { casa: A4, fora: A2 },
    { casa: A3, fora: A1 },
    { casa: A2, fora: A3 },
    { casa: A1, fora: A4 },
    { casa: A2, fora: A1 },
    { casa: A4, fora: A3 },
    { casa: A3, fora: A2 },
    { casa: A4, fora: A1 },
    { casa: A1, fora: A2 },
    { casa: A3, fora: A4 },
    { casa: A1, fora: A3 },
    { casa: A2, fora: A4 },
  ];
}

function placarJogo(placares, grupo, i) {
  const p = placares[chaveJogoGrupo(grupo, i)] || {};
  return { gCasa: p.casa ?? null, gFora: p.fora ?? null };
}

/** Pontos e desempates no confronto direto entre dois times (regra CONMEBOL). */
function confrontoDireto(timeA, timeB, jogos, grupo, placares) {
  let pA = 0;
  let pB = 0;
  let gpA = 0;
  let gcA = 0;
  let gpB = 0;
  let gcB = 0;

  jogos.forEach((j, i) => {
    const envolveA = j.casa === timeA || j.fora === timeA;
    const envolveB = j.casa === timeB || j.fora === timeB;
    if (!envolveA || !envolveB) return;

    const { gCasa, gFora } = placarJogo(placares, grupo, i);
    if (gCasa === null || gFora === null) return;

    const golsA = j.casa === timeA ? gCasa : gFora;
    const golsB = j.casa === timeB ? gCasa : gFora;
    gpA += golsA;
    gcA += golsB;
    gpB += golsB;
    gcB += golsA;

    if (golsA > golsB) pA += 3;
    else if (golsA < golsB) pB += 3;
    else {
      pA += 1;
      pB += 1;
    }
  });

  return { pA, pB, sgA: gpA - gcA, sgB: gpB - gcB, gpA, gpB };
}

function compararPosicaoGrupo(a, b, jogos, grupo, placares) {
  if (b.P !== a.P) return b.P - a.P;

  const h2h = confrontoDireto(a.time, b.time, jogos, grupo, placares);
  if (h2h.pB !== h2h.pA) return h2h.pB - h2h.pA;
  if (h2h.sgB !== h2h.sgA) return h2h.sgB - h2h.sgA;
  if (h2h.gpB !== h2h.gpA) return h2h.gpB - h2h.gpA;

  return b.SG - a.SG || b.GP - a.GP;
}

/**
 * Classificação do grupo. Desempate: pts → confronto direto (pts, SG, GP) → SG → GP.
 * @returns {{ time: string, P, J, V, E, D, GP, GC, SG }[]}
 */
export function calcularTabela(jogos, grupo, placares) {
  const tabela = {};

  jogos.forEach((j, i) => {
    const { casa, fora } = j;
    const { gCasa, gFora } = placarJogo(placares, grupo, i);

    if (!tabela[casa]) tabela[casa] = { P: 0, J: 0, V: 0, E: 0, D: 0, GP: 0, GC: 0 };
    if (!tabela[fora]) tabela[fora] = { P: 0, J: 0, V: 0, E: 0, D: 0, GP: 0, GC: 0 };

    if (gCasa === null || gFora === null) return;

    tabela[casa].J++;
    tabela[fora].J++;
    tabela[casa].GP += gCasa;
    tabela[casa].GC += gFora;
    tabela[fora].GP += gFora;
    tabela[fora].GC += gCasa;

    if (gCasa > gFora) {
      tabela[casa].P += 3;
      tabela[casa].V++;
      tabela[fora].D++;
    } else if (gCasa < gFora) {
      tabela[fora].P += 3;
      tabela[fora].V++;
      tabela[casa].D++;
    } else {
      tabela[casa].P += 1;
      tabela[fora].P += 1;
      tabela[casa].E++;
      tabela[fora].E++;
    }
  });

  const linhas = Object.entries(tabela).map(([time, dados]) => ({
    ...dados,
    time,
    SG: dados.GP - dados.GC,
  }));

  return linhas.sort((a, b) => compararPosicaoGrupo(a, b, jogos, grupo, placares));
}

/** Todos os 96 jogos de grupo com placar completo? */
export function gruposEstaoCompletos(grupos, placares) {
  for (const [grupo, times] of Object.entries(grupos)) {
    const jogos = gerarJogos(times);
    for (let i = 0; i < jogos.length; i++) {
      const p = placares[chaveJogoGrupo(grupo, i)];
      if (p?.casa == null || p?.fora == null) return false;
      if (!Number.isFinite(p.casa) || !Number.isFinite(p.fora)) return false;
    }
  }
  return true;
}

/**
 * 1º e 2º de cada grupo no formato TimeKO (entrada de `sortearOitavas` do knockoutLogic).
 * @returns {{ nome, grupo, pos: 1|2, grpPts, grpSG, grpGP, grpGC }[]}
 */
export function obterClassificados(grupos, placares) {
  const lista = [];
  for (const [grupo, times] of Object.entries(grupos)) {
    const tabela = calcularTabela(gerarJogos(times), grupo, placares);
    tabela.slice(0, 2).forEach((linha, idx) => {
      lista.push({
        nome: linha.time,
        grupo,
        pos: idx + 1,
        grpPts: linha.P,
        grpSG: linha.SG,
        grpGP: linha.GP,
        grpGC: linha.GC,
      });
    });
  }
  return lista;
}

/** Todos os nomes de clube usados neste módulo (para o teste do registro de times). */
export function nomesLiberta2027() {
  return Object.keys(PAIS_LIB27);
}
