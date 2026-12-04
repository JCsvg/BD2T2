//: tabela
MATCH (eu:User {userId: 'caio'})
CALL gds.nodeSimilarity.filtered.stream('curtidas',
       {sourceNodeFilter: eu, topK: 8})
YIELD node2, similarity
RETURN gds.util.asNode(node2).name AS usuario,
       round(similarity, 3) AS similaridade
ORDER BY similaridade DESC;
