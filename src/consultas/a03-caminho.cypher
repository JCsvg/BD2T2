//: tabela
MATCH (:Pessoa {nome: 'João Carlos'})-[:COLEGA_DE]->(c)
      -[:FAZ_IC_COM]->(p)
RETURN c.nome AS colega, p.nome AS professora;
