//: tabela
MATCH (u:User {userId: 'teste'})
DETACH DELETE u;
