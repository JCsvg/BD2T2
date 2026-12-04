//: tabela
CALL gds.graph.drop('curtidas') YIELD graphName
RETURN graphName AS removido;
