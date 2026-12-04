//: tabela
MATCH (eu:User {userId: 'caio'})-[a:RATED]->(m)<-[b:RATED]-(v:User)
WHERE a.rating >= 4 AND b.rating >= 4
WITH eu, v, count(m) AS comuns
ORDER BY comuns DESC, v.userId LIMIT 30
MATCH (v)-[r:RATED]->(rec:Movie)
WHERE r.rating >= 4 AND NOT EXISTS { (eu)-[:RATED]->(rec) }
RETURN rec.title AS filme, count(v) AS vizinhos, round(avg(r.rating), 2) AS media
ORDER BY vizinhos DESC, media DESC LIMIT 8;
