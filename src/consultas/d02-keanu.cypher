//: tabela
MATCH (:Person {name: 'Keanu Reeves'})-[r:ACTED_IN]->(m:Movie)
WHERE m.imdbRating IS NOT NULL
RETURN m.title AS filme, m.year AS ano, r.role AS papel, m.imdbRating AS imdb
ORDER BY imdb DESC LIMIT 8;
