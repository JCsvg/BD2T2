#!/usr/bin/env bash
# Compila latex/main/main.tex (auxiliares em latex/build/) e copia o PDF para a raiz do projeto.
set -e
cd "$(dirname "$0")/.."
mkdir -p build
for _ in 1 2 3; do
  pdflatex -interaction=nonstopmode -output-directory=build main/main.tex >build/log.txt || { grep -A5 '^!' build/log.txt; exit 1; }
done
cp build/main.pdf ../Neo4J-Grafos-JC.pdf
