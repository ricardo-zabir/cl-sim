import {
  POTES_PAU,
  TIMES_PAU,
  JOGOS_PAU,
  PLACARES_OFICIAIS_PAU,
  poteDoTimePau,
  calcularTabelaPau,
  primeiraFaseConcluidaPau,
  montarChavePau,
  rodadaPadraoPau,
  zonaClassificacaoPau,
} from "./paulistao2027";

/** Adversários de cada clube no REC 2027, art. 5º §3º. */
const ADVERSARIOS_REC = {
  Palmeiras: ["Corinthians", "São Paulo", "Santos", "Red Bull Bragantino", "Capivariano", "Guarani", "Primavera", "Ferroviária"],
  "São Paulo": ["Corinthians", "Palmeiras", "Santos", "São Bernardo", "Mirassol", "Botafogo-SP", "Portuguesa", "Novorizontino"],
  Corinthians: ["Palmeiras", "São Paulo", "Santos", "Noroeste", "Botafogo-SP", "Primavera", "Novorizontino", "Capivariano"],
  Santos: ["Corinthians", "Palmeiras", "São Paulo", "Juventus", "Guarani", "Mirassol", "Red Bull Bragantino", "Portuguesa"],
  Novorizontino: ["Corinthians", "São Paulo", "Capivariano", "Red Bull Bragantino", "Portuguesa", "Juventus", "São Bernardo", "Botafogo-SP"],
  Portuguesa: ["São Paulo", "Santos", "Mirassol", "Juventus", "Ferroviária", "Novorizontino", "Red Bull Bragantino", "Capivariano"],
  "Red Bull Bragantino": ["Santos", "Palmeiras", "Guarani", "Noroeste", "Ferroviária", "Novorizontino", "Portuguesa", "Capivariano"],
  Capivariano: ["Corinthians", "Palmeiras", "Portuguesa", "Red Bull Bragantino", "Primavera", "São Bernardo", "Novorizontino", "Noroeste"],
  Guarani: ["Santos", "Palmeiras", "Red Bull Bragantino", "Ferroviária", "Noroeste", "Botafogo-SP", "Mirassol", "Primavera"],
  "Botafogo-SP": ["Corinthians", "São Paulo", "Novorizontino", "São Bernardo", "Juventus", "Mirassol", "Guarani", "Primavera"],
  Mirassol: ["São Paulo", "Santos", "Portuguesa", "Juventus", "Ferroviária", "Botafogo-SP", "Guarani", "Primavera"],
  Primavera: ["Corinthians", "Palmeiras", "Capivariano", "Noroeste", "São Bernardo", "Botafogo-SP", "Mirassol", "Guarani"],
  "São Bernardo": ["São Paulo", "Novorizontino", "Capivariano", "Botafogo-SP", "Primavera", "Juventus", "Ferroviária", "Noroeste"],
  Noroeste: ["Corinthians", "Red Bull Bragantino", "Capivariano", "Guarani", "Primavera", "São Bernardo", "Juventus", "Ferroviária"],
  Juventus: ["Santos", "Novorizontino", "Portuguesa", "Botafogo-SP", "Mirassol", "São Bernardo", "Ferroviária", "Noroeste"],
  Ferroviária: ["Palmeiras", "Portuguesa", "Red Bull Bragantino", "Mirassol", "Guarani", "São Bernardo", "Juventus", "Noroeste"],
};

/** Força 16 (Palmeiras) … 1 (Juventus), na ordem de TIMES_PAU, para placares determinísticos. */
const FORCA = Object.fromEntries(TIMES_PAU.map((t, i) => [t, TIMES_PAU.length - i]));

function primeiraFasePorForca() {
  const p = {};
  for (const j of JOGOS_PAU) {
    const dif = FORCA[j.casa] - FORCA[j.fora];
    p[j.id] = dif > 0 ? { casa: 2, fora: 0 } : { casa: 0, fora: 1 };
  }
  return p;
}

describe("calendário da primeira fase", () => {
  test("64 jogos, ids únicos, cada par uma vez", () => {
    expect(JOGOS_PAU).toHaveLength(64);
    expect(new Set(JOGOS_PAU.map((j) => j.id)).size).toBe(64);
    const pares = new Set(JOGOS_PAU.map((j) => [j.casa, j.fora].sort().join("|")));
    expect(pares.size).toBe(64);
  });

  test("16 times distintos por rodada; 4 mandos e 8 jogos por time", () => {
    for (let r = 1; r <= 8; r++) {
      const ts = JOGOS_PAU.filter((j) => j.rodada === r).flatMap((j) => [j.casa, j.fora]);
      expect(new Set(ts).size).toBe(16);
    }
    for (const t of TIMES_PAU) {
      expect(JOGOS_PAU.filter((j) => j.casa === t)).toHaveLength(4);
      expect(JOGOS_PAU.filter((j) => j.casa === t || j.fora === t)).toHaveLength(8);
    }
  });

  test("adversários = REC art. 5º §3º (3 do próprio pote + 5 de outros)", () => {
    for (const t of TIMES_PAU) {
      const advs = JOGOS_PAU.filter((j) => j.casa === t || j.fora === t).map((j) =>
        j.casa === t ? j.fora : j.casa
      );
      expect(advs.sort()).toEqual([...ADVERSARIOS_REC[t]].sort());
      expect(advs.filter((a) => poteDoTimePau(a) === poteDoTimePau(t))).toHaveLength(3);
    }
    expect(Object.values(POTES_PAU).flat()).toHaveLength(16);
  });

  test("oficiais usam ids existentes", () => {
    const ids = new Set(JOGOS_PAU.map((j) => j.id));
    for (const id of Object.keys(PLACARES_OFICIAIS_PAU)) {
      const base = id.replace(/-(ida|volta|pen)$/, "");
      expect(ids.has(id) || /^pau-(qf|sf|f)-\d$/.test(base)).toBe(true);
    }
  });
});

describe("tabela geral", () => {
  test("vazia → ordem alfabética, rodada padrão 1, chave em vagas", () => {
    const t = calcularTabelaPau({});
    expect(t).toHaveLength(16);
    expect(t[0].nome).toBe("Botafogo-SP");
    expect(rodadaPadraoPau({})).toBe(1);
    const c = montarChavePau({});
    expect(c.qf.every((x) => x.sideA === null)).toBe(true);
    expect(c.rebaixados).toEqual([]);
  });

  test("desempate: pts → vitórias → SG → GP", () => {
    // Palmeiras: 1 vitória (3 pts); Capivariano: 3 empates (3 pts) → Palmeiras à frente.
    const p = {
      "pau-r1-1": { casa: 0, fora: 1 }, // Capivariano 0x1 Palmeiras
      "pau-r2-4": { casa: 1, fora: 1 }, // Novorizontino x Capivariano
      "pau-r3-1": { casa: 2, fora: 2 }, // Capivariano x São Bernardo
      "pau-r4-1": { casa: 0, fora: 0 }, // Corinthians x Capivariano
    };
    const t = calcularTabelaPau(p);
    const pos = (n) => t.find((l) => l.nome === n).pos;
    expect(pos("Palmeiras")).toBeLessThan(pos("Capivariano"));
    expect(t.find((l) => l.nome === "Capivariano").pts).toBe(3);
  });

  test("zonas", () => {
    expect(zonaClassificacaoPau(1)).toBe("quartas");
    expect(zonaClassificacaoPau(8)).toBe("quartas");
    expect(zonaClassificacaoPau(9)).toBeNull();
    expect(zonaClassificacaoPau(15)).toBe("rebaixamento");
    expect(zonaClassificacaoPau(16)).toBe("rebaixamento");
  });
});

describe("mata-mata", () => {
  const base = primeiraFasePorForca();

  test("quartas 1º×8º … 4º×5º, mando do melhor colocado; 2 rebaixados", () => {
    expect(primeiraFaseConcluidaPau(base)).toBe(true);
    const c = montarChavePau(base);
    const t = c.tabela;
    expect(t[0].nome).toBe("Palmeiras");
    c.qf.forEach((q, i) => {
      expect(q.id).toBe(`pau-qf-${i}`);
      expect(q.tipo).toBe("unica");
      expect(q.sideA.nome).toBe(t[i].nome);
      expect(q.sideB.nome).toBe(t[7 - i].nome);
    });
    expect(c.rebaixados.map((r) => r.nome)).toEqual([t[14].nome, t[15].nome]);
  });

  test("semis re-emparelhadas pela campanha acumulada; final ida/volta com volta na casa da melhor", () => {
    const c0 = montarChavePau(base);
    const p = { ...base };
    // Quartas: mandantes vencem, exceto 4º×5º (5º vence nos pênaltis após 0×0).
    p["pau-qf-0"] = { a: 1, b: 0 };
    p["pau-qf-1"] = { a: 1, b: 0 };
    p["pau-qf-2"] = { a: 1, b: 0 };
    p["pau-qf-3"] = { a: 0, b: 0 };
    p["pau-qf-3-pen"] = { a: 3, b: 4 };
    const c = montarChavePau(p);
    const t = c0.tabela;
    // Campanha: 1º, 2º, 3º com +3; 5º com +1 → ordem 1º, 2º, 3º, 5º.
    expect(c.sf[0].sideA.nome).toBe(t[0].nome);
    expect(c.sf[0].sideB.nome).toBe(t[4].nome);
    expect(c.sf[1].sideA.nome).toBe(t[1].nome);
    expect(c.sf[1].sideB.nome).toBe(t[2].nome);
    expect(c.f.sideA).toBeNull();

    p["pau-sf-0"] = { a: 0, b: 2 }; // 5º elimina o 1º
    p["pau-sf-1"] = { a: 1, b: 1 };
    p["pau-sf-1-pen"] = { a: 5, b: 3 }; // 2º avança
    const c2 = montarChavePau(p);
    // 2º colocado tem campanha melhor que o 5º → manda a volta.
    expect(c2.f.id).toBe("pau-f-0");
    expect(c2.f.tipo).toBe("duas");
    expect(c2.f.sideA.nome).toBe(t[1].nome);
    expect(c2.f.volta.mandante.nome).toBe(t[1].nome);
    expect(c2.f.ida.mandante.nome).toBe(t[4].nome);

    // Agregado 2×2 → pênaltis decidem.
    p["pau-f-0-ida"] = { casa: 2, fora: 1 }; // 5º 2×1 2º
    p["pau-f-0-volta"] = { casa: 1, fora: 0 }; // 2º 1×0 5º
    expect(montarChavePau(p).campeao).toBeNull();
    p["pau-f-0-pen"] = { a: 4, b: 2 };
    const c3 = montarChavePau(p);
    expect(c3.campeao.nome).toBe(t[1].nome);
    expect(c3.vice.nome).toBe(t[4].nome);

    // Agregado decide sem pênaltis.
    const c4 = montarChavePau({ ...p, "pau-f-0-volta": { casa: 0, fora: 0 }, "pau-f-0-pen": undefined });
    expect(c4.campeao.nome).toBe(t[4].nome);
  });

  test("pênaltis empatados deixam a fase seguinte pendente", () => {
    const p = { ...base, "pau-qf-0": { a: 1, b: 1 }, "pau-qf-0-pen": { a: 4, b: 4 } };
    const c = montarChavePau(p);
    expect(c.vencedores.qf[0]).toBe("tie");
    expect(c.sf[0].sideA).toBeNull();
    expect(c.sf[0].pendingTie).toBe(true);
  });
});
