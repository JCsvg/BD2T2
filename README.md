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
