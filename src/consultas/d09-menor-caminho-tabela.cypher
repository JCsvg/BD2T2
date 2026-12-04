//: tabela
MATCH p = SHORTEST 1
  (:Person {name: 'Fernanda Montenegro'})-[:ACTED_IN]-+
  (:Person {name: 'Keanu Reeves'})
RETURN [n IN nodes(p) | coalesce(n.name, n.title)] AS caminho,
       length(p) / 2 AS filmes;
