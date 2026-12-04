<!-- context-template v1.0.0 | NOTES.md -->

# NOTES.md

## Bugs conhecidos

<!-- Formato: - **sintoma curto:** o que acontece, onde, e o que já se sabe da causa.
     Ao resolver, prefixe com [RESOLVIDO AAAA-MM-DD] e deixe a entrada:
     o histórico de como foi resolvido vale mais que a lista limpa. -->

## Dívida técnica

<!-- O que funciona mas está errado, e o custo de deixar assim -->

## Ideias futuras

<!-- Fora do escopo atual. Guardar para não perder, sem virar backlog. -->

- Atualizar `docs/guia-neo4j` para bater com o que foi testado (tag 5.26.33, nomes do compose, constraints Enterprise confirmadas, `CALL (n) {}` confirmado na 5.26). Só com ok do JC.
- Conversar com o colega da IC (mineração em grafos) sobre dados e consultas. Opcional, ROADMAP.

## Armadilhas

<!-- Coisas que já fizeram alguém perder uma tarde.
     Ex: "o watch do vite não pega mudanças em arquivos fora de src/" -->

- **Origem dos PDFs de docs/grafos-artigos (2026-11-15):** todos vieram da IC (iniciação científica) de um colega do JC que trabalha com mineração em grafos. As 4 aulas Lecture1 a 4-GraphDatabases são da Larissa C. Shimomura, professora da IC desse colega, e não do professor de BD2. Servem de base técnica de Neo4j e Cypher, mas o professor de BD2 não pediu esse material. Os artigos gSpan, GRaMI, TANE e Discovery of Keys são de mineração e ficam fora do escopo do trabalho. O PG-Keys é referência opcional para constraints. Não afirmar que o professor de BD2 espera a sintaxe dessas aulas.
- **Neo4j no docker, o que foi testado em 2026-11-15 (imagem `neo4j:5.26.33`, GDS 2.13.15):** (1) a variável `NEO4J_dbms_security_procedures_unrestricted=gds.*` é aceita e vai para o `neo4j.conf`, mas é redundante: um container de teste sem ela também rodou `gds.version()`, porque a imagem grava essa linha sozinha ao instalar o plugin. (2) Constraints de existência (`IS NOT NULL`, em nó e em relação) e de chave (`IS NODE KEY`) falham na Community com `Property existence constraint requires Neo4j Enterprise Edition` e `Node Key constraint requires Neo4j Enterprise Edition`. Só `IS UNIQUE` e índices RANGE funcionam. (3) `NEO4J_AUTH` com senha de menos de 8 caracteres derruba a subida (`The minimum password length is 8 characters`). (4) A senha só vale com `/data` vazio (manual, não testado): para trocar, `docker compose -f src/compose.yaml down -v`. (5) `NEO4J_PLUGINS` precisa de aspas simples em volta do JSON no `docker run`; no compose, a forma `- NEO4J_PLUGINS=["graph-data-science"]` funcionou sem aspas extras. (6) A primeira subida baixa o plugin de graphdatascience.ninja, então precisa de internet; com o volume `/plugins` já preenchido não baixa de novo. (7) No `cypher-shell` com `docker exec`, use aspas duplas em volta da consulta e aspas simples dentro. (8) `shortestPath()`, `allShortestPaths()`, `SHORTEST k` e `ALL SHORTEST` rodam na 5.26.33; `CALL (n) { ... }` também roda. (9) `gds.pageRank.stream`, `louvain`, `leiden`, `betweenness`, `wcc`, `kcore`, `knn`, `bfs` e `dfs` existem na Community (423 procedimentos `gds.*`).
- **O guia `docs/guia-neo4j` recomenda `neo4j:2026.10.2`, o compose usa `5.26.33`:** decisão tomada pela proximidade com as aulas (Cypher 5, sem a troca para Cypher 25) e porque a GDS 2.13 casa com a 5.26. O guia está marcado como não executado e não foi editado.
- **Erros e pontos desatualizados nas aulas Lecture1 a 4 (apontados pelo guia em 2026-11-15, por leitura de manual, não por teste):** Aula 1, exemplo de relação com aspas curvas e sem a chave de fechamento do mapa. Aula 2, `[*n]` é sintaxe antiga e `[:TIPO*{n..m}]` não existe (o certo é `[:TIPO*n..m]`); `ORDER BY name` depois de `RETURN n.name` falha (usar `n.name`); `type(n.name)` não funciona em propriedade (`valueType()`); `allShortestPath` é `allShortestPaths`; `NODE KEY` sem parênteses (o manual usa `(n.p) IS NODE KEY`); exemplos de `SHORTEST` com crase e apóstrofo curvo (só aspas retas valem). Aula 3, `SHORTEST 1 (..)-[*]->+(..)` mistura o asterisco antigo com o `+` novo; `WHERE NOT EXISTS ((padrão))` é a forma antiga. Aula 4, diz que `mutate` persiste no banco (pelo manual só `write` grava); slide do DFS com título "BFS"; Louvain no sumário sem slide. Não copiar código das aulas sem testar no banco.
- **A skill `salvar` falha em pasta que não é git:** o bloco `!`git status --short 2>/dev/null`` devolve erro de shell em repositório sem git. Neste projeto o `.context` foi atualizado à mão. Correção sugerida na skill: terminar os comandos com `|| true`. Pertence ao JARVIS, não alterada.
- **MovieLens ml-latest-small, armadilhas medidas em 2026-11-16 (ver `dados/LEIAME.md`):** (1) a licença permite redistribuir só sob as mesmas condições e exige citar Harper e Konstan (2015) no PDF, sem sugerir apoio da Universidade de Minnesota. O README do conjunto diz que é um *development dataset*, que pode mudar e que não serve para resultado de pesquisa compartilhado, então registrar a data (26/09/2018) e o SHA-256 do zip. (2) 34 filmes têm o gênero "(no genres listed)", que não é um gênero de verdade. (3) O README lista "Children's", os arquivos usam "Children", e "IMAX" (158 filmes) não está na lista do README. (4) 18 filmes de `movies.csv` não têm avaliação (só tag), então `Filme` sem `AVALIOU` é esperado. (5) 13 filmes não têm o ano no título e 8 linhas de `links.csv` não têm `tmdbId`, então extrair o ano por regex e tratar vazio. (6) Metade dos filmes tem 3 avaliações ou menos (3446 têm só 1), e só 450 têm 50 ou mais: recomendação e média por filme precisam de um mínimo de avaliações. (7) As tags são de só 58 usuários (3683 aplicações, 1589 textos distintos, 1475 em minúsculas), a mais comum é "in netflix queue" (131). (8) Títulos com vírgula vêm entre aspas no CSV, o `LOAD CSV` trata, mas conferir a contagem após a carga. (9) O `LOAD CSV` só lê o diretório de importação do container, e o compose atual não o mapeia: mudança futura em `src/compose.yaml`, com ok do JC.
- **Ambiguidade a confirmar com o JC (2026-11-16):** "prints do código e dos resultados" foi assumido como código em listagem de texto e print só dos resultados (TASK.md, pergunta (d)). Se o JC quiser imagem do código também, trocar as listagens por captura de tela.
- **Volumes do Neo4j têm prefixo `src_` (2026-11-16):** o compose roda de `src/`, então o docker nomeia os volumes `src_neo4j_bd2t2_data` e `src_neo4j_bd2t2_plugins`. O container é parado com `docker compose -f src/compose.yaml stop`, que termina com código 137 (morto após o prazo de parada), sem risco com o banco vazio. Reiniciar: `docker compose -f src/compose.yaml start`.

## [2026-12-03] Armadilhas do modelo de PDF e do Browser

- `modelo/` compila com XeLaTeX. Com LuaLaTeX a fonte Optima (`AutoFakeBold`) falhou com "metric data not found or bad". DejaVu Sans Mono não está instalada, o modelo usa JetBrainsMono Nerd Font.
- Neo4j Browser 5.26 por CDP: o editor é `.cm-content` e há um tour inicial com botão `Dismiss`.
- Licença da fonte Optima LT Std e do conjunto `neo4j-graph-examples/recommendations`: não verificadas.

## [2026-12-03] Armadilhas do robô dos prints (`src/prints/`)

- O Neo4j Browser 5.26 só mostra editor com linhas numeradas e resultado na aba "Untitled Query". Em janela de 1100 px a barra lateral some e o botão "Create new query" não existe, então o robô usa o botão "Add new tab". A aba "Stream" limpa o editor após rodar.
- Ctrl+Enter roda a consulta. O Browser lembra a última aba de resultado (Table/Graph), então o robô clica na aba certa. O painel "Results overview" do grafo precisa ser fechado (botão `Toggle graph details panel`).
- Consulta sem retorno mostra um painel enorme "No records returned": o robô diminui a janela antes de recortar. No PDF esses casos viraram listagem de código.
- Planos do `PROFILE` em texto são largos (164 colunas): a janela precisa de uns 1560 px para ver até "DB Hits".
- O GitHub escuro carrega aos poucos: o robô espera o texto dos arquivos aparecer.
- `pkill -f <nome>` mata o próprio shell se o comando contiver o nome. Não usar.
- Dados do dump: alguns nomes e países têm espaço no início (`" Lilly Wachowski"`, `" Germany"`).
- `LuaLaTeX` falhou com a fonte Optima do modelo antigo (assunto encerrado: o PDF usa pdflatex e a fonte padrão).

## [2026-12-04] Hyprland em Lua e prints do nvim

- `hyprctl dispatch exec "[float; ...] cmd"` não funciona mais (config em Lua). Usar `hyprctl dispatch 'hl.exec_cmd("cmd", {float=true, size="520 150", move="60 90", no_initial_focus=true})'`; o comando sai com código 7 mas executa. Assinaturas em `/usr/share/hypr/stubs/hl.meta.lua`.
- A janela abre na área de trabalho ativa do JC (uns 8 s por print). Nunca usar `pkill -x foot` ou `pkill -f`: derruba o terminal do JC ou o próprio shell. Fechar só pelo pid da janela `printnvim`.
- Altura da janela do nvim: (linhas + 1) x 18 + 30 px; sem `nospell` aparecem sublinhados vermelhos nos comentários.
- O login do robô do Neo4j Browser precisa selecionar o campo antes de digitar (Ctrl+A), senão a senha se acumula nas tentativas.
- [2026-12-04] O foot fica opaco em fullscreen. Para o print com wallpaper desfocado, `nvim.sh` usa janela flutuante de 1346x724 em um workspace vazio (`hl.dsp.focus({ workspace = "9" })`) e volta ao anterior. A linha acima sobre altura (linhas x 18) e janela na área ativa ficou [SUPERADO].
- [2026-12-04] O dump tem 210 títulos repetidos (442 filmes). Agrupar por `rec.title` junta filmes diferentes (Gladiator de 2000 com 15 vizinhos e de 1992 com 1 viravam 16). Agrupar pelo nó (`WITH rec, ...`). Apontado pelo Codex.
- [2026-12-04] Em consulta com 9 ou mais linhas, o recorte do editor invadia o painel de resultados e duplicava o topo da barra da tabela. Corrigido em `foto` (`lib.mjs`).
