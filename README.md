# Catálogo de Filmes com Neo4j

Catálogo de 9.125 filmes. O painel em TypeScript consulta uma API FastAPI que lê os relacionamentos ACTED_IN, IN_GENRE e RATED do Neo4j. A página exibe até nove filmes por vez, ordenados pelo volume de votos no IMDb. As notas exibidas são médias das avaliações dos usuários do grafo, numa escala de cinco pontos.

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

# BD2T2, Trabalho 2 de Banco de Dados 2

Estudo de caso com um banco não relacional: o Neo4j (grafo de propriedades, Cypher, biblioteca GDS), com o exemplo oficial de recomendação de filmes (`neo4j-graph-examples/recommendations`: filmes, atores, diretores, gêneros e avaliações).

- **Entrega:** só o PDF, `Neo4J-Grafos-JC.pdf` na raiz (enunciado em [docs/trabalho.md](docs/trabalho.md)). Prazo: 07/12/2026 (Classroom).
- **Aluno:** João Carlos dos Santos Correia, UEL. Disciplina: Banco de Dados II (prof. Daniel dos Santos Kaster).

## Como usar

```bash
src/rodar.sh   # refaz tudo: banco vazio, carga do dump, consultas e prints
make           # compila o PDF e deixa ./Neo4J-Grafos-JC.pdf na raiz
```

O passo a passo (o que cada fase faz) está em [PASSO-A-PASSO.md](PASSO-A-PASSO.md).

## Onde está cada coisa

| O quê | Onde |
|---|---|
| PDF final | `Neo4J-Grafos-JC.pdf` (gerado por `make`) |
| Fonte LaTeX (capa, 8 seções) | [latex/](latex/) |
| Prints do Neo4j Browser (tema escuro) | `latex/figuras/` |
| Consultas `.cypher` de cada passo | [src/consultas/](src/consultas/) |
| Compose do Neo4j, script e robô dos prints | [src/](src/) |
| Memória do projeto | [.context/](.context/) |
| Planos antigos (MovieLens, superados) | [TASK.md](TASK.md), [ROADMAP.md](ROADMAP.md) |
