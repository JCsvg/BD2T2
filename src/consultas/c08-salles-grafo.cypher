//: grafo
MATCH p = (:Person {name: 'Walter Salles'})-[:DIRECTED]->(:Movie)
          <-[:ACTED_IN]-(:Person)
RETURN p;
