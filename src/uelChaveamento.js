/**
 * Europa League 2026/27 — playoffs e mata-mata.
 * Regras: Regulamento UEL 2026/27, art. 19 e Anexo B.
 */
import { vencedorConfrontoDuplo } from "./knockoutLogic";

/** Playoffs, em cada lado da chave: não cabeças de chave (17–24) × cabeças de chave (9–16). */
const PO_SLOTS = [
  { uns: [21, 22], seed: [11, 12] },
  { uns: [19, 20], seed: [13, 14] },
  { uns: [23, 24], seed: [9, 10] },
  { uns: [17, 18], seed: [15, 16] },
];

/** Cabeças de chave das oitavas, na mesma ordem dos playoffs que enfrentam. */
const R16_SEED_SLOTS = [
  [5, 6],
  [3, 4],
  [7, 8],
  [1, 2],
];

function timeDe(tabela, pos) {
  const row = tabela[pos - 1];
  return {
    nome: row.nome,
    grupo: "UEL",
    pos,
    grpPts: row.pts,
    grpSG: row.sg,
    grpGP: row.gp,
    grpGC: row.gc,
  };
}

/**
 * Ida na casa do ramo de cima (`sideA`), volta na casa do ramo de baixo (`sideB`).
 *
 * O ramo de baixo é sempre o do cabeça de chave: 9–16 nos playoffs, 1–8 nas oitavas,
 * 1–4 nas quartas e 1–2 nas semis. Quem elimina um cabeça de chave herda a posição
 * dele (art. 19.04), então o mando vem do ramo, nunca da colocação na liga.
 */
function confronto(id, sideA, sideB) {
  return {
    id,
    tipo: "duas",
    sideA,
    sideB,
    ida: { mandante: sideA, visitante: sideB },
    volta: { mandante: sideB, visitante: sideA },
    pendingTie: false,
  };
}

function aguardando(id, pendingTie = false) {
  return {
    id,
    tipo: "duas",
    sideA: null,
    sideB: null,
    ida: null,
    volta: null,
    pendingTie,
  };
}

function vencedor(tie, placares) {
  return tie.sideA && tie.sideB ? vencedorConfrontoDuplo(tie, placares) : null;
}

/** Fase seguinte: vencedores 0×1, 2×3… na ordem da chave. */
function proximaFase(ties, placares, prefixo) {
  const w = ties.map((t) => vencedor(t, placares));
  return Array.from({ length: ties.length / 2 }, (_, i) => {
    const id = `${prefixo}-${i}`;
    const wa = w[i * 2];
    const wb = w[i * 2 + 1];
    if (wa === "tie" || wb === "tie") return aguardando(id, true);
    return wa && wb ? confronto(id, wa, wb) : aguardando(id);
  });
}

/**
 * Antes do sorteio: 4 blocos, cada um com os dois pares possíveis do playoff
 * (`uns` × `seed`) e o par das oitavas que os vencedores enfrentam (`faces`).
 */
export function montarSlotsProvisoriosUel(tabela) {
  const par = (posicoes) => posicoes.map((pos) => timeDe(tabela, pos));
  return {
    po: PO_SLOTS.map((slot, i) => ({
      id: `uel-po-pair-${i}`,
      provisional: {
        uns: par(slot.uns),
        seed: par(slot.seed),
        faces: par(R16_SEED_SLOTS[i]),
      },
    })),
  };
}

/**
 * Sorteia o lado da chave de cada time de cada par (1/2, 3/4 … 23/24) e fecha de uma
 * vez playoffs e oitavas. Índices 0–3 = lado prata; 4–7 = lado laranja (Anexo B).
 *
 * @param {() => number} [rng] Fonte de aleatoriedade (testes).
 */
export function sortearChaveUel(tabela, rng = Math.random) {
  const sortearPar = ([a, b]) => {
    const par = [timeDe(tabela, a), timeDe(tabela, b)];
    return rng() < 0.5 ? par : par.reverse();
  };
  const uns = PO_SLOTS.map((s) => sortearPar(s.uns));
  const seeds = PO_SLOTS.map((s) => sortearPar(s.seed));
  const top8 = R16_SEED_SLOTS.map(sortearPar);

  const po = [];
  const r16Seeds = [];
  for (let lado = 0; lado < 2; lado++) {
    for (let i = 0; i < PO_SLOTS.length; i++) {
      po.push(confronto(`uel-po-${lado * 4 + i}`, uns[i][lado], seeds[i][lado]));
      r16Seeds.push(top8[i][lado]);
    }
  }
  return { po, r16Seeds };
}

/**
 * Chave completa a partir do sorteio + placares do mata-mata.
 * Sem sorteio, todas as fases voltam como "aguardando".
 */
export function montarChaveamentoUel(sorteio, placares) {
  const po = sorteio
    ? sorteio.po
    : Array.from({ length: 8 }, (_, i) => aguardando(`uel-po-${i}`));

  const r16 = po.map((tie, i) => {
    const id = `uel-r16-${i}`;
    if (!sorteio) return aguardando(id);
    const seed = sorteio.r16Seeds[i];
    const w = vencedor(tie, placares);
    if (w && w !== "tie") return confronto(id, w, seed);
    return { ...aguardando(id, w === "tie"), sideB: seed, waitingPo: true, seedSide: seed };
  });

  const qf = proximaFase(r16, placares, "uel-qf");
  const sf = proximaFase(qf, placares, "uel-sf");
  const [wa, wb] = sf.map((t) => vencedor(t, placares));

  return {
    po,
    r16,
    qf,
    sf,
    // Final em jogo único: sideA = lado prata, mandante nominal (art. 19.05).
    f: [
      {
        id: "uel-f-0",
        tipo: "unica",
        sideA: wa && wa !== "tie" ? wa : null,
        sideB: wb && wb !== "tie" ? wb : null,
        pendingTie: wa === "tie" || wb === "tie",
      },
    ],
    sorteado: Boolean(sorteio),
  };
}

/** Playoffs concluídos (8 vencedores definidos). */
export function playoffsCompletosUel(sorteio, placares) {
  if (!sorteio) return false;
  return sorteio.po.every((tie) => {
    const w = vencedor(tie, placares);
    return w != null && w !== "tie";
  });
}
