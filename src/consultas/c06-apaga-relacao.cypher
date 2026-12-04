//: tabela
MATCH (u:User {userId: 'jc'})-[r:RATED]->({title: 'Fight Club'})
DELETE r
RETURN COUNT { (u)-[:RATED]->() } AS avaliacoes;
