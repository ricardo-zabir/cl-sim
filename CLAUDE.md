# SimFut (`simulador-liberta`)

App React (CRA) para simular competições de futebol: placares oficiais travados, restante editável; tabela/chave atualizam ao vivo.

Slogan: **Simule o futebol. Escreva a história.**  
UI em **português (Brasil)**. Projeto independente (footer com e-mail de feedback + PIX).

## Stack

- React (Create React App), React Router
- CSS em [`src/App.css`](src/App.css) com temas por competição (`.theme-*`)
- Deploy tipicamente Vercel (`@vercel/analytics`, `@vercel/speed-insights`)
- Sem backend / sem API em runtime: calendários e placares oficiais são **JS estático**

## Rotas e competições

| Rota | Página | Tipo |
|------|--------|------|
| `/` | `Home.js` | Hub de competições |
| `/copa-libertadores` | `CopaLibertadoresSimulator.js` | Grupos + mata-mata (ida/volta) — edição 2026 |
| `/copa-libertadores-2027` | `CopaLibertadores2027Simulator.js` | Pré-Libertadores + grupos (sorteio) + mata-mata |
| `/copa-sul-americana` | `CopaSulAmericanaSimulator.js` | Mata-mata fixo (ida/volta) |
| `/copa-do-brasil` | `CopaDoBrasilSimulator.js` | Mata-mata fixo (ida/volta) |
| `/brasileirao` | `BrasileiraoSimulator.js` | Liga 38 rodadas |
| `/clausura` | `ClausuraSimulator.js` | Playoffs AR (jogo único + pênaltis) |
| `/gauchao-2027` | `Gauchao2027Simulator.js` | Grupos cruzados + mata-mata + Troféu Farroupilha + Quadrangular do rebaixamento |
| `/paulistao-2027` | `Paulistao2027Simulator.js` | Tabela única (8 rodadas) + mata-mata jogo único + final ida/volta |
| `/champions-league` | `ChampionsLeagueSimulator.js` | Fase de liga + playoffs + mata-mata |
| `/premier-league` | `PremierLeagueSimulator.js` | Liga 38 rodadas |
| `/europa-league` | `EuropaLeagueSimulator.js` | Fase de liga + playoffs + mata-mata |
| `/copa-do-mundo-feminina-2027` | `CopaFeminina2027Simulator.js` | Repescagem + grupos + mata-mata jogo único (com 3º lugar) |
| `/copa-do-mundo-2026` | `WorldCup2026Simulator.js` | Existe; **não** está no hub Home |

Home (`/`, [`src/pages/Home.js`](src/pages/Home.js)): introdução (hero com a marca SimFut + botão "Escolher competição") e seleção por **temporada** e **região**.  
Catálogo em [`src/homeCompeticoes.js`](src/homeCompeticoes.js): `COMPETICOES` (cada item com `regiao` + `temporada`) e `REGIOES` (ordem/rótulos).

- Temporada: `"2026"` (ano-calendário) ou `"26/27"` (europeia); ordem decrescente (27/28 · 2027 · 26/27 · 2026); padrão = "Todas"
- Região: slug de `REGIOES` (Mundo, Europa, América do Sul, Brasil, Argentina); só aparecem regiões/temporadas que têm competição
- Agrupamento sempre por região; com temporada "Todas", cada card mostra a temporada
- URL: `/?temporada=26-27&regiao=europa` (padrões omitidos; inválidos → "Todas"); último filtro em `sessionStorage` reaplicado ao voltar para `/`

**Cadastrar competição na Home:** acrescentar um item em `COMPETICOES` com `id`, `to` (omitir ⇒ "em breve"), `logo`, `title`, `meta`, `regiao`, `temporada`. Temporada nova (ex.: `"2027"`) ou região nova aparecem sozinhas; região nova ganha rótulo/ordem ao entrar em `REGIOES`.

## Arquitetura por competição

Padrão recorrente:

1. **Dados** — times, jogos, placares oficiais, helpers de tabela/chave  
2. **Página** — estado de placares, UI, tema  
3. **Escudos** — `public/escudos/{id}.webp` pelo id do registro de times (ver "Escudos")  
4. **Tema** — bloco `.theme-*` em `App.css`  
5. **Rota + card Home** — `App.js` + item em `COMPETICOES` de `homeCompeticoes.js` (com `regiao`/`temporada`)

### Liga (tabela + rodadas)

Referência: Champions liga + Brasileirão.

- Módulo de dados: ex. [`uclLiga2627.js`](src/uclLiga2627.js), [`brasileiraoSerieA2026.js`](src/brasileiraoSerieA2026.js)
- `JOGOS_*` com ids estáveis (`ucl-md{r}-{i}`, `bra-r{r}-{i}`)
- `PLACARES_OFICIAIS_*` → inputs `readOnly` + `*EhOficial(id)`
- `calcularTabela*` + `zonaClassificacao*`
- UI reutiliza classes `.ucl-liga*`
- Default da rodada = próxima não concluída
- `useDeferredValue` + restore de `scrollY` ao editar placar (evita jump no mobile)
- **Simular rodada**: só preenche lados vazios de jogos **não** oficiais

**Brasileirão 2026**

- 20 times, 380 jogos; 380 oficiais (temporada completa, Flamengo campeão; atualizado em 19/12); abre na rodada 38
- Desempate ao vivo: pts → vitórias → SG → GP → nome
- Zonas: 1–4 Liberta · 5–6 Pré-Liberta · 7–12 Sula · 17–20 rebaixamento
- Tema: Emerald Night (`.theme-brasileirao`)

**Premier League 26/27**

- Módulo [`premierLeague2627.js`](src/premierLeague2627.js): 20 times, 380 jogos (`pl-r{r}-{i}`); 160 oficiais (R1–R16, até 21/12); abre na rodada 17
- Desempate: pts → SG → GP → confronto direto entre os empatados (pts, depois gols fora) → nome
- Zonas: 1–4 UCL · 5 UEL · 6 UECL · 18–20 rebaixamento (nota: copas e vaga extra por coeficiente podem mudar)
- Tema: ciano sobre roxo (`.theme-premier-league`)

**Champions 26/27**

- Fase de liga 36 times / 8 rodadas; oficiais MD1–MD6; abre na MD7
- Depois: playoffs + mata-mata ([`uclChaveamento.js`](src/uclChaveamento.js)): a volta é sempre do `sideB` (ramo do cabeça de chave), e quem o elimina herda a posição (art. 19.04)

**Europa League 26/27**

- Fase de liga em [`uelLiga2627.js`](src/uelLiga2627.js): 36 times / 8 rodadas, 144 jogos (`uel-md{r}-{i}`); 108 oficiais (MD1–MD6); abre na MD7 (`rodadaPadraoUel`)
- Desempate (art. 18 do regulamento): pts → SG → GP → gols fora → vitórias → vitórias fora; com a liga completa, também pts → SG → GP somados dos adversários → nome (cartões/coeficiente não modelados)
- Zonas: 1–8 oitavas · 9–24 playoffs · 25–36 eliminados
- Chave em [`uelChaveamento.js`](src/uelChaveamento.js) (`uel-po-N`, `uel-r16-N`, `uel-qf-N`, `uel-sf-N`, `uel-f-0`): um sorteio só para playoffs + oitavas; a volta é sempre do `sideB` (ramo do cabeça de chave), e quem o elimina herda a posição (art. 19.04). Agregado + pênaltis, sem gol fora; final única em Frankfurt (26/05/2027)
- Tema: laranja sobre preto (`.theme-europa-league`); logo `src/assets/europa-league-logo.png`

**Gauchão 2027**

- Módulo [`gauchao2027.js`](src/gauchao2027.js) (REC 2027 da FGF + Tabela Básica de 09/12/2026): 12 clubes, grupos A/B de 6; Classificatória com cada time enfrentando os 6 do **outro** grupo (6 rodadas, 36 jogos `gau-r{r}-{i}`), tabela por grupo (`calcularTabelaGau`); oficiais em `PLACARES_OFICIAIS_GAU` (vazio: 1ª rodada em 09/01/2027)
- Desempate (art. 18): pts → vitórias → SG → GP → nome (cartões/sorteio não modelados)
- Zonas no grupo: 1–4 quartas · 5–6 Quadrangular 9º–12º
- Quartas jogo único (1º×4º, 2º×3º do grupo; casa do 1º/2º; empate → pênaltis) `gau-qf-N`. Semis ida/volta **re-sorteadas por campanha** (1ª×4ª, 2ª×3ª; campanha = Classificatória + quartas, empate nos pênaltis vale 1 pt) `gau-sf-N`; final ida/volta `gau-f-0`; volta sempre na casa da melhor campanha; agregado + pênaltis, sem gol fora (`montarChaveGau`)
- Troféu Farroupilha (eliminados das quartas, semis/final ida e volta, `gau-tf-sf-N`/`gau-tf-f-0`); Quadrangular 9º–12º com calendário fixo do art. 16 (`gau-q-r{r}-{0,1}`, pontos zerados, 2 últimos caem); `classificacaoFinalGau` (1–12) e `campeaoInteriorGau` (melhor do Interior excluídos campeão e vice)
- Tema: vermelho `#c8102e` + verde-mate `#0c2a1f` (`.theme-gauchao`); logo provisória da edição 2025 (`src/assets/gauchao-2025-logo.png`)

**Paulistão 2027**

- Módulo [`paulistao2027.js`](src/paulistao2027.js) (REC Série A1 2027 da FPF + Tabela Básica): 16 clubes em 4 potes (só para o sorteio dos adversários); primeira fase em **tabela única**, 8 rodadas, 64 jogos `pau-r{r}-{i}` (cada clube: 3 do próprio pote + 5 de outros, 4 mandos); oficiais em `PLACARES_OFICIAIS_PAU` (vazio: 1ª rodada em 10/01/2027)
- Desempate (art. 16): pts → vitórias → SG → GP → nome (cartões/sorteio não modelados)
- Zonas: 1–8 quartas · 15–16 rebaixamento (A2 2028)
- Quartas jogo único 1º×8º, 2º×7º, 3º×6º, 4º×5º (casa do melhor colocado) `pau-qf-N`; semis jogo único **re-emparelhadas por campanha acumulada** (1ª×4ª, 2ª×3ª; empate nos pênaltis vale 1 pt) `pau-sf-N`; empate → pênaltis. Final `pau-f-0` **sempre ida/volta** (o REC deixa em aberto jogo único ou ida/volta; decisão do mantenedor), volta na casa da melhor campanha, agregado + pênaltis, sem gol fora (`montarChavePau`)
- Tema: vermelho `#d71920` + azul-marinho `#1a1f7a` (cores do logo) (`.theme-paulistao`); logo provisória `src/assets/paulistao-2027-logo.png` (Paulistão Sil, Wikipédia)

**Copa do Mundo Feminina 2027**

- Módulo [`copaFeminina2027.js`](src/copaFeminina2027.js) (Regulamento da FIFA + Match Schedule de 11/12/2026): 32 seleções, 8 grupos de 4, 48 jogos `wcf27-{G}-{0..5}` `{ casa, fora }` com data/hora/sede; oficiais em `PLACARES_OFICIAIS_WCF27` (vazio: abertura em 24/06/2027). Mando pela FIFA, não pela ESPN (que inverte 25 jogos)
- **Repescagem** (até 06/03/2027): 3 vagas (`REPESCAGEM_WCF27`: A4, D4, E2) com vencedora escolhida pelo usuário; vaga aberta bloqueia só os 3 jogos dela. Depois → preencher `VENCEDORAS_OFICIAIS_REPESCAGEM_WCF27` e reconferir horários/sedes
- Desempate (art. 13): pts → confronto direto (pts, SG, GP; reaplicado entre as que seguem empatadas) → SG geral → GP geral → ranking da FIFA (`RANKING_FIFA_WCF27`, **atualizar antes da Copa**) → nome (cartões não modelados)
- 1ª e 2ª → oitavas; mata-mata em jogo único `{ a, b }` (com prorrogação) + `-pen`: `wcf27-r16-N`/`-qf-N`/`-sf-N`/`-3p-0`/`-f-0` (`montarChaveWcf27`, índices na ordem visual da chave). Abre com as 3 vagas e os 48 jogos definidos; só zera se mudar a lista ou a posição das 16 classificadas (`deveZerarChaveWcf27`)
- Tema: verde `#3ddc84` + azul `#0b4f8a` (`.theme-copa-feminina-2027`); logo: emblema oficial sem o texto, `src/assets/copa-feminina-2027-logo.png` (Wikipédia, marca da FIFA)

### Mata-mata ida/volta

Referência: Sul-Americana / Copa do Brasil / Libertadores KO.

- Chaveamento: `*Chaveamento.js` com oitavas fixas + `QUARTAS_PARES`
- Placar: `{ casa, fora }` em `${id}-ida` / `${id}-volta`; pênaltis `${id}-pen` → `{ a, b }` (sideA/sideB)
- Lógica compartilhada: [`knockoutLogic.js`](src/knockoutLogic.js)  
  (`vencedorConfrontoDuplo`, `agregadoConfronto`, `vencedorFinal`, `placarKo`)
- Final costuma ser `tipo: "unica"` com `{ a, b }` (+ pens se empatar)
- Prefixos de id: `sula-`, `cdb-`, Liberta KO `r16-` / `qf-` / `sf-` / `f-0`

**Libertadores 2027**

- Dados em [`liberta2027.js`](src/liberta2027.js); oficiais em `liberta2027OficialPlacares.js` (vazios: 1º jogo em 03/02/2027)
- 47 clubes: 28 direto nos grupos, 6 na Fase 1, 13 na Fase 2. Preliminares F1 (3) → F2 (8) → F3 (4, cuadro C1×C8, C2×C7, C3×C6, C4×C5) com ids `lib27-f1-*`/`lib27-f2-*`/`lib27-f3-*`; agregado + pênaltis, sem gol fora
- Mando nas preliminares (Manual de Clubes 2026, 2.2.1): F1 e F3 → melhor no `RANKING_CONMEBOL_2027` faz a volta; F2 → lado `a` manda a ida (vencedores da F1 sempre mandam a ida). Campo `mando` (`"ranking"`/`"a"`) em cada confronto
- Grupos: travados até a Pré acabar (`preliminaresConcluidas2027` / `resolverPotes2027`). Sorteio interativo pote 1 → 4, bolinha a bolinha, aleatória ou escolhida pelo usuário, com reverter e confirmação ("Avançar") antes dos jogos (`estadoInicialSorteio2027`, `sortearProximo2027`, `sortearTime2027`, `desfazerUltimo2027`, `sortearPoteAtual2027`, `sortearTudo2027`, `gruposDoSorteio2027`): cada time vai ao 1º grupo A→H válido (um por pote, sem país repetido salvo vencedores da F3, checagem de viabilidade); campeão 2026 em A1. Após o sorteio oficial (17/03/2027) → preencher `GRUPOS_OFICIAIS_2027`. Ids de grupo `lib27-{G}-{i}`
- KO: `sortearOitavas` + `montarChaveamento` genéricos, ids sem prefixo (estado separado da 2026)
- Tema: reaproveita `.theme-libertadores`

### Mata-mata jogo único

Referência: Clausura 2026.

- Tudo `tipo: "unica"`; avanço com `vencedorFinal`
- Oitavas → quartas → semis → final; empate → pênaltis
- Casa = sideA = melhor campanha da fase regular (`CAMPANHA_CLAUSURA`: pos → pts → SG → GP) em oitavas/quartas/semis; final neutra
- Escudos parciais ok (placeholder até o usuário adicionar assets)

## Convenções de UI / design

- Cada competição tem paleta própria via CSS variables no `.theme-*`
- Não inventar “dashboard” genérico no hero/home: composição clara, brand forte
- Evitar clichês visuais comuns de UI gerada (roxo default, cream+terracotta, glow excessivo, emoji)
- Cards na Home: logo + título + meta curta; `to` ausente ⇒ card “em breve”
- Crests faltando: placeholder, não quebrar a página
- Tooltips em abas desabilitadas: padrão `data-tip` (title nativo falha em `disabled`)

## Como atualizar placares oficiais

1. Buscar resultados na web (CBF, oGol, UEFA, etc.)
2. Mapear para os **ids estáveis** do módulo de dados
3. Inserir em `PLACARES_OFICIAIS_*`
4. Avançar `useState(rodada)` default se a rodada ficou completa
5. Se for liga: recalcular tabela e conferir com a classificação publicada
6. Preferir script one-off → JS estático commitado (sem fetch em produção)

## Escudos

Registro único de times + escudo por convenção (#17, Etapa 1).

- **Registro**: [`src/data/times/`](src/data/times/index.js): `brasil.js`, `argentina.js`, `conmebol.js`, `uefa.js`, `selecoes.js` → `TIMES`, `getTime(id)`. 258 times (198 clubes + 60 seleções). Campos: `id`, `nome`, `curto`, `abrev?`, `pais` (FIFA), `tipo?: "selecao"`
- **Id estável**: slug minúsculo com hífens; homônimos com sufixo de cidade/país em todos os casos (`independiente-avellaneda`, `nacional-uru`, `river-plate-arg`, `universidad-catolica-chi`); `barcelona` = FC Barcelona, `barcelona-sc` = equatoriano; seleções = slug em português (`holanda`, `rd-congo`)
- **Arquivo**: `public/escudos/{id}.webp`, WebP 128×128 quadrado, fundo transparente. Sem `import`: URL via `escudoSrc(id)` ([`src/data/times/escudo.js`](src/data/times/escudo.js)); arquivo ausente → placeholder no `<Escudo>`
- **Script**: `npm run escudos -- --check` (ids sem escudo / arquivos sem id; `--strict` sai com 1) · `npm run escudos -- <imagem> <id> [--sobrescrever]` converte (precisa de `sips` + `cwebp`)
- **Adaptador temporário** (até a Etapa 4): os dados ainda usam nomes; [`adaptadorNomes.js`](src/data/times/adaptadorNomes.js) → `idPorNome(competicao, nome)`, com overrides por competição ("Barcelona" na Liberta = `barcelona-sc`; na Champions = `barcelona`). Chaves: `libertadores`, `libertadores-2027`, `gauchao`, `sul-americana`, `copa-do-brasil`, `brasileirao`, `clausura`, `champions-league`, `premier-league`, `europa-league`, `copa-do-mundo`, `paulistao`, `copa-do-mundo-feminina`
- **Teste**: `src/data/times/times.test.js` garante ids únicos, que todo nome de toda competição resolve para um id e que todo id tem arquivo
- Nesta mesma branch as páginas migram para `<Escudo id=… />`; depois disso saem os helpers `escudos*.js` (`escudosPorNome`, `escudoCopaPorNome`, …) e os originais de escudo em `src/assets/`. Logos de competição seguem em `src/assets/` importados em `homeCompeticoes.js` (até a Etapa 3)
- Time novo / escudo novo: skill `escudos-clubes`. Cuidado com homônimos (ex.: "Independiente" ≠ Independiente del Valle / Medellín)

## Preferências do mantenedor (desta conversa)

- Commits só quando pedido
- Mudanças focadas; não refatorar temas/páginas irrelevantes
- Dados oficiais: full lock do que já foi jogado quando possível
- UI copy de competição deve soar nativa da competição (evitar slogans genéricos)

## Comandos

```bash
npm start          # dev
npm run build      # produção
```

## Arquivos-chave

- Hub: `src/pages/Home.js`, `src/homeCompeticoes.js`, `src/App.js`
- Estilos/temas: `src/App.css`
- KO compartilhado: `src/knockoutLogic.js`
- Exemplos de dados: `src/brasileiraoSerieA2026.js`, `src/uclLiga2627.js`, `src/clausuraChaveamento.js`, `src/sulaChaveamento.js`
