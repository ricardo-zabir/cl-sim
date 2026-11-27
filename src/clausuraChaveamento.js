import { stripPos, vencedorFinal } from "./knockoutLogic";

/**
 * Campanha na fase regular (tabela final das zonas A/B) dos 16 classificados.
 * Define o mando: oitavas, quartas e semis na casa do melhor colocado;
 * final em campo neutro.
 */
export const CAMPANHA_CLAUSURA = {
  Instituto: { zona: "A", pos: 1, pts: 34, sg: 11, gp: 26 },
  "Boca Juniors": { zona: "A", pos: 2, pts: 33, sg: 10, gp: 24 },
  Vélez: { zona: "A", pos: 3, pts: 28, sg: 8, gp: 25 },
  "Defensa y Justicia": { zona: "A", pos: 4, pts: 28, sg: 6, gp: 21 },
  Lanús: { zona: "A", pos: 5, pts: 26, sg: 7, gp: 19 },
  "Newell's": { zona: "A", pos: 6, pts: 23, sg: 3, gp: 16 },
  Independiente: { zona: "A", pos: 7, pts: 23, sg: -1, gp: 15 },
  "Gimnasia Mendoza": { zona: "A", pos: 8, pts: 22, sg: 1, gp: 18 },
  "Rosario Central": { zona: "B", pos: 1, pts: 34, sg: 14, gp: 26 },
  "Argentinos Juniors": { zona: "B", pos: 2, pts: 31, sg: 6, gp: 20 },
  Gimnasia: { zona: "B", pos: 3, pts: 31, sg: 5, gp: 25 },
  River: { zona: "B", pos: 4, pts: 26, sg: 7, gp: 21 },
  "Barracas Central": { zona: "B", pos: 5, pts: 26, sg: 4, gp: 17 },
  Belgrano: { zona: "B", pos: 6, pts: 23, sg: 2, gp: 17 },
  "Independiente Rivadavia": { zona: "B", pos: 7, pts: 23, sg: -3, gp: 21 },
  Huracán: { zona: "B", pos: 8, pts: 22, sg: -2, gp: 14 },
};

function timeCla(nome) {
  const c = CAMPANHA_CLAUSURA[nome] || { zona: "?", pos: 99, pts: 0, sg: 0, gp: 0 };
  return {
    nome,
    grupo: c.zona,
    pos: c.pos,
    grpPts: c.pts,
    grpSG: c.sg,
    grpGP: c.gp,
    grpGC: c.gp - c.sg,
  };
}

/**
 * Melhor colocado: posição na zona → pontos → saldo → gols pró.
 * (Entre zonas diferentes com a mesma posição, desempata por pontos/saldo/gols.)
 */
function campanhaMelhor(a, b) {
  const ca = CAMPANHA_CLAUSURA[a.nome];
  const cb = CAMPANHA_CLAUSURA[b.nome];
  if (!ca || !cb) return true;
  if (ca.pos !== cb.pos) return ca.pos < cb.pos;
  if (ca.pts !== cb.pts) return ca.pts > cb.pts;
  if (ca.sg !== cb.sg) return ca.sg > cb.sg;
  return ca.gp >= cb.gp;
}

/** Monta jogo único com o melhor colocado como sideA (= mandante). */
function confrontoComMando(wa, wb, id) {
  const [casa, fora] = campanhaMelhor(wa, wb) ? [wa, wb] : [wb, wa];
  return confrontoUnico({ sideA: casa, sideB: fora, id });
}

/** Jogo único (casa = sideA). Empate → pênaltis via `vencedorFinal`. */
export function confrontoUnico({ sideA, sideB, id }) {
  return {
    id,
    tipo: "unica",
    sideA: stripPos(sideA),
    sideB: stripPos(sideB),
  };
}

/**
 * Oitavas Clausura 2026 — partida única na casa do melhor da fase regular.
 * Ordem: lado esquerdo (0–3), lado direito (4–7).
 * [casa, visitante]
 */
export const CONFRONTOS_OITAVAS_CLAUSURA = [
  ["Instituto", "Huracán"],
  ["River", "Lanús"],
  ["Argentinos Juniors", "Independiente"],
  ["Vélez", "Belgrano"],
  ["Rosario Central", "Gimnasia Mendoza"],
  ["Defensa y Justicia", "Barracas Central"],
  ["Boca Juniors", "Independiente Rivadavia"],
  ["Gimnasia", "Newell's"],
];

/** Emparelhamento das quartas: índices das oitavas. */
const QUARTAS_PARES = [
  { i: 0, j: 1 },
  { i: 2, j: 3 },
  { i: 4, j: 5 },
  { i: 6, j: 7 },
];

function slotVazio(id, pendingTie = false) {
  return {
    id,
    tipo: "unica",
    sideA: null,
    sideB: null,
    pendingTie,
  };
}

export function montarOitavasClausura() {
  return CONFRONTOS_OITAVAS_CLAUSURA.map(([nomeA, nomeB], index) =>
    confrontoUnico({
      sideA: timeCla(nomeA),
      sideB: timeCla(nomeB),
      id: `cla-r16-${index}`,
    })
  );
}

/**
 * Oitavas fixas; quartas/semis/final derivadas dos placares.
 * Tudo em jogo único + pênaltis se empatar. Quartas/semis: sideA = melhor
 * campanha (mandante). Final (neutra): sideA = vencedor da semi 0.
 */
export function montarChaveamentoClausura(oitavasTies, placares) {
  const w16 = oitavasTies.map((t) => vencedorFinal(t, placares));

  const qf = QUARTAS_PARES.map(({ i, j }, index) => {
    const wa = w16[i];
    const wb = w16[j];
    const bad = wa === "tie" || wb === "tie";
    if (!wa || !wb || bad) {
      return slotVazio(`cla-qf-${index}`, bad);
    }
    return confrontoComMando(wa, wb, `cla-qf-${index}`);
  });

  const wQf = qf.map((m) =>
    m.sideA && m.sideB ? vencedorFinal(m, placares) : null
  );

  const sf = [];
  for (let i = 0; i < 2; i++) {
    const wa = wQf[i * 2];
    const wb = wQf[i * 2 + 1];
    const bad = wa === "tie" || wb === "tie";
    if (!wa || !wb || bad) {
      sf.push(slotVazio(`cla-sf-${i}`, bad));
    } else {
      sf.push(confrontoComMando(wa, wb, `cla-sf-${i}`));
    }
  }

  const wSf = sf.map((m) =>
    m.sideA && m.sideB ? vencedorFinal(m, placares) : null
  );
  const wa = wSf[0];
  const wb = wSf[1];
  const badF = wa === "tie" || wb === "tie";
  const f = [
    {
      id: "cla-f-0",
      tipo: "unica",
      sideA: wa && wa !== "tie" ? stripPos(wa) : null,
      sideB: wb && wb !== "tie" ? stripPos(wb) : null,
      pendingTie: badF,
    },
  ];

  return { r16: oitavasTies, qf, sf, f };
}
