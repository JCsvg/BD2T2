#!/usr/bin/env bash
# Print do nvim aberto num arquivo. Roda o nvim de verdade (com a config do usuario) dentro de um
# tmux sem tela, captura a tela com as cores e desenha em PNG (ansi2png.py). Nao abre janela.
# Uso: src/prints/nvim.sh arquivo saida.png [colunas]
set -e
arq="$(realpath "$1")"; saida="$(realpath -m "$2")"; cols="${3:-90}"
aqui="$(cd "$(dirname "$0")" && pwd)"
linhas=$(wc -l < "$arq")
rows=$((linhas + 2))
tmux -L printnvim kill-server 2>/dev/null || true
tmux -L printnvim -f /dev/null new-session -d -s s -x "$cols" -y "$rows" \
  "COLORTERM=truecolor nvim -n -c 'set nowrap' '$arq'"
tmux -L printnvim set -g default-terminal tmux-256color >/dev/null
tmux -L printnvim set -as terminal-features ',*:RGB' >/dev/null
sleep 6        # nvim e o realce de sintaxe terminam de carregar
tmux -L printnvim capture-pane -t s -e -p > /tmp/printnvim.ansi
tmux -L printnvim kill-server
python3 "$aqui/ansi2png.py" /tmp/printnvim.ansi "$saida" "$cols"
