//: tabela
CALL gds.pageRank.stream('curtidas')
YIELD nodeId, score
WITH gds.util.asNode(nodeId) AS m, score
WHERE m:Movie
RETURN m.title AS filme, m.year AS ano, round(score, 2) AS pagerank
ORDER BY pagerank DESC LIMIT 8;
