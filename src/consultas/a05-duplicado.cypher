//: tabela
MATCH (p:Pessoa {nome: 'Pietro Pelizon'})
RETURN p.nome AS nome, COUNT { (p)--() } AS relacoes;
