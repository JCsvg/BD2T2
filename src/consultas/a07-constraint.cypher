//: tabela
CREATE CONSTRAINT pessoa_nome
FOR (p:Pessoa) REQUIRE p.nome IS UNIQUE;
