import {
  GRUPOS_WCF27,
  JOGOS_WCF27,
  LETRAS_GRUPOS_WCF27,
  PLACARES_OFICIAIS_WCF27,
  RANKING_FIFA_WCF27,
  REPESCAGEM_WCF27,
  SELECOES_WCF27,
  VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27,
  assinaturaClassificadasWcf27,
  calcularTabelaWcf27,
  classificadasWcf27,
  deveZerarChaveWcf27,
  escolhasIniciaisWcf27,
  gruposConcluidosWcf27,
  jogosDaRodadaWcf27,
  jogosDoGrupoWcf27,
  jogosSimulaveisWcf27,
  montarChaveWcf27,
  repescagemWcf27EhOficial,
  rodadaPadraoWcf27,
  vencedoraRepescagemWcf27,
  zerarMataMataWcf27,
} from "./copaFeminina2027";

const ESCOLHAS = { "wcf27-po-1": "Áustria", "wcf27-po-2": "Venezuela", "wcf27-po-3": "Haiti" };

/** Placares do grupo a partir de [timeA, golsA, golsB, timeB], em qualquer ordem de mando. */
function placaresDe(grupo, resultados, escolhas = ESCOLHAS) {
  const jogos = jogosDoGrupoWcf27(grupo, escolhas);
  const p = {};
  for (const [a, ga, gb, b] of resultados) {
    const jogo = jogos.find((j) => [j.casa, j.fora].includes(a) && [j.casa, j.fora].includes(b));
    p[jogo.id] = jogo.casa === a ? { casa: ga, fora: gb } : { casa: gb, fora: ga };
  }
  return p;
}

const ordem = (grupo, placares, escolhas = ESCOLHAS) =>
  calcularTabelaWcf27(grupo, placares, escolhas).map((l) => l.nome);

/** Todos os grupos: melhor posição do sorteio vence por 1 a 0 → ordem final = posições 1 a 4. */
function todosOsGrupos() {
  const p = {};
  for (const j of JOGOS_WCF27) {
    const pos = (slot) => GRUPOS_WCF27[j.grupo].indexOf(slot);
    p[j.id] = pos(j.casa) < pos(j.fora) ? { casa: 1, fora: 0 } : { casa: 0, fora: 1 };
  }
  return p;
}

describe("calendário", () => {
  test("48 jogos, ids e números da FIFA únicos, 3 jogos por seleção", () => {
    expect(JOGOS_WCF27).toHaveLength(48);
    expect(new Set(JOGOS_WCF27.map((j) => j.id)).size).toBe(48);
    expect(JOGOS_WCF27.map((j) => j.fifa).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 48 }, (_, i) => i + 1)
    );
    for (const g of LETRAS_GRUPOS_WCF27) {
      for (const slot of GRUPOS_WCF27[g]) {
        expect(JOGOS_WCF27.filter((j) => j.casa === slot || j.fora === slot)).toHaveLength(3);
        for (const r of [1, 2, 3]) {
          expect(
            JOGOS_WCF27.filter((j) => j.rodada === r && [j.casa, j.fora].includes(slot))
          ).toHaveLength(1);
        }
      }
    }
  });

  test("3ª rodada de cada grupo é simultânea", () => {
    for (const g of LETRAS_GRUPOS_WCF27) {
      const [a, b] = jogosDaRodadaWcf27(g, 3, ESCOLHAS);
      expect([a.data, a.hora]).toEqual([b.data, b.hora]);
    }
  });

  test("35 seleções possíveis, todas no ranking e com posições distintas", () => {
    expect(new Set(SELECOES_WCF27).size).toBe(35);
    expect(Object.keys(RANKING_FIFA_WCF27).sort()).toEqual([...SELECOES_WCF27].sort());
    expect(new Set(Object.values(RANKING_FIFA_WCF27)).size).toBe(35);
  });
});

describe("desempate (REG 13.1)", () => {
  test("empate duplo: confronto direto antes do saldo geral", () => {
    const p = placaresDe("B", [
      ["Marrocos", 1, 0, "Inglaterra"],
      ["Inglaterra", 5, 0, "Colômbia"],
      ["Inglaterra", 5, 0, "Dinamarca"],
      ["Colômbia", 1, 0, "Marrocos"],
      ["Marrocos", 1, 0, "Dinamarca"],
      ["Dinamarca", 1, 0, "Colômbia"],
    ]);
    const t = calcularTabelaWcf27("B", p, ESCOLHAS);
    expect(t.slice(0, 2).map((l) => [l.nome, l.pts, l.sg])).toEqual([
      ["Marrocos", 6, 1],
      ["Inglaterra", 6, 9],
    ]);
  });

  test("empate triplo: reaplica a–c só entre as que seguem iguais", () => {
    // Entre as três: Inglaterra +2; Marrocos e Colômbia iguais (-1, 2 gols).
    // Reaplicado só entre elas, Marrocos (2 a 0) passa, embora a Colômbia tenha saldo geral melhor.
    const p = placaresDe("B", [
      ["Inglaterra", 3, 0, "Marrocos"],
      ["Marrocos", 2, 0, "Colômbia"],
      ["Colômbia", 2, 1, "Inglaterra"],
      ["Inglaterra", 1, 0, "Dinamarca"],
      ["Marrocos", 1, 0, "Dinamarca"],
      ["Colômbia", 5, 0, "Dinamarca"],
    ]);
    expect(ordem("B", p)).toEqual(["Inglaterra", "Marrocos", "Colômbia", "Dinamarca"]);
  });

  const circular = [
    ["Inglaterra", 1, 0, "Marrocos"],
    ["Marrocos", 1, 0, "Colômbia"],
    ["Colômbia", 1, 0, "Inglaterra"],
  ];

  test("empate triplo circular: saldo geral, depois gols, depois ranking", () => {
    const contraDinamarca = (ing, mar, col) =>
      placaresDe("B", [
        ...circular,
        ["Inglaterra", ...ing, "Dinamarca"],
        ["Marrocos", ...mar, "Dinamarca"],
        ["Colômbia", ...col, "Dinamarca"],
      ]);
    // d) saldo geral; as outras duas seguem para o ranking, sem voltar ao confronto direto
    expect(ordem("B", contraDinamarca([1, 0], [2, 0], [1, 0]))).toEqual([
      "Marrocos",
      "Inglaterra",
      "Colômbia",
      "Dinamarca",
    ]);
    // sem reinício: Marrocos venceu a Colômbia, mas o ranking decide
    expect(ordem("B", contraDinamarca([2, 0], [1, 0], [1, 0]))).toEqual([
      "Inglaterra",
      "Colômbia",
      "Marrocos",
      "Dinamarca",
    ]);
    // e) gols marcados
    expect(ordem("B", contraDinamarca([1, 0], [2, 1], [1, 0]))[0]).toBe("Marrocos");
    // g) ranking: Inglaterra 2, Colômbia 22, Marrocos 65
    expect(ordem("B", contraDinamarca([1, 0], [1, 0], [1, 0]))).toEqual([
      "Inglaterra",
      "Colômbia",
      "Marrocos",
      "Dinamarca",
    ]);
  });
});

describe("repescagem", () => {
  const abertas = escolhasIniciaisWcf27();

  test("vaga aberta: rótulo com as duas, só os 3 jogos dela bloqueados e sem contar placar", () => {
    const jogos = jogosDoGrupoWcf27("A", abertas);
    const bloqueados = jogos.filter((j) => !j.liberado);
    expect(bloqueados).toHaveLength(3);
    for (const j of bloqueados) expect([j.casa, j.fora]).toContain("Áustria ou El Salvador");

    const p = Object.fromEntries(jogos.map((j) => [j.id, { casa: 2, fora: 1 }]));
    const linha = (e, nome) => calcularTabelaWcf27("A", p, e).find((l) => l.nome === nome);
    expect(linha(abertas, "Áustria ou El Salvador")).toMatchObject({ aberta: true, j: 0, pts: 0 });
    expect(linha(abertas, "Brasil").j).toBe(2);
    expect(linha(ESCOLHAS, "Áustria").j).toBe(3);
    expect(linha(ESCOLHAS, "Brasil").j).toBe(3);
  });

  test("simuláveis: só liberados, não oficiais e com lado vazio", () => {
    expect(jogosSimulaveisWcf27("A", {}, abertas).map((j) => j.id)).toEqual([
      "wcf27-A-0",
      "wcf27-A-2",
      "wcf27-A-5",
    ]);
    const p = { "wcf27-A-0": { casa: 1, fora: 0 }, "wcf27-A-2": { casa: 1, fora: null } };
    expect(jogosSimulaveisWcf27("A", p, abertas).map((j) => j.id)).toEqual([
      "wcf27-A-2",
      "wcf27-A-5",
    ]);
    expect(jogosSimulaveisWcf27("A", {}, ESCOLHAS)).toHaveLength(6);
  });

  test("troca mantém os placares e a campanha, muda só o nome", () => {
    const p = todosOsGrupos();
    const troca = { ...ESCOLHAS, "wcf27-po-3": "Gana" };
    const [haiti, gana] = [ESCOLHAS, troca].map((e) => calcularTabelaWcf27("E", p, e)[1]);
    expect([haiti.nome, gana.nome]).toEqual(["Haiti", "Gana"]);
    expect({ ...haiti, nome: "" }).toEqual({ ...gana, nome: "" });
  });

  test("escolha inválida é ignorada; oficial prevalece e trava", () => {
    expect(vencedoraRepescagemWcf27("wcf27-po-1", { "wcf27-po-1": "Gana" })).toBeNull();
    expect(repescagemWcf27EhOficial("wcf27-po-1")).toBe(false);
    VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27["wcf27-po-1"] = "El Salvador";
    try {
      expect(repescagemWcf27EhOficial("wcf27-po-1")).toBe(true);
      expect(vencedoraRepescagemWcf27("wcf27-po-1", ESCOLHAS)).toBe("El Salvador");
      expect(escolhasIniciaisWcf27()["wcf27-po-1"]).toBe("El Salvador");
    } finally {
      delete VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27["wcf27-po-1"];
    }
  });

  test("rodada padrão: primeira com pendência ou vaga aberta", () => {
    expect(rodadaPadraoWcf27("B", {}, abertas)).toBe(1);
    expect(rodadaPadraoWcf27("B", todosOsGrupos(), abertas)).toBe(3);
    expect(rodadaPadraoWcf27("A", todosOsGrupos(), abertas)).toBe(1);
  });
});

describe("mata-mata", () => {
  const grupos = todosOsGrupos();

  test("só abre com as 3 vagas e os 48 jogos", () => {
    expect(gruposConcluidosWcf27(grupos, ESCOLHAS)).toBe(true);
    for (const r of REPESCAGEM_WCF27) {
      expect(gruposConcluidosWcf27(grupos, { ...ESCOLHAS, [r.id]: null })).toBe(false);
    }
    const { "wcf27-H-5": _fora, ...faltando } = grupos;
    expect(gruposConcluidosWcf27(faltando, ESCOLHAS)).toBe(false);
    const fechada = montarChaveWcf27(faltando, ESCOLHAS);
    expect(fechada.liberada).toBe(false);
    expect(fechada.r16.every((t) => !t.sideA && !t.sideB)).toBe(true);
  });

  test("cruzamentos do regulamento, pênaltis, 3º lugar e campeã", () => {
    const s = classificadasWcf27(grupos, ESCOLHAS);
    const par = (t) => [t.sideA?.nome, t.sideB?.nome];
    let p = { ...grupos };
    const c0 = montarChaveWcf27(p, ESCOLHAS);
    expect(Object.fromEntries(c0.r16.map((t) => [t.fifa, par(t)]))).toEqual({
      49: [s["1A"].nome, s["2B"].nome],
      50: [s["1C"].nome, s["2D"].nome],
      51: [s["1B"].nome, s["2A"].nome],
      52: [s["1D"].nome, s["2C"].nome],
      53: [s["1E"].nome, s["2F"].nome],
      54: [s["1G"].nome, s["2H"].nome],
      55: [s["1F"].nome, s["2E"].nome],
      56: [s["1H"].nome, s["2G"].nome],
    });

    for (const t of c0.r16) p[t.id] = { a: 1, b: 0 };
    p["wcf27-r16-0"] = { a: 1, b: 1 };
    expect(montarChaveWcf27(p, ESCOLHAS).qf[0].sideA).toBeNull();
    p["wcf27-r16-0-pen"] = { a: 3, b: 3 };
    expect(montarChaveWcf27(p, ESCOLHAS).qf[0].pendingTie).toBe(true);
    p["wcf27-r16-0-pen"] = { a: 3, b: 4 };

    const c1 = montarChaveWcf27(p, ESCOLHAS);
    expect(Object.fromEntries(c1.qf.map((t) => [t.fifa, par(t)]))).toEqual({
      57: [s["2B"].nome, s["1C"].nome],
      58: [s["1E"].nome, s["1G"].nome],
      59: [s["1B"].nome, s["1D"].nome],
      60: [s["1F"].nome, s["1H"].nome],
    });
    for (const t of c1.qf) p[t.id] = { a: 0, b: 2 };
    const c2 = montarChaveWcf27(p, ESCOLHAS);
    expect(c2.sf.map((t) => [t.fifa, ...par(t)])).toEqual([
      [61, s["1C"].nome, s["1G"].nome],
      [62, s["1D"].nome, s["1H"].nome],
    ]);
    p["wcf27-sf-0"] = { a: 2, b: 0 };
    p["wcf27-sf-1"] = { a: 0, b: 1 };
    p["wcf27-3p-0"] = { a: 0, b: 1 };
    p["wcf27-f-0"] = { a: 1, b: 1 };
    p["wcf27-f-0-pen"] = { a: 4, b: 2 };
    const c3 = montarChaveWcf27(p, ESCOLHAS);
    expect(par(c3.terceiro)).toEqual([s["1G"].nome, s["1D"].nome]);
    expect(par(c3.f)).toEqual([s["1C"].nome, s["1H"].nome]);
    expect(c3.campea.nome).toBe(s["1C"].nome);
    expect(c3.vice.nome).toBe(s["1H"].nome);
    expect(c3.terceiraColocada.nome).toBe(s["1D"].nome);
  });

  test("a chave só zera quando a lista ou a posição das 16 muda", () => {
    const base = assinaturaClassificadasWcf27(grupos, ESCOLHAS);
    const assin = (p, e = ESCOLHAS) => assinaturaClassificadasWcf27(p, e);
    // placar diferente, mesma ordem; e troca de seleção eliminada (Áustria é 4ª)
    const goleada = { ...grupos, "wcf27-A-0": { casa: 7, fora: 0 } };
    expect(deveZerarChaveWcf27(base, assin(goleada))).toBe(false);
    expect(deveZerarChaveWcf27(base, assin(grupos, { ...ESCOLHAS, "wcf27-po-1": "El Salvador" }))).toBe(false);
    // edição pela metade
    const incompleto = { ...grupos, "wcf27-A-0": { casa: null, fora: 0 } };
    expect(assin(incompleto)).toBeNull();
    expect(deveZerarChaveWcf27(base, assin(incompleto))).toBe(false);
    // 1º e 2º trocam; e Haiti (2º do E) vira Gana
    const invertido = { ...grupos, "wcf27-A-0": { casa: 0, fora: 1 } };
    expect(deveZerarChaveWcf27(base, assin(invertido))).toBe(true);
    expect(deveZerarChaveWcf27(base, assin(grupos, { ...ESCOLHAS, "wcf27-po-3": "Gana" }))).toBe(true);
  });

  test("zerar remove só o mata-mata não oficial", () => {
    expect(zerarMataMataWcf27(grupos)).toBe(grupos);
    const ko = { "wcf27-r16-0": { a: 1, b: 1 }, "wcf27-r16-0-pen": { a: 5, b: 4 }, "wcf27-f-0": { a: 1, b: 0 } };
    expect(zerarMataMataWcf27({ ...grupos, ...ko })).toEqual(grupos);
    PLACARES_OFICIAIS_WCF27["wcf27-f-0"] = ko["wcf27-f-0"];
    try {
      expect(zerarMataMataWcf27({ ...grupos, ...ko })).toEqual({ ...grupos, "wcf27-f-0": { a: 1, b: 0 } });
    } finally {
      delete PLACARES_OFICIAIS_WCF27["wcf27-f-0"];
    }
  });
});
