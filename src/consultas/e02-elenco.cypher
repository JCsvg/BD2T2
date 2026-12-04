//: tabela
MATCH (eu:User {userId: 'caio'})-[r:RATED]->(m:Movie)
WHERE r.rating >= 4
MATCH (m)<-[:ACTED_IN|DIRECTED]-(p:Person)-[:ACTED_IN|DIRECTED]->(rec:Movie)
WHERE NOT EXISTS { (eu)-[:RATED]->(rec) }
RETURN rec.title AS filme, count(DISTINCT p) AS pessoas,
       collect(DISTINCT p.name)[0..3] AS quem
ORDER BY pessoas DESC, filme LIMIT 8;
