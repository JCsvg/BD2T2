<!-- context-template v1.0.0 | PROJECT.md -->

# PROJECT.md

## Visão geral

- **Nome:** BD2T2 (Banco de Dados 2, Trabalho 2). Não confundir com o repo BD-2, que é de estudo para provas.
- **Objetivo:** estudo de caso com um SGBD não relacional (Document Store, Graph DB, Vector DB etc.): modelo de dados para um exemplo, inserção e atualização de dados, e consultas que explorem recursos próprios do produto (operadores e algoritmos específicos do modelo). Desde 2026-11-16: estudo do Neo4j, com uma implementação de um problema clássico, a recomendação de filmes. Desde 2026-12-03 com o exemplo oficial `recommendations` do Neo4j (atores, diretores, gêneros e avaliações).
- **Orçamento de tempo (JC, 2026-11-16):** no máximo 1 h por dia e 15 h no total do tempo do JC, sem contar estudo. O Claude executa (script, carga, consultas, GDS, prints, LaTeX, rascunhos) e o JC revisa, decide e aprova o texto. Plano com 12,75 h do JC e 21 h de estudo no `ROADMAP.md`.
- **Estrutura do PDF (JC, 2026-12-03):** formato do relatório do Marco, simples. Capa com logo da UEL e faixas verdes, sumário sem número, página 1 na Introdução, número da página em círculo. 8 seções: Introdução, Como o Neo4j funciona, Primeiros passos, Dataset e modelagem, Manipulando dados, Consultas, Recomendação, Conclusão. Cada passo tem o print (código e resultado no tema escuro do Browser) e um parágrafo. Sem referências e sem apêndice.
- **Entrega:** só o PDF, submetido no Classroom (professor, 2026-11-16). O código aparece nos prints, e os `.cypher` ficam em `src/consultas/`.
- **Prazo:** 07/12/2026.
- **Status (2026-12-03):** relatório completo gerado: `Neo4J-Grafos-JC.pdf` na raiz (25 páginas desde 2026-12-04, no limite do JC, capa, sumário, 8 seções, 3 itens "Código" (só o nvim) e 26 figuras, com prints do Neo4j Browser em tema escuro e do nvim). Dados: dump oficial `neo4j-graph-examples/recommendations` (filmes, atores, diretores, avaliações), que substituiu o MovieLens CSV (ver DECISIONS.md). Falta o JC ler e aprovar o texto (escrito direto no PDF como rascunho) e entregar.

## Stack

- **Linguagens:** Cypher em `src/consultas/*.cypher` (a primeira linha `//: tabela|grafo|erro|plano` diz a vista do print). Node 22 para o robô dos prints.
- **Build / execução:** `make` na raiz compila `latex/main/main.tex` com pdflatex e deixa `./Neo4J-Grafos-JC.pdf` na raiz. `make clean` apaga. `src/rodar.sh` refaz tudo do zero (apaga o volume de dados do Neo4j, roda as fases a a e, regera `latex/figuras/*.png`, uns 20 minutos). Passo a passo em `PASSO-A-PASSO.md`.
- **Banco / infra:** Neo4j 5.26.33 Community via `docker compose` (`src/compose.yaml`), container `neo4j-bd2t2`, GDS 2.13.15 baixado como plugin na primeira subida. Portas só em localhost: Browser `http://localhost:7474`, Bolt `bolt://localhost:7687`. Usuário `neo4j`, senha local de estudo `bd2t2-senha-local`. Volumes nomeados `src_neo4j_bd2t2_data` e `src_neo4j_bd2t2_plugins`. Não há `mongod`, `mongosh` nem `neo4j` instalados no host.
- **Comandos do banco** (na raiz do repo):
  - subir: `docker compose -f src/compose.yaml up -d` (a primeira vez baixa a imagem e o plugin, uns 3 minutos)
  - parar (mantém os dados): `docker compose -f src/compose.yaml stop`
  - apagar o container e os dados: `docker compose -f src/compose.yaml down -v`
  - logs: `docker logs -f neo4j-bd2t2` (esperar a linha `Started.`)
  - shell: `docker exec -it neo4j-bd2t2 cypher-shell -u neo4j -p bd2t2-senha-local`
  - uma consulta: `docker exec neo4j-bd2t2 cypher-shell -u neo4j -p bd2t2-senha-local "RETURN 1;"`
- **Ambiente:** Omarchy (Arch Linux) nativo, bash, python3.

## Estrutura de pastas

```
BD2T2/
├── Neo4J-Grafos-JC.pdf  PDF final (gerado por make)
├── Makefile         make / make clean
├── PASSO-A-PASSO.md como o trabalho foi feito, na ordem
├── README.md        índice curto
├── dados/           LEIAME.md e dumps baixados (ignorados pelo git)
├── docs/            enunciado, BASE.docx, guia-neo4j (PDF de outro agente); exemplos dos colegas e artigos ficam fora do git
├── latex/           main/main.tex, pages/*.tex (capa e 8 seções), figuras/ (prints .png e uel.png), .make/build.sh
├── src/             compose.yaml, rodar.sh, consultas/*.cypher, prints/ (robô do Neo4j Browser)
├── TASK.md, ROADMAP.md   planos antigos do MovieLens (superados)
└── .context/
```

## Fluxos principais

- Rodar `src/rodar.sh` (fases: `a` banco vazio, carga do dump, `b` dataset, `c` inserir e alterar, `d` consultas, `e` recomendação, print do GitHub) e depois `make`.
- Todo print do PDF é saída real do Neo4j Browser (Chromium sem janela, `prefers-color-scheme: dark`), nunca editada. Texto autoral só vale depois do sim do JC.

## Observações essenciais

- Modo `\dev` DESLIGADO neste projeto (decisão do JC em 2026-11-15). O Claude pode executar.
- O BASE.docx tem "Questão 01 a 04", que não bate com o enunciado (um estudo de caso só). O JC escolheu o formato do relatório do Marco (2026-12-03), então o BASE só serviu de referência para a capa.
- O MovieLens em CSV (`dados/movielens/`, licença em `dados/LEIAME.md`) deixou de ser usado em 2026-12-03. O dump `recommendations` traz avaliações que parecem vir do MovieLens pequeno de 2016 (mesmos totais: 100004, 9125 e 671), e o PDF cita só a origem no texto. Licença do dump não verificada.
- O PDF (`Neo4J-Grafos-JC.pdf`, na raiz) é a entrega única (2026-11-16).
- Os artigos em `docs/grafos-artigos` são sobre mineração e chaves de grafos, mais teoria do que implementação. As aulas `Lecture1 a 4` são a base útil. Fora do escopo: gSpan, GRaMI, TANE e Discovery of Keys (mineração, do colega de IC). PG-Keys é opcional, para a parte de constraints.
- Em `latex/`, as caixas `\orienta{}` são orientação para o JC, não texto final. Placeholders vermelhos (`[PREENCHER: ...]`) são curso, disciplina e professor, e `[conferir dados]` marca referência não verificada.
- PDF sempre pelo template LaTeX, nunca HTML convertido.
