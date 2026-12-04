//: tabela
MATCH (:User {userId: 'caio'})-[r:RATED]->(m {title: 'Fight Club'})
SET r.rating = 4.0, r.revisto = true
RETURN m.title AS filme, r.rating AS nota, r.revisto AS revisto;
