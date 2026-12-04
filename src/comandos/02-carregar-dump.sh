#!/usr/bin/env bash
# Carrega o dump oficial (banco parado)
docker compose -f src/compose.yaml stop
docker run --rm -v "$PWD/dados/recommendations":/dumps:ro \
  -v src_neo4j_bd2t2_data:/data neo4j:5.26.33 \
  neo4j-admin database load neo4j --from-path=/dumps \
  --overwrite-destination=true
docker compose -f src/compose.yaml up -d
