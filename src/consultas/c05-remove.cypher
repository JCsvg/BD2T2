//: tabela
MATCH (:User {userId: 'jc'})-[r:RATED]->(m {title: 'Fight Club'})
REMOVE r.revisto
RETURN m.title AS filme, keys(r) AS propriedades;
