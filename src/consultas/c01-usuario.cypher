//: tabela
MERGE (u:User {userId: 'caio'})
SET u.name = 'Caio Rossate'
RETURN u.userId AS id, u.name AS nome;
