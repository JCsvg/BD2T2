//: tabela
MATCH (n)
UNWIND labels(n) AS rotulo
RETURN rotulo, count(*) AS nos
ORDER BY nos DESC;
