//: tabela
MATCH (p:Person)-[:DIRECTED]->(m:Movie)<-[:ACTED_IN]-(p)
RETURN p.name AS pessoa, count(m) AS filmes
ORDER BY filmes DESC LIMIT 8;
