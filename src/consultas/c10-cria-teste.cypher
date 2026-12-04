//: tabela
MATCH (m:Movie {title: 'Matrix, The'})
CREATE (:User {userId: 'teste', name: 'Teste'})-[:RATED {rating: 1.0}]->(m);
