//: grafo
MERGE (ca:Pessoa {nome: 'Caio Rossate'})
MERGE (pi:Pessoa {nome: 'Pietro Pelizon'})
MERGE (la:Pessoa {nome: 'Larissa'})
MERGE (db:Banco {nome: 'Neo4j'})
MERGE (ca)-[a:COLEGA_DE]->(pi)
MERGE (pi)-[b:FAZ_IC_COM]->(la)
MERGE (pi)-[c:USA]->(db)
RETURN *;
