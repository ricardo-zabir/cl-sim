---
name: atualizar-placares
description: Atualiza os placares oficiais (travados) de uma competição do SimFut — busca resultados na web, mapeia para os ids estáveis dos módulos de dados e insere em PLACARES_OFICIAIS_*. Use quando o usuário pedir para atualizar resultados, placares, rodada ou fase de qualquer competição (Brasileirão, Libertadores, Sul-Americana, Copa do Brasil, Clausura, Champions).
---

# Atualizar placares oficiais

Placares oficiais são JS estático: entram num mapa `PLACARES_OFICIAIS_*`, viram inputs `readOnly` via `*EhOficial(id)` e alimentam tabela/chave. Nada de fetch em produção.

## 1. Identificar competição e arquivo

| Competição | Arquivo dos oficiais | Mapa / helper | Ids |
|---|---|---|---|
| Brasileirão 2026 | `src/brasileiraoSerieA2026.js` | `PLACARES_OFICIAIS_BRA` / `placarBraEhOficial` | `bra-r{rodada}-{i}` (ver `JOGOS_BRA`) |
| Champions 26/27 — liga | `src/uclLiga2627.js` | `PLACARES_OFICIAIS_UCL_LIGA` / `placarUclLigaEhOficial` | `ucl-md{rodada}-{i}` (ver `JOGOS_UCL_LIGA`) |
| Europa League 26/27 — liga | `src/uelLiga2627.js` | `PLACARES_OFICIAIS_UEL_LIGA` / `placarUelLigaEhOficial` | `uel-md{rodada}-{i}` (ver `JOGOS_UEL_LIGA`); mata-mata ainda sem oficiais |
| Premier League 26/27 | `src/premierLeague2627.js` | `PLACARES_OFICIAIS_PL` / `placarPlEhOficial` | `pl-r{rodada}-{i}` (ver `JOGOS_PL`) |
| Libertadores — grupos | `src/libertaOficialGrupos.js` | `PLACARES_OFICIAIS_GRUPOS` / `placarGrupoEhOficial` | `{grupo}-{0..11}` (ordem de `gerarJogos` na página) |
| Libertadores — KO | `src/libertaOficialPlacares.js` | `PLACARES_OFICIAIS_LIBERTA_KO` | `r16-N` / `qf-N` / `sf-N` / `f-0` |
| Libertadores 2027 | `src/liberta2027OficialPlacares.js` | `PLACARES_OFICIAIS_LIB27_PRELIM` / `_GRUPOS` / `_KO` (+ `placarLib27*EhOficial`) | preliminares `lib27-f1-N` / `lib27-f2-N` / `lib27-f3-N` (ver `PRELIM_F*` em `src/liberta2027.js`; volta na casa do mais bem ranqueado); grupos `lib27-{grupo}-{0..11}`; KO `r16-N` / `qf-N` / `sf-N` / `f-0` |
| Sul-Americana | `src/sulaOficialPlacares.js` | `PLACARES_OFICIAIS_SULA` | `sula-r16-N` / `sula-qf-N` / `sula-sf-N` / `sula-f-0` |
| Copa do Brasil | `src/copaBrasilOficialPlacares.js` | `PLACARES_OFICIAIS_COPA` | `cdb-r16-N` / `cdb-qf-N` / `cdb-sf-N` / `cdb-f-0` |
| Clausura 2026 | `src/clausuraOficialPlacares.js` | `PLACARES_OFICIAIS_CLAUSURA` | `cla-r16-N` / `cla-qf-N` / `cla-sf-N` / `cla-f-0` |
| Gauchão 2027 | `src/gauchao2027.js` | `PLACARES_OFICIAIS_GAU` / `placarGauEhOficial` | Classificatória `gau-r{rodada}-{i}` `{ casa, fora }` (ver `JOGOS_GAU`); quartas `gau-qf-N` `{ a, b }` (a = mandante = 1º/2º do grupo) + `-pen`; semis `gau-sf-N`, final `gau-f-0`, Farroupilha `gau-tf-sf-N` / `gau-tf-f-0` com `-ida`/`-volta` `{ casa, fora }` + `-pen` `{ a, b }` (confira `ida.mandante` em `montarChaveGau`: volta na casa da melhor campanha); Quadrangular `gau-q-r{rodada}-{0,1}` (slots em `JOGOS_QUADRANGULAR_GAU`) |
| Paulistão 2027 | `src/paulistao2027.js` | `PLACARES_OFICIAIS_PAU` / `placarPauEhOficial` | Primeira fase `pau-r{rodada}-{i}` `{ casa, fora }` (ver `TABELA_BASICA`/`JOGOS_PAU`, ordem da Tabela Básica FPF); quartas `pau-qf-N` e semis `pau-sf-N` `{ a, b }` (a = mandante = melhor colocado/campanha; confira `sideA` em `montarChavePau`) + `-pen`; final `pau-f-0-ida`/`-volta` `{ casa, fora }` + `pau-f-0-pen` `{ a, b }` (volta na casa da melhor campanha; confira `f.ida.mandante`) |
| Copa do Mundo Feminina 2027 | `src/copaFeminina2027.js` | `PLACARES_OFICIAIS_WCF27` / `placarWcf27EhOficial`; repescagem em `VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27` | Grupos `wcf27-{grupo}-{0..5}` `{ casa, fora }` (ver `JOGOS_WCF27`, ordem do art. 12.5 da FIFA); mata-mata `wcf27-r16-N` / `wcf27-qf-N` / `wcf27-sf-N` / `wcf27-3p-0` / `wcf27-f-0` `{ a, b }` (a = `sideA` de `montarChaveWcf27`; placar já com a prorrogação) + `-pen` `{ a, b }`; a ordem dos ids **não** é a dos números da FIFA (ver campo `fifa`). **Mando: use a FIFA, não a ESPN** (a tabela da ESPN inverte os times em 25 dos 48 jogos de grupo). Antes da Copa, reconferir horários/sedes e atualizar `RANKING_FIFA_WCF27` |

Se a competição não estiver aqui (ex.: Copa do Mundo 2026), leia o módulo de dados e a página antes de assumir o formato, e atualize esta tabela.

## 2. Buscar os resultados

- Fontes: CBF, oGol, Conmebol, UEFA, AFA/LPF, ge.globo, ESPN. Para jogos recentes, confira em **duas fontes**.
- Anote mandante, visitante, placar do tempo normal + prorrogação e, se houver, pênaltis.
- Jogo adiado/suspenso/não disputado **não entra** — fica editável. Registre num comentário.

## 3. Mapear para os ids estáveis

Nunca invente id. Encontre o jogo pelo par de times na fonte de confrontos:

- **Liga**: procure em `JOGOS_*` o objeto com `casa`/`fora` iguais aos da partida real. Se o mando estiver invertido em relação à fonte, **pare e avise** (não inverta o placar silenciosamente).
- **Libertadores grupos**: `gerarJogos(times)` define a ordem; índice `i` → rodada `floor(i/2)+1`. Confira `casa`/`fora` contra a ordem de `times` do grupo.
- **Mata-mata ida/volta**: ordem das oitavas em `*Chaveamento.js` (`CONFRONTOS_OITAVAS_*`, `OITAVAS_OFICIAIS_2026`) e quartas/semis via `QUARTAS_PARES` etc. Descubra quem manda em cada jogo (`ida.mandante`/`volta.mandante`).
- Cuidado com nomes: use exatamente o nome do módulo (ex.: "Atlético-MG", "Red Bull Bragantino", "Mineiro") e com homônimos (Independiente ≠ Independiente del Valle / Medellín).

## 4. Formato dos placares

- Jogo de liga / grupo / ida / volta: `"id": { casa: X, fora: Y }` — **casa = mandante daquele jogo**.
- Final jogo único (`tipo: "unica"`, ex. `cdb-f-0`, `cla-*`): `"id": { a: X, b: Y }` — **a = sideA, b = sideB** do confronto, não mandante/visitante.
- Pênaltis: `"${id}-pen": { a: X, b: Y }` (sideA/sideB). Só quando o agregado (ou o jogo único) empatou.
- Mantenha os comentários de seção (`// Rodada N`, `// Quartas`) e, no mata-mata, o comentário com os nomes (`// Grêmio 2 x 0 Atlético-MG`) para facilitar revisão.
- Atualize o JSDoc do topo do arquivo se ele disser algo como "final ainda não jogada" ou "rodadas 1–4".

## 5. Ajustes na página

- **Liga**: se uma rodada ficou completa, avance o default `useState(rodada)` na página (`BrasileiraoSimulator.js`, `ChampionsLeagueSimulator.js`) para a próxima rodada com jogo não oficial.
- **Mata-mata**: confira se o input daquele jogo usa `*EhOficial` no `readOnly` (finais de jogo único às vezes só têm `readOnly={disabled}`; siga o padrão de `ClausuraSimulator.js`: `readOnly={disabled || travado}` + `title="Placar oficial"`).
- **Mata-mata**: se a fase seguinte depende de sorteio/confrontos novos, confira se o chaveamento já tem esses confrontos; se não, avise antes de criar.
- Atualize no `CLAUDE.md` contagens/observações que ficaram desatualizadas (ex.: "~339 oficiais", "oficiais MD1–MD4").

## 6. Verificar

1. Script rápido em Node (no scratchpad, não no repo) que importa o módulo e confere: todo id novo existe em `JOGOS_*`/chaveamento; nenhum placar com `null`/negativo; contagem de oficiais.
   - O projeto não tem `"type": "module"`, então copie o módulo para o scratchpad como `.mjs` e importe a cópia:
     `cp src/brasileiraoSerieA2026.js $SCRATCH/bra.mjs && node -e "import('$SCRATCH/bra.mjs').then(m => console.log(m.calcularTabelaBra(m.PLACARES_OFICIAIS_BRA)))"`
   - Módulos com `import` sem extensão (`*Chaveamento.js`, `libertaOficialPlacares.js`) precisam das dependências copiadas junto como `.mjs` e dos caminhos reescritos (`sed "s#from \"./\(.*\)\"#from \"./\1.mjs\"#"`).
2. **Liga**: rode `calcularTabela*` com os oficiais e compare pts/J/SG de cada time com a classificação publicada. Divergência = algum id/mando errado.
3. **Mata-mata**: confira que `vencedorConfrontoDuplo` / `vencedorFinal` aponta o classificado real em cada confronto atualizado.
4. `npm run build` sem erros.

## 7. Reportar

Resumo curto: competição, quais jogos entraram (por rodada/fase), jogos deixados editáveis e por quê, e o resultado da conferência com a tabela oficial. **Não faça commit** a menos que o usuário peça.
