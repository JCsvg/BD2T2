//: grafo
MERGE (jc:Pessoa {nome: 'João Carlos'})
MERGE (pi:Pessoa {nome: 'Pietro'})
MERGE (la:Pessoa {nome: 'Larissa'})
MERGE (db:Banco {nome: 'Neo4j'})
MERGE (jc)-[a:COLEGA_DE]->(pi)
MERGE (pi)-[b:FAZ_IC_COM]->(la)
MERGE (pi)-[c:USA]->(db)
MERGE (jc)-[d:ESCOLHEU]->(db)
RETURN *;
