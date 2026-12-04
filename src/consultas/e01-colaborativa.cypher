//: tabela
MATCH (eu:User {userId: 'caio'})-[a:RATED]->(m)<-[b:RATED]-(v:User)
WHERE a.rating >= 4 AND b.rating >= 4
WITH eu, v, count(m) AS comuns
ORDER BY comuns DESC, v.userId LIMIT 30
MATCH (v)-[r:RATED]->(rec:Movie)
WHERE r.rating >= 4 AND NOT EXISTS { (eu)-[:RATED]->(rec) }
WITH rec, count(v) AS vizinhos, round(avg(r.rating), 2) AS media
RETURN rec.title AS filme, rec.year AS ano, vizinhos, media
ORDER BY vizinhos DESC, media DESC, filme LIMIT 8;
