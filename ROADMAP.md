# ROADMAP

Prazo do Classroom: 07/12/2026 (segunda). Meta interna: PDF fechado em 05/12 (sábado), entrega em 06/12 (domingo), 07/12 de folga. Hoje é 16/11/2026, faltam 21 dias.

## A restrição de tempo (dita pelo JC em 16/11/2026)

- O JC gasta **no máximo 1 h por dia e no máximo 15 h no total** com o trabalho, **sem contar o tempo de estudo**. O teto vale só para o tempo dele.
- O Claude executa: escreve o script, carrega o MovieLens, roda consultas e GDS, captura prints, compila o LaTeX e redige rascunhos do texto.
- O JC decide a modelagem, escolhe e aprova as consultas e aprova o texto do PDF (a regra dele: texto autoral só entra com a versão final mostrada no chat e um sim claro).
- O estudo (ler o guia, o manual, as aulas e os rascunhos, até conseguir explicar cada parte ao professor) fica fora do teto, mas aparece numa coluna própria para o custo total ser visível.
- Modo `\dev` desligado neste projeto, então o Claude pode executar.

**1 h por dia é só de trabalho, estudo à parte (JC, 2026-11-16).** O JC aprovou este plano em 16/11/2026, com a linha de corte de 30/11 e os extras E1 a E6 mantidos (a proposta de cortar E4 a E6 foi recusada por ora).

**Todas as horas deste arquivo são estimativa minha, sem medição.** O plano anterior (de 16/11 de manhã) contava cerca de 50 h de trabalho do JC e foi superado por esta restrição. A rede de artigos (plano de 15/11) também segue superada, ver `.context/DECISIONS.md`.

## Resumo do cronograma

| Etapa | O quê | Data | Horas do JC (teto 15 h) | Estudo do JC (fora do teto) | Quem executa |
|---|---|---|---|---|---|
| 0 | Confirmar a entrega com o professor e aprovar este plano | 16/11 | 0,75 (feita em parte) | 0 | JC |
| 1 | Baixar e inspecionar o MovieLens | 16/11 | 0 | 0 | Claude (feita) |
| 2 | Subir o Neo4j no docker | 15/11 | 0 | 0 | Claude (feita) |
| 3 | Partes 1 e 2: rascunho com fontes, leitura e aprovação | 16 a 23/11 | 1,5 | 5 | Claude redige, JC lê e aprova |
| P | Pergunta ao professor (b) estrutura, e dados da capa (c) do JC ao Claude | 17/11 | 0,25 | 0 | Claude escreve a mensagem, JC envia |
| 4 | Modelar o grafo e aprovar o diagrama | 18/11 | 0,5 | 0,5 | Claude propõe, JC decide |
| 5 | Compose, carga em massa, constraints e índices | 17 a 20/11 | 0,75 | 1 | Claude executa, JC dá ok e revisa |
| 6 | Inserir à mão, atualizar e remover | 21/11 | 0,25 | 0,5 | Claude executa, JC revisa |
| 7 | Consultas de padrão e agregação | 23/11 | 0,5 | 1 | Claude executa, JC escolhe e aprova |
| 8 | Consultas de caminho | 24/11 | 0,5 | 1 | Claude executa, JC revisa |
| 9 | Recomendação por Cypher | 25 e 26/11 | 0,75 | 1,5 | Claude executa, JC revisa |
| 10 | Desempenho: EXPLAIN e PROFILE | 26/11 | 0,25 | 1 | Claude executa, JC revisa |
| 11 | Algoritmos GDS (Node Similarity e PageRank) | 27/11 | 0,5 | 1,5 | Claude executa, JC revisa |
| 12 | Avaliação das recomendações | 29/11 | 0,5 | 1 | Claude executa, JC revisa |
| | **Linha de corte, fim do dia 30/11** | | | | |
| E1 a E3 | Extras: texto completo, Louvain, transações | 01/12 | 0,75 | 1,5 | Claude executa, JC revisa |
| E4 a E6 | Extras: APOC, FastRP e kNN, índice vetorial | 02/12 | 0,75 | 1,5 | Claude executa, JC revisa |
| 13 | Consolidar o script e capturar os prints | 03/12 | 0,5 | 0,5 | Claude executa, JC confere |
| 14 | Texto do PDF: aprovar seção por seção | 22/11 a 04/12 | 3 | 3 | Claude redige, JC aprova |
| 15 | Revisão final e compilação | 05/12 | 0,5 | 0,5 | Claude compila, JC lê |
| 16 | Entrega | 06/12 | 0,25 | 0 | JC |
| | Folga | 07/12 | 0 | 0 | |
| opc. | Conversa com o colega da IC | a qualquer dia | 0 (não entra na conta) | 0 | JC |
| | **Total do núcleo (etapas 0 a 16, mais P)** | | **11,25** | **18** | |
| | **Total com os extras E1 a E6** | | **12,75** | **21** | |
| | Teto e reserva | | teto 15, reserva 2,25 | | |

Contas: núcleo do JC = 0,75 + 1,5 + 0,25 + 0,5 + 0,75 + 0,25 + 0,5 + 0,5 + 0,75 + 0,25 + 0,5 + 0,5 + 0,5 + 3 + 0,5 + 0,25 = 11,25 h. Extras = 6 x 0,25 = 1,5 h. Total do JC = 12,75 h, abaixo do alvo de 13 h, com 2,25 h de reserva. Estudo do núcleo = 5 + 0,5 + 1 + 0,5 + 1 + 1 + 1,5 + 1 + 1,5 + 1 + 0,5 + 3 + 0,5 = 18 h, mais 3 h dos extras. Custo total do JC (trabalho mais estudo) = 12,75 + 21 = 33,75 h.

## O que cabe no teto e o que não cabe

**Cabe, em horas do JC:** o escopo inteiro, núcleo mais os 6 extras, em 12,75 h de 15 h. Nenhuma etapa estoura, porque o JC só revisa e decide (20 a 40 min por etapa) e o Claude executa. Nada foi cortado.

**Cabe com pouca margem (julgamento meu):**
- Os dias 23/11, 24/11, 27/11, 03/12 e 04/12 estão em 1 h, o teto diário. Se qualquer coisa atrasar nesses dias, ela passa para um dia livre (22/11, 28/11, 07/12) ou para um dia com folga de 0,25 a 0,5 h.
- A reserva de 2,25 h cobre cerca de 4 reescritas de seção (0,5 h cada) ou 1 rodada de retrabalho de uma etapa de execução. Se o JC reescrever do zero em vez de ajustar o rascunho, a reserva acaba em 4 seções.
- Se o Claude não conseguir capturar a tela do Neo4j Browser (4 prints em imagem: P06, P14, P16 e P17), o JC faz as capturas, cerca de 0,25 h, tirados da reserva.

**Não cabe sem trocar por outra coisa:** o estudo. São 21 h fora do teto (cerca de 1 h por dia nos 21 dias). O estudo é o que permite ao JC explicar o trabalho ao professor, então não proponho cortá-lo, só mostro o custo. **Proposta minha, a decidir pelo JC:** se o custo total pesar, cortar E4 a E6 (APOC, FastRP e kNN, índice vetorial). Tira 0,75 h do teto e 1,5 h de estudo, e o PDF continua cobrindo o enunciado e as 3 partes com o núcleo mais E1 a E3.

## Linha de corte, em horas do JC

Previsto até o fim de 30/11: **8,5 h do JC** (etapas 0 a 12, mais P, mais a aprovação dos textos das seções 3 e 4.1 a 4.8). Faltam depois disso 2,75 h do núcleo.

**Se no fim de 30/11 o JC já gastou mais de 9,5 h, ou se alguma etapa de 3 a 12 ainda não foi aprovada por ele, os extras caem e 01 e 02/12 viram dias de recuperação do núcleo.** Se está em 9,5 h ou menos e o núcleo está aprovado, os extras entram em 01 e 02/12 por prioridade.

Por que 9,5 h: com 9,5 h gastas, mais 2,75 h do núcleo, mais 1,5 h dos extras, o total chega a 13,75 h, acima do alvo de 13 h e com só 1,25 h de reserva. Por que 30/11: a rodada final do script e os prints são em 03/12 (etapa 13), então todo extra precisa estar pronto e revisado até 02/12. O Claude entrega ao JC, em 30/11, um relatório de 3 linhas: horas do JC gastas, etapas aprovadas e o que falta.

## Calendário dia a dia

Horas do JC nunca passam de 1 por dia. "JC" é o que ele faz no dia (decisões e oks marcados com **DECIDE**). "Claude deixa pronto" é o que precisa existir antes, para o JC só aprovar ou trocar. O estudo é a leitura do que o Claude deixou pronto, mais o guia e o manual, e não entra no teto.

| Data | Dia | JC (h) | Estudo (h) | Tarefa do JC | O Claude deixa pronto |
|---|---|---|---|---|---|
| 16/11 | seg | 0,75 | 0,5 | Conversa com o professor (feita, 0,5). Ler e aprovar este plano (0,25). **DECIDE:** o plano. **Plano aprovado pelo JC** | Dados baixados e medidos, TASK, ROADMAP e esqueleto LaTeX refeitos |
| 17/11 | ter | 0,5 | 1 | Enviar a mensagem ao professor sobre (b) estrutura e passar ao Claude os dados da capa (c) (0,25). (d) e (g) decididos em 16/11; os 0,25 h restantes ficam para ler a mensagem e o rascunho de 2.1 a 2.4 | Mensagem pronta para enviar. Rascunho de 2.1 a 2.4 no chat, com fontes |
| 18/11 | qua | 0,5 | 1,5 | **DECIDE:** modelagem, aprovar diagrama e propriedades, e (e) `Tag` como nó e (f) filmes sem gênero | Proposta do modelo: diagrama, propriedades por rótulo, contagens esperadas, e recomendação para (e) e (f) |
| 19/11 | qui | 0,75 | 1 | **DECIDE:** ok para mudar `src/compose.yaml` antes da carga (0,25). Aprovar o rascunho de 2.1 a 2.4 (0,5) | Diff curto do compose, script de carga e de constraints prontos, rascunho de 2.1 a 2.4 ajustado |
| 20/11 | sex | 0,25 | 1 | Revisar contagens e tempo de carga (610, 9742, 19, 100836, 22050) | Banco carregado após o ok, tempo por arquivo, `SHOW CONSTRAINTS` e `SHOW INDEXES`, prints P02 a P06 |
| 21/11 | sáb | 0,75 | 1 | Aprovar o rascunho de 2.5 a 2.7 (0,5). Revisar inserir, atualizar e remover (0,25) | Rascunho de 2.5 a 2.7. Inserir, atualizar e remover rodados, prints P07 e P08 |
| 22/11 | dom | 0 | 1 | Livre (dia de folga do JC) | 7 consultas de padrão e agregação rodadas (P09 a P11). Rascunho da seção 3 |
| 23/11 | seg | 1 | 1 | **DECIDE:** escolher as consultas que entram (0,5). Aprovar a Fundamentação inteira, seção 2 (0,5) | Consultas de caminho rodadas (P12 a P14) |
| 24/11 | ter | 1 | 1 | Revisar os caminhos e o grafo do Browser (0,5). Aprovar o texto da seção 3 (0,5) | Recomendação por Cypher rodada (P15 e P16) |
| 25/11 | qua | 0,5 | 1,5 | Revisar a recomendação: a lista e o subgrafo | `PROFILE` com e sem índice (P17 a P19). Ajustes da recomendação |
| 26/11 | qui | 0,5 | 1 | Aprovar a consulta final de recomendação (0,25). Revisar o desempenho (0,25) | GDS rodado: projeção, Node Similarity, PageRank (P20 a P22). Rascunho de 4.1 a 4.5 |
| 27/11 | sex | 1 | 1,5 | Revisar o GDS (0,5). Aprovar o texto de 4.1 a 4.5 (0,5) | Avaliação das recomendações rodada (P23). Rascunho de 4.6 a 4.8 |
| 28/11 | sáb | 0 | 1 | Livre (dia de folga do JC) | Rascunho de 4.9, 5 e 6. Extras E1 a E3 adiantados, se o núcleo estiver em dia |
| 29/11 | dom | 0,5 | 1 | Revisar o método e os números da avaliação das recomendações | Tabela de acerto em 10, da recomendação e da linha de base |
| 30/11 | seg | 0,5 | 0,5 | Aprovar o texto de 4.6 a 4.8 (0,5). **DECIDE:** linha de corte (ler o relatório e dar ok, cerca de 2 min, dentro do arredondamento) e, se os extras entram, ok para o plugin APOC no compose | Relatório de 3 linhas: horas gastas, etapas aprovadas, o que falta |
| 01/12 | ter | 0,75 | 1,5 | Revisar E1 texto completo, E2 Louvain e E3 transações (0,25 cada) | E1 a E3 rodados, prints P24 a P26 (só se passou na linha de corte) |
| 02/12 | qua | 0,75 | 1,5 | Revisar E4 APOC, E5 FastRP e kNN, E6 índice vetorial (0,25 cada) | E4 a E6 rodados, prints P27 a P29 (só se passou na linha de corte) |
| 03/12 | qui | 1 | 1 | Conferir que o script rodou do zero e que os prints vêm dessa rodada (0,5). Aprovar o texto de 4.9 (0,5) | Script consolidado rodado do zero, todos os prints regenerados |
| 04/12 | sex | 1 | 1 | Aprovar a Introdução (0,25) e as seções 5 e 6 (0,75) | Rascunhos finais. PDF compilado com `\orientafalse` para a leitura |
| 05/12 | sáb | 0,5 | 0,5 | Ler o PDF final inteiro e aprovar. PDF fechado | PDF compilado, checklist do TASK conferido |
| 06/12 | dom | 0,25 | 0 | Enviar no Classroom e abrir o arquivo enviado | Arquivo final pronto |
| 07/12 | seg | 0 | 0 | Livre (folga, só se algo falhar na entrega) | |

Soma da coluna do JC: 0,75 + 0,5 + 0,5 + 0,75 + 0,25 + 0,75 + 0 + 1 + 1 + 0,5 + 0,5 + 1 + 0 + 0,5 + 0,5 + 0,75 + 0,75 + 1 + 1 + 0,5 + 0,25 + 0 = 12,75 h. Soma do estudo: 0,5 + 1 + 1,5 + 1 + 1 + 1 + 1 + 1 + 1 + 1,5 + 1 + 1,5 + 1 + 1 + 0,5 + 1,5 + 1,5 + 1 + 1 + 0,5 + 0 + 0 = 21 h.

Pontos que dependem de decisão do JC, em ordem: 16/11 aprovar o plano; 17/11 enviar (b) ao professor e passar os dados da capa (c) (d e g já decididos em 16/11); 18/11 modelagem, (e) e (f); 19/11 ok do compose e aprovação de 2.1 a 2.4; 21/11 aprovar 2.5 a 2.7; 23/11 escolher as consultas e aprovar a seção 2; 24/11 aprovar a seção 3; 27/11 aprovar 4.1 a 4.5; 30/11 aprovar 4.6 a 4.8, linha de corte e ok do APOC; 03/12 aprovar 4.9; 04/12 aprovar Introdução, 5 e 6; 05/12 aprovar o PDF. Em cada um o Claude chega com a proposta pronta e o JC só aprova ou troca.

## Linha de corte e extras por prioridade

Ordem de entrada em 01 e 02/12 (depende da linha de corte acima). Cada extra custa 0,25 h do JC e 0,5 h de estudo.

| # | Extra | Por que nesta posição |
|---|---|---|
| E1 | Índice de texto completo e índice TEXT (busca de filme por palavra do título) | Barato, usa dados já carregados, mostra recurso próprio do produto |
| E2 | Louvain ou Leiden (comunidades de usuários ou de filmes) | Reaproveita a projeção do núcleo |
| E3 | Transações explícitas (`BEGIN`, `COMMIT`, `ROLLBACK`) com um exemplo de rollback | Sem plugin, mostra ACID da parte 1 |
| E4 | APOC (por exemplo `apoc.periodic.iterate`) | Exige mudar o compose (`NEO4J_PLUGINS` com `apoc`) e recriar o container, com um segundo ok do JC |
| E5 | FastRP e kNN (recomendação por embeddings) | Reaproveita a projeção, mas depende de ajuste de parâmetros |
| E6 | Índice vetorial sobre os embeddings do E5 | Depende do E5. Conferir se o `CREATE VECTOR INDEX` existe na Community 5.26 (não testado) |

O que não terminar até o fim de 02/12 cai.

## Núcleo obrigatório

| Item | Por que é núcleo |
|---|---|
| Partes 1 e 2 (como funciona, para que serve) | É metade da estrutura pedida pelo JC |
| Modelo, constraints e índices RANGE | Exigência do enunciado ("modelo de dados") e os índices são pré-requisito da etapa 10 |
| Carga com `LOAD CSV` e `CALL IN TRANSACTIONS` | É a "inserção" do enunciado, em escala real (100836 avaliações), e o tempo de carga vira número |
| Atualizar e remover | Exigência do enunciado ("atualizando") |
| Consultas de padrão, agregação e caminho | Exigência do enunciado (recursos próprios do modelo) |
| Recomendação por Cypher | É o problema clássico da parte 3 |
| `EXPLAIN` e `PROFILE` | Dá número para "explorar o máximo" e custa pouco, porque índice e dados já existem |
| GDS com Node Similarity e PageRank | Algoritmo específico do modelo. Node Similarity é a versão GDS da recomendação |
| Avaliação das recomendações | Sem ela a recomendação não tem número de acerto, só exemplos |

## Etapas

Em cada etapa: "JC" é a hora dele (teto), "estudo" é a leitura fora do teto. O Claude executa e deixa o resultado pronto para o JC revisar. Todo critério de feito de etapa de carga ou consulta exige **código salvo em `src/` e print da saída guardado em `latex/figuras/prints/` com nome numerado**.

### 0. Confirmar a entrega com o professor e aprovar este plano (16/11, JC 0,75 h, estudo 0 h, executa o JC)
A dúvida (a) do [TASK.md](TASK.md) foi resolvida em 16/11: só 1 PDF, com o script como apêndice. A pergunta (b) segue aberta e vai na etapa P. Os dados da capa, (c), o JC passa direto ao Claude.
- [x] Resposta do professor anotada em `.context/DECISIONS.md` (2026-11-16)
- [x] JC aprova este plano (16/11, aprovado em 2026-11-16)

### 1. Baixar e inspecionar o MovieLens (16/11, JC 0 h, estudo 0 h, executa o Claude)
- [x] `dados/LEIAME.md` com fonte, data, SHA-256, licença e números medidos (100836 avaliações, 9742 filmes, 610 usuários)

### 2. Subir o Neo4j no docker (15/11, JC 0 h, estudo 0 h, executa o Claude)
Neo4j 5.26.33 com GDS 2.13.15, em `src/compose.yaml`.
- [x] `RETURN 1` roda e `gds.version()` devolve uma versão

### 3. Partes 1 e 2: rascunho, leitura e aprovação (16 a 23/11, JC 1,5 h, estudo 5 h, Claude redige e JC lê e aprova)
O Claude redige o rascunho de 2.1 a 2.7 com fontes (manual do Neo4j, guia em `docs/guia-neo4j/`, aulas como apoio) e marca `[conferir]` no que não verificar. O JC lê (isto é estudo, 5 h, incluindo o guia e trechos do manual), ajusta e aprova em 3 sessões: 2.1 a 2.4 em 19/11 (0,5 h), 2.5 a 2.7 em 21/11 (0,5 h) e a seção inteira em 23/11 (0,5 h). O rascunho vive no chat e só entra em `latex/pages/` com o sim do JC.
- [ ] O JC consegue dizer, em 10 linhas e de memória, o que é nó, relação, rótulo e propriedade, o que "adjacência sem índice" quer dizer e 3 casos de uso, e o Claude confere contra o manual
- [ ] Seção 2 aprovada pelo JC, com a lista de fontes (autor, ano, URL) e o que não foi verificado marcado

### P. Perguntas ao professor, (b) e (c) (17/11, JC 0,25 h, estudo 0 h, Claude escreve a mensagem e o JC envia)
(b) a estrutura esperada do PDF (o BASE.docx tem "Questão 01 a 04") é a pergunta ao professor. (c) curso, disciplina, turma e professor da capa não é pergunta ao professor: o JC já sabe e passa direto, e o Claude preenche `latex/main/config.tex`.
- [ ] Mensagem enviada, resposta anotada em `.context/NOTES.md`, ou decidido seguir a estrutura do esqueleto, com a data

### 4. Modelar o grafo e aprovar o diagrama (18/11, JC 0,5 h, estudo 0,5 h, Claude propõe e JC decide)
O Claude chega com a proposta: nós `Usuario`, `Filme`, `Genero`, relações `AVALIOU` (com `nota` e `timestamp`) e `TEM_GENERO`, propriedades de `Filme` (id, título, ano, imdbId, tmdbId), e uma recomendação para (e) `Tag` (proposta: fora do núcleo) e (f) os 34 filmes sem gênero (proposta: sem relação). `Pessoa` não entra, porque o MovieLens não traz diretor nem ator.
- [ ] Diagrama final e lista de propriedades por rótulo, aprovados pelo JC
- [ ] (e) e (f) respondidas
- [ ] Contagens esperadas escritas antes da carga: 610 `Usuario`, 9742 `Filme`, 19 `Genero`, 100836 `AVALIOU`, 22050 `TEM_GENERO`

### 5. Compose, carga em massa, constraints e índices (17 a 20/11, JC 0,75 h, estudo 1 h, Claude executa, JC dá ok e revisa)
(d) e (g) foram decididas em 16/11: prints em texto salvo direto do `cypher-shell` (imagem só para o grafo do Browser e o plano do `EXPLAIN`) e script em `.cypher` por etapa com `rodar.sh`. Em 19/11 o JC dá o ok para mudar `src/compose.yaml`: provavelmente um volume `../dados/movielens/ml-latest-small:/var/lib/neo4j/import:ro` (a imagem também documenta `/import`, conferir qual vale na 5.26.33 ao testar). Recriar o container mantém os volumes nomeados. O Claude cria as constraints de unicidade (`Usuario.id`, `Filme.id`, `Genero.nome`) e um índice RANGE (o que a etapa 10 for medir), carrega os 4 CSV com `LOAD CSV` e `CALL { ... } IN TRANSACTIONS OF 10000 ROWS`, e mede o tempo de cada arquivo. Se der tempo, compara `CREATE` com `MERGE` na carga das avaliações. O JC revisa as contagens e o tempo em 20/11 (0,25 h).
- [ ] `SHOW CONSTRAINTS` e `SHOW INDEXES` listam o que foi criado
- [ ] Contagens por rótulo e por tipo de relação batem com as da etapa 4, e o script roda duas vezes sem duplicar
- [ ] Tempo de carga anotado (em segundos, por arquivo)
- [ ] Código salvo em `src/` e prints P02 a P06 guardados em `latex/figuras/prints/` com nome numerado

### 6. Inserir à mão, atualizar e remover (21/11, JC 0,25 h, estudo 0,5 h, Claude executa, JC revisa)
`MERGE` de um usuário novo com 3 avaliações, `SET`, `REMOVE`, `DELETE` de relação e `DETACH DELETE` de nó. Cada operação com a consulta de antes e depois, e uma limpeza que devolve o grafo ao estado da carga.
- [ ] 4 operações com saída antes e depois, e as contagens da etapa 5 voltam a valer no fim
- [ ] Código salvo em `src/` e prints P07 e P08 guardados em `latex/figuras/prints/` com nome numerado

### 7. Consultas de padrão e agregação (23/11, JC 0,5 h, estudo 1 h, Claude executa, JC escolhe e aprova)
O Claude roda 7 consultas e o JC escolhe as 5 a 7 que entram. Exemplos: filmes mais bem avaliados com pelo menos 50 avaliações (são 450 no conjunto), gêneros com mais avaliações, usuários que mais avaliaram (o máximo é 2698), pares de filmes avaliados juntos.
- [ ] Cada consulta tem uma frase dizendo o que responde e a saída colada
- [ ] Código salvo em `src/` e prints P09 a P11 guardados em `latex/figuras/prints/` com nome numerado

### 8. Consultas de caminho (24/11, JC 0,5 h, estudo 1 h, Claude executa, JC revisa)
Caminho de tamanho variável (usuário, filme, usuário, filme) e menor caminho entre dois filmes com `SHORTEST 1` e `ALL SHORTEST`, com uma nota sobre `shortestPath()`. Print do grafo visual do Browser.
- [ ] Pelo menos 1 consulta de tamanho variável e 1 de `SHORTEST`, com a saída, o comprimento do caminho e o print do grafo
- [ ] Código salvo em `src/` e prints P12 a P14 guardados em `latex/figuras/prints/` com nome numerado

### 9. Recomendação por Cypher (25 e 26/11, JC 0,75 h, estudo 1,5 h, Claude executa, JC revisa)
Filtragem colaborativa: usuários que avaliaram bem (4,0 ou mais) os mesmos filmes, e os filmes deles que o usuário ainda não viu, ordenados por soma de similaridade, com mínimo de avaliações por filme recomendado (metade dos filmes tem 3 avaliações ou menos).
- [ ] Top 10 para 1 usuário, com a saída, e o print do subgrafo (usuário, filmes que viu, vizinhos, recomendado)
- [ ] Código salvo em `src/` e prints P15 e P16 guardados em `latex/figuras/prints/` com nome numerado

### 10. Desempenho: EXPLAIN e PROFILE (26/11, JC 0,25 h, estudo 1 h, Claude executa, JC revisa)
2 consultas das etapas 7 a 9 com `PROFILE` sem e com índice, comparando db hits e tempo, mais 1 plano de `EXPLAIN`. Anotar o que o índice não muda (a navegação por relações não usa índice).
- [ ] Tabela com db hits e tempo, antes e depois do índice, para 2 consultas
- [ ] Código salvo em `src/` e prints P17 a P19 guardados em `latex/figuras/prints/` com nome numerado

### 11. Algoritmos GDS (27/11, JC 0,5 h, estudo 1,5 h, Claude executa, JC revisa)
`gds.graph.project` de `Usuario` e `Filme` com `AVALIOU`, Node Similarity (comparar com a vizinhança da etapa 9) e PageRank, em modo `stream`, com `gds.util.asNode` para mostrar o título. Projeção removida no fim.
- [ ] 2 algoritmos com saída e 1 ou 2 frases interpretando cada resultado
- [ ] Projeção removida no fim (`gds.graph.drop`) e o script roda duas vezes
- [ ] Código salvo em `src/` e prints P20 a P22 guardados em `latex/figuras/prints/` com nome numerado

### 12. Avaliação das recomendações (29/11, JC 0,5 h, estudo 1 h, Claude executa, JC revisa)
Proposta minha: para cada usuário, separar a avaliação mais recente com nota de 4,0 ou mais (o conjunto garante 20 avaliações ou mais por usuário), recomendar 10 filmes com o resto e contar quantos usuários têm o filme de teste na lista (acerto em 10). Comparar com uma linha de base: os 10 filmes mais avaliados que o usuário não viu. A avaliação muda o grafo (propriedade `teste`), então a limpeza no fim é parte da etapa. O JC precisa entender a métrica para explicá-la.
- [ ] Taxa de acerto em 10 da recomendação e da linha de base, em número, para os 610 usuários (ou para uma amostra declarada)
- [ ] Código salvo em `src/` e print P23 guardado em `latex/figuras/prints/` com nome numerado

**Linha de corte aqui, fim de 30/11, em horas do JC (ver a seção "Linha de corte").**

### E1 a E6. Extras (01 e 02/12, JC 1,5 h, estudo 3 h, Claude executa, JC revisa)
Ver a tabela de prioridade. Cada extra segue o formato objetivo, código, print, interpretação, e só conta como feito com o código em `src/` e o print em `latex/figuras/prints/` (P24 em diante: P24 texto completo, P25 Louvain, P26 transação com rollback, P27 APOC, P28 FastRP e kNN, P29 índice vetorial).
- [ ] Cada extra feito tem código, print e 1 frase de interpretação, ou foi descartado com a data

### 13. Consolidar o script e capturar os prints (03/12, JC 0,5 h, estudo 0,5 h, Claude executa, JC confere)
O Claude junta tudo em `src/` na ordem do PDF e roda do zero num banco vazio (`docker compose down -v`, subir, rodar). O script em `src/` tem que gerar as saídas que viram print. **Cada print mostra uma saída real, nunca editada, e os prints finais vêm desta rodada**, não das etapas anteriores. Saída de texto do `cypher-shell` é salva por redirecionamento em `latex/figuras/prints/*.txt` pelo próprio script (incluída no PDF com `\saidatexto`). Os prints de imagem (grafo do Browser, plano de `EXPLAIN`) são capturados nesta rodada.

Prints necessários, com nome sugerido (`T` é texto, `I` é imagem):

| Print | Nome sugerido | Tipo | Seção |
|---|---|---|---|
| P01 | `P01-ambiente-versoes` | T | 4.1 |
| P02 | `P02-constraints` | T | 3.4 |
| P03 | `P03-indices` | T | 3.4 |
| P04 | `P04-carga-tempo` | T | 4.2 |
| P05 | `P05-carga-contagens` | T | 4.2 |
| P06 | `P06-carga-grafo-amostra` | I | 4.2 |
| P07 | `P07-atualizar-antes-depois` | T | 4.3 |
| P08 | `P08-remover-antes-depois` | T | 4.3 |
| P09 | `P09-top-filmes` | T | 4.4 |
| P10 | `P10-generos` | T | 4.4 |
| P11 | `P11-filmes-em-comum` | T | 4.4 |
| P12 | `P12-caminho-variavel` | T | 4.5 |
| P13 | `P13-shortest` | T | 4.5 |
| P14 | `P14-shortest-grafo` | I | 4.5 |
| P15 | `P15-recomendacao-cypher` | T | 4.6 |
| P16 | `P16-recomendacao-grafo` | I | 4.6 |
| P17 | `P17-explain-plano` | I | 4.8 |
| P18 | `P18-profile-sem-indice` | T | 4.8 |
| P19 | `P19-profile-com-indice` | T | 4.8 |
| P20 | `P20-gds-projecao` | T | 4.7 |
| P21 | `P21-gds-node-similarity` | T | 4.7 |
| P22 | `P22-gds-pagerank` | T | 4.7 |
| P23 | `P23-avaliacao-recomendacoes` | T | 5.1 |

- [ ] Rodou do zero num banco vazio, sem passo manual (fora o compose com o diretório de importação), e as saídas coincidem com os prints
- [ ] Os 23 prints do núcleo (e os dos extras feitos) estão em `latex/figuras/prints/` com o nome da tabela
- [ ] Nenhum print foi editado à mão (conferir: o `.txt` é o redirecionamento direto)

### 14. Texto do PDF: aprovar seção por seção (22/11 a 04/12, JC 3 h, estudo 3 h, Claude redige, JC aprova)
O Claude redige cada seção e mostra a versão final no chat. O JC lê (estudo), ajusta e diz sim, e só então o Claude grava em `latex/pages/`. A seção 2 é paga na etapa 3. Aprovações (JC): seção 3 em 24/11 (0,5 h), 4.1 a 4.5 em 27/11 (0,5 h), 4.6 a 4.8 em 30/11 (0,5 h), 4.9 em 03/12 (0,5 h), Introdução em 04/12 (0,25 h), seções 5 e 6 em 04/12 (0,75 h). Total 3 h.
- [ ] Todas as seções com texto aprovado pelo JC e nenhuma caixa "Orientação" com conteúdo pendente
- [ ] A Introdução apresenta as 3 partes como organização do documento

### 15. Revisão final e compilação (05/12, JC 0,5 h, estudo 0,5 h, Claude compila, JC lê)
O Claude esconde as orientações (`\orientafalse`), roda `make` em `latex/`, confere Overfull e Underfull, referências (inclui Harper e Konstan, 2015), numeração, legendas dos prints e a capa. O JC lê o PDF inteiro como o professor leria, e aprova. PDF fechado neste dia.
- [ ] `make` sem erro, PDF de `latex/main.pdf` revisado e checklist de entrega do [TASK.md](TASK.md) completo

### 16. Entrega (06/12, JC 0,25 h, estudo 0 h, executa o JC)
- [ ] Entregue no Classroom e conferido. O dia 07/12 fica só de folga

### Opcional. Conversar com o colega da IC
O colega trabalha com mineração em grafos. Pode dar ideias de consultas (por exemplo um padrão difícil de escrever em SQL). Não entra na conta do teto e não está no caminho crítico.
- [ ] Ideias anotadas em `.context/NOTES.md`, ou descartado
