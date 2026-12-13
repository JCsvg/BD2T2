import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, Query
from fastapi.staticfiles import StaticFiles
from neo4j import GraphDatabase


@asynccontextmanager
async def lifespan(app):
    with GraphDatabase.driver(
        os.getenv("NEO4J_URI", "bolt://127.0.0.1:17687"),
        auth=("neo4j", os.getenv("NEO4J_PASSWORD", "catalogo-local")),
    ) as driver:
        driver.verify_connectivity()
        app.state.driver = driver
        yield


app = FastAPI(title="Catálogo de filmes", lifespan=lifespan)


@app.get("/api/generos")
def generos():
    records, _, _ = app.state.driver.execute_query(
        "MATCH (g:Genre) RETURN g.name AS genero ORDER BY genero"
    )
    return [row["genero"] for row in records]


@app.get("/api/filmes")
def filmes(
    titulo: str = "",
    genero: str = "",
    ano: int | None = None,
    pagina: int = Query(1, ge=1, le=10000),
):
    records, _, _ = app.state.driver.execute_query(
        """
        MATCH (m:Movie)
        WHERE toLower(m.title) CONTAINS toLower($titulo)
          AND ($ano IS NULL OR m.year = $ano)
          AND ($genero = '' OR EXISTS {
            MATCH (m)-[:IN_GENRE]->(:Genre {name: $genero})
          })
        WITH m ORDER BY m.imdbVotes IS NULL, m.imdbVotes DESC, m.movieId
        WITH collect(m) AS filmes
        CALL (filmes) {
          UNWIND filmes[$inicio..$fim] AS m
          OPTIONAL MATCH (:User)-[r:RATED]->(m)
          WITH m, round(avg(r.rating), 2) AS media, count(r) AS votos
          ORDER BY m.imdbVotes IS NULL, m.imdbVotes DESC, m.movieId
          RETURN collect({titulo:m.title, ano:m.year, nota:media, votos:votos,
            elenco:[(a:Actor)-[:ACTED_IN]->(m) | a.name][..3],
            generos:[(m)-[:IN_GENRE]->(g:Genre) | g.name]}) AS itens
        }
        RETURN size(filmes) AS total, itens
        """,
        titulo=titulo.strip(),
        genero=genero,
        ano=ano,
        inicio=(pagina - 1) * 9,
        fim=pagina * 9,
    )
    return records[0].data()


app.mount("/", StaticFiles(directory="web", html=True))
