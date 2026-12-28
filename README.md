# Catálogo de Filmes com Neo4j

[**Jogar o Cinedle**](https://jcsvg.github.io/BD2T2/) · [Explorar conexões](https://jcsvg.github.io/BD2T2/#explorar) · [Desafio de elenco](https://jcsvg.github.io/BD2T2/#jogo)

[![Cinedle com o filme do dia descoberto](imagens/readme/cinedle.png)](https://jcsvg.github.io/BD2T2/)

O Cinedle tem um filme por dia em 4 modos: Clássico (8 atributos comparados por cor), Elenco, Sinopse e Grafo (saltos entre filmes por atores e diretores em comum). A versão estática usa 650 filmes do [Neo4j Recommendations](https://github.com/neo4j-graph-examples/recommendations). Títulos e sinopses aparecem em português do Brasil, com troca para inglês no topo da página. `jogo/traducao.json` guarda os títulos brasileiros (tirados da Wikipédia em português e do Wikidata) e as sinopses traduzidas. O script `python src/exportar_jogo.py` lê o banco local. Para testar o grafo, use `node --test tests/grafo.mjs tests/cinedle.mjs` e `python -m http.server 4185 --directory jogo`.

Projeto de Banco de Dados II da UEL. O catálogo permite filtrar 9.125 filmes por título, gênero e ano. Cada resultado mostra o elenco e a média das avaliações dos usuários do grafo.

![Resultados do catálogo com elenco e avaliações](imagens/readme/filmes-painel.webp)

<details>
<summary>Ver a relação entre Keanu Reeves e Matrix no Neo4j Browser</summary>

![Ver a relação entre Keanu Reeves e Matrix no Neo4j Browser](latex/figuras/b00-exemplo-keanu.png)

</details>

## Ferramentas usadas

| Ferramenta | Uso no projeto |
| --- | --- |
| Neo4j e Cypher | Consultas que conectam filmes, atores, gêneros e avaliações. |
| Python, FastAPI e Uvicorn | API de gêneros e pesquisa paginada de filmes. |
| TypeScript, HTML e CSS | Filtros e cartões com os resultados da busca. |
| Docker Compose | Importação da base e execução do Neo4j. |

## Como os filmes aparecem na busca

Cada página mostra até nove filmes, ordenados pelo volume de votos no IMDb. A nota de cada filme usa as avaliações do grafo em uma escala de cinco pontos.

## Execução local

Use Docker Compose, Python 3.11 ou superior e Node.js 22. Para preparar um volume novo com a [base de recomendações do Neo4j](https://github.com/neo4j-graph-examples/recommendations), execute uma vez

```bash
mkdir -p dados/recommendations
curl -fL https://github.com/neo4j-graph-examples/recommendations/raw/main/data/recommendations-5.26.dump -o dados/recommendations/neo4j.dump
docker compose run --rm filmes neo4j-admin database load --from-path=/dump neo4j
```

Para abrir o painel, aguarde a inicialização do Neo4j antes de iniciar o Uvicorn.

```bash
docker compose up -d
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
npm ci
npm run build
uvicorn api:app
```

O serviço usa a porta local 17687 e a senha de desenvolvimento configurada no Compose. Para alterar a conexão, defina NEO4J_URI e NEO4J_PASSWORD. Abra [o catálogo](http://localhost:8000) ou [a documentação interativa](http://localhost:8000/docs).

- GET /api/generos lista os gêneros disponíveis.
- GET /api/filmes?titulo=Matrix&ano=1999&genero=Action&pagina=1 retorna o total e os filmes que atendem a todos os filtros.

## Estudo de caso

[Relatório em PDF](Neo4j-Grafos-JC.pdf) · [Consultas Cypher](src/consultas/) · [Passo a passo](PASSO-A-PASSO.md) · [Fonte em LaTeX](latex/)

João Carlos dos Santos Correia, Banco de Dados II, UEL. Professor Daniel dos Santos Kaster.

Para reproduzir o estudo em um banco separado, consulte o passo a passo antes de executar `src/rodar.sh`. O script recria a base e gera as capturas. Use `make` para compilar o relatório.
