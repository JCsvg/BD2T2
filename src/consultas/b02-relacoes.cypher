//: tabela
MATCH ()-[r]->()
RETURN type(r) AS relacao, count(*) AS total
ORDER BY total DESC;
