import {
  JOGOS_UEL_LIGA,
  PLACARES_OFICIAIS_UEL_LIGA,
  TIMES_UEL_LIGA,
  calcularTabelaUelLiga,
  faseLigaCompletaUel,
  jogosDaRodadaUel,
  placarUelLigaEhOficial,
  rodadaPadraoUel,
  zonaClassificacaoUel,
} from "./uelLiga2627";
import {
  montarChaveamentoUel,
  montarSlotsProvisoriosUel,
  playoffsCompletosUel,
  sortearChaveUel,
} from "./uelChaveamento";
import { vencedorFinal } from "./knockoutLogic";

/** Classificação publicada pela UEFA após a 6ª rodada: [time, pts, SG, GP]. */
const TABELA_UEFA_MD6 = [
  ["Juventus", 16, 14, 20],
  ["Leverkusen", 15, 13, 14],
  ["Benfica", 15, 11, 19],
  ["Bournemouth", 15, 9, 15],
  ["Ferencváros", 13, 7, 12],
  ["NEC", 13, 2, 14],
  ["Union SG", 12, 8, 14],
  ["AZ Alkmaar", 12, 6, 12],
  ["Olympiacos", 11, 1, 7],
  ["Hoffenheim", 10, 5, 13],
  ["Beşiktaş", 10, 0, 13],
  ["Salzburg", 10, -2, 6],
  ["Crystal Palace", 9, 4, 13],
  ["Milan", 9, 2, 11],
  ["Anderlecht", 9, 2, 10],
  ["Viktoria Plzeň", 9, 1, 10],
  ["Rennes", 9, 0, 7],
  ["Lyon", 9, -1, 8],
  ["Celtic", 9, -3, 11],
  ["Real Sociedad", 8, 5, 13],
  ["Levski Sofia", 8, 0, 7],
  ["Sunderland", 8, -3, 5],
  ["Dinamo Zagreb", 7, -2, 6],
  ["Marseille", 7, -3, 4],
  ["Torreense", 6, -4, 10],
  ["Celje", 6, -4, 6],
  ["Omonia", 6, -5, 9],
  ["OFI", 6, -6, 7],
  ["Jagiellonia", 5, -3, 7],
  ["Lech Poznań", 5, -9, 6],
  ["Sparta Praha", 4, -3, 8],
  ["Celta", 4, -3, 6],
  ["Sturm Graz", 4, -6, 4],
  ["Lillestrøm", 3, -8, 5],
  ["Hapoel Beer-Sheva", 1, -12, 3],
  ["Ararat-Armenia", 0, -13, 6],
];

const todosOsJogos = (placar) =>
  Object.fromEntries(JOGOS_UEL_LIGA.map((j) => [j.id, placar(j)]));

/** Tabela fictícia: "T1" (1º) … "T36" (36º). */
const TABELA_FICTICIA = Array.from({ length: 36 }, (_, i) => ({
  nome: `T${i + 1}`,
  pts: 36 - i,
  sg: 0,
  gp: 0,
  gc: 0,
}));

const numero = (time) => Number(time.nome.slice(1));

/** Preenche ida e volta de cada confronto com vitória do lado escolhido. */
function vencer(ties, placares, escolher) {
  for (const t of ties) {
    const a = escolher(t) === t.sideA;
    placares[`${t.id}-ida`] = a ? { casa: 1, fora: 0 } : { casa: 0, fora: 1 };
    placares[`${t.id}-volta`] = a ? { casa: 0, fora: 1 } : { casa: 1, fora: 0 };
  }
}

describe("fase de liga", () => {
  test("144 jogos: 18 por rodada, cada time joga uma vez por rodada, 4 em casa e 4 fora", () => {
    expect(new Set(TIMES_UEL_LIGA).size).toBe(36);
    expect(JOGOS_UEL_LIGA).toHaveLength(144);
    expect(new Set(JOGOS_UEL_LIGA.map((j) => j.id)).size).toBe(144);
    for (let r = 1; r <= 8; r++) {
      const times = jogosDaRodadaUel(r).flatMap((j) => [j.casa, j.fora]);
      expect([...times].sort()).toEqual([...TIMES_UEL_LIGA].sort());
    }
    for (const t of TIMES_UEL_LIGA) {
      expect(JOGOS_UEL_LIGA.filter((j) => j.casa === t)).toHaveLength(4);
      const adversarios = JOGOS_UEL_LIGA.filter((j) => j.casa === t || j.fora === t).map((j) =>
        j.casa === t ? j.fora : j.casa
      );
      expect(new Set(adversarios).size).toBe(8);
    }
  });

  test("oficiais = rodadas 1–6 completas; abre na 7ª", () => {
    expect(Object.keys(PLACARES_OFICIAIS_UEL_LIGA)).toHaveLength(108);
    for (const j of JOGOS_UEL_LIGA) expect(placarUelLigaEhOficial(j.id)).toBe(j.rodada <= 6);
    expect(rodadaPadraoUel()).toBe(7);
    expect(faseLigaCompletaUel(PLACARES_OFICIAIS_UEL_LIGA)).toBe(false);
  });

  test("tabela confere com a da UEFA após a 6ª rodada", () => {
    const tabela = calcularTabelaUelLiga(PLACARES_OFICIAIS_UEL_LIGA);
    expect(tabela.map((r) => [r.nome, r.pts, r.sg, r.gp])).toEqual(TABELA_UEFA_MD6);
    expect(tabela.every((r) => r.j === 6)).toBe(true);
  });

  test("gols fora desempatam antes do nome", () => {
    const [j1] = jogosDaRodadaUel(1);
    const tabela = calcularTabelaUelLiga({ [j1.id]: { casa: 1, fora: 1 } });
    expect(tabela[0].nome).toBe(j1.fora);
    expect(tabela[1].nome).toBe(j1.casa);
  });

  test("campanha dos adversários só desempata com a liga completa", () => {
    // Todos os jogos 0-0, menos um: os 34 que empataram tudo ficam iguais nos critérios 1–5.
    const alvo = JOGOS_UEL_LIGA[0];
    const cheio = todosOsJogos((j) =>
      j === alvo ? { casa: 1, fora: 0 } : { casa: 0, fora: 0 }
    );
    const iguais = (tabela) => tabela.filter((r) => r.nome !== alvo.casa && r.nome !== alvo.fora);
    const porNome = (l) => [...l].sort((a, b) => a.nome.localeCompare(b.nome, "pt"));

    const completa = iguais(calcularTabelaUelLiga(cheio));
    expect(completa.map((r) => r.advPts)).toEqual(
      completa.map((r) => r.advPts).sort((a, b) => b - a)
    );
    expect(completa).not.toEqual(porNome(completa));

    const ultimo = JOGOS_UEL_LIGA[143];
    const parcial = { ...cheio, [ultimo.id]: { casa: null, fora: null } };
    const oito = iguais(calcularTabelaUelLiga(parcial)).filter((r) => r.j === 8);
    expect(oito).toEqual(porNome(oito));
  });

  test("zonas", () => {
    expect([1, 8, 9, 24, 25, 36].map(zonaClassificacaoUel)).toEqual([
      "r16",
      "r16",
      "playoff",
      "playoff",
      "out",
      "out",
    ]);
  });
});

describe("chaveamento", () => {
  const FAIXAS_PO = [
    [[21, 22], [11, 12], [5, 6]],
    [[19, 20], [13, 14], [3, 4]],
    [[23, 24], [9, 10], [7, 8]],
    [[17, 18], [15, 16], [1, 2]],
  ];

  test.each([
    ["sempre o primeiro", () => 0],
    ["sempre o segundo", () => 0.9],
    ["aleatório", Math.random],
  ])("sorteio respeita os pares do Anexo B (%s)", (_, rng) => {
    const { po, r16Seeds } = sortearChaveUel(TABELA_FICTICIA, rng);
    po.forEach((tie, i) => {
      const [uns, seed, top] = FAIXAS_PO[i % 4];
      expect(uns).toContain(numero(tie.sideA));
      expect(seed).toContain(numero(tie.sideB));
      expect(top).toContain(numero(r16Seeds[i]));
      expect(tie.volta.mandante).toBe(tie.sideB);
    });
    const todos = [...po.flatMap((t) => [t.sideA, t.sideB]), ...r16Seeds].map(numero);
    expect(todos.sort((a, b) => a - b)).toEqual(Array.from({ length: 24 }, (_x, i) => i + 1));
  });

  test("quem elimina o cabeça de chave herda o mando (art. 19.04)", () => {
    const sorteio = sortearChaveUel(TABELA_FICTICIA, () => 0);
    const p = {};
    const favorito = (t) => (numero(t.sideA) < numero(t.sideB) ? t.sideA : t.sideB);

    // T19 passa pelo playoff e elimina T3; T17 elimina T1. O resto segue a classificação.
    const zebras = ["T19", "T17"];
    const escolher = (t) =>
      [t.sideA, t.sideB].find((x) => zebras.includes(x.nome)) || favorito(t);

    vencer(sorteio.po, p, escolher);
    expect(playoffsCompletosUel(sorteio, p)).toBe(true);
    vencer(montarChaveamentoUel(sorteio, p).r16, p, escolher);

    const { qf } = montarChaveamentoUel(sorteio, p);
    // T5 (melhor colocado) × T19 (herdou a vaga do 3º): a volta é do T19.
    expect([qf[0].ida.mandante.nome, qf[0].volta.mandante.nome]).toEqual(["T5", "T19"]);
    expect([qf[1].ida.mandante.nome, qf[1].volta.mandante.nome]).toEqual(["T7", "T17"]);

    // Semi: T5 elimina T19 e enfrenta T17, que herdou a posição do 1º.
    vencer(qf, p, (t) => (t.sideA.nome === "T5" ? t.sideA : escolher(t)));
    const { sf } = montarChaveamentoUel(sorteio, p);
    expect([sf[0].ida.mandante.nome, sf[0].volta.mandante.nome]).toEqual(["T5", "T17"]);

    vencer(sf, p, escolher);
    const [final] = montarChaveamentoUel(sorteio, p).f;
    expect([final.sideA.nome, final.sideB.nome]).toEqual(["T17", "T2"]);
    expect(vencedorFinal(final, { "uel-f-0": { a: 1, b: 1 }, "uel-f-0-pen": { a: 4, b: 3 } }).nome).toBe(
      "T17"
    );
  });

  test("sem sorteio, tudo aguarda; provisório mostra os pares", () => {
    const chave = montarChaveamentoUel(null, {});
    expect([chave.po, chave.r16, chave.qf, chave.sf, chave.f].map((f) => f.length)).toEqual([
      8, 8, 4, 2, 1,
    ]);
    expect(chave.sorteado).toBe(false);
    expect(chave.r16.every((t) => t.sideA === null && t.sideB === null)).toBe(true);
    expect(playoffsCompletosUel(null, {})).toBe(false);

    const { po } = montarSlotsProvisoriosUel(TABELA_FICTICIA);
    expect(
      po.map(({ provisional: x }) => [x.uns, x.seed, x.faces].map((l) => l.map(numero)))
    ).toEqual(FAIXAS_PO);
  });

  test("pênaltis empatados no playoff deixam a oitava pendente", () => {
    const sorteio = sortearChaveUel(TABELA_FICTICIA, () => 0);
    const chave = montarChaveamentoUel(sorteio, {
      "uel-po-0-ida": { casa: 1, fora: 0 },
      "uel-po-0-volta": { casa: 1, fora: 0 },
      "uel-po-0-pen": { a: 3, b: 3 },
    });
    expect(chave.r16[0]).toMatchObject({ pendingTie: true, waitingPo: true, sideA: null });
    expect(chave.r16[0].seedSide.nome).toBe("T5");
  });
});
