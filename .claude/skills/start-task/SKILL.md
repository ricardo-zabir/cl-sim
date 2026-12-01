---
name: start-task
description: Começa um ticket (GitHub Issue) do SimFut de ponta a ponta — lê a issue, abre a branch no padrão, chama o agente certo (dados ou frontend) para planejar, espera aprovação, implementa, verifica e, com o OK do usuário, abre o PR que fecha a issue.
argument-hint: <número da issue>
disable-model-invocation: true
---

# /start-task

Fluxo: **issue → branch → plano → (OK) → implementação → verificação → revisão → (OK) → PR**.

Dois pontos de parada obrigatórios: antes de implementar (plano) e antes de commitar/abrir PR (revisão). Nunca pule nenhum.

Repo: `ricardo-zabir/cl-sim` · branch base: `master`.

## 0. Pré-checagens

1. `gh auth status` — se falhar, peça ao usuário para rodar `gh auth login` e pare.
2. `git status --short` — se houver mudanças não commitadas, **pare e pergunte**: commitar antes, fazer stash, ou trabalhar em cima delas. Não leve mudanças de outro trabalho para a branch do ticket sem o usuário decidir.
3. Sem número na chamada? Liste `gh issue list --state open --limit 20` e pergunte qual.

## 1. Ler o ticket

```bash
gh issue view <N> --json number,title,body,labels,comments,state,url
```

- Issue fechada → avise e pergunte se continua.
- Leia também os **comentários**: contexto adicionado depois vale mais que o corpo.
- Extraia dos campos do template (seções `### Área`, `### Competição`, `### Tipo`, `### O que fazer`, `### Critérios de aceite`…).

## 2. Classificar

**Prefixo da branch** (pela label):

| Label | Prefixo |
|---|---|
| `bug` | `fix/` |
| `dados` | `dados/` |
| `nova-competicao` | `feature/` |
| `feature` ou outra | `feature/` |

**Issue `nova-competicao`** → siga a skill `nova-competicao` (carregue-a com a ferramenta Skill). Área = Ambos. O **plano do passo 4 é a ficha** da fase 1 (agente `dados` preenche `ficha-template.md`); depois do OK: fases 2, 3 e 5 com o `dados`, fase 4 com o `frontend`, fase 6 na sessão principal (passo 6 abaixo). Downloads de logo/escudos continuam pedindo permissão.

**Agente** (pela `### Área`; issue com label `dados` → sempre `dados`):

| Área | Agente |
|---|---|
| Dados | `dados` |
| Interface | `frontend` |
| Ambos | `dados` primeiro, depois `frontend` (a UI consome os dados prontos) |
| Sem área (issue livre) | decida pelo conteúdo e diga qual escolheu |

**Ticket vago?** Se não dá para saber o que é "pronto" (sem critério de aceite, escopo aberto), pergunte ao usuário **antes** de planejar. Ofereça-se para registrar a resposta como comentário na issue.

## 3. Branch

Nome: `<prefixo><N>-<slug>` — slug curto do título, minúsculas, hífens, sem acento, sem o `[Feature]`/`[Fix]`/`[Dados]` (ex.: `feature/12-home-por-regiao`, `dados/15-placares-brasileirao-r37`).

```bash
git fetch origin
git switch master && git pull --ff-only
git switch -c <branch>        # se já existir: git switch <branch> e avise
```

## 4. Plano (agente, sem editar)

Chame o agente com a ferramenta Agent (`subagent_type: "dados"` ou `"frontend"`). Prompt:
- o ticket completo (título, corpo, comentários, URL);
- "**Fase de plano**: investigue e devolva o plano no formato do seu prompt. Não edite arquivos."

Guarde o id do agente para continuar com ele depois (SendMessage).

Apresente ao usuário: branch criada, agente escolhido e o plano (resumido, em tópicos). Se o plano pede downloads, liste arquivo/URL/tamanho — o OK do plano vale como permissão só para esses downloads.

**Pare aqui e espere o OK.** Ajustes pedidos pelo usuário → mande ao mesmo agente e mostre o plano revisado.

## 5. Implementação

Com o OK: `SendMessage` ao mesmo agente — "Plano aprovado[, com estes ajustes: …]. **Fase de implementação**: execute."

Área "Ambos": termine o `dados`, depois chame o `frontend` (plano → já aprovado no passo 4 se cobria as duas partes; senão mostre o plano dele e espere OK).

O relatório do agente não é prova. Confira você mesmo no passo 6.

## 6. Verificação (sessão principal)

1. `git diff --stat` + leia o diff: só arquivos do escopo? Nada de refactor fora do ticket?
2. `npm run build` — tem que compilar.
3. Ticket de dados: rode a conferência da skill usada (tabela vs classificação publicada, vencedores, script de escudos faltando).
4. Ticket de interface: abra a página no navegador embutido (dev server via `.claude/launch.json` / `npm start`) e confira o que o agente indicou, em desktop e mobile (375px). Screenshot do resultado.
5. Marque cada **critério de aceite** da issue: ✅ atendido / ❌ não / ⚠️ parcial (com motivo).

Algo falhou → devolva ao agente com o problema concreto e verifique de novo.

## 7. Revisão

Entregue ao usuário:
- branch, arquivos mudados (links), o que mudou em cada um;
- checklist dos critérios de aceite;
- resultado do build e das conferências;
- o que ficou de fora.

**Pare aqui e pergunte** se pode commitar e abrir o PR. O usuário pode pedir ajustes → volte ao passo 5.

## 8. Commit + PR (só com OK)

```bash
git add <arquivos do ticket>          # nunca `git add -A` às cegas
git commit -m "<título sem prefixo> (#<N>)" -m "<resumo curto>" -m "Co-Authored-By: ..."
git push -u origin <branch>
gh pr create --base master --title "<título sem prefixo> (#<N>)" --body-file <arquivo>
```

Corpo do PR:

```markdown
Closes #<N>

## O que mudou
- ...

## Critérios de aceite
- [x] ...

## Verificação
- build: ok
- ...
```

Use a linha de atribuição de commit/PR definida nas instruções da sessão. Não faça merge nem ative auto-merge. Depois de criar, mostre o link do PR.
