import logoLibertadores from "./assets/copa-libertadores-logo.png";
import logoSulAmericana from "./assets/copa-sul-americana-logo.png";
import logoCopaBrasil from "./assets/CopaDoBrasil.png";
import logoChampionsLeague from "./assets/Logo_UEFA_Champions_League.png";
import logoEuropaLeague from "./assets/europa-league-logo.png";
import logoBrasileirao from "./assets/brasileirao-serie-a-2022.png";
import logoClausura from "./assets/lpf-logo-wikimedia.png";
import logoPremierLeague from "./assets/premier-league-logo.png";
import logoGauchao from "./assets/gauchao-2025-logo.png";
import logoPaulistao from "./assets/paulistao-2027-logo.png";
import logoCopaFeminina from "./assets/copa-feminina-2027-logo.png";

/**
 * Catálogo do hub (Home).
 * - `regiao`: slug de REGIOES (região nova fora da lista aparece no fim, com o slug como rótulo)
 * - `temporada`: "2026" (ano-calendário) ou "26/27" (temporada europeia)
 * - sem `to` ⇒ card "em breve"
 */
export const COMPETICOES = [
  {
    id: "copa-feminina-2027",
    to: "/copa-do-mundo-feminina-2027",
    logo: logoCopaFeminina,
    title: "Copa do Mundo Feminina 2027",
    meta: "A Copa é no Brasil",
    regiao: "mundo",
    temporada: "2027",
  },
  {
    id: "libertadores",
    to: "/copa-libertadores",
    logo: logoLibertadores,
    title: "Copa Libertadores 2026",
    meta: "La Gloria Eterna",
    regiao: "america-do-sul",
    temporada: "2026",
  },
  {
    id: "libertadores-2027",
    to: "/copa-libertadores-2027",
    logo: logoLibertadores,
    title: "Copa Libertadores 2027",
    meta: "Rumbo a la Gloria Eterna",
    regiao: "america-do-sul",
    temporada: "2027",
  },
  {
    id: "sul-americana",
    to: "/copa-sul-americana",
    logo: logoSulAmericana,
    title: "Copa Sul-Americana",
    meta: "La Gran Conquista",
    regiao: "america-do-sul",
    temporada: "2026",
  },
  {
    id: "copa-do-brasil",
    to: "/copa-do-brasil",
    logo: logoCopaBrasil,
    title: "Copa do Brasil",
    meta: "A Taça do Povo",
    regiao: "brasil",
    temporada: "2026",
  },
  {
    id: "brasileirao",
    to: "/brasileirao",
    logo: logoBrasileirao,
    title: "Brasileirão Série A 2026",
    meta: "A paixão nacional",
    regiao: "brasil",
    temporada: "2026",
  },
  {
    id: "clausura",
    to: "/clausura",
    logo: logoClausura,
    title: "Torneo Clausura 2026",
    meta: "Playoffs argentinos",
    regiao: "argentina",
    temporada: "2026",
  },
  {
    id: "gauchao-2027",
    to: "/gauchao-2027",
    logo: logoGauchao,
    title: "Gauchão 2027",
    meta: "Do Gre-Nal ao Interior",
    regiao: "brasil",
    temporada: "2027",
  },
  {
    id: "paulistao-2027",
    to: "/paulistao-2027",
    logo: logoPaulistao,
    title: "Paulistão 2027",
    meta: "Derby, Majestoso e Choque-Rei",
    regiao: "brasil",
    temporada: "2027",
  },
  {
    id: "champions-league",
    to: "/champions-league",
    logo: logoChampionsLeague,
    title: "Champions League 26/27",
    meta: "The Beautiful Game",
    regiao: "europa",
    temporada: "26/27",
  },
  {
    id: "europa-league",
    to: "/europa-league",
    logo: logoEuropaLeague,
    title: "Europa League 26/27",
    meta: "Rumo a Frankfurt",
    regiao: "europa",
    temporada: "26/27",
  },
  {
    id: "premier-league",
    to: "/premier-league",
    logo: logoPremierLeague,
    title: "Premier League 26/27",
    meta: "A elite do futebol inglês",
    regiao: "europa",
    temporada: "26/27",
  },
];

/** Ordem de exibição: do mais amplo ao mais local. */
export const REGIOES = [
  { slug: "mundo", label: "Mundo" },
  { slug: "europa", label: "Europa" },
  { slug: "america-do-sul", label: "América do Sul" },
  { slug: "brasil", label: "Brasil" },
  { slug: "argentina", label: "Argentina" },
];

export const TODAS = "todas";

/** "2026" → 2026; "26/27" → 2026.5 (temporada europeia começa depois do ano-calendário). */
export function ordemTemporada(temporada) {
  const t = String(temporada);
  const cheia = /^(\d{4})$/.exec(t);
  if (cheia) return Number(cheia[1]);
  const dupla = /^(\d{2})\/(\d{2})$/.exec(t);
  if (dupla) return 2000 + Number(dupla[1]) + 0.5;
  return -Infinity;
}

export function temporadaParaSlug(temporada) {
  return String(temporada).replace(/\//g, "-");
}

/** Temporadas existentes, da mais recente para a mais antiga. */
export function opcoesTemporada(lista = COMPETICOES) {
  return [...new Set(lista.map((c) => c.temporada))].sort(
    (a, b) => ordemTemporada(b) - ordemTemporada(a) || String(a).localeCompare(String(b))
  );
}

export function slugParaTemporada(slug, lista = COMPETICOES) {
  if (!slug) return null;
  return opcoesTemporada(lista).find((t) => temporadaParaSlug(t) === slug) ?? null;
}

function indiceRegiao(slug) {
  const i = REGIOES.findIndex((r) => r.slug === slug);
  return i === -1 ? REGIOES.length : i;
}

export function rotuloRegiao(slug) {
  return REGIOES.find((r) => r.slug === slug)?.label ?? slug;
}

/** Regiões com alguma competição na temporada (ou em qualquer uma, se `temporada` for null). */
export function regioesDaTemporada(temporada, lista = COMPETICOES) {
  const slugs = new Set(
    lista.filter((c) => !temporada || c.temporada === temporada).map((c) => c.regiao)
  );
  return [...slugs].sort(
    (a, b) => indiceRegiao(a) - indiceRegiao(b) || String(a).localeCompare(String(b))
  );
}

export function regiaoValida(slug, lista = COMPETICOES) {
  return Boolean(slug) && lista.some((c) => c.regiao === slug);
}
