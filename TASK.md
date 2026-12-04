# TASK, o que é este trabalho

Prazo: 07/12/2026 (Classroom). Hoje é 16/11/2026, faltam 21 dias. Plano de datas no [ROADMAP.md](ROADMAP.md). Texto do professor em [docs/trabalho.md](docs/trabalho.md). Números do conjunto de dados em [dados/LEIAME.md](dados/LEIAME.md).

## O enunciado em palavras simples

O professor pede quatro coisas:

1. Escolher um banco não relacional (documentos, grafo, vetorial etc.).
2. Inventar um exemplo e modelar os dados dele nesse banco.
3. Inserir e atualizar dados.
4. Rodar consultas que usem o que o banco tem de próprio, e não só o que qualquer banco faz.

Tudo vai num único arquivo, com texto curto explicando cada parte.

## O que mudou em 16/11/2026 (conversa do JC com o professor)

- **Entrega só em PDF.** O script vira apêndice do PDF e não há arquivo separado. Isso resolveu a pergunta (a) do plano anterior ("pode entregar só 1 PDF com o script dentro?").
- **O trabalho é um estudo feito com o banco, usando um problema recorrente em bancos de dados.** O JC escolheu sugestão (recomendação) de filmes.
- **Objetivo dito pelo JC: explorar o máximo do banco.** Por isso o escopo cresce além de modelo, inserção, atualização e consulta: entram carga em massa, índices, medição de desempenho, recomendação por Cypher e por GDS e extras.
- **Dados: MovieLens pequeno** (`ml-latest-small`, GroupLens), escolha do JC. Medidas e licença em [dados/LEIAME.md](dados/LEIAME.md).
- **Estrutura do PDF em 3 partes, nesta ordem (ideia do JC):** (1) como o banco funciona, (2) para que ele geralmente é usado, (3) uma implementação com um problema clássico, a recomendação de filmes.
- **Formato de cada passo (ideia do JC):** mostrar o código, depois as consultas e os resultados, com prints e explicação. A implementação cobre criar, inserir e consultar.
- **Orçamento de tempo (16/11):** o JC gasta no máximo 1 h por dia e 15 h no total, sem contar estudo, e o Claude executa. Ver "Orçamento de tempo" abaixo e o calendário dia a dia no ROADMAP.
- **Domínio anterior superado:** a rede de artigos científicos (nós `Artigo`, `Autor`, `Tema`) era o plano de 15/11 e saiu. O motivo está em `.context/DECISIONS.md`. O guia em `docs/guia-neo4j/` ainda usa a rede de artigos como exemplo didático e não foi alterado.

## Orçamento de tempo

Restrição dita pelo JC em 16/11/2026, só sobre o tempo dele: **no máximo 1 h por dia e no máximo 15 h no total, sem contar o tempo de estudo.** O plano em [ROADMAP.md](ROADMAP.md) usa 12,75 h do JC (núcleo 11,25 h, extras 1,5 h), com 2,25 h de reserva, e 21 h de estudo fora do teto. Todas as horas são estimativa minha.

Divisão de trabalho:

| Quem | O que faz |
|---|---|
| Claude | Escreve o script, carrega o MovieLens, roda as consultas e o GDS, captura os prints, compila o LaTeX e redige rascunhos do texto. Chega a cada decisão com a proposta pronta |
| JC | Decide a modelagem, escolhe e aprova as consultas, dá os oks (mudança do `src/compose.yaml`, extras), revisa cada etapa e aprova o texto do PDF |
| JC, fora do teto | Estuda: lê o guia, o manual, as aulas e os rascunhos, até conseguir explicar cada parte |

**1 h por dia é só de trabalho, estudo à parte (JC, 2026-11-16).** O JC aprovou este plano em 2026-11-16, com a linha de corte de 30/11 e os extras E1 a E6 mantidos.

**Aviso:** o JC precisa conseguir explicar cada parte ao professor. A revisão de cada etapa não pode ser pulada mesmo com o Claude executando. Se o JC não consegue explicar uma consulta ou um resultado, a etapa não está pronta, e o tempo para entender conta como estudo, não como hora do teto.

Texto do PDF, inclusive as partes 1 e 2: o Claude redige o rascunho com fontes, o JC lê (estudo), ajusta e aprova (hora do teto). O rascunho fica no chat e só entra em `latex/pages/` depois de um sim claro.

## As 3 partes do PDF

| Parte | O que é | Onde no PDF |
|---|---|---|
| 1. Como o banco funciona | Grafo de propriedades, armazenamento nativo, adjacência sem índice, transações, planejador, índices, Cypher, GDS | Seção 2 (2.1 a 2.4 e 2.7) |
| 2. Para que ele serve | Casos de uso típicos, quando usar e quando não usar o grafo | Seção 2 (2.5 e 2.6) |
| 3. Implementação | Recomendação de filmes com o MovieLens, do modelo à avaliação | Seções 3, 4 e 5 |

A Introdução (seção 1) apresenta essas 3 partes como a organização do documento. O objetivo do trabalho, nas palavras pedidas: estudo do Neo4j, com uma implementação de um problema clássico (recomendação de filmes).

**Todo o texto das partes 1 e 2 (e do resto do PDF) é autoral do JC e só entra com aprovação explícita dele.** O Claude propõe a versão final no chat e espera um sim claro. As caixas `\orienta{}` do LaTeX são instrução, não texto final.

## Como ler "pesquisa" e "implementação"

- **Pesquisa (partes 1 e 2):** explicar o Neo4j e os recursos usados, e para que serve um grafo. Fontes: o manual do Neo4j (operações, Cypher, GDS), o guia em [docs/guia-neo4j/](docs/guia-neo4j/) e as aulas `Lecture1` a `Lecture4` em `docs/grafos-artigos/` como apoio (são de outro professor e têm erros apontados em `.context/NOTES.md`, não copiar código delas sem testar). Estimativa: 5 a 7 páginas no PDF.
- **Implementação (parte 3):** um script que carrega o MovieLens no Neo4j e executa tudo, com as saídas reais. Código completo no apêndice, cada trecho na seção certa com o resultado em print.

Não existe aplicação, interface ou API. O "sistema" é o banco com os dados do MovieLens e as consultas.

## Formato de cada passo e de cada consulta no PDF

Padrão fixo, nesta ordem, em toda subseção da seção 4 e na 3.4:

1. **Objetivo.** 1 ou 2 frases.
2. **Código.** Listagem de texto (não imagem), para o professor poder copiar. Vem de `src/`.
3. **Resultado.** Print da saída real do `cypher-shell` ou do Neo4j Browser. Quando o resultado for caminho ou subgrafo, print do grafo visual do Browser. Nunca editado.
4. **Interpretação.** 1 ou 2 frases dizendo o que o resultado significa.

Os prints ficam em `latex/figuras/prints/` com nome numerado (`P01-...`). A macro `\printresultado{arquivo}{legenda}` inclui imagem e `\saidatexto{arquivo}{legenda}` inclui saída em texto salva do `cypher-shell` (ver `latex/style/prints.sty`). O código do script em `src/` tem que gerar as saídas que viram print.

## O script em `src/`

Estrutura decidida em 16/11 (pergunta (g)), com os nomes como proposta minha:

- Um arquivo `.cypher` por etapa do ROADMAP, numerado pela etapa: `src/05-carga.cypher` (constraints, índices e `LOAD CSV`), `06-atualizar.cypher`, `07-consultas.cypher`, `08-caminhos.cypher`, `09-recomendacao.cypher`, `10-desempenho.cypher`, `11-gds.cypher`, `12-avaliacao.cypher`, e `13-extras.cypher` se os extras entrarem.
- `src/rodar.sh` roda os arquivos em ordem pelo `cypher-shell` e salva cada saída de tabela, sem edição, em `latex/figuras/prints/PNN-nome.txt`. A rodada do zero da etapa 13 é `rodar.sh` sobre um banco vazio.
- Imagem só para o grafo visual do Browser e para o plano do `EXPLAIN` (decisão (d)), capturada à parte.
- Python com o driver `neo4j` só se a avaliação das recomendações (etapa 12) exigir um laço por usuário que o Cypher não resolva bem. É hipótese do IAM, não verificada.

## O que entregar

Um arquivo único: o PDF gerado de `latex/`, com texto, listagens de código, prints dos resultados e o script completo no Apêndice A. O script também fica em `src/`, mas só o PDF sobe.

Checklist de entrega:

- [ ] O JC gastou no máximo 1 h em cada dia e 15 h no total, sem contar estudo (horas anotadas no relatório de 30/11 e no fim)
- [ ] O JC revisou cada etapa e consegue explicá-la ao professor (consulta, resultado e por que o modelo é assim)
- [ ] Capa com nome, título, curso, disciplina, professor e data
- [ ] Introdução com o objetivo e a organização em 3 partes
- [ ] Parte 1: modelo de grafo de propriedades, como o Neo4j funciona, Cypher, GDS
- [ ] Parte 2: casos de uso típicos e quando usar ou não o grafo
- [ ] O problema, os dados (fonte, tamanho, licença, citação de Harper e Konstan, 2015) e o diagrama do modelo (Usuario, Filme, Genero)
- [ ] Constraints e índices, cada um com código, print e interpretação
- [ ] Carga dos dados com tempo medido, código, print e interpretação
- [ ] Atualização e remoção, cada uma com código, print do antes e do depois e interpretação
- [ ] Consultas de padrão e agregação, cada uma com código, print e interpretação
- [ ] Consultas de caminho (tamanho variável e `SHORTEST`), com código, print (inclusive o grafo visual) e interpretação
- [ ] Recomendação por Cypher (filtragem colaborativa), com código, print e interpretação
- [ ] Algoritmos GDS, cada um com código, print e interpretação
- [ ] `EXPLAIN` e `PROFILE` com e sem índice, com números (db hits, tempo)
- [ ] Avaliação das recomendações com números
- [ ] Extras que couberem (ver ROADMAP), no mesmo formato
- [ ] Discussão: o que o grafo facilitou, limites, comparação breve com MongoDB
- [ ] Referências (inclui o MovieLens)
- [ ] Apêndice A com o script completo
- [ ] Todo print é saída real do banco, sem edição, e vem da rodada final do script
- [ ] Caixas de orientação do LaTeX escondidas (`\orientafalse`) e PDF recompilado
- [ ] Script rodado do zero num banco vazio, com as mesmas saídas do PDF
- [ ] Enviado no Classroom e conferido o arquivo lá

## Exigência do enunciado, seção do PDF e script

| Exigência (enunciado, 3 partes ou escopo ampliado) | Seção do PDF | O que vai no script (`src/`) |
|---|---|---|
| Parte 1, como o banco funciona | 2.1 a 2.4, 2.7 | nada (texto) |
| Parte 2, para que serve | 2.5 e 2.6 | nada (texto) |
| Escolher o SGBD | 1 e 2.1 | nada (texto) |
| Criar um modelo de dados para um exemplo | 3.1 a 3.3 | nada (texto e diagrama) |
| Constraints e índices | 3.4 | `CREATE CONSTRAINT`, `CREATE INDEX` (RANGE), `SHOW CONSTRAINTS`, `SHOW INDEXES` |
| Ambiente | 4.1 | `docker compose`, `RETURN gds.version()`, `CALL dbms.components()` |
| Inserir dados (carga em massa) | 4.2 | `LOAD CSV`, `CALL { } IN TRANSACTIONS`, `MERGE`, tempo de carga, contagem por rótulo |
| Inserir à mão e atualizar | 4.3 | `MERGE` de um usuário novo, `SET`, `REMOVE`, `DELETE`, `DETACH DELETE` |
| Consultas | 4.4 | `MATCH`, `WHERE`, `count`, `avg`, `collect`, `ORDER BY`, `WITH`, `UNION` |
| Recursos do modelo: caminhos | 4.5 | `-[:AVALIOU*..]-`, quantificadores, `SHORTEST`, `ALL SHORTEST` |
| Problema clássico: recomendação | 4.6 e 5.1 (avaliação) | filtragem colaborativa em Cypher, recomendação para um usuário, divisão treino e teste |
| Recursos do modelo: algoritmos | 4.7 | `gds.graph.project`, `gds.nodeSimilarity`, `gds.pageRank` e, se couber, Louvain, kNN, FastRP |
| Desempenho | 4.8 | `EXPLAIN`, `PROFILE`, com e sem índice |
| Outros recursos | 4.9 | texto completo, vetorial, APOC, transações (extras por prioridade, ver ROADMAP) |
| Descrições sucintas | todas as seções | comentários `//` no script |
| Tudo em um único arquivo | Apêndice A | o script completo |

## Decisões já tomadas

- **SGBD: Neo4j.** O enunciado pede recursos próprios do modelo. O grafo tem caminhos de tamanho variável, `SHORTEST`, pattern matching e algoritmos GDS. MongoDB foi descartado porque relações são o ponto fraco dele e o resultado tenderia a um CRUD comum em JSON. Registrado em `.context/DECISIONS.md`.
- **Domínio: recomendação de filmes com o MovieLens pequeno** (2026-11-16). Substitui a rede de artigos. Motivo e origem em `.context/DECISIONS.md`.
- **Entrega: só PDF** (professor, 2026-11-16).
- **Modelo proposto, a aprovar pelo JC na etapa 4:** nós `Usuario` (610), `Filme` (9742), `Genero` (19), relações `AVALIOU` (100836, com `nota` e `timestamp`) e `TEM_GENERO` (22050). `Pessoa` não entra, porque o conjunto não traz diretor nem ator. `Tag` é opcional (58 usuários, 3683 aplicações).

## Perguntas em aberto

O Claude chega com a proposta e o JC só aprova ou troca. Datas no calendário do ROADMAP: (b) enviada ao professor e os dados da capa (c) passados ao Claude em 17/11, (d) e (g) decididas em 16/11, (e) e (f) em 18/11.

- **(b)** O `docs/BASE.docx` tem "Questão 01 a 04", que não bate com o enunciado (um estudo de caso só). O JC não disse que o professor definiu a estrutura do PDF. Confirmar com o professor, ou decidir seguir a estrutura do esqueleto em `latex/`. Aberta.
- **(c)** Faltam na capa o curso, a disciplina, a turma e o professor. **Não é pergunta ao professor:** é dado que o JC já sabe. O JC passa esses dados direto (17/11) e o Claude preenche `latex/main/config.tex`. O BASE traz só nome, título, cidade, ano e "Trabalho de Laboratório". Aberta até o JC passar os dados.
- **(d)** [RESOLVIDA 2026-11-16] Prints: tabelas em texto, salvas direto da saída do `cypher-shell`, sem edição, e imagem só para o grafo visual do Neo4j Browser e para o plano do `EXPLAIN`. Decisão do JC, entre as opções recomendadas pelo IAM.
- **(e)** `Tag` entra como nó? Só 58 dos 610 usuários etiquetaram. Proposta minha: fora do núcleo. Aguarda o JC.
- **(f)** Os 34 filmes sem gênero ficam sem `TEM_GENERO`, ou ligam a um nó "(sem gênero)"? Proposta minha: sem relação. Aguarda o JC.
- **(g)** [RESOLVIDA 2026-11-16] Script: arquivos `.cypher` por etapa, com um `rodar.sh`. Python só se a avaliação das recomendações exigir (hipótese do IAM, não verificada). Decisão do JC, entre as opções recomendadas pelo IAM. Estrutura em "O script em `src/`" abaixo.

## Critérios de "pronto"

1. O script roda num Neo4j 5.26 vazio, com GDS, sem erro e sem passo manual além de subir o compose com o diretório de importação mapeado.
2. O PDF mostra, para cada exigência da tabela acima, código, print e interpretação, e cada print é saída real.
3. Há pelo menos 1 consulta de tamanho variável, 1 de `SHORTEST`, 1 recomendação em Cypher, 2 algoritmos GDS, 1 comparação de `PROFILE` com e sem índice e 1 avaliação das recomendações com números.
4. O PDF compila com `make` em `latex/` sem erro e sem Overfull grave, com as orientações escondidas.
5. Cada seção tem texto autoral aprovado por você (regra: nada autoral é gravado sem seu sim).
6. As referências estão conferidas (autor, ano, URL, data de acesso), com o MovieLens citado como a licença pede.
7. O arquivo foi enviado até 06/12, com 1 dia de folga.
8. O tempo do JC ficou dentro do teto (1 h por dia, 15 h no total, sem estudo), e ele revisou cada etapa a ponto de explicá-la ao professor.
