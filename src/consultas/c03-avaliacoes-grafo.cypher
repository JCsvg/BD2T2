//: grafo
MATCH p = (:User {userId: 'caio'})-[:RATED]->()
RETURN p;
