//: tabela
MERGE (m:Movie {movieId: 'novo-1'})
SET m.title = 'Ainda Estou Aqui', m.year = 2024
WITH m
MATCH (d:Person {name: 'Walter Salles'})
MERGE (d)-[:DIRECTED]->(m)
WITH m
UNWIND ['Fernanda Torres', 'Fernanda Montenegro', 'Selton Mello'] AS nome
MATCH (a:Person {name: nome})
MERGE (a)-[:ACTED_IN]->(m)
RETURN m.title AS filme, collect(a.name) AS elenco;
