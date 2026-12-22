import {
  GRUPOS_GAU,
  TIMES_GAU,
  JOGOS_GAU,
  JOGOS_QUADRANGULAR_GAU,
  PLACARES_OFICIAIS_GAU,
  INTERIOR_GAU,
  grupoDoTimeGau,
  calcularTabelaGau,
  classificatoriaConcluidaGau,
  montarChaveGau,
  calcularQuadrangularGau,
  classificacaoFinalGau,
  campeaoInteriorGau,
  rodadaPadraoGau,
  zonaClassificacaoGau,
  zonaFinalGau,
} from "./gauchao2027";

/** Força de cada clube para gerar placares determinísticos. */
const FORCA = {
  Grêmio: 11, Caxias: 9, Guarany: 4, "Passo Fundo": 3, Monsoon: 6, "São José": 7,
  Internacional: 12, Juventude: 10, "Brasil-Pel": 8, Ypiranga: 5, "Novo Hamburgo": 2, "São Luiz": 1,
};

function classificatoriaPorForca() {
  const p = {};
  for (const j of JOGOS_GAU) {
    const dif = FORCA[j.casa] - FORCA[j.fora];
    p[j.id] = dif > 0 ? { casa: 1 + (dif > 5 ? 2 : 0), fora: 0 } : { casa: 0, fora: dif < 0 ? 1 : 0 };
    if (dif === 0) p[j.id] = { casa: 1, fora: 1 };
  }
  return p;
}

describe("calendário da Classificatória", () => {
  test("36 jogos, ids únicos, só entre grupos, cada par uma vez", () => {
    expect(JOGOS_GAU).toHaveLength(36);
    expect(new Set(JOGOS_GAU.map((j) => j.id)).size).toBe(36);
    const pares = new Set();
    for (const j of JOGOS_GAU) {
      expect(grupoDoTimeGau(j.casa)).not.toBeNull();
      expect(grupoDoTimeGau(j.casa)).not.toBe(grupoDoTimeGau(j.fora));
      const par = [j.casa, j.fora].sort().join("|");
      expect(pares.has(par)).toBe(false);
      pares.add(par);
    }
  });

  test("12 times distintos por rodada; 3 mandos por time", () => {
    for (let r = 1; r <= 6; r++) {
      const ts = JOGOS_GAU.filter((j) => j.rodada === r).flatMap((j) => [j.casa, j.fora]);
      expect(new Set(ts).size).toBe(12);
    }
    for (const t of TIMES_GAU) {
      expect(JOGOS_GAU.filter((j) => j.casa === t)).toHaveLength(3);
    }
  });

  test("oficiais usam ids existentes", () => {
    const ids = new Set([
      ...JOGOS_GAU.map((j) => j.id),
      ...JOGOS_QUADRANGULAR_GAU.map((j) => j.id),
    ]);
    for (const id of Object.keys(PLACARES_OFICIAIS_GAU)) {
      const base = id.replace(/-(ida|volta|pen)$/, "");
      expect(ids.has(id) || /^gau-(qf|sf|f|tf-sf|tf-f)-\d$/.test(base)).toBe(true);
    }
  });

  test("Interior = todos menos a dupla Gre-Nal", () => {
    expect(INTERIOR_GAU).toHaveLength(10);
    expect(INTERIOR_GAU).toContain("São José");
    expect(INTERIOR_GAU).toContain("Monsoon");
  });
});

describe("tabela por grupo", () => {
  test("vazia → ordem alfabética, rodada padrão 1", () => {
    const t = calcularTabelaGau({});
    expect(t.A.map((l) => l.nome)).toEqual([...GRUPOS_GAU.A].sort((a, b) => a.localeCompare(b, "pt")));
    expect(rodadaPadraoGau({})).toBe(1);
  });

  test("vitórias desempatam antes do saldo", () => {
    // Grêmio: 1V 1D (3-0, 0-1) = 3 pts, SG +2. Caxias: 3E (0-0) = 3 pts, SG 0. Guarany: 1V (1-0) 2D (0-3, 0-3) = 3 pts, SG -5.
    const p = {
      "gau-r1-1": { casa: 3, fora: 0 }, // Grêmio x Ypiranga
      "gau-r2-3": { casa: 1, fora: 0 }, // Novo Hamburgo x Grêmio
      "gau-r1-5": { casa: 0, fora: 0 }, // Caxias x São Luiz
      "gau-r2-0": { casa: 0, fora: 0 }, // Brasil-Pel x Caxias
      "gau-r3-3": { casa: 0, fora: 0 }, // Novo Hamburgo x Caxias
      "gau-r1-4": { casa: 1, fora: 0 }, // Guarany x Juventude
      "gau-r2-5": { casa: 3, fora: 0 }, // Ypiranga x Guarany
      "gau-r3-0": { casa: 3, fora: 0 }, // Internacional x Guarany
    };
    const a = calcularTabelaGau(p).A;
    expect(a.slice(0, 3).map((l) => l.nome)).toEqual(["Grêmio", "Guarany", "Caxias"]);
    expect(a[0]).toMatchObject({ pts: 3, v: 1, sg: 2, pos: 1 });
    expect(zonaClassificacaoGau(4)).toBe("quartas");
    expect(zonaClassificacaoGau(5)).toBe("quadrangular");
  });
});

describe("mata-mata", () => {
  test("quartas só com a Classificatória concluída", () => {
    const c = montarChaveGau({});
    expect(c.classificatoriaConcluida).toBe(false);
    expect(c.qf.every((t) => t.sideA === null)).toBe(true);
    expect(c.f.sideA).toBeNull();
  });

  test("fluxo completo: quartas, semis por campanha, final, Farroupilha, classificação", () => {
    const p = classificatoriaPorForca();
    expect(classificatoriaConcluidaGau(p)).toBe(true);
    const tab = calcularTabelaGau(p);
    expect(tab.A.map((l) => l.nome)).toEqual(["Grêmio", "Caxias", "São José", "Monsoon", "Guarany", "Passo Fundo"]);
    expect(tab.B.map((l) => l.nome)).toEqual(["Internacional", "Juventude", "Brasil-Pel", "Ypiranga", "Novo Hamburgo", "São Luiz"]);

    let c = montarChaveGau(p);
    expect(c.qf.map((t) => [t.sideA.nome, t.sideB.nome])).toEqual([
      ["Grêmio", "Monsoon"],
      ["Caxias", "São José"],
      ["Internacional", "Ypiranga"],
      ["Juventude", "Brasil-Pel"],
    ]);
    expect(c.sf[0].sideA).toBeNull();

    // Quartas: Monsoon vence o Grêmio fora; Caxias x São José 1-1 e São José nos pênaltis;
    // Inter e Juventude vencem.
    Object.assign(p, {
      "gau-qf-0": { a: 0, b: 1 },
      "gau-qf-1": { a: 1, b: 1 },
      "gau-qf-1-pen": { a: 3, b: 4 },
      "gau-qf-2": { a: 2, b: 0 },
      "gau-qf-3": { a: 1, b: 0 },
    });
    c = montarChaveGau(p);
    // Empate nos pênaltis = 1 ponto para cada na campanha.
    expect(c.campanhas.qf["São José"].e).toBe(tab.A[2].e + 1);
    expect(c.vencedores.qf.map((w) => w.nome)).toEqual(["Monsoon", "São José", "Internacional", "Juventude"]);

    // Campanha (Classif. + quartas): Inter 18+3, Juventude 15+3 ... → SF0 Inter x 4ª, SF1 Juventude x 3ª.
    const ordem = ["Internacional", "Juventude", "São José", "Monsoon"]
      .map((n) => c.campanhas.qf[n])
      .sort((a, b) => b.pts - a.pts || b.v - a.v || b.sg - a.sg || b.gp - a.gp);
    expect(c.sf[0].sideA.nome).toBe(ordem[0].nome);
    expect(c.sf[0].sideB.nome).toBe(ordem[3].nome);
    expect(c.sf[1].sideA.nome).toBe(ordem[1].nome);
    expect(c.sf[1].sideB.nome).toBe(ordem[2].nome);
    // 2º jogo na casa da melhor campanha.
    expect(c.sf[0].volta.mandante.nome).toBe(c.sf[0].sideA.nome);
    expect(c.sf[0].ida.mandante.nome).toBe(c.sf[0].sideB.nome);

    // Farroupilha com os perdedores das quartas.
    expect(c.tfSf.flatMap((t) => [t.sideA.nome, t.sideB.nome]).sort()).toEqual(
      ["Grêmio", "Caxias", "Ypiranga", "Brasil-Pel"].sort()
    );

    // Semis: os mandantes da volta (melhores) passam; SF1 empata no agregado e vai aos pênaltis.
    const sf0 = c.sf[0];
    const sf1 = c.sf[1];
    Object.assign(p, {
      [`${sf0.id}-ida`]: { casa: 0, fora: 1 },
      [`${sf0.id}-volta`]: { casa: 2, fora: 0 },
      [`${sf1.id}-ida`]: { casa: 2, fora: 0 },
      [`${sf1.id}-volta`]: { casa: 2, fora: 0 },
      [`${sf1.id}-pen`]: { a: 5, b: 4 },
    });
    // Farroupilha: semis e final.
    const tf0 = c.tfSf[0];
    const tf1 = c.tfSf[1];
    Object.assign(p, {
      [`${tf0.id}-ida`]: { casa: 1, fora: 1 },
      [`${tf0.id}-volta`]: { casa: 1, fora: 0 },
      [`${tf1.id}-ida`]: { casa: 3, fora: 0 },
      [`${tf1.id}-volta`]: { casa: 0, fora: 0 },
    });
    c = montarChaveGau(p);
    expect(c.vencedores.sf.map((w) => w.nome)).toEqual([sf0.sideA.nome, sf1.sideA.nome]);
    expect(c.vencedores.tfSf.map((w) => w.nome)).toEqual([tf0.sideA.nome, tf1.sideB.nome]);
    expect(c.f.tipo).toBe("duas");
    expect([c.f.sideA.nome, c.f.sideB.nome].sort()).toEqual([sf0.sideA.nome, sf1.sideA.nome].sort());
    // Mando da volta da final = melhor campanha (Classif. + quartas + semi).
    const cf = c.campanhas.sf;
    const melhorFinal = [c.f.sideA.nome, c.f.sideB.nome].sort(
      (x, y) => cf[y].pts - cf[x].pts || cf[y].v - cf[x].v || cf[y].sg - cf[x].sg
    )[0];
    expect(c.f.volta.mandante.nome).toBe(melhorFinal);

    Object.assign(p, {
      "gau-f-0-ida": { casa: 1, fora: 0 },
      "gau-f-0-volta": { casa: 0, fora: 2 },
      "gau-tf-f-0-ida": { casa: 0, fora: 0 },
      "gau-tf-f-0-volta": { casa: 0, fora: 0 },
      "gau-tf-f-0-pen": { a: 2, b: 4 },
    });
    c = montarChaveGau(p);
    expect(c.campeao.nome).toBe(c.f.ida.mandante.nome); // venceu 1-0 em casa e 2-0 fora
    expect(c.vice.nome).toBe(c.f.sideA.nome === c.campeao.nome ? c.f.sideB.nome : c.f.sideA.nome);
    expect(c.campeaoFarroupilha.nome).toBe(c.tfF.sideB.nome);

    // Quadrangular: 5ºA Guarany, 5ºB Novo Hamburgo, 6ºA Passo Fundo, 6ºB São Luiz.
    let q = calcularQuadrangularGau(p);
    expect(q.pronto).toBe(true);
    expect(new Set(Object.values(q.slots))).toEqual(
      new Set(["Guarany", "Novo Hamburgo", "Passo Fundo", "São Luiz"])
    );
    expect(q.tabela.every((l) => l.pts === 0)).toBe(true); // pontos zerados
    expect(classificacaoFinalGau(p)[8].nome).toBeNull();
    // Os 5º colocados vencem os 6º; jogos entre iguais empatam → 6º colocados caem.
    for (const j of q.jogos) {
      const casa5 = j.casaSlot.startsWith("5");
      const fora5 = j.foraSlot.startsWith("5");
      p[j.id] = casa5 && !fora5 ? { casa: 2, fora: 0 } : fora5 && !casa5 ? { casa: 0, fora: 2 } : { casa: 1, fora: 1 };
    }
    q = calcularQuadrangularGau(p);
    expect(q.concluido).toBe(true);
    expect(new Set(q.rebaixados)).toEqual(new Set([q.slots["6a"], q.slots["6b"]]));

    const fin = classificacaoFinalGau(p);
    expect(fin).toHaveLength(12);
    expect(fin.every((l) => l.nome)).toBe(true);
    expect(new Set(fin.map((l) => l.nome)).size).toBe(12);
    expect(fin[0].nome).toBe(c.campeao.nome);
    expect(fin[4].nome).toBe(c.campeaoFarroupilha.nome);
    expect(fin.slice(10).map((l) => l.nome).sort()).toEqual([...q.rebaixados].sort());
    expect(zonaFinalGau(5)).toBe("copaDoBrasil");
    expect(zonaFinalGau(11)).toBe("rebaixamento");

    // Campeão do Interior: 1º do Interior a partir do 3º lugar.
    const esperado = fin.slice(2).find((l) => INTERIOR_GAU.includes(l.nome)).nome;
    expect(campeaoInteriorGau(p)).toBe(esperado);
  });

  test("pênaltis empatados deixam a fase seguinte pendente", () => {
    const p = classificatoriaPorForca();
    Object.assign(p, {
      "gau-qf-0": { a: 0, b: 0 },
      "gau-qf-0-pen": { a: 3, b: 3 },
      "gau-qf-1": { a: 1, b: 0 },
      "gau-qf-2": { a: 1, b: 0 },
      "gau-qf-3": { a: 1, b: 0 },
    });
    const c = montarChaveGau(p);
    expect(c.vencedores.qf[0]).toBe("tie");
    expect(c.sf[0]).toMatchObject({ sideA: null, pendingTie: true });
    expect(c.tfSf[0]).toMatchObject({ sideA: null, pendingTie: true });
  });
});
