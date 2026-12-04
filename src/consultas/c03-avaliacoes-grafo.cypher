//: grafo
MATCH p = (:User {userId: 'jc'})-[:RATED]->()
RETURN p;
