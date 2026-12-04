//: tabela
MATCH (g:Genre)<-[:IN_GENRE]-(m:Movie)<-[r:RATED]-()
RETURN g.name AS genero, count(DISTINCT m) AS filmes,
       count(r) AS avaliacoes, round(avg(r.rating), 2) AS media
ORDER BY avaliacoes DESC LIMIT 8;
