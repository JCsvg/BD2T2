//: tabela
MERGE (u:User {userId: 'jc'})
SET u.name = 'João Carlos'
RETURN u.userId AS id, u.name AS nome;
