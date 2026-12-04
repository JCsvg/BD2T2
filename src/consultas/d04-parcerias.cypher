//: tabela
MATCH (d:Director)-[:DIRECTED]->(m:Movie)<-[:ACTED_IN]-(a:Actor)
WHERE a <> d
RETURN d.name AS diretor, a.name AS ator, count(m) AS juntos
ORDER BY juntos DESC, diretor LIMIT 8;
