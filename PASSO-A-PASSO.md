# Passo a passo

Como o trabalho foi feito, na ordem, para repetir sozinho. Cada passo tem um arquivo `.cypher` em `src/consultas/` (a letra é a fase, o número é a ordem) e um print em `latex/figuras/` com o mesmo nome.

## Rodar tudo de novo

```bash
src/rodar.sh   # banco vazio, 4 fases, uns 50 prints (uns 15 minutos)
make           # compila o PDF e deixa ./Neo4J-Grafos-JC.pdf na raiz
```

Precisa de `docker`, `node` 22, `chromium`, `imagemagick` e LaTeX (`pdflatex`). O `rodar.sh` apaga o volume de dados do Neo4j do projeto (`src_neo4j_bd2t2_data`) antes de começar.

## O que o `rodar.sh` faz

1. **Fase `a`, banco vazio.** Sobe o Neo4j 5.26.33 com GDS (`src/compose.yaml`), confere as versões e monta o grafo pequeno à mão (`MERGE`), com o experimento do `CREATE` duplicado, a constraint de unicidade e o erro dela.
2. **Carga do dump.** Para o container, roda `neo4j-admin database load` com o dump oficial `recommendations-5.26.dump` (do repositório `neo4j-graph-examples/recommendations`, baixado para `dados/recommendations/neo4j.dump`) e sobe de novo. A carga substitui o banco `neo4j`, e o grafo pequeno some.
3. **Fase `b`, o dataset.** Contagens, modelo, propriedades de um filme e constraints.
4. **Fase `c`, inserir, atualizar e remover.** Usuário novo, avaliações, filme novo, erro de `DELETE`, `DETACH DELETE`.
5. **Fase `d`, consultas.** Atores, diretores, parcerias, agregações, caminhos, `SHORTEST` e `PROFILE` antes e depois de um índice.
6. **Fase `e`, recomendação.** Cypher puro e GDS (projeção, similaridade, PageRank).
7. **Print do GitHub** do repositório do exemplo.

## Comandos fora do Neo4j

Os comandos de terminal e o SQL de comparação ficam em `src/comandos/` (`01-subir.sh`, `02-carregar-dump.sh`, `matrix.sql`) e entram no PDF como print do nvim. Todo código em Cypher entra como print do próprio Neo4j Browser. O `rodar.sh` usa esses mesmos `.sh`.

## Como os prints são feitos

`src/prints/nvim.sh` vai para um workspace vazio, abre o nvim do usuário em um foot flutuante que ocupa a tela (letra 18, transparência normal, wallpaper desfocado atrás), tira print só dessa janela com `grim`, fecha e volta. A tela fica ocupada por uns 10 segundos. O arquivo é aberto a partir de uma cópia temporária em `Github-Projects/BD2T2/src`, e `src/prints/barra.lua` define o caminho e a hora (variável `HORA`) da barra de status. `src/prints/prints.mjs` abre o Neo4j Browser em um Chromium sem janela, com tema escuro, digita cada consulta no editor, roda e recorta o editor junto do resultado. As consultas vêm dos `.cypher` (a primeira linha, `//: tabela`, `//: grafo`, `//: plano` ou `//: erro`, diz qual vista capturar e não é digitada).

## Ver no navegador

Com o container no ar: `http://localhost:7474`, usuário `neo4j`, senha `bd2t2-senha-local`.
