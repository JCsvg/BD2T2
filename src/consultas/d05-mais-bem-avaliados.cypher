//: tabela
MATCH (:User)-[r:RATED]->(m:Movie)
WITH m, count(r) AS votos, avg(r.rating) AS media
WHERE votos >= 100
RETURN m.title AS filme, votos, round(media, 2) AS media
ORDER BY media DESC LIMIT 8;
