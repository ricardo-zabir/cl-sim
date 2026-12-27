# Ficha — <Nome oficial da competição> <temporada>

> Preencha a partir de fontes oficiais (regulamento, site da confederação/liga). Cite a fonte de cada regra.
> Esta ficha é o **plano** que o usuário aprova antes de qualquer código.

## Identidade

- Nome oficial: …
- Nome na UI / título da página: … (ex.: "Torneo Clausura 2026")
- Rota: `/<slug>` (ex.: `/clausura`)
- Prefixo de id: `<pref>-` (curto, único — confira que nenhum outro módulo usa)
- Sufixo dos arquivos: `<Sufixo>` (ex.: `Clausura` → `clausuraChaveamento.js`, `ClausuraSimulator.js`)
- Card da Home — título: … · meta (frase curta nativa da competição, idioma dela se fizer sentido): …
- Área/região e temporada (para o agrupamento futuro da Home): …

## Formato

- Nº de participantes: …
- Fases, em ordem: … (ex.: fase regular em 2 zonas → oitavas → quartas → semis → final)
- Para cada fase de mata-mata: jogo único ou ida/volta · quem manda · empate decide como (prorrogação? pênaltis? gol fora?)
- Final: jogo único/ida-volta · campo neutro?
- Fase de liga/grupos: pontos por resultado · critérios de desempate (na ordem oficial)
- Zonas da tabela (classificação, rebaixamento, vagas continentais): …
- Fonte(s) das regras: …

## Arquétipo no SimFut

Escolha o mais próximo e diga o que muda:

| Arquétipo | Referência no código |
|---|---|
| Liga (tabela + rodadas) | `brasileiraoSerieA2026.js` + `BrasileiraoSimulator.js` |
| Fase de liga + mata-mata | `uclLiga2627.js` + `uclChaveamento.js` + `ChampionsLeagueSimulator.js` |
| Grupos + mata-mata ida/volta | `CopaLibertadoresSimulator.js` + `libertaOficial*.js` |
| Mata-mata ida/volta fixo | `sulaChaveamento.js` + `CopaSulAmericanaSimulator.js` |
| Mata-mata jogo único | `clausuraChaveamento.js` + `ClausuraSimulator.js` |

- Arquétipo: …
- Diferenças em relação à referência: …
- Precisa de lógica nova em `knockoutLogic.js` ou nos `calcularTabela*`? sim/não — qual (isso aumenta o escopo; destaque)

## Estado atual

- Até onde a competição já foi jogada (data de hoje): …
- Confrontos/calendário já definidos: … (fonte)
- Fases ainda sem confronto definido: … (ficam derivadas dos placares)

## Identidade visual

- Cores oficiais da marca (do logo/site): …
- Paleta proposta para `.theme-<slug>` (base clara comum; o tema define só 3 variáveis): `--comp-primary` … (acento/preenchimento), `--comp-secondary` … (cabeçalho, escuro), `--comp-on-primary` … (texto sobre a primária)
- Contraste: `--comp-on-primary` sobre `--comp-primary` ≥ 4.5:1; branco sobre `--comp-secondary` ≥ 4.5:1
- Diferente dos temas existentes? (primária / secundária): Libertadores `#d4af37`/`#0b1f3a` · Sula `#d9f000`/`#12171c` · Copa do Brasil `#d9b84f`/`#0f5c36` · Brasileirão `#f5d547`/`#0e4d45` · Clausura `#74c0fc`/`#0b2a4a` · Gauchão `#c8102e`/`#0c2a1f` · Paulistão `#d71920`/`#1a1f7a` · Champions `#2f5bff`/`#0a1f44` · Europa League `#ff5a00`/`#111111` · Premier League `#04f5ff`/`#37003c` · Copa do Mundo `#1d6fe0`/`#0b1f3b` · Copa Feminina `#3ddc84`/`#0b4f8a` — confira em `src/App.css`, pode ter mudado
- Logo da competição: fonte candidata …

## Clubes

- Lista dos participantes com o **nome que será usado no código**: …
- Já estão no registro (`src/data/times/`, id → `public/escudos/{id}.webp`): …
- Faltam (vão pela skill `escudos-clubes`): …
- Homônimos para cuidar: …

## Fora do escopo

- …

## Dúvidas para o usuário

- …
