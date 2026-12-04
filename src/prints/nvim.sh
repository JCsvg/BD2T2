#!/usr/bin/env bash
# Print real do nvim em tela cheia: vai para um workspace vazio, abre um foot flutuante que
# ocupa a tela (1346x724; em fullscreen o foot fica opaco), com a letra maior e a transparencia
# do usuario (wallpaper desfocado atras), tira o print com grim,
# fecha so essa janela e volta para o workspace anterior. A tela fica ocupada uns 10 s.
# Funciona no Hyprland com config em Lua (hl.exec_cmd aceita regras de janela).
# Uso: src/prints/nvim.sh arquivo saida.png [tamanho_da_fonte]
# O arquivo e aberto a partir de uma copia temporaria em Github-Projects/BD2T2/src (branch main),
# para a barra de status mostrar esse caminho. A hora da barra vem de HORA (padrao 15:45).
orig="$(realpath "$1")"; saida="$(realpath -m "$2")"; fonte="${3:-18}"
barra="$(dirname "$(realpath "$0")")/barra.lua"
base="$(mktemp -d)"
mkdir -p "$base/Github-Projects/BD2T2/src"
git init -q -b main "$base/Github-Projects/BD2T2"
arq="$base/Github-Projects/BD2T2/src/$(basename "$orig")"
cp "$orig" "$arq"
antes="$(hyprctl activeworkspace -j | python3 -c "import sys,json;print(json.load(sys.stdin)['id'])")"
vazio="$(hyprctl workspaces -j | python3 -c "import sys,json
cheios={w['id'] for w in json.load(sys.stdin) if w['windows']>0}
print(next(i for i in range(9,0,-1) if i not in cheios))")"
# o hyprctl pode devolver erro mesmo executando o comando, por isso o "|| true"
ir() { hyprctl dispatch "hl.dsp.focus({ workspace = \"$1\" })" >/dev/null 2>&1 || true; }
pid=""
fim() { [ -n "$pid" ] && kill "$pid" 2>/dev/null; sleep 0.5; ir "$antes"; rm -rf "$base"; }
trap fim EXIT
ir "$vazio"
cmd="foot --app-id=printnvim -D '$base' -o 'font=JetBrainsMono Nerd Font:size=$fonte' nvim -n -c 'set nowrap nospell' -c 'lua vim.g.print_hora=[[${HORA:-15:45}]]' -c 'luafile $barra' '$arq'"
hyprctl dispatch "hl.exec_cmd(\"$cmd\", {float=true, size=\"1346 724\", move=\"10 34\", workspace=\"$vazio\"})" >/dev/null 2>&1 || true
janela() { hyprctl clients -j | python3 -c "import sys,json
c=[w for w in json.load(sys.stdin) if w['class']=='printnvim']
print('%d,%d %dx%d %d'%(c[0]['at'][0],c[0]['at'][1],c[0]['size'][0],c[0]['size'][1],c[0]['pid']) if c else '')"; }
info=""
for _ in $(seq 40); do info="$(janela)"; [ -n "$info" ] && break; sleep 0.5; done
[ -n "$info" ] || { echo "a janela do nvim nao apareceu" >&2; exit 1; }
sleep 5        # nvim e realce de sintaxe terminam de carregar
info="$(janela)"; pid="${info##* }"; geo="${info% *}"
echo "janela: $geo (workspace $vazio, volta para $antes)"
grim -g "$geo" "$saida"
