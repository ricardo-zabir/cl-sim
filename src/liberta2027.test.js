import {
  PAIS_LIB27,
  POTES_2027,
  PRELIM_F1,
  PRELIM_F2,
  PRELIM_F3,
  RANKING_CONMEBOL_2027,
  SLOTS_FASE3,
  montarPreliminares2027,
  resolverGrupos2027,
  slotFase3,
  sortearGrupos2027,
  preliminaresConcluidas2027,
  resolverPotes2027,
  estadoInicialSorteio2027,
  sortearProximo2027,
  sortearPoteAtual2027,
  sortearTudo2027,
  gruposDoSorteio2027,
  sortearTime2027,
  desfazerUltimo2027,
  podeDesfazer2027,
  gerarJogos,
  chaveJogoGrupo,
  obterClassificados,
} from "./liberta2027";
import { sortearOitavas, vencedorConfrontoDuplo } from "./knockoutLogic";

/** RNG determinístico (mulberry32) para repetir sorteios. */
function rngSeed(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Faz o lado `vencedor` ganhar o confronto (2 x 0 na ida, 0 x 0 na volta). */
function vencer(placares, tie, vencedor) {
  placares[`${tie.id}-ida`] =
    tie.ida.mandante.nome === vencedor ? { casa: 2, fora: 0 } : { casa: 0, fora: 2 };
  placares[`${tie.id}-volta`] = { casa: 0, fora: 0 };
}

describe("Libertadores 2027 — dados", () => {
  test("47 classificados: 28 diretos + 19 nas preliminares", () => {
    expect(Object.keys(PAIS_LIB27)).toHaveLength(47);
    const diretos = POTES_2027.flat().filter((t) => !slotFase3(t));
    expect(diretos).toHaveLength(28);
    expect(new Set(diretos).size).toBe(28);
    const prelim = [...PRELIM_F1, ...PRELIM_F2]
      .flatMap((c) => [c.a, c.b])
      .filter((x) => typeof x === "string");
    expect(prelim).toHaveLength(19);
    expect(new Set([...diretos, ...prelim]).size).toBe(47);
    for (const t of [...diretos, ...prelim]) expect(PAIS_LIB27[t]).toBeDefined();
    for (const t of prelim) expect(RANKING_CONMEBOL_2027[t]).toBeDefined();
  });

  test("potes 8/8/8/8 e G1..G4 no pote 4", () => {
    expect(POTES_2027.map((p) => p.length)).toEqual([8, 8, 8, 8]);
    expect(POTES_2027[3].slice(4)).toEqual(SLOTS_FASE3);
    expect(PRELIM_F3).toHaveLength(4);
  });
});

describe("Libertadores 2027 — preliminares", () => {
  test("mando confirmado na imprensa: Rivadavia manda a ida contra The Strongest", () => {
    const { f1, f2 } = montarPreliminares2027({});
    const c6 = f2.find((c) => c.rotulo === "C6");
    expect(c6.ida.mandante.nome).toBe("Independiente Rivadavia");
    expect(c6.volta.mandante.nome).toBe("The Strongest");
    // Fase 1: ida na casa do primeiro listado
    expect(f1.map((c) => c.ida.mandante.nome)).toEqual([
      "Real Potosí",
      "Deportivo La Guaira",
      "Recoleta",
    ]);
  });

  test("lados dependentes ficam null até o confronto anterior acabar", () => {
    const { f2, f3, classificados } = montarPreliminares2027({});
    const c2 = f2.find((c) => c.rotulo === "C2");
    expect(c2.sideA).toBeNull();
    expect(c2.rotuloA).toBe("Vencedor E1");
    expect(c2.ida).toBeNull();
    expect(f3.every((c) => !c.sideA && !c.sideB)).toBe(true);
    expect(classificados).toEqual([null, null, null, null]);
  });

  test("F2: vencedor da F1 (bolillero 2) manda a ida mesmo se for mais bem ranqueado", () => {
    const p = {};
    const { f1 } = montarPreliminares2027(p);
    vencer(p, f1[1], "Nacional"); // Nacional 10º x Táchira 56º
    const c3 = montarPreliminares2027(p).f2[2];
    expect(c3.ida.mandante.nome).toBe("Nacional");
    expect(c3.volta.mandante.nome).toBe("Deportivo Táchira");
    // F2 inteira: lado `a` (bolillero 2) sempre manda a ida
    const { f2 } = montarPreliminares2027({});
    for (const c of f2.filter((x) => x.sideA && x.sideB)) {
      expect(c.ida.mandante.nome).toBe(c.sideA.nome);
    }
  });

  test("F3: o mais bem ranqueado faz a volta em casa, qualquer que seja o lado no cuadro", () => {
    const p = {};
    // F1 e F2: lado b vence tudo → G1 = América de Cali (C1, 33º) x Santos (C8, 24º)
    let e = montarPreliminares2027(p);
    e.f1.forEach((t) => vencer(p, t, t.sideB.nome));
    e = montarPreliminares2027(p);
    e.f2.forEach((t) => vencer(p, t, t.sideB.nome));
    let g1 = montarPreliminares2027(p).f3[0];
    expect([g1.sideA.nome, g1.sideB.nome]).toEqual(["América de Cali", "Santos"]);
    expect(g1.volta.mandante.nome).toBe("Santos");

    // Coquimbo (61º) vence C1 e Santos (24º) cai para Everton (128º) → Coquimbo faz a volta
    const q = { ...p };
    const f2 = montarPreliminares2027(q).f2;
    vencer(q, f2[0], "Coquimbo Unido");
    vencer(q, f2[7], "Everton (CHI)");
    g1 = montarPreliminares2027(q).f3[0];
    expect(g1.ida.mandante.nome).toBe("Everton (CHI)");
    expect(g1.volta.mandante.nome).toBe("Coquimbo Unido");
  });

  test("simulação completa define G1..G4 e é coerente com vencedorConfrontoDuplo", () => {
    const p = {};
    for (const fase of ["f1", "f2", "f3"]) {
      const atual = montarPreliminares2027(p)[fase];
      for (const tie of atual) vencer(p, tie, tie.sideB.nome);
    }
    const { f3, classificados } = montarPreliminares2027(p);
    expect(classificados.every(Boolean)).toBe(true);
    f3.forEach((tie, i) => {
      expect(vencedorConfrontoDuplo(tie, p).nome).toBe(classificados[i]);
    });
    // sideB sempre vence: G1 = Santos (C8), G2 = Atlético Nacional (C7),
    // G3 = The Strongest (C6), G4 = Libertad (C5)
    expect(classificados).toEqual(["Santos", "Atlético Nacional", "The Strongest", "Libertad"]);
  });

  test("pênaltis decidem empate no agregado", () => {
    const p = {};
    const e1 = montarPreliminares2027(p).f1[0];
    p[`${e1.id}-ida`] = { casa: 1, fora: 1 };
    p[`${e1.id}-volta`] = { casa: 0, fora: 0 };
    expect(montarPreliminares2027(p).f2[1].sideA).toBeNull();
    p[`${e1.id}-pen`] = { a: 5, b: 4 }; // sideA = Real Potosí
    expect(montarPreliminares2027(p).f2[1].sideA.nome).toBe("Real Potosí");
  });
});

/** Vencedores reais da Fase 3 com o máximo de conflito de país possível (2 BRA + 2 de outros). */
const FASE3_EXEMPLO = ["Santos", "Athletico-PR", "The Strongest", "Libertad"];
const LETRAS = ["A", "B", "C", "D", "E", "F", "G", "H"];

function conferirGrupos(grupos, viaFase3) {
  expect(Object.keys(grupos)).toEqual(LETRAS);
  expect(grupos.A[0]).toBe("Palmeiras");
  const todos = Object.values(grupos).flat();
  expect(todos.every(Boolean)).toBe(true);
  expect(new Set(todos).size).toBe(32);
  for (const times of Object.values(grupos)) {
    const paises = times.filter((t) => !viaFase3.includes(t)).map((t) => PAIS_LIB27[t]);
    expect(new Set(paises).size).toBe(paises.length);
  }
}

describe("Libertadores 2027 — sorteio dos grupos", () => {
  test("travado até G1..G4 estarem definidos", () => {
    expect(preliminaresConcluidas2027([null, null, null, null])).toBe(false);
    expect(resolverPotes2027(["Santos", null, null, null])).toBeNull();
    const r = resolverPotes2027(FASE3_EXEMPLO);
    expect(r.viaFase3).toEqual(FASE3_EXEMPLO);
    expect(r.potes[3]).toEqual(["Nacional (PAR)", "Macará", "Metropolitanos", "Belgrano", ...FASE3_EXEMPLO]);
    expect(r.potes.flat().some(slotFase3)).toBe(false);
  });

  test("estado inicial: Palmeiras em A1, pote 1 com 7 bolinhas", () => {
    const e = estadoInicialSorteio2027(resolverPotes2027(FASE3_EXEMPLO));
    expect(e.grupos.A).toEqual(["Palmeiras", null, null, null]);
    expect(e.poteAtual).toBe(1);
    expect(e.restantes[1]).toHaveLength(7);
    expect(e.restantes[1]).not.toContain("Palmeiras");
    expect(e.concluido).toBe(false);
    expect(gruposDoSorteio2027(e)).toBeNull();
    expect(JSON.parse(JSON.stringify(e))).toEqual(e); // serializável
  });

  test("500 sorteios passo a passo: sem beco sem saída, um por pote, regra de país, Palmeiras em A1", () => {
    const potesResolvidos = resolverPotes2027(FASE3_EXEMPLO);
    for (let s = 1; s <= 500; s++) {
      const rng = rngSeed(s);
      let e = estadoInicialSorteio2027(potesResolvidos);
      let passos = 0;
      while (!e.concluido) {
        const antes = e;
        e = sortearProximo2027(e, rng);
        passos++;
        const { time, pote, grupo } = e.ultimo;
        // não altera o estado anterior
        expect(antes.restantes[pote]).toContain(time);
        // saiu do pote atual, ordem de potes respeitada
        expect(pote).toBe(antes.poteAtual);
        expect(POTES_2027[pote - 1].includes(time) || FASE3_EXEMPLO.includes(time)).toBe(true);
        expect(e.grupos[grupo][pote - 1]).toBe(time);
      }
      expect(passos).toBe(31);
      expect(e.historico).toHaveLength(32);
      expect(e.poteAtual).toBeNull();
      conferirGrupos(gruposDoSorteio2027(e), FASE3_EXEMPLO);
      Object.values(e.grupos).forEach((times) =>
        times.forEach((t, pote) => expect(potesResolvidos.potes[pote]).toContain(t))
      );
    }
  });

  test("alocação = primeiro grupo (A→H) livre, sem conflito de país e completável", () => {
    const viaF3 = FASE3_EXEMPLO;
    const pode = (g, t) =>
      viaF3.includes(t) || !g.some((x) => x && !viaF3.includes(x) && PAIS_LIB27[x] === PAIS_LIB27[t]);
    // Checagem de viabilidade independente (força bruta por pote, na ordem dos potes).
    const completavelRef = (grupos, fila) => {
      if (fila.length === 0) return true;
      const [{ time, pote }, ...resto] = fila;
      return LETRAS.some((l) => {
        const g = grupos[l];
        if (g[pote - 1] !== null || !pode(g, time)) return false;
        g[pote - 1] = time;
        const ok = completavelRef(grupos, resto);
        g[pote - 1] = null;
        return ok;
      });
    };
    for (let s = 1; s <= 150; s++) {
      const rng = rngSeed(1000 + s);
      let e = estadoInicialSorteio2027(resolverPotes2027(FASE3_EXEMPLO));
      while (!e.concluido) {
        const antes = e;
        e = sortearProximo2027(e, rng);
        const { time, pote, grupo } = e.ultimo;
        const fila = [1, 2, 3, 4].flatMap((p) =>
          antes.restantes[p].filter((t) => t !== time).map((t) => ({ time: t, pote: p }))
        );
        const esperado = LETRAS.find((l) => {
          const g = antes.grupos[l];
          if (g[pote - 1] !== null || !pode(g, time)) return false;
          const copia = Object.fromEntries(LETRAS.map((x) => [x, [...antes.grupos[x]]]));
          copia[l][pote - 1] = time;
          return completavelRef(copia, fila);
        });
        expect(grupo).toBe(esperado);
      }
    }
  });

  test("pote 1 preenche B→H em ordem", () => {
    const e0 = estadoInicialSorteio2027(resolverPotes2027(FASE3_EXEMPLO));
    const e1 = sortearPoteAtual2027(e0, rngSeed(3));
    expect(e1.historico.slice(1).map((h) => h.grupo)).toEqual(["B", "C", "D", "E", "F", "G", "H"]);
    expect(e1.poteAtual).toBe(2);
    expect(e0.poteAtual).toBe(1); // estado original intacto
  });

  test("brasileiro do pote 2 não cai em grupo com brasileiro do pote 1", () => {
    for (let s = 1; s <= 50; s++) {
      const g = sortearGrupos2027(resolverPotes2027(FASE3_EXEMPLO), rngSeed(s));
      for (const times of Object.values(g)) {
        const bra = times.filter((t) => PAIS_LIB27[t] === "BRA" && !FASE3_EXEMPLO.includes(t));
        expect(bra.length).toBeLessThanOrEqual(1);
      }
    }
  });

  test("sortearTudo2027 = sortearProximo repetido; sortearGrupos2027 legado com placeholders", () => {
    const pr = resolverPotes2027(FASE3_EXEMPLO);
    const a = sortearTudo2027(estadoInicialSorteio2027(pr), rngSeed(11));
    let b = estadoInicialSorteio2027(pr);
    const rng = rngSeed(11);
    while (!b.concluido) b = sortearProximo2027(b, rng);
    expect(a).toEqual(b);
    expect(sortearProximo2027(a)).toBe(a);

    const legado = sortearGrupos2027(rngSeed(7));
    conferirGrupos(legado, SLOTS_FASE3);
    const r = resolverGrupos2027(legado, ["Santos", null, null, null]);
    const flat = Object.values(r).flat();
    expect(flat).toContain("Santos");
    expect(flat).toContain("Vencedor G2");
    expect(flat).not.toContain("Vencedor G1");
  });
});

describe("Libertadores 2027 — escolher bolinha e desfazer", () => {
  const potesResolvidos = () => resolverPotes2027(FASE3_EXEMPLO);

  test("qualquer bolinha do pote atual pode ser escolhida, em qualquer momento (sem beco sem saída)", () => {
    for (let s = 1; s <= 40; s++) {
      const rng = rngSeed(5000 + s);
      let e = estadoInicialSorteio2027(potesResolvidos());
      while (!e.concluido) {
        for (const t of e.restantes[e.poteAtual]) {
          const prova = sortearTime2027(e, t); // não pode lançar
          expect(prova.ultimo.time).toBe(t);
          expect(prova.grupos[prova.ultimo.grupo][prova.ultimo.pote - 1]).toBe(t);
          // e o sorteio continua até o fim a partir dali
          const fim = sortearTudo2027(prova, rng);
          conferirGrupos(gruposDoSorteio2027(fim), FASE3_EXEMPLO);
        }
        const bolinhas = e.restantes[e.poteAtual];
        e = sortearTime2027(e, bolinhas[Math.floor(rng() * bolinhas.length)]);
      }
    }
  });

  test("sortearTime2027 rejeita time fora do pote atual", () => {
    const e = estadoInicialSorteio2027(potesResolvidos());
    expect(() => sortearTime2027(e, "Grêmio")).toThrow(); // pote 2
    expect(() => sortearTime2027(e, "Palmeiras")).toThrow(); // já em A1
    const fim = sortearTudo2027(e, rngSeed(1));
    expect(() => sortearTime2027(fim, "Flamengo")).toThrow();
  });

  test("sortearProximo2027 = sortearTime2027 com a bolinha sorteada", () => {
    const e = estadoInicialSorteio2027(potesResolvidos());
    const a = sortearProximo2027(e, rngSeed(9));
    const b = sortearTime2027(e, a.ultimo.time);
    expect(a).toEqual(b);
  });

  test("sortear N e desfazer N volta ao estado inicial", () => {
    for (let s = 1; s <= 100; s++) {
      const rng = rngSeed(7000 + s);
      const inicial = estadoInicialSorteio2027(potesResolvidos());
      expect(podeDesfazer2027(inicial)).toBe(false);
      expect(desfazerUltimo2027(inicial)).toBe(inicial);
      const n = 1 + Math.floor(rng() * 31);
      let e = inicial;
      const caminho = [e];
      for (let i = 0; i < n; i++) {
        e = sortearProximo2027(e, rng);
        caminho.push(e);
      }
      for (let i = n; i > 0; i--) {
        expect(podeDesfazer2027(e)).toBe(true);
        e = desfazerUltimo2027(e);
        expect(e).toEqual(caminho[i - 1]); // cada passo volta exatamente ao anterior
      }
      expect(e).toEqual(inicial);
    }
  });

  test("desfazer depois de concluído reabre o pote 4", () => {
    const fim = sortearTudo2027(estadoInicialSorteio2027(potesResolvidos()), rngSeed(21));
    const ultimo = fim.ultimo;
    const e = desfazerUltimo2027(fim);
    expect(e.concluido).toBe(false);
    expect(e.poteAtual).toBe(4);
    expect(e.restantes[4]).toEqual([ultimo.time]);
    expect(e.grupos[ultimo.grupo][3]).toBeNull();
    expect(e.ultimo).toEqual(fim.historico[fim.historico.length - 2]);
    expect(gruposDoSorteio2027(e)).toBeNull();
    // e dá para sortear de novo e concluir
    expect(sortearProximo2027(e, rngSeed(1)).concluido).toBe(true);
  });

  test("desfazer a 1ª bolinha do pote 2 volta para o pote 2 (não o 3)", () => {
    let e = sortearPoteAtual2027(estadoInicialSorteio2027(potesResolvidos()), rngSeed(2));
    expect(e.poteAtual).toBe(2);
    e = sortearProximo2027(e, rngSeed(3));
    e = desfazerUltimo2027(e);
    expect(e.poteAtual).toBe(2);
    expect(e.restantes[2]).toEqual(POTES_2027[1]);
    e = desfazerUltimo2027(e); // última do pote 1
    expect(e.poteAtual).toBe(1);
    expect(e.restantes[1]).toHaveLength(1);
  });
});

describe("Libertadores 2027 — oitavas", () => {
  test("500 sorteios de oitavas: 1º x 2º sempre de grupos diferentes", () => {
    for (let s = 1; s <= 500; s++) {
      const rng = rngSeed(9000 + s);
      const grupos = sortearGrupos2027(resolverPotes2027(FASE3_EXEMPLO), rng);
      const placares = {};
      for (const [g, times] of Object.entries(grupos)) {
        gerarJogos(times).forEach((_, i) => {
          placares[chaveJogoGrupo(g, i)] = {
            casa: Math.floor(rng() * 4),
            fora: Math.floor(rng() * 4),
          };
        });
      }
      const classificados = obterClassificados(grupos, placares);
      expect(classificados).toHaveLength(16);
      const sorteio = sortearOitavas(classificados);
      expect(sorteio.r16).toHaveLength(8);
      const nomes = new Set();
      for (const tie of sorteio.r16) {
        expect(tie.sideA.pos).toBe(1);
        expect(tie.sideB.pos).toBe(2);
        expect(tie.sideA.grupo).not.toBe(tie.sideB.grupo);
        expect(tie.volta.mandante.nome).toBe(tie.sideA.nome); // 1º faz a volta em casa
        nomes.add(tie.sideA.nome);
        nomes.add(tie.sideB.nome);
      }
      expect(nomes.size).toBe(16);
    }
  });
});
