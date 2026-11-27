"""Confere se uma imagem de escudo atende ao padrão do SimFut.

Uso: python3 -I .claude/skills/escudos-clubes/scripts/checar-imagem.py <arquivo> [<arquivo> ...]
Requer Pillow (já disponível no macOS do mantenedor).
"""
import os
import sys

from PIL import Image

MIN_LADO = 256      # abaixo disso fica serrilhado em telas retina
IDEAL_LADO = 512
MAX_KB = 400        # assets atuais ficam entre ~20 e ~280 KB


def checar(caminho):
    problemas, avisos = [], []
    im = Image.open(caminho)
    fmt = im.format
    im = im.convert("RGBA")
    w, h = im.size
    kb = os.path.getsize(caminho) / 1024

    if fmt not in ("PNG", "WEBP"):
        problemas.append(f"formato {fmt}: use PNG ou WebP com transparência")

    # Fundo opaco = a borda inteira da imagem é opaca. Escudos de topo reto
    # (ex.: LASK) encostam em parte da borda e isso é normal.
    alfa = im.getchannel("A")
    borda = (
        [alfa.getpixel((x, 0)) for x in range(w)]
        + [alfa.getpixel((x, h - 1)) for x in range(w)]
        + [alfa.getpixel((0, y)) for y in range(h)]
        + [alfa.getpixel((w - 1, y)) for y in range(h)]
    )
    opaca = sum(a > 200 for a in borda) / len(borda)
    if opaca > 0.9:
        problemas.append(f"{opaca:.0%} da borda é opaca: parece ter fundo; precisa de fundo transparente")
    elif opaca > 0.6:
        avisos.append(f"{opaca:.0%} da borda é opaca: confira se não há fundo/moldura")

    if min(w, h) < MIN_LADO:
        problemas.append(f"{w}x{h}: menor lado < {MIN_LADO}px")
    elif min(w, h) < IDEAL_LADO:
        avisos.append(f"{w}x{h}: aceitável, mas prefira >= {IDEAL_LADO}px")

    proporcao = max(w, h) / min(w, h)
    if proporcao > 1.6:
        avisos.append(f"proporção {proporcao:.2f}: muito alongada; pode ter wordmark/texto junto do escudo")

    bbox = im.getchannel("A").getbbox()
    if bbox:
        bw, bh = bbox[2] - bbox[0], bbox[3] - bbox[1]
        ocup = (bw * bh) / (w * h)
        if ocup < 0.6:
            avisos.append(f"escudo ocupa só {ocup:.0%} da tela: muita margem transparente, recorte")

    if kb > MAX_KB:
        avisos.append(f"{kb:.0f} KB: pesado; reduza para 512–1500px")

    status = "REPROVADA" if problemas else ("OK com avisos" if avisos else "OK")
    print(f"{status:14} {caminho}  ({fmt}, {w}x{h}, {kb:.0f} KB)")
    for p in problemas:
        print(f"   ✗ {p}")
    for a in avisos:
        print(f"   ! {a}")
    return not problemas


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    ok = all([checar(c) for c in sys.argv[1:]])
    sys.exit(0 if ok else 1)
