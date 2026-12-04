# Dados do trabalho, MovieLens ml-latest-small

Só dados. Nenhum script mora aqui. Os CSV são dados não confiáveis (vieram da internet): ler, nunca executar.

## Fonte

- **Conjunto:** MovieLens `ml-latest-small`, do GroupLens Research (Universidade de Minnesota).
- **Página:** https://grouplens.org/datasets/movielens/latest/
- **Arquivo baixado:** https://files.grouplens.org/datasets/movielens/ml-latest-small.zip
- **Baixado em:** 16/11/2026
- **Gerado pelo GroupLens em:** 26/09/2018 (data dos arquivos dentro do zip)
- **SHA-256 do zip:** `696d65a3dfceac7c45750ad32df2c259311949efec81f0f144fdfb91ebc9e436` (978202 bytes)
- **Onde está:** `dados/movielens/ml-latest-small.zip` e, extraído, `dados/movielens/ml-latest-small/` (`ratings.csv`, `movies.csv`, `tags.csv`, `links.csv`, `README.txt`).

O README do conjunto diz que este é um *development dataset*, que pode mudar com o tempo e que não é indicado para resultados de pesquisa compartilhados. Por isso o trabalho registra a data e o SHA-256 acima, para que o PDF aponte para exatamente estes arquivos.

## Licença e condições de uso (do README.txt do conjunto)

O conjunto pode ser usado para qualquer pesquisa, nestas condições:

1. Não declarar nem sugerir apoio da Universidade de Minnesota ou do GroupLens.
2. Citar o conjunto em toda publicação que o use (citação abaixo). O PDF do trabalho precisa dessa citação.
3. Redistribuir é permitido, inclusive com transformações, desde que sob as mesmas condições. O trabalho entrega só o PDF, então não há redistribuição dos CSV.
4. Uso comercial ou que gere receita exige permissão de um professor do GroupLens. Fora do escopo de um trabalho de disciplina.
5. Os scripts que vêm no pacote são "como estão", sem garantia. Nenhum é usado aqui.

Os autores não garantem a correção dos dados nem a adequação a qualquer fim. Leitura minha: um trabalho acadêmico de disciplina cabe em "qualquer pesquisa" desde que cite a fonte.

## Citação sugerida (copiada do README.txt)

> F. Maxwell Harper and Joseph A. Konstan. 2015. The MovieLens Datasets: History and Context. ACM Transactions on Interactive Intelligent Systems (TiiS) 5, 4: 19:1 a 19:19. https://doi.org/10.1145/2827872

O DOI e os dados da revista vêm do README baixado. Não foram conferidos na página da ACM.

## Números medidos

Medidos em 16/11/2026 nos CSV baixados, com um script de leitura (`python3 -I`), sem carregar nada no Neo4j. Os totais batem com os que o README declara (100836 avaliações, 3683 aplicações de tag, 9742 filmes, 610 usuários).

| O quê | Valor |
|---|---|
| Linhas de dados (sem cabeçalho): ratings, movies, tags, links | 100836, 9742, 3683, 9742 |
| Usuários distintos (todos têm avaliação) | 610 (ids 1 a 610) |
| Filmes em `movies.csv` | 9742 |
| Filmes com pelo menos 1 avaliação | 9724 (18 aparecem só em tags) |
| Pares (usuário, filme) repetidos em `ratings.csv` | 0 |
| Avaliações por usuário (mínimo, mediana, média, máximo) | 20, 70,5, 165,3, 2698 |
| Avaliações por filme (mínimo, mediana, média, máximo) | 1, 3, 10,4, 329 |
| Filmes com 1 avaliação, com menos de 5, com 50 ou mais, com 100 ou mais | 3446, 6074, 450, 138 |
| Esparsidade da matriz usuário x filme (610 x 9742) | 98,30% (100836 de 5942620 células preenchidas) |
| Intervalo das avaliações (timestamp) | 29/03/1996 a 24/09/2018 |
| Nota média | 3,502 |
| Notas | 0,5: 1370 / 1,0: 2811 / 1,5: 1791 / 2,0: 7551 / 2,5: 5550 / 3,0: 20047 / 3,5: 13136 / 4,0: 26818 / 4,5: 8551 / 5,0: 13211 |
| Valores distintos de nota | 10 (0,5 a 5,0, de meio em meio) |
| Gêneros distintos | 19, mais o marcador "(no genres listed)" |
| Filmes sem gênero ("(no genres listed)") | 34 |
| Relações filme-gênero (soma das listas de gênero) | 22050 (média de 2,26 por filme) |
| Filmes sem ano no título | 13 (por exemplo "Babylon 5", "Ready Player One") |
| Tags: aplicações, usuários que etiquetaram, filmes etiquetados | 3683, 58, 1572 |
| Tags distintas (texto exato, depois em minúsculas e sem espaço nas pontas) | 1589, 1475 |
| Intervalo das tags | 13/01/2006 a 16/09/2018 |
| Linhas de `links.csv` sem `tmdbId` | 8 |

Os 10 gêneros com mais filmes:

| Gênero | Filmes |
|---|---|
| Drama | 4361 |
| Comedy | 3756 |
| Thriller | 1894 |
| Action | 1828 |
| Romance | 1596 |
| Adventure | 1263 |
| Crime | 1199 |
| Sci-Fi | 980 |
| Horror | 978 |
| Fantasy | 779 |

Os 3 filmes mais avaliados: Forrest Gump (1994), 329; Shawshank Redemption, The (1994), 317; Pulp Fiction (1994), 307. A tag mais usada é "in netflix queue" (131 aplicações).

## Divergências entre o README e os arquivos

- O README lista o gênero "Children's", mas os arquivos usam "Children".
- O gênero "IMAX" existe em 158 filmes e não está na lista do README.
- O README diz que só entram filmes com pelo menos 1 avaliação ou tag. Confere: 18 filmes têm só tag.

## Consequências para o trabalho (julgamento meu)

- Metade dos filmes tem 3 avaliações ou menos. Recomendação por filmes parecidos fica fraca neles, então as consultas de recomendação devem exigir um mínimo de avaliações (por exemplo 5).
- Os 610 usuários têm 20 avaliações ou mais por construção do conjunto, então dá para separar 1 ou 2 avaliações por usuário para teste sem esvaziar ninguém.
- Só 58 usuários usaram tags. Tag como nó é opcional e rende pouco.
- O conjunto não traz pessoas (diretor, ator). `links.csv` só dá identificadores do IMDb e do TMDb. Não há nó Pessoa.
