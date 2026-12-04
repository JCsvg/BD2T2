//: tabela
MATCH (k:Person {name: 'Keanu Reeves'})
CALL (k) { MATCH (k)-[:ACTED_IN*2]-(p) RETURN count(DISTINCT p) AS um_filme }
CALL (k) { MATCH (k)-[:ACTED_IN*4]-(p) WHERE p <> k
           RETURN count(DISTINCT p) AS dois_filmes }
RETURN um_filme, dois_filmes;
