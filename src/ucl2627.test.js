import { montarChaveamentoUcl, sortearChaveUcl } from "./uclChaveamento";

/** Tabela fictícia: "T1" (1º) … "T36" (36º). */
const TABELA_FICTICIA = Array.from({ length: 36 }, (_, i) => ({
  nome: `T${i + 1}`,
  pts: 36 - i,
  sg: 0,
  gp: 0,
  gc: 0,
}));

const numero = (time) => Number(time.nome.slice(1));

/** Cada confronto como [mandante da ida, mandante da volta]. */
const mandos = (ties) => ties.map((t) => [t.ida.mandante.nome, t.volta.mandante.nome]);

/** Preenche ida e volta: passa quem está em `zebras`; senão, o melhor colocado na liga. */
function vencer(ties, placares, zebras = []) {
  for (const t of ties) {
    const favorito = numero(t.sideA) < numero(t.sideB) ? t.sideA : t.sideB;
    const passa = [t.sideA, t.sideB].find((x) => zebras.includes(x.nome)) || favorito;
    for (const jogo of ["ida", "volta"]) {
      const emCasa = t[jogo].mandante.nome === passa.nome;
      placares[`${t.id}-${jogo}`] = emCasa ? { casa: 1, fora: 0 } : { casa: 0, fora: 1 };
    }
  }
}

/** Joga playoffs, oitavas e quartas com as zebras de cada fase; devolve a chave até a semi. */
function jogarAteSemi({ po, r16, qf } = {}) {
  const sorteio = sortearChaveUcl(TABELA_FICTICIA);
  const p = {};
  vencer(sorteio.po, p, po);
  vencer(montarChaveamentoUcl(sorteio, p).r16, p, r16);
  vencer(montarChaveamentoUcl(sorteio, p).qf, p, qf);
  return montarChaveamentoUcl(sorteio, p);
}

describe("mando do mata-mata (art. 19)", () => {
  let random;
  // Sorteio fixo: o primeiro de cada par vai para o lado esquerdo da chave.
  beforeEach(() => {
    random = jest.spyOn(Math, "random").mockReturnValue(0);
  });
  afterEach(() => random.mockRestore());

  test("sem zebra, o melhor colocado decide em casa em todas as fases", () => {
    const { po, r16, qf, sf } = jogarAteSemi();
    for (const t of [...po, ...r16]) {
      expect(numero(t.volta.mandante)).toBeLessThan(numero(t.ida.mandante));
    }
    expect(mandos(qf)).toEqual([
      ["T5", "T3"],
      ["T7", "T1"],
      ["T6", "T4"],
      ["T8", "T2"],
    ]);
    expect(mandos(sf)).toEqual([
      ["T3", "T1"],
      ["T4", "T2"],
    ]);
  });

  test("quartas: o 19º elimina o 3º e decide em casa contra o 5º", () => {
    const { qf } = jogarAteSemi({ po: ["T19"], r16: ["T19"] });
    expect(mandos(qf)[0]).toEqual(["T5", "T19"]);
  });

  test("semi: o 17º elimina o 1º e decide em casa contra o 5º", () => {
    const zebras = ["T19", "T17"];
    const { sf } = jogarAteSemi({ po: zebras, r16: zebras, qf: ["T5", "T17"] });
    expect(mandos(sf)[0]).toEqual(["T5", "T17"]);
  });

  test("semi: a herança vale também para quem veio direto às oitavas", () => {
    const { sf } = jogarAteSemi({ qf: ["T5", "T7"] });
    expect(mandos(sf)[0]).toEqual(["T5", "T7"]);
  });
});
