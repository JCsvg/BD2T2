//: tabela
MATCH (m:Movie {title: 'Matrix, The'})
RETURN m.title AS titulo, m.year AS ano, m.imdbRating AS imdb,
       m.runtime AS minutos, m.released AS lancamento;
