//: tabela
MATCH (u:User)-[r:RATED]->(m:Movie)
WHERE r.rating >= 4
WITH gds.graph.project('curtidas', u, m) AS g
RETURN g.graphName AS grafo, g.nodeCount AS nos,
       g.relationshipCount AS relacoes;
