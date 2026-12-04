#!/usr/bin/env bash
# Print real do nvim: abre um foot flutuante (sem tomar o foco) no tamanho pedido, com o nvim
# do usuario, tira print da janela com grim e fecha so essa janela.
# Funciona no Hyprland com config em Lua (hl.exec_cmd aceita regras de janela).
# Uso: src/prints/nvim.sh arquivo saida.png [largura_px] [altura_px]
arq="$(realpath "$1")"; saida="$(realpath -m "$2")"; larg="${3:-520}"
linhas=$(wc -l < "$arq")
alt="${4:-$(( (linhas + 1) * 18 + 30 ))}"   # uma linha de texto tem uns 18 px, mais a barra de status
cmd="foot --app-id=printnvim -o colors.alpha=1.0 nvim -n -c 'set nowrap nospell' '$arq'"
# o hyprctl devolve erro 7 mesmo executando o comando (retorno do exec_cmd), por isso o "|| true"
hyprctl dispatch "hl.exec_cmd(\"$cmd\", {float=true, size=\"$larg $alt\", move=\"60 90\", no_initial_focus=true})" >/dev/null 2>&1 || true
info=""
for _ in $(seq 40); do
  info=$(hyprctl clients -j | python3 -c "import sys,json
c=[w for w in json.load(sys.stdin) if w['class']=='printnvim']
print('%d,%d %dx%d %d'%(c[0]['at'][0],c[0]['at'][1],c[0]['size'][0],c[0]['size'][1],c[0]['pid']) if c else '')")
  [ -n "$info" ] && break; sleep 0.5
done
[ -n "$info" ] || { echo "a janela do nvim nao apareceu" >&2; exit 1; }
sleep 5        # nvim e realce de sintaxe terminam de carregar
info=$(hyprctl clients -j | python3 -c "import sys,json
c=[w for w in json.load(sys.stdin) if w['class']=='printnvim'][0]
print('%d,%d %dx%d %d'%(c['at'][0],c['at'][1],c['size'][0],c['size'][1],c['pid']))")
pid="${info##* }"; geo="${info% *}"
grim -g "$geo" "$saida"
kill "$pid" 2>/dev/null
sleep 1
