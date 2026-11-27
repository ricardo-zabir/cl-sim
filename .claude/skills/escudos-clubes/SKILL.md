---
name: escudos-clubes
description: Encontra os clubes de uma competição do SimFut que estão sem escudo, procura uma imagem boa na web, salva em src/assets/ e mapeia no helper escudo*PorNome da competição. Use quando o usuário pedir para buscar, adicionar, completar ou trocar escudos/logos/imagens dos clubes (ou seleções) de uma competição.
---

# Escudos dos clubes

Cada página mostra escudos via um helper `escudo*PorNome(nome)` que devolve o asset importado (ou `null` → placeholder). O trabalho é: descobrir quem está sem escudo, achar uma imagem boa, salvar e mapear.

## 1. Listar quem está sem escudo

Da raiz do repo:

```bash
node --no-warnings --loader ./.claude/skills/escudos-clubes/scripts/loader.mjs .claude/skills/escudos-clubes/scripts/escudos-faltando.mjs <competicao>
```

Competições: `brasileirao`, `libertadores`, `sul-americana`, `copa-do-brasil`, `clausura`, `champions`, `mundial`. O script imprime `ok` / `FALTANDO` por clube e o arquivo do helper.

Competição nova? Adicione uma entrada em `COMPETICOES` no script (helper + de onde vêm os nomes dos times) antes de seguir.

Antes de buscar na web, procure em `src/assets/` um arquivo que já seja daquele clube (às vezes existe e só falta o mapa — ex.: o clube já aparece em outra competição). Nesse caso pule para o passo 5.

## 2. O que é uma imagem boa

Rode o verificador em qualquer candidata:

```bash
python3 -I .claude/skills/escudos-clubes/scripts/checar-imagem.py <arquivo>
```

Critérios:

- **Fundo transparente** (PNG ou WebP com alfa). Nada de fundo branco, preto ou xadrez "fake".
- **Só o escudo**: sem wordmark ao lado, sem texto "logo", sem marca d'água, sem moldura.
- **Escudo atual** do clube (confira a temporada — vários clubes mudaram recentemente).
- **Tamanho**: ideal 512–1500px no menor lado; mínimo 256px. Peso até ~400 KB.
- **Recorte justo**: o escudo ocupa quase toda a tela, pouca margem vazia.

### Referências que já temos em `src/assets/`

Abra-as (Read) para calibrar o olho antes de escolher:

Boas — siga este padrão:
- `src/assets/palmeiras-footballlogos-org.png`: 1500×1500, fundo transparente, recorte justo, cores oficiais. **O padrão ideal.**
- `src/assets/River_Plate.png`: 1200×1500, escudo vertical sem margem sobrando.
- `src/assets/Escudo_Cienciano.png`: escudo alto e estreito, transparente; proporção não quadrada está ok.
- `src/assets/Slavia-symbol-nowordmark-RGB.png`: versão oficial **sem wordmark** — prefira a variante "symbol/no wordmark" quando o clube oferecer.
- `src/assets/LASK-Logo_2023.svg.webp`: topo reto encostando na borda é normal (o verificador só avisa).

Aceitáveis, mas no limite:
- `src/assets/Macara_6.png` (265×313) e `src/assets/Montevideo_City_Torque.png` (395×395): resolução baixa; servem se não houver nada melhor.

Ruins — não repita:
- `src/assets/Feyenoord.png`: 190×190, pequeno demais (serrilha em tela retina).
- `src/assets/brasileirao-serie-a.webp`, `src/assets/taca-libertadores-da-america-logo-png_seeklogo-577675.png`: fundo opaco. Ok para logo de competição dentro de um card, nunca para escudo de clube.

## 3. Buscar na web

Fontes, em ordem de preferência:
1. **footballlogos.org** — maioria dos nossos assets (`*-footballlogos-org.png`, 1500×1500 transparente).
2. **footylogos.com** — bom para clubes sul-americanos menores (`*-footylogos.png`).
3. **Wikimedia Commons** — versão PNG renderizada do SVG (link "PNG 1024px" ou maior).
4. Site oficial do clube / kit de imprensa.

**Atalho que funciona (testado no Clausura):** footballlogos.org costuma falhar daqui (erro TLS no curl, bloqueado no navegador embutido). A Wikimedia responde bem:
1. `https://en.wikipedia.org/w/api.php?action=query&titles=<página do clube>&prop=pageimages&piprop=name&redirects=1&format=json` → nome do arquivo do escudo do infobox (se vier vazio, tente `es.wikipedia.org`).
2. `https://commons.wikimedia.org/w/api.php?action=query&titles=File:<arquivo>&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=800&format=json` → `thumburl` em PNG (~960px) já renderizado do SVG.
3. Mande um `User-Agent` genérico e espere ~2s entre chamadas (a API devolve 429 se for rápido demais).

Para conferir vários de uma vez, monte uma folha de contato com Pillow sobre fundo escuro e abra só ela.

Evite: Pinterest, Google Images sem origem, sites de wallpaper, seeklogo/logopng (costumam ter fundo ou marca d'água), PNG com xadrez desenhado.

Cuidado com homônimos: confirme país e cidade (Independiente ≠ Independiente del Valle ≠ Independiente Medellín; Gimnasia La Plata ≠ Gimnasia Mendoza; Nacional URU ≠ Atlético Nacional).

## 4. Baixar (com permissão) e conferir

1. **Antes de baixar, peça ao usuário** em uma única mensagem, listando para cada clube: nome do arquivo, URL de origem e tamanho aproximado. Só baixe depois do "sim".
2. Baixe para uma pasta nova e vazia no scratchpad (não direto em `src/assets/`): `curl -fsSL -o "$SCRATCH/escudos/<arquivo>" "<url>"`.
3. Confira o tipo real: `file <arquivo>` (tem que ser PNG/WebP, não HTML de erro).
4. Rode o `checar-imagem.py` e **abra a imagem** (Read) para ver se é mesmo o escudo certo e atual.
5. Se reprovar (fundo, tamanho), procure outra fonte. Não tente "limpar" fundo com script sem avisar.
6. Só então copie para `src/assets/`.

## 5. Nomear e mapear

- Nome do arquivo: `<slug-do-clube>-<fonte>.png`, ex.: `velez-sarsfield-footballlogos-org.png`, `huracan-footylogos.png`. Minúsculas, hífens, sem acento.
- Abra o helper que o script indicou e importe o asset:
  ```js
  import velez from "./assets/velez-sarsfield-footballlogos-org.png";
  ```
- Adicione no mapa com **exatamente o nome usado no módulo de dados** (ex.: `"Vélez"`, não `"Vélez Sarsfield"`). Variações de nome vão em `ALIASES` (quando o helper tiver).
- Se o clube aparece em várias competições, mapeie no helper mais "base" que os outros reutilizam (`escudos.js` / `escudosSulAmericana.js` são reaproveitados por Clausura e outros) em vez de duplicar o import.
- Não mexa em outros escudos que não foram pedidos.

## 6. Verificar

1. Rode de novo o `escudos-faltando.mjs` da competição: os clubes tratados devem aparecer como `ok`.
2. `npm run build` sem erros (import com caminho errado quebra o build).
3. Se o dev server estiver rodando, abra a página da competição e confira os escudos no tamanho real (tabela/chave), sobre o fundo do tema da competição.

## 7. Reportar

Por clube: arquivo adicionado, fonte (URL), dimensões e o resultado do verificador. Liste também quem continua sem escudo e por quê (não achou imagem boa, homônimo duvidoso). **Não faça commit** a menos que o usuário peça.
