---
name: new-ticket
description: Cria uma GitHub Issue do SimFut a partir de uma frase solta ("adicionar Copa do Brasil 2027", "o placar some no mobile"), no formato dos templates feature/fix/dados, pronta para o /start-task.
argument-hint: <descrição curta do que quer>
disable-model-invocation: true
---

# /new-ticket

Transforma um pedido curto numa issue bem formada em `ricardo-zabir/cl-sim`.

## 1. Classificar

- **Fix** (label `bug`): algo quebrado/errado.
- **Dados** (label `dados`): placares, calendário, chaveamento, escudos/logos.
- **Nova competição** (label `nova-competicao`): adicionar campeonato/torneio que o app ainda não tem.
- **Feature** (label `feature`): o resto.

Área (feature/fix): Interface, Dados ou Ambos. Competição: uma ou mais de Geral / Home, Brasileirão, Libertadores, Libertadores 2027, Sul-Americana, Copa do Brasil, Clausura, Gauchão 2027, Paulistão 2027, Champions League, Premier League, Europa League, Copa do Mundo 2026, Copa do Mundo Feminina 2027, Nova competição.

## 2. Contexto rápido

Dê uma olhada no código só o necessário para escrever critérios de aceite concretos (nome da página, arquivo de dados, comportamento atual). Não planeje a implementação — isso é do `/start-task`.

## 3. Rascunho

Monte o corpo com **os mesmos cabeçalhos dos templates** (o `/start-task` lê por eles):

Feature:
```markdown
### Área

Interface (páginas, CSS, Home)

### Competição

Clausura

### O que fazer

...

### Critérios de aceite

- [ ] ...

### Referências

...
```

Fix: `### Área`, `### Competição`, `### O que acontece`, `### O que deveria acontecer`, `### Como reproduzir`, `### Referências`.

Dados: `### Tipo`, `### Competição`, `### Escopo`, `### Fontes`.

Nova competição: `### Competição`, `### Região`, `### Formato (se souber)`, `### O que entra agora`, `### Fontes oficiais`, `### Detalhes / preferências`.

Título: `[Feature] …`, `[Fix] …`, `[Dados] …` ou `[Nova competição] …`, curto e no imperativo ("Agrupar Home por região").

Critérios de aceite verificáveis ("a Home mostra seções América do Sul / Europa"), não vagos ("ficar bonito"). Se faltar informação para isso, pergunte ao usuário em vez de inventar.

## 4. Confirmar e criar

Mostre título, label e corpo ao usuário e **espere o OK** (criar issue é público no repo). Então:

```bash
gh issue create --title "<título>" --label "<label>" --body-file <arquivo no scratchpad>
```

Mostre o link e o número, e lembre: `/start-task <N>` para começar.
