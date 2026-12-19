---
name: nova-competicao
description: Adiciona uma competição nova ao SimFut de ponta a ponta — entende o regulamento, monta a ficha (formato + arquétipo + paleta) para aprovação, cria dados/chaveamento, placares oficiais, logo, escudos, tema, página, rota e card da Home. Use quando o usuário (ou uma issue com label nova-competicao) pedir para adicionar/criar uma competição, torneio ou campeonato novo.
---

# Nova competição

Cada competição no SimFut são as mesmas 5 peças (ver `CLAUDE.md` → "Arquitetura por competição"): **dados → página → escudos → tema → rota + card**. Esta skill as monta na ordem certa, reaproveitando o arquétipo mais próximo.

**Regra de ouro:** errar o formato é o erro caro — tudo depende dele. Por isso a fase 1 termina numa **ficha** que o usuário aprova antes de qualquer código.

Divisão de trabalho quando roda pelo `/start-task` (área "Ambos"): fases 1–3 e 5 → agente `dados`; fase 4 → agente `frontend`; fase 6 → sessão principal.

## Fase 1 — Regulamento → ficha (sem código)

1. Leia o regulamento em fonte oficial (site da liga/confederação; Wikipédia só como apoio). Para cada regra, guarde a fonte.
2. Levante o estado atual: o que já foi jogado até hoje, quais confrontos já estão definidos.
3. Escolha o **arquétipo** mais próximo (tabela no `ficha-template.md`) e abra os arquivos de referência para ver o que dá para copiar.
4. Proponha a paleta a partir das **cores oficiais** da marca (logo/site), não de gosto pessoal. Fundo escuro como os demais temas. Confira contraste e que não colide com um tema existente.
5. Liste os clubes com o nome que vai ser usado no código e confira no registro `src/data/times/` quem já existe (tem id e, em geral, `public/escudos/{id}.webp`) e quem é novo.
6. Preencha [ficha-template.md](ficha-template.md) e mostre ao usuário.

**Pare e espere o OK da ficha.** Ajustes → refaça a ficha. Se o arquétipo exige lógica nova (ex.: gol fora, terceira via de classificação, melhores terceiros), destaque isso como risco/escopo maior.

## Fase 2 — Estrutura de dados

Copie o padrão do arquétipo, não invente um novo:

- **Mata-mata**: `src/<sufixo>Chaveamento.js` com `CONFRONTOS_OITAVAS_*` (ou a 1ª fase definida), `*_PARES` das fases seguintes e `montarChaveamento*`. Ids `<pref>-r16-N`, `<pref>-qf-N`, `<pref>-sf-N`, `<pref>-f-0` (ida/volta: sufixos `-ida`/`-volta`; pênaltis `-pen`). Use `knockoutLogic.js` (`vencedorConfrontoDuplo`, `vencedorFinal`, `confrontoDuploMandoEsquerda`…).
- **Mando por campanha** (quando o regulamento diz "melhor colocado manda"): tabela de campanha como `CAMPANHA_CLAUSURA` + `confrontoComMando`.
- **Liga**: `src/<sufixo>.js` com `TIMES_*`, `JOGOS_*` (`<pref>-r{rodada}-{i}`), `calcularTabela*` com os critérios de desempate **na ordem oficial**, `zonaClassificacao*`.
- Placares oficiais: `src/<sufixo>OficialPlacares.js` (mata-mata) ou `PLACARES_OFICIAIS_*` no módulo (liga), com `*EhOficial(id)`.

## Fase 3 — Confrontos e placares oficiais

1. Preencha confrontos/calendário a partir de fonte oficial.
2. Insira os placares já jogados seguindo a skill `atualizar-placares` (duas fontes, ids estáveis, mando correto).
3. Adicione a competição na tabela da seção 1 de `.claude/skills/atualizar-placares/SKILL.md`.
4. Conferência: tabela calculada = classificação publicada (liga) / vencedores = classificados reais (mata-mata).

## Fase 4 — Tema, página, rota, card

1. **Tema** em `src/App.css`, com comentário de cabeçalho como os outros (`/* Torneo Clausura — celeste argentino */`): copie o bloco `.theme-*` do arquétipo **inteiro** (todas as variáveis: `--bg-deep`, `--bg-card`, `--gold`, `--gold-dim`, `--gold-hover-bright`, `--border`, `--text`, `--text-muted`, `--accent-*`, `--input-bg`, `--gradient-base-*`, `--support-*`…) e troque pela paleta da ficha. Acrescente os overrides que a referência tem (`.app-title`, `.app-back-home:hover`, `.support-footer__btn:hover`, slots da chave / linhas de zona da tabela).
2. **Página** `src/pages/<Sufixo>Simulator.js`: parta da página do arquétipo. Troque imports de dados, a chave do `idPorNome` dos escudos, título, `className="app-root theme-<slug>"`, rótulos das fases. Mantenha: inputs oficiais `readOnly` + `title="Placar oficial"`, placeholder de escudo, `useDeferredValue` + restore de `scrollY` (liga), footer de apoio.
3. **Rota** em `src/App.js`.
4. **Card** em `COMPETICOES` (`src/homeCompeticoes.js`): `id`, `to`, `logo`, `title`, `meta`, `regiao` (slug de `REGIOES`; região nova → acrescente lá) e `temporada` (`"2026"` / `"26/27"`) da ficha. Sem `to` = "em breve" (use se a página ainda não estiver pronta).
5. Copy nativa da competição (ex.: "La Gloria Eterna", "Playoffs argentinos"); nada de slogan genérico nem clichês de UI gerada (ver `CLAUDE.md`).

## Fase 5 — Logo e escudos

Escudos não têm helper nem import: são `public/escudos/{id}.webp`, pelo id do registro único `src/data/times/`.

1. Times novos → cadastre no arquivo de país/confederação em `src/data/times/` (regra de id e homônimos na skill `escudos-clubes`, passo 5). Time que já existe reaproveita o id e o escudo.
2. Transição (#17, até a Etapa 4): acrescente a chave da competição em `COMPETICOES_ADAPTADOR` de `src/data/times/adaptadorNomes.js` e os overrides de nome que não batem com `curto`/`nome` do registro; inclua os nomes da competição em `NOMES_POR_COMPETICAO` de `src/data/times/times.test.js`. A página usa `<Escudo id={idPorNome("<chave>", nome)} />`.
3. `npm run escudos -- --check` e `CI=true npm test` para ver quem falta.
4. Escudos faltando e logo da competição: skill `escudos-clubes` (fontes, verificador, **permissão antes de baixar**, conversão com `npm run escudos -- <arquivo> <id>`). Logo: emblema sem wordmark quando o card for pequeno (como o da LPF); por enquanto continua em `src/assets/` importado em `homeCompeticoes.js`.

## Fase 6 — Verificação e documentação

1. `npm run build` sem erros.
2. Navegador embutido (`.claude/launch.json` → `simfut-dev`): Home mostra o card; a página abre; oficiais travados; simular/editar um jogo avança a chave ou mexe na tabela; desktop e mobile (375px). Screenshot.
3. `npm run escudos -- --check` → 0 faltando (ou lista justificada) e `CI=true npm test` passando.
4. `CLAUDE.md`: linha na tabela de rotas, bloco da competição na seção do arquétipo (formato, mando, zonas, tema), chave do adaptador de escudos.
5. Listas de competições do fluxo de tickets: dropdown `Competição` em `.github/ISSUE_TEMPLATE/feature.yml`, `fix.yml` e `dados.yml`; lista em `.claude/skills/new-ticket/SKILL.md`; cores na linha "Diferente dos temas existentes?" do `ficha-template.md`.

## Relatório

Ficha final resumida, arquivos criados/alterados, placares oficiais inseridos (até quando), escudos (fonte de cada um), resultado das conferências e o que ficou pendente. **Não commite** — o `/start-task` (ou o usuário) cuida disso.
