//: tabela
MATCH (u:User {userId: 'caio'})
UNWIND [['Matrix, The', 5.0], ['Inception', 4.5], ['Interstellar', 5.0],
        ['Dark Knight, The', 4.5], ['Fight Club', 3.0],
        ['City of God (Cidade de Deus)', 5.0],
        ['Spirited Away (Sen to Chihiro no kamikakushi)', 4.0]] AS par
MATCH (m:Movie {title: par[0]})
MERGE (u)-[r:RATED]->(m)
SET r.rating = par[1], r.timestamp = datetime().epochSeconds
RETURN m.title AS filme, r.rating AS nota;
