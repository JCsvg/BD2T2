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
$C up -d; espera
node src/prints/prints.mjs a

# 2) carrega o dump no banco neo4j (substitui o conteúdo) e roda o resto
$C stop
docker run --rm -v "$PWD/dados/recommendations":/dumps:ro -v src_neo4j_bd2t2_data:/data \
  neo4j:5.26.33 neo4j-admin database load neo4j --from-path=/dumps --overwrite-destination=true
$C up -d; espera
node src/prints/prints.mjs b c d e

# 3) print do repositório no GitHub
node src/prints/prints.mjs github
