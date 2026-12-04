//: tabela
MATCH (p:Pessoa {nome: 'Pietro'})
WHERE COUNT { (p)--() } = 0
DELETE p;
