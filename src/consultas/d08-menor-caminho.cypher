//: grafo
MATCH p = SHORTEST 1
  (:Person {name: 'Fernanda Montenegro'})-[:ACTED_IN]-+
  (:Person {name: 'Keanu Reeves'})
RETURN p;
