---
name: escudos-clubes
description: Encontra os clubes de uma competição do SimFut que estão sem escudo, procura uma imagem boa na web, cadastra o time no registro (src/data/times/) e converte a imagem para public/escudos/{id}.webp com npm run escudos. Use quando o usuário pedir para buscar, adicionar, completar ou trocar escudos/logos/imagens dos clubes (ou seleções) de uma competição.
---

# Escudos dos clubes

Escudo = arquivo por convenção: `public/escudos/{id}.webp` (WebP 128×128, fundo transparente), onde `id` é o id estável do time no registro único [`src/data/times/`](../../../src/data/times/index.js). Não há `import` de imagem nem helper `escudo*PorNome`: o componente `<Escudo id=… />` monta a URL com `escudoSrc(id)` e mostra placeholder se o arquivo não existir. O trabalho é: descobrir quem está sem escudo, achar uma imagem boa, cadastrar o time (se for novo) e converter.

> Transição (#17): enquanto os dados das competições ainda usam nomes, as páginas resolvem nome → id com `idPorNome(competicao, nome)` de `src/data/times/adaptadorNomes.js`. Nome que não resolve = sem escudo.

## 1. Listar quem está sem escudo

Da raiz do repo:

```bash
npm run escudos -- --check
```

Lista os ids do registro sem `public/escudos/{id}.webp` e arquivos em `public/escudos/` sem id. `--strict` sai com código 1 se houver pendência.

Time que nem está no registro ainda (competição nova): cadastre-o primeiro (passo 5). O teste `src/data/times/times.test.js` acusa nome de competição que não resolve para um id.

Antes de buscar na web, veja se o time já existe no registro com outro nome/grafia (às vezes só falta um override no adaptador ou o `curto` certo). Nesse caso não há imagem a buscar.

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

### Referências (originais em `src/assets/`, enquanto não forem removidos; depois, no histórico do git)

Abra-as (Read) para calibrar o olho antes de escolher a imagem **de origem** (a conversão para 128px vem depois):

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
2. Baixe para uma pasta nova e vazia no scratchpad (não direto em `public/escudos/`): `curl -fsSL -o "$SCRATCH/escudos/<arquivo>" "<url>"`.
3. Confira o tipo real: `file <arquivo>` (tem que ser PNG/WebP, não HTML de erro).
4. Rode o `checar-imagem.py` e **abra a imagem** (Read) para ver se é mesmo o escudo certo e atual.
5. Se reprovar (fundo, tamanho), procure outra fonte. Não tente "limpar" fundo com script sem avisar.
6. Só então converta (passo 5). O original fica no scratchpad; não vai para o repo.

## 5. Cadastrar e converter

1. **Time novo?** Acrescente no arquivo de país/confederação em `src/data/times/` (`brasil.js`, `argentina.js`, `conmebol.js`, `uefa.js`, `selecoes.js`; país novo de outra confederação → arquivo novo importado em `index.js`):
   ```js
   { id: "velez-sarsfield", nome: "Vélez Sarsfield", curto: "Vélez", pais: "ARG" },
   ```
   - `id`: slug minúsculo com hífens, sem acento, **estável** (nunca renomeie um id existente).
   - Homônimos levam sufixo de cidade ou país, em todos os casos: `independiente-avellaneda`, `nacional-uru`, `river-plate-arg`, `universidad-catolica-chi`. `barcelona` = FC Barcelona, `barcelona-sc` = equatoriano. Seleções: slug do nome em português (`holanda`, `rd-congo`) com `tipo: "selecao"`.
   - `curto` = como aparece na tabela/chave; `pais` = código FIFA de 3 letras; `abrev` opcional.
2. **Nome da competição diferente do `curto`/`nome`?** (ex.: "Santa Fé" na Liberta, "Mineiro" na Sula) → override da competição em `OVERRIDES` de `src/data/times/adaptadorNomes.js` (transitório; na config da competição a partir da Etapa 4). Nunca crie alias global.
3. **Converter** a imagem aprovada:
   ```bash
   npm run escudos -- "$SCRATCH/escudos/<arquivo>.png" <id>
   ```
   Gera `public/escudos/<id>.webp` (lado maior 128, quadrado com transparência). Trocar escudo existente: acrescente `--sobrescrever`. Requer `sips` (macOS) e `cwebp` (`brew install webp`).
4. Não mexa em outros escudos que não foram pedidos.

## 6. Verificar

1. `npm run escudos -- --check`: os times tratados não aparecem mais como faltando.
2. `CI=true npm test`: `src/data/times/times.test.js` passa (ids únicos, todo nome de competição resolve, todo time tem arquivo).
3. Abra o `.webp` gerado (Read) para conferir recorte e transparência.
4. Se o dev server estiver rodando, abra a página da competição e confira os escudos no tamanho real (tabela/chave), sobre o fundo do tema da competição.

## 7. Reportar

Por clube: arquivo adicionado, fonte (URL), dimensões e o resultado do verificador. Liste também quem continua sem escudo e por quê (não achou imagem boa, homônimo duvidoso). **Não faça commit** a menos que o usuário peça.
