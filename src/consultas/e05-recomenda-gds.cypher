//: tabela
MATCH (eu:User {userId: 'caio'})
CALL gds.nodeSimilarity.filtered.stream('curtidas',
       {sourceNodeFilter: eu, topK: 30})
YIELD node2, similarity
WITH eu, gds.util.asNode(node2) AS v, similarity
MATCH (v)-[r:RATED]->(rec:Movie)
WHERE r.rating >= 4 AND NOT EXISTS { (eu)-[:RATED]->(rec) }
RETURN rec.title AS filme, round(sum(similarity), 2) AS pontos,
       count(v) AS vizinhos
ORDER BY pontos DESC LIMIT 8;
