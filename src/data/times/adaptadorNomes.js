/**
 * ADAPTADOR TEMPORÁRIO (#17, Etapa 1): nome de exibição → id do registro.
 *
 * Os módulos de dados atuais ainda referenciam times pelo nome. Até cada
 * competição migrar para ids (Etapa 4), as páginas resolvem o escudo com
 * `idPorNome(competicao, nome)`.
 *
 * Ordem: override da competição → `curto` → `nome` do registro.
 * Overrides existem só onde o nome é ambíguo ou específico daquela competição
 * (ex.: "Barcelona" é o Barcelona SC na Libertadores e o FC Barcelona na Champions).
 */
import { TIMES } from "./index";

/** Chaves de competição aceitas. */
export const COMPETICOES_ADAPTADOR = [
  "libertadores",
  "sul-americana",
  "copa-do-brasil",
  "brasileirao",
  "clausura",
  "champions-league",
  "europa-league",
  "copa-do-mundo",
  "premier-league",
  "libertadores-2027",
  "gauchao",
  "paulistao",
  "copa-do-mundo-feminina",
];

/** @type {Record<string, Record<string, string>>} */
const OVERRIDES = {
  libertadores: {
    Barcelona: "barcelona-sc",
    "Santa Fé": "independiente-santa-fe",
  },
  "sul-americana": {
    Mineiro: "atletico-mg",
    "RB Bragantino": "red-bull-bragantino",
  },
  "europa-league": {
    Juventus: "juventus-ita",
  },
  paulistao: {
    // Homônimos de clubes de outras competições (Juventus ITA, Guaraní PAR).
    Juventus: "juventus-sp",
    Guarani: "guarani-sp",
  },
};

/** Índice global por `curto` e `nome`; chaves que colidem entre times ficam de fora. */
const GLOBAL = (() => {
  const map = new Map();
  const ambiguos = new Set();
  for (const t of TIMES) {
    for (const chave of new Set([t.curto, t.nome])) {
      const atual = map.get(chave);
      if (atual && atual !== t.id) ambiguos.add(chave);
      else map.set(chave, t.id);
    }
  }
  for (const chave of ambiguos) map.delete(chave);
  return map;
})();

/**
 * @param {string} competicao Uma das `COMPETICOES_ADAPTADOR`.
 * @param {string | null | undefined} nome Nome exatamente como no módulo de dados.
 * @returns {string | null} id do registro, ou `null` (vaga/placeholder/nome desconhecido).
 */
export function idPorNome(competicao, nome) {
  if (!nome) return null;
  const override = OVERRIDES[competicao] && OVERRIDES[competicao][nome];
  return override || GLOBAL.get(nome) || null;
}
