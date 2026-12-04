//: tabela
MATCH (p:Pessoa {nome: 'Pietro Pelizon'})
WHERE COUNT { (p)--() } = 0
DELETE p;
