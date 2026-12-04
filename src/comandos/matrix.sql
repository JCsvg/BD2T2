-- Quem atuou em Matrix? (esquema hipotetico)
SELECT p.nome
FROM pessoa p
JOIN atuacao a ON a.pessoa_id = p.id
JOIN filme f   ON f.id = a.filme_id
WHERE f.titulo = 'Matrix, The';
