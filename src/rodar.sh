#!/usr/bin/env bash
# Refaz tudo do zero: banco vazio, primeiros passos, carga do dump oficial, consultas e prints.
# Precisa de docker, node 22, chromium e imagemagick. Regera latex/figuras/*.png.
set -e
cd "$(dirname "$0")/.."
C="docker compose -f src/compose.yaml"
SENHA=bd2t2-senha-local
espera() { until curl -s -o /dev/null http://127.0.0.1:7474 && docker exec neo4j-bd2t2 cypher-shell -u neo4j -p $SENHA "RETURN 1" >/dev/null 2>&1; do sleep 3; done; }

# dump oficial do exemplo de recomendação (Neo4j 5.26), baixado uma vez
mkdir -p dados/recommendations
[ -f dados/recommendations/neo4j.dump ] || curl -sL -o dados/recommendations/neo4j.dump \
  https://github.com/neo4j-graph-examples/recommendations/raw/main/data/recommendations-5.26.dump

# 1) banco vazio e primeiros passos
$C down
docker volume rm src_neo4j_bd2t2_data >/dev/null 2>&1 || true
bash src/comandos/01-subir.sh; espera
node src/prints/prints.mjs a

# 2) carrega o dump no banco neo4j (substitui o conteúdo) e roda o resto
bash src/comandos/02-carregar-dump.sh; espera
node src/prints/prints.mjs b c d e

# 3) print do repositório no GitHub e prints do nvim (comandos fora do Neo4j)
node src/prints/prints.mjs github
src/prints/nvim.sh src/comandos/01-subir.sh latex/figuras/n01-subir.png
src/prints/nvim.sh src/comandos/02-carregar-dump.sh latex/figuras/n02-carregar-dump.png
HORA=15:46 src/prints/nvim.sh src/comandos/matrix.sql latex/figuras/n03-sql.png
