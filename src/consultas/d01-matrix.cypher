//: grafo
MATCH p = (:Person)-[:DIRECTED|ACTED_IN]->(:Movie {title: 'Matrix, The'})
RETURN p;
