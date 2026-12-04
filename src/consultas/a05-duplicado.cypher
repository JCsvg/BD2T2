//: tabela
MATCH (p:Pessoa {nome: 'Pietro'})
RETURN p.nome AS nome, COUNT { (p)--() } AS relacoes;
