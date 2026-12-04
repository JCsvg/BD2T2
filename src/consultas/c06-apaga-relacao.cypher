//: tabela
MATCH (u:User {userId: 'caio'})-[r:RATED]->({title: 'Fight Club'})
DELETE r
RETURN COUNT { (u)-[:RATED]->() } AS avaliacoes;
