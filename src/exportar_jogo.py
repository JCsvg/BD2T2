from pathlib import Path
import json
import os

from neo4j import GraphDatabase

# Exporta somente os campos exibidos. Nenhuma conta ou avaliação individual.
query = """
MATCH (m:Movie) WHERE m.imdbVotes IS NOT NULL AND m.year IS NOT NULL
WITH m ORDER BY m.imdbVotes DESC, m.movieId LIMIT 650
MATCH (a:Actor)-[:ACTED_IN]->(m)
WITH m, collect(DISTINCT a.name) AS cast
WHERE size(cast)>1
OPTIONAL MATCH ()-[r:RATED]->(m)
WITH m, cast, round(avg(r.rating),2) AS rating
RETURN m.title AS title, m.year AS year, cast AS actors,
 [(m)-[:IN_GENRE]->(g) WHERE g.name <> 'IMAX' | g.name] AS genres, rating,
 COLLECT { MATCH (d:Director)-[:DIRECTED]->(m) RETURN DISTINCT trim(d.name) } AS directors,
 coalesce(m.plot,'') AS plot, m.runtime AS runtime,
 [c IN coalesce(m.countries,[]) | trim(c)] AS countries
ORDER BY m.imdbVotes DESC, m.movieId
"""
if __name__ == '__main__':
    with GraphDatabase.driver(os.getenv('NEO4J_URI','bolt://127.0.0.1:17687'),
        auth=('neo4j',os.getenv('NEO4J_PASSWORD','catalogo-local'))) as db:
        rows = [r.data() for r in db.execute_query(query)[0]]
    if not rows:
        raise ValueError('Verifique o dump do catálogo')
    out = Path(__file__).resolve().parents[1]/'jogo'/'filmes.json'
    out.write_text(json.dumps(rows,ensure_ascii=False,indent=1)+'\n')
    print(len(rows), 'filmes',rows[0])
