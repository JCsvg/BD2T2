//: grafo
MATCH p = (:Actor {name: 'Keanu Reeves'})-[:ACTED_IN]->(:Movie {title: 'Matrix, The'})
RETURN p;
