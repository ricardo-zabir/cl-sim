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
| `/copa-libertadores` | `CopaLibertadoresSimulator.js` | Grupos + mata-mata (ida/volta) |
| `/copa-sul-americana` | `CopaSulAmericanaSimulator.js` | Mata-mata fixo (ida/volta) |
| `/copa-do-brasil` | `CopaDoBrasilSimulator.js` | Mata-mata fixo (ida/volta) |
| `/brasileirao` | `BrasileiraoSimulator.js` | Liga 38 rodadas |
| `/clausura` | `ClausuraSimulator.js` | Playoffs AR (jogo único + pênaltis) |
| `/champions-league` | `ChampionsLeagueSimulator.js` | Fase de liga + playoffs + mata-mata |
| `/europa-league` | `EuropaLeagueSimulator.js` | Existe; **não** está no hub Home |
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
3. **Escudos** — `escudo*PorNome(nome)` + assets em `src/assets/`  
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

- 20 times, 380 jogos; 362 oficiais (até a rodada 36 + 2 jogos da 37, em 26/11); abre na rodada 37
- Desempate ao vivo: pts → vitórias → SG → GP → nome
- Zonas: 1–4 Liberta · 5–6 Pré-Liberta · 7–12 Sula · 17–20 rebaixamento
- Tema: Emerald Night (`.theme-brasileirao`)

**Champions 26/27**

- Fase de liga 36 times / 8 rodadas; oficiais MD1–MD5; abre na MD6
- Depois: playoffs + mata-mata ([`uclChaveamento.js`](src/uclChaveamento.js))

### Mata-mata ida/volta

Referência: Sul-Americana / Copa do Brasil / Libertadores KO.

- Chaveamento: `*Chaveamento.js` com oitavas fixas + `QUARTAS_PARES`
- Placar: `{ casa, fora }` em `${id}-ida` / `${id}-volta`; pênaltis `${id}-pen` → `{ a, b }` (sideA/sideB)
- Lógica compartilhada: [`knockoutLogic.js`](src/knockoutLogic.js)  
  (`vencedorConfrontoDuplo`, `agregadoConfronto`, `vencedorFinal`, `placarKo`)
- Final costuma ser `tipo: "unica"` com `{ a, b }` (+ pens se empatar)
- Prefixos de id: `sula-`, `cdb-`, Liberta KO `r16-` / `qf-` / `sf-` / `f-0`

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

- Liberta / base: [`escudos.js`](src/escudos.js)
- Demais: `escudosCopaBrasil.js`, `escudosSulAmericana.js`, `escudosChampionsLeague.js`, `escudosClausura.js`, etc.
- Novos times: asset em `src/assets/` + mapa no helper da competição
- Cuidado com homônimos (ex.: “Independiente” ≠ Independiente del Valle / Medellín)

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
