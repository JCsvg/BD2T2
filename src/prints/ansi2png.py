#!/usr/bin/env python3
"""Desenha em PNG a tela do terminal capturada pelo tmux (texto com escapes ANSI 24 bits).
Uso: ansi2png.py entrada.ansi saida.png colunas"""
import re, sys
from PIL import Image, ImageDraw, ImageFont

FONTE = '/usr/share/fonts/TTF/JetBrainsMonoNerdFont-%s.ttf'
TAM = 22
FUNDO = (19, 10, 33)      # fundo do tema do nvim (cor dos "~" de linhas vazias)
TEXTO = (216, 204, 240)
PAD = 18

entrada, saida, colunas = sys.argv[1], sys.argv[2], int(sys.argv[3])
fontes = {(b, i): ImageFont.truetype(FONTE % ({(0,0):'Regular',(1,0):'Bold',(0,1):'Italic',(1,1):'BoldItalic'}[(b,i)]), TAM)
          for b in (0, 1) for i in (0, 1)}
cw = fontes[(0, 0)].getlength('M'); ch = int(TAM * 1.45)

linhas = open(entrada, encoding='utf-8').read().split('\n')
if linhas and linhas[-1] == '': linhas.pop()
img = Image.new('RGB', (int(colunas * cw + 2 * PAD), ch * len(linhas) + 2 * PAD), FUNDO)
d = ImageDraw.Draw(img)

for y, linha in enumerate(linhas):
    fg, bg, b, i, rev = TEXTO, None, 0, 0, 0
    x = 0
    for m in re.finditer(r'\x1b\[([0-9;:]*)m|([^\x1b]+)', linha):
        if m.group(2) is None:
            p = m.group(1).replace(':', ';').split(';')
            p = [int(v) if v else 0 for v in p]
            k = 0
            while k < len(p):
                v = p[k]
                if v == 0: fg, bg, b, i, rev = TEXTO, None, 0, 0, 0
                elif v == 1: b = 1
                elif v == 3: i = 1
                elif v == 22: b = 0
                elif v == 23: i = 0
                elif v == 7: rev = 1
                elif v == 27: rev = 0
                elif v == 39: fg = TEXTO
                elif v == 49: bg = None
                elif v in (38, 48, 58) and k + 1 < len(p) and p[k + 1] == 2:
                    c = tuple(p[k + 2:k + 5])
                    if v == 38: fg = c
                    elif v == 48: bg = c
                    k += 4
                elif v in (38, 48, 58) and k + 1 < len(p) and p[k + 1] == 5:
                    k += 2
                k += 1
            continue
        for ch_ in m.group(2):
            f, g = (bg if bg else FUNDO), fg
            if rev: f, g = g, f
            px, py = PAD + x * cw, PAD + y * ch
            if f != FUNDO: d.rectangle([px, py, px + cw, py + ch], fill=f)
            if ch_ != ' ': d.text((px, py + (ch - TAM) / 2 - 2), ch_, font=fontes[(b, i)], fill=g)
            x += 1
img.save(saida)
