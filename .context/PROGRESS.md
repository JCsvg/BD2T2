<!-- context-template v1.0.0 | PROGRESS.md -->

# PROGRESS.md

## Em andamento

[2026-12-03, fim] Trabalho completo feito pelo Claude a pedido do JC: `main.pdf` (24 páginas) na raiz, gerado por `make`, com 38 prints reais em tema escuro. Falta o JC ler, aprovar o texto (rascunho escrito direto no PDF) e entregar no Classroom até 07/12/2026. O JC disse que depois faz o dele sozinho, com o `PASSO-A-PASSO.md` como guia. O texto desta seção abaixo é anterior.

[2026-12-03] Replanejamento: faltam 4 dias, nada carregado no Neo4j. O JC pediu PDF de 20 a 25 páginas (com capa, sumário e conclusão), no estilo do trabalho do Marco, via terminal ou VS Code, com exemplo oficial do Neo4j diferente do dele, logo da UEL, linhas e fonte melhor (Optima, do Revoada Paranormal). Aguardando o JC decidir: trocar o `ml-latest-small` pelo `neo4j-graph-examples/recommendations`, aprovar o modelo em `modelo/` e o plano curto de 4 dias. O texto abaixo e o ROADMAP são anteriores.

Restrição de tempo do JC de 2026-11-16: no máximo 1 h por dia e 15 h no total, sem contar estudo, com o Claude executando (DECISIONS.md). O `ROADMAP.md` e o `TASK.md` foram refeitos com horas do JC, estudo e calendário dia a dia: 12,75 h do JC, 21 h de estudo, linha de corte em 30/11. Dados baixados e medidos (`dados/LEIAME.md`), esqueleto LaTeX pronto, Neo4j rodando e vazio. Falta o JC aprovar o plano (16/11) e decidir (d) e (g) em 17/11, modelagem, (e) e (f) em 18/11.

[SUPERADO 2026-11-16] Mudança de escopo de 2026-11-16: o JC falou com o professor, o trabalho passou a ser um estudo de recomendação de filmes com o MovieLens pequeno, entrega só em PDF, com o objetivo de explorar o máximo do Neo4j (decisões em DECISIONS.md). Os planos foram refeitos (`TASK.md`, `ROADMAP.md`, esqueleto em `latex/`) e os dados foram baixados e medidos (`dados/LEIAME.md`). Nada foi carregado no Neo4j, que segue rodando e vazio. Próxima frente: etapa 3 (pesquisa das partes 1 e 2) e etapa 4 (modelagem, escolhas do JC), ver ROADMAP.

[SUPERADO 2026-11-16] Sessão de 2026-11-15 salva a pedido do JC, para retomar depois. Parado antes da etapa 3 (modelar o domínio): as escolhas de modelagem são do JC (propriedades de cada rótulo, se `ESCREVEU` leva a ordem do autor, domínio sugerido ainda não fechado como definitivo). Documentação pronta e Neo4j 5.26.33 rodando no docker (etapa 2 do ROADMAP concluída em 2026-11-15). SGBD decidido (Neo4j, ver DECISIONS.md). Próxima frente: confirmar a entrega com o professor, estudar o Neo4j e modelar o domínio. Plano e datas em `ROADMAP.md`.

## Feito

- [2026-12-27] Cinedle (`jogo/`) refeito no modelo v5 aprovado pelo JC (estilo LoLdle), em 4 modos, com as telas Conexões, Desafio de elenco e Para você mantidas e o progresso de `cinedle:v1` migrado para `cinedle:v2`. `src/exportar_jogo.py` passa a exportar `plot`, `runtime`, `countries` e `directors`. 19 testes e um jogo por modo no navegador headless (1366 e 390 px, claro e escuro).

- [2026-12-23] Visual próprio no CineNexo (`jogo/`): mural de investigação em cortiça, atores em polaroide, filmes em ficha pautada, ligações em barbante vermelho, fontes Permanent Marker e Courier Prime em `jogo/fontes/` com as licenças. `grafo.mjs` e os dados não mudaram. 3 testes e os 3 fluxos conferidos em 1280, 390 e 320 px. `imagens/readme/nexo.png` atualizada.
- [2026-12-04, 10] A pedido do JC, commit de tudo desde `13236e5` (as entradas 4 a 9, que dizem "Sem commit", entram nele). Ele recusou os dois ajustes extras propostos (explicar o 9126 e comentar mais a recomendação).

- [2026-12-04, 9] Correção do JC: só os 3 prints do nvim são "Código N"; os prints do Neo4j Browser e do GitHub são "Figura N" (26). Macros em `latex/main/main.tex`: `\cod` (nvim), `\tela` e `\telas` (Browser), `\figura` (GitHub). `Neo4J-Grafos-JC.pdf` com 25 páginas, 0 avisos. Sem commit. A entrada 3, que fala em 28 itens "Código", está [SUPERADO].

- [2026-12-04, 8] Seção 7.1: frase aprovada pelo JC registrando o empate entre Pulp Fiction e Fight Club (22 vizinhos, média 4,66). Sem commit.

- [2026-12-04, 7] Aplicado o que saiu das avaliações (minha 8,5, Codex 9): `e01`, `e02`, `e05` e `e06` passam a agrupar pelo nó do filme e mostrar o ano (as 8 linhas impressas não mudaram), 4 prints refeitos, parágrafo de modelagem aprovado pelo JC na seção 4, e corrigida em `src/prints/lib.mjs` a barra da tabela duplicada em consultas longas. `Neo4J-Grafos-JC.pdf` com 25 páginas, 0 Overfull. Sem referências (decisão do JC). Ponto ainda aberto: letra pequena dos prints do Browser. Sem commit.

- [2026-12-04, 6] Pedidos do JC: capa com título, "Banco de Dados II" e "Londrina" em negrito e nome maior; seção 5 renomeada para "Manipulando dados" (a anterior ficava igual à do Marco); prints do nvim refeitos em tela cheia, letra 18, com o wallpaper desfocado atrás, caminho `Github-Projects/BD2T2/src/...` e hora 15:45 e 15:46 na barra (definidos por `src/prints/barra.lua`, não são a hora real da captura). `Neo4J-Grafos-JC.pdf` com 24 páginas, 0 Overfull. Sem commit.

- [2026-12-04, 5] A pedido do JC, o PDF da raiz passou a se chamar `Neo4J-Grafos-JC.pdf` (antes `main.pdf`). A fonte continua `latex/main/main.tex`; mudaram `Makefile`, `latex/.make/build.sh`, `README.md`, `PASSO-A-PASSO.md` e `PROJECT.md`. Entradas antigas que citam `main.pdf` valem para o nome anterior.

- [2026-12-04, 4] Pedidos do JC: data da capa fixa em "30 de novembro de 2026" (no lugar de `\today`) e sumário com pontilhado até o número da página, incluindo as subseções (`tocloft`, `tocdepth` 2). `main.pdf` segue com 23 páginas, 0 Overfull. Ainda sem commit.

- [2026-12-04, 3] Ajustes do JC: introdução só com o parágrafo que ele ditou (colega Pietro Pelizon, IC com a professora Larissa); cada seção abre direto no assunto (sem "esta seção explica"); texto bem mais curto; trechos de código viram "Código N" (28 itens, prints agrupados com (a), (b), (c)) e só o print do GitHub é "Figura"; imagens do nvim maiores; usuário de exemplo trocado de João Carlos para Caio Rossate (e id do filme novo `novo-1`), com OCR de todos os prints sem nenhuma menção ao autor. `main.pdf` com 23 páginas, 0 avisos. Rodada completa de `src/rodar.sh` refeita.

- [2026-12-04, 2] PDF no padrão do Marco: sem faixa verde nem círculo (número simples embaixo, capa só com logo, página 1 na Introdução). Prints do nvim refeitos como captura real da janela em tamanho real (`src/prints/nvim.sh` com Hyprland Lua). `main.pdf` com 25 páginas, 0 Overfull.

- [2026-12-04] Ajustes pedidos pelo JC: faixa verde em todas as páginas e número da página em círculo branco sobre a faixa; todo código como imagem (Cypher em prints do Neo4j Browser, comandos e SQL em prints do nvim, `src/comandos/` e `src/prints/nvim.sh`); Figura 1 virou print do Neo4j (`b00`); texto sem menção a pastas e scripts. `main.pdf` com 25 páginas, 0 avisos de Overfull.

- [2026-12-03] Trabalho completo: `src/rodar.sh` rodou do zero (banco vazio, grafo pequeno à mão, carga do dump oficial, inserção, atualização e remoção, consultas, `PROFILE` com e sem índice, recomendação em Cypher e com GDS) e gerou 44 prints (38 entram no PDF) em `latex/figuras/`. `latex/` refeito no formato do Marco (capa com faixas verdes e logo da UEL, página 1 na Introdução, número da página em círculo), `main.pdf` na raiz por `make`. Versões antigas (`modelo/`, `exemplo/`, esqueleto de `latex/`) foram para a lixeira (`gio trash`). Números conferidos: 28863 nós, 166261 relações, 18253 acessos sem índice e 35 com índice, 94 e 1545 atores a 1 e 2 filmes do Keanu Reeves.

- [2026-12-03] Modelo no formato do Marco montado em `exemplo/` (`make`, pdflatex, 5 páginas, só marcadores, 3 prints reais, logo da UEL na capa).

- [2026-12-03] Pedido do JC: tom menos acadêmico (como o do Marco), seções soltas, sem referências, usar atores e diretores, curso, disciplina e professor no canto das páginas, e o Claude executar um trabalho completo para ele ver como se faz (depois ele faz o dele). `modelo/` refeito nesse estilo, com 2 prints reais do dump `recommendations` (container temporário, apagado). Professor e código (2COP052, Daniel dos Santos Kaster) vieram do `.context` do repo BD-2.

- [2026-12-03] Lidos os exemplos dos colegas (Marco: PDF de 21 páginas, 28 figuras, OpenFlights; Olavo: script MongoDB de 301 linhas com verificações). Testado: o Chromium headless controla o Neo4j Browser (login, consulta e print do grafo, com 2 nós de teste apagados depois, banco em 0 nós). Dump oficial `recommendations-5.26.dump` (9,7 MB) carregado em container temporário (apagado): Movie 9125, User 671, Actor 15443, Director 4091, Person 19047, Genre 20, RATED 100004, ACTED_IN 35910, DIRECTED 10007, IN_GENRE 20340. Modelo de diagramação em `modelo/` (XeLaTeX, `make`, 4 páginas, só marcadores).

- [2026-11-15] Guia `docs/guia-neo4j/main.pdf` (19 páginas, template LaTeX, produzido por agente): modelo de grafo de propriedades, docker, Cypher essencial, constraints e índices, caminhos, GDS, Python com o driver `neo4j` e um exemplo de 9 nós e 16 relações com 8 consultas. Nada foi executado pelo agente. Depois, o que ele afirmava sobre a 5.26 foi testado no docker (ver NOTES). Apontou erros e pontos desatualizados nas aulas da Larissa (ver NOTES).
- [2026-11-15] Neo4j 5.26.33 (Community) subido por `src/compose.yaml` (container `neo4j-bd2t2`, portas só em 127.0.0.1). Verificado: `RETURN 1`, `gds.version()` = 2.13.15, `dbms.components()` = Neo4j Kernel 5.26.33 community, `SHORTEST`, `CALL (n) {}`, constraint de unicidade, projeção GDS com `degree` e `pageRank`. Existência e chave são Enterprise (erro confirmado). Banco deixado vazio e rodando.
- [2026-11-15] Documentação do trabalho: `docs/trabalho.md` (enunciado original copiado do README, sem alteração), `README.md` reescrito como índice (18 linhas), `TASK.md` (o que fazer, o que entregar, tabela exigência x seção x script, perguntas em aberto, critérios de pronto) e `ROADMAP.md` (14 etapas de 15/11 a 07/12, cerca de 46 h estimadas, PDF fechado em 05/12, entrega em 06/12).
- [2026-11-15] Esqueleto LaTeX em `latex/`, copiado do template (Makefile, `.make`, `main`, `pages`, `style`), com capa reproduzida do `docs/BASE.docx` (logo da UEL, faixas verdes, nome, título, LONDRINA - PR, 2026), 6 seções e subseções com caixas `\orienta{}` (chave `\orientatrue/\orientafalse` em `latex/main/config.tex`), referências e Apêndice A. `make` compila sem erro e sem Overfull/Underfull, PDF de 7 páginas. Adicionados `style/code/cypher-code.sty` e `style/orienta.sty`.
- [2026-11-15] Decisão registrada: SGBD é Neo4j.
- [2026-11-15] `.context` criado (template v1.1.0), `\dev` desligado, prazo registrado (07/12/2026).
- [2026-11-16] Mudança de escopo (conversa do JC com o professor): domínio vira recomendação de filmes com o MovieLens `ml-latest-small`, entrega só em PDF com o script de apêndice, objetivo de explorar o máximo do Neo4j, PDF em 3 partes (como funciona, para que serve, implementação) e cada passo no formato objetivo, código, print do resultado, interpretação. `TASK.md` e `ROADMAP.md` reescritos (16 etapas de 16/11 a 07/12, cerca de 50 h de núcleo mais até 5 h de extras, linha de corte em 30/11). A rede de artigos está marcada como superada, ver DECISIONS.md.
- [2026-11-16] MovieLens baixado em `dados/movielens/` (zip de 978202 bytes, SHA-256 `696d65a3...9e436`) e medido com script de leitura, sem carregar no Neo4j: 100836 avaliações, 9742 filmes (9724 com avaliação), 610 usuários, 3683 aplicações de tag (58 usuários), 19 gêneros, 34 filmes sem gênero, 13 sem ano no título, matriz 98,30% vazia, avaliações por usuário de 20 a 2698 (mediana 70,5), por filme de 1 a 329 (mediana 3), notas de 0,5 a 5,0 (média 3,502), período de 29/03/1996 a 24/09/2018. Licença e citação (Harper e Konstan, 2015) anotadas em `dados/LEIAME.md`.
- [2026-11-16] Esqueleto LaTeX ajustado: seção 2 em 7 subseções (bancos NoSQL, grafo de propriedades, como o Neo4j funciona, Cypher, casos de uso, quando usar, GDS), seção 3 (problema, dados, modelo com diagrama de Usuario, Filme, Genero, constraints e índices), seção 4 em 9 subseções, seção 5 com avaliação das recomendações, `\orienta` de cada subseção com o padrão objetivo, código, print, interpretação. Novo `latex/style/prints.sty` (macros `\printresultado` e `\saidatexto`) e pasta `latex/figuras/prints/` com um modelo de formato. Referência do MovieLens adicionada. `make` compila sem erro e sem Overfull/Underfull, com `\orientatrue` (11 páginas) e com `\orientafalse` (5 páginas, só placeholders vermelhos da capa), config revertida para `\orientatrue`.
- [2026-11-16] Plano refeito com o orçamento de tempo do JC: `ROADMAP.md` com 3 colunas de horas (JC com teto de 15 h, estudo fora do teto, quem executa) e calendário de 22 dias, nenhum dia acima de 1 h do JC. Total do JC 12,75 h (núcleo 11,25 h, extras 1,5 h), reserva 2,25 h, estudo 21 h. `TASK.md` ganhou a seção "Orçamento de tempo", o aviso de que o JC precisa conseguir explicar cada parte e itens novos no checklist e nos critérios. LaTeX e `dados/` não mudaram.
- [2026-11-16] O JC aprovou o plano (ROADMAP e TASK) como está, com a linha de corte em 30/11 e os extras E1 a E6 mantidos (cortar E4 a E6 foi recusado por ora). Confirmou que a 1 h por dia é só de trabalho e o estudo fica à parte. Etapa 0 do ROADMAP marcada como feita.
- [2026-11-16] O JC decidiu (d) prints em texto salvo direto do `cypher-shell`, imagem só para o grafo do Browser e o plano do `EXPLAIN`, e (g) script em `.cypher` por etapa com `rodar.sh`, escolhendo as opções recomendadas pelo IAM. TASK.md ganhou a seção "O script em `src/`". Horas do JC inalteradas (12,75 h).

## Pendente

Lista de 2026-11-16, versão com orçamento de tempo (datas do calendário do ROADMAP):

1. [FEITO 2026-11-16] Baixar e medir o MovieLens.
2. JC aprova o plano e o orçamento (16/11).
3. JC envia ao professor as perguntas (b) estrutura e (c) capa, e decide (d) prints e (g) formato do script (17/11).
4. Modelagem, (e) `Tag` e (f) filmes sem gênero (18/11).
5. Ok do JC para mudar o `src/compose.yaml` e carga (19 e 20/11).
6. Aprovar as partes 1 e 2 (19, 21 e 23/11), depois as seções 3, 4, 5 e 6 e a Introdução (24/11 a 04/12).
7. Etapas de execução do Claude (6 a 12), revisadas pelo JC de 21 a 29/11.
8. Linha de corte em 30/11 (horas do JC: extras caem se passou de 9,5 h ou o núcleo não está aprovado).
9. Extras (01 e 02/12), script consolidado e prints finais (03/12), PDF fechado (05/12), entrega (06/12).

[SUPERADO 2026-11-16] Lista de 2026-11-16 da manhã (sem orçamento de tempo):
Lista de 2026-11-16 (a de 2026-11-15 está abaixo, marcada):

1. [FEITO 2026-11-16] Baixar e medir o MovieLens (`dados/LEIAME.md`).
2. Pesquisa das partes 1 e 2 (como o Neo4j funciona, para que serve), ROADMAP etapa 3.
3. Modelar o grafo e aprovar o diagrama, etapa 4 (escolhas do JC: `Tag`, filmes sem gênero, propriedades).
4. Mapear `dados/` para o diretório de importação no `src/compose.yaml` (mudança futura, só com ok do JC) e carregar, etapa 5.
5. Inserir à mão, atualizar, consultar (padrão, agregação, caminho), recomendar, medir desempenho, rodar GDS e avaliar as recomendações, etapas 6 a 12.
6. Escrever o PDF, seção por seção, com aprovação do JC, etapa 14.
7. Perguntas abertas (TASK.md): (b) estrutura contra o BASE.docx, (c) curso, disciplina, turma e professor da capa, (d) prints em imagem ou em texto, (e) `Tag` como nó, (f) filmes sem gênero, (g) script em `.cypher` ou Python.
8. Entregar no Classroom até 07/12/2026 (meta: 06/12).

[SUPERADO 2026-11-16] Lista de 2026-11-15:
1. [FEITO 2026-11-15] Decidir o SGBD (Neo4j).
2. Conferir a estrutura do PDF contra o BASE.docx, com o professor (o BASE tem "Questão 01 a 04"). Aberto.
3. [FEITO 2026-11-15] Subir o banco via docker (Neo4j 5.26.33, GDS 2.13.15 por plugin).
4. Modelar, inserir, atualizar e consultar.
5. Preencher o PDF em LaTeX com descrição, código e saídas (esqueleto pronto em `latex/`).
6. Preencher na capa curso, disciplina, turma e professor (placeholders em `latex/main/config.tex`).
7. Entregar no Classroom até 07/12/2026 (meta: 06/12).

## Próximo passo

[2026-12-04] O JC lê o `Neo4J-Grafos-JC.pdf` inteiro, roda `! git push -u origin main` (o push é negado ao Claude pelo `.claude/settings.json`) e entrega no Classroom até 07/12/2026.

[SUPERADO 2026-12-04]

[2026-12-03, fim] O JC lê o `Neo4J-Grafos-JC.pdf`, ajusta o texto (decisão e autoria são dele) e entrega até 07/12/2026. Se quiser refazer com outro conjunto, seguir `PASSO-A-PASSO.md`.

[SUPERADO 2026-12-03, fim]

[2026-12-03, 3a rodada] Aguardando o "pode executar" do plano no modelo do Marco (execução em `exemplo/`, com PASSO-A-PASSO.md) e o ok para o texto entrar direto no PDF como rascunho.

[SUPERADO 2026-12-03, 3a rodada]

[2026-12-03, 2a rodada] Aguardando o JC dar o "pode executar" no plano novo (relatório solto no estilo do Marco, dados `recommendations` com atores e diretores, sem referências, sem cronograma) e dizer se o rascunho do texto pode entrar direto no PDF para ele aprovar lendo. Modelo novo em `modelo/main.pdf`.

[SUPERADO 2026-12-03, 2a rodada]

[2026-12-03] O JC decide o conjunto de dados, aprova o modelo e o plano, passa turma e professor, e aprova ou ajusta o rascunho da introdução (mostrado no chat). Depois: carga e consultas em 04/12.

[SUPERADO 2026-12-03]

17/11: o JC só precisa passar os dados da capa (curso, disciplina, turma, professor), que o Claude grava em `latex/main/config.tex`, e enviar a pergunta (b) (estrutura do PDF) ao professor, com a mensagem que o Claude deixa pronta. (d) e (g) já estão decididas. O Claude também deixa o rascunho de 2.1 a 2.4 no chat. Em 18/11, modelagem com (e) e (f).

[SUPERADO 2026-11-16, versão antes de (d) e (g)] 17/11: o JC envia ao professor a mensagem sobre (b) estrutura do PDF (o Claude deixa pronta), decide (d) prints em imagem ou texto e (g) formato do script (o Claude traz a proposta) e passa os dados da capa (curso, disciplina, turma, professor), que o Claude grava em `latex/main/config.tex`. O Claude também deixa o rascunho de 2.1 a 2.4 no chat. Em 18/11, modelagem com (e) e (f).

[SUPERADO 2026-11-16, versão após o orçamento de tempo] JC lê e aprova o plano (16/11). Em 17/11 o Claude entrega a mensagem ao professor sobre (b) e (c), as propostas para (d) e (g) e o rascunho de 2.1 a 2.4. Em 18/11, a proposta de modelo para o JC aprovar, com (e) e (f). Antes da carga (19/11), o Claude mostra o diff do `src/compose.yaml` e espera o ok do JC. Nenhum dia pede mais de 1 h do JC.

[SUPERADO 2026-11-16, versão da manhã] Etapa 3 do ROADMAP (pesquisa das partes 1 e 2, 16 a 19/11) e, no dia 18/11, etapa 4: fechar com o JC nós, relações e propriedades do modelo (`Usuario`, `Filme`, `Genero`, `AVALIOU`, `TEM_GENERO`), as perguntas (e) e (f) do TASK.md e o diagrama. Antes de carregar (etapa 5), pedir o ok do JC para mudar o `src/compose.yaml`. Perguntar ao professor, quando der, pela estrutura do PDF (b) e pela capa (c). Linha de corte: se o núcleo (etapas 3 a 12) não estiver pronto no fim de 30/11, os extras caem.

[SUPERADO 2026-11-16] Retomar pela etapa 3 do ROADMAP com o JC: fechar nós, relações e propriedades do domínio (rede de artigos). Antes, abrir `http://localhost:7474` uma vez para conferir o Browser (só foi testado por `cypher-shell`). Pendências curtas: etapa 0 (perguntar ao professor sobre 1 PDF com o script dentro e a estrutura esperada) e, se o JC quiser, atualizar o guia para bater com o compose (versão 5.26.33, nomes do container e da senha). Texto anterior deste passo, ainda válido: Etapa 0 do ROADMAP: confirmar com o professor se pode entregar 1 PDF com o script dentro e qual a estrutura esperada. Em paralelo, etapa 1: ler o guia em `docs/guia-neo4j/` e as Lectures 1 e 2. Depois, etapa 3: modelar o domínio (o banco já está de pé e vazio). Divergências do guia (versão 2026.10.2, variável do GDS) estão em `NOTES.md`, Armadilhas.
