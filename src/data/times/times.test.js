import fs from "fs";
import path from "path";
import { TIMES, getTime, ID_VALIDO } from "./index";
import { COMPETICOES_ADAPTADOR, idPorNome } from "./adaptadorNomes";
import { escudoSrc } from "./escudo";
import { TIMES_BRA } from "../../brasileiraoSerieA2026";
import { TIMES_UCL_LIGA } from "../../uclLiga2627";
import { TIMES_PL } from "../../premierLeague2627";
import { CONFRONTOS_QUARTAS_UCL } from "../../championsLeagueQuartas";
import { TIMES_UEL_LIGA } from "../../uelLiga2627";
import { CONFRONTOS_OITAVAS_SULA } from "../../sulaChaveamento";
import { CONFRONTOS_OITAVAS_COPA } from "../../copaBrasilChaveamento";
import { CONFRONTOS_QUINTA_FASE } from "../../copaBrasilQuintaFase";
import { CAMPANHA_CLAUSURA, CONFRONTOS_OITAVAS_CLAUSURA } from "../../clausuraChaveamento";
import { OITAVAS_OFICIAIS_2026 } from "../../libertaOficialOitavas";
import { gruposWC2026 } from "../../wc2026Grupos";
import { nomesLiberta2027, POTES_2027, slotFase3 } from "../../liberta2027";
import { TIMES_GAU } from "../../gauchao2027";
import { TIMES_PAU } from "../../paulistao2027";
import { SELECOES_WCF27 } from "../../copaFeminina2027";

const SRC = path.resolve(__dirname, "../..");
const PASTA_ESCUDOS = path.resolve(SRC, "../public/escudos");

/** Só as strings dos pares/trincas (descarta flags booleanas de mando). */
const nomesDosPares = (pares) => pares.flatMap((p) => p.filter((x) => typeof x === "string"));

function gruposLiberta() {
  // Os grupos ainda vivem dentro da página (sai na Etapa 4).
  const src = fs.readFileSync(path.join(SRC, "pages/CopaLibertadoresSimulator.js"), "utf8");
  const bloco = src.match(/const grupos = \{([\s\S]*?)\n\};/)[1];
  return [...bloco.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

const NOMES_POR_COMPETICAO = {
  libertadores: [...gruposLiberta(), ...nomesDosPares(OITAVAS_OFICIAIS_2026)],
  "sul-americana": nomesDosPares(CONFRONTOS_OITAVAS_SULA),
  "copa-do-brasil": [
    ...nomesDosPares(CONFRONTOS_OITAVAS_COPA),
    ...CONFRONTOS_QUINTA_FASE.flatMap(([a, b]) => [a, b]),
  ],
  brasileirao: TIMES_BRA,
  clausura: [...Object.keys(CAMPANHA_CLAUSURA), ...nomesDosPares(CONFRONTOS_OITAVAS_CLAUSURA)],
  "champions-league": [...TIMES_UCL_LIGA, ...nomesDosPares(CONFRONTOS_QUARTAS_UCL)],
  "europa-league": TIMES_UEL_LIGA,
  "copa-do-mundo": Object.values(gruposWC2026).flat(),
  "premier-league": TIMES_PL,
  "libertadores-2027": [
    ...nomesLiberta2027(),
    ...POTES_2027.flat().filter((nome) => !slotFase3(nome)),
  ],
  gauchao: TIMES_GAU,
  paulistao: TIMES_PAU,
  "copa-do-mundo-feminina": SELECOES_WCF27,
};

describe("registro de times", () => {
  test("ids únicos e em formato de slug", () => {
    const ids = TIMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(ID_VALIDO);
  });

  test("campos obrigatórios e país em código FIFA", () => {
    for (const t of TIMES) {
      expect(typeof t.nome).toBe("string");
      expect(typeof t.curto).toBe("string");
      expect(t.pais).toMatch(/^[A-Z]{3}$/);
      if (t.abrev !== undefined) expect(t.abrev).toMatch(/^[A-Z]{3}$/);
      if (t.tipo !== undefined) expect(t.tipo).toBe("selecao");
    }
  });

  test("getTime", () => {
    expect(getTime("flamengo").curto).toBe("Flamengo");
    expect(getTime("nao-existe")).toBeNull();
    expect(getTime(undefined)).toBeNull();
  });
});

describe("adaptador nome → id", () => {
  test("cobre todas as competições do app", () => {
    expect(Object.keys(NOMES_POR_COMPETICAO).sort()).toEqual([...COMPETICOES_ADAPTADOR].sort());
  });

  test.each(Object.entries(NOMES_POR_COMPETICAO))(
    "todo nome de %s resolve para um id do registro",
    (competicao, nomes) => {
      expect(nomes.length).toBeGreaterThan(0);
      const semId = nomes.filter((n) => !getTime(idPorNome(competicao, n)));
      expect(semId).toEqual([]);
    }
  );

  test("homônimos dependem da competição", () => {
    expect(idPorNome("libertadores", "Barcelona")).toBe("barcelona-sc");
    expect(idPorNome("champions-league", "Barcelona")).toBe("barcelona");
    expect(idPorNome("clausura", "Independiente")).toBe("independiente-avellaneda");
    expect(idPorNome("libertadores", "Independiente del Valle")).toBe("independiente-del-valle");
    expect(idPorNome("clausura", "Gimnasia")).toBe("gimnasia-la-plata");
    expect(idPorNome("libertadores", "Rivadavia")).toBe("independiente-rivadavia");
    expect(idPorNome("clausura", "Independiente Rivadavia")).toBe("independiente-rivadavia");
    expect(idPorNome("sul-americana", "Mineiro")).toBe("atletico-mg");
    expect(idPorNome("champions-league", "Atl. Madrid")).toBe("atletico-madrid");
    expect(idPorNome("champions-league", "Atlético de Madrid")).toBe("atletico-madrid");
    expect(idPorNome("gauchao", "Brasil-Pel")).toBe("brasil-de-pelotas");
    expect(idPorNome("paulistao", "Botafogo-SP")).toBe("botafogo-sp");
    expect(idPorNome("paulistao", "Juventus")).toBe("juventus-sp");
    expect(idPorNome("europa-league", "Juventus")).toBe("juventus-ita");
    expect(idPorNome("copa-do-mundo", "Brasil")).toBe("brasil");
  });

  test("vaga sem time / nome desconhecido → null", () => {
    expect(idPorNome("libertadores", "")).toBeNull();
    expect(idPorNome("libertadores", undefined)).toBeNull();
    expect(idPorNome("libertadores", "A definir")).toBeNull();
  });
});

describe("escudos", () => {
  test("escudoSrc segue a convenção", () => {
    expect(escudoSrc("flamengo")).toBe("/escudos/flamengo.webp");
    expect(escudoSrc(null)).toBeNull();
  });

  test("todo time do registro tem public/escudos/{id}.webp", () => {
    const arquivos = new Set(fs.readdirSync(PASTA_ESCUDOS));
    const faltando = TIMES.filter((t) => !arquivos.has(`${t.id}.webp`)).map((t) => t.id);
    expect(faltando).toEqual([]);
  });
});
