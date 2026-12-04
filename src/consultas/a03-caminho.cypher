//: tabela
MATCH (:Pessoa {nome: 'Caio Rossate'})-[:COLEGA_DE]->(c)
      -[:FAZ_IC_COM]->(p)
RETURN c.nome AS colega, p.nome AS professora;
