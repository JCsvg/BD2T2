//: plano
PROFILE
MATCH (m:Movie) WHERE m.runtime > 220
RETURN count(m) AS filmes;
