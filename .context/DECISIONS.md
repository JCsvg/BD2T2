<!-- context-template v1.0.0 | DECISIONS.md -->

# DECISIONS.md

<!-- Formato: ### [AAAA-MM-DD] Decisão, em uma linha
     Depois: o que era antes, o que virou, e POR QUE. O "por que" é a única parte
     que não dá para recuperar lendo o código depois.

     Nunca apague entradas. Se uma decisão for superada, marque o título com
     [SUPERADO] e explique o que mudou e por quê. -->

<!-- Exemplo do formato esperado (apague quando registrar a primeira decisão real):

### [2026-01-15] Cache em memória em vez de Redis
A primeira versão subia um Redis só para cachear as respostas da API de câmbio.
Trocado por um Map em memória com TTL. Motivo: a aplicação roda em instância única
e o cache expira em 60s, então persistência entre restarts não tem valor aqui.
Consequência em aberto: se o deploy virar multi-instância, isso volta para a mesa.

-->

### [2026-11-15] SGBD escolhido: Neo4j
Era uma escolha em aberto entre Neo4j (grafo) e MongoDB (documentos). Ficou Neo4j, com Cypher e a biblioteca GDS. Motivo (recomendação do IAM que o JC aceitou, sem motivo próprio dito por ele): o enunciado pede recursos próprios do modelo de dados, e o grafo de propriedades tem caminhos de tamanho variável, `SHORTEST`/`shortestPath`, pattern matching e algoritmos GDS (grau, betweenness, componentes conectados, k-core, kNN, cobertos pela Lecture 4). Alternativa descartada: MongoDB. As relações são o ponto fraco dele e o resultado tenderia a um CRUD comum em JSON, sem mostrar o que o enunciado quer ver.
[SUPERADO 2026-11-16, ver a entrada "Domínio: recomendação de filmes com MovieLens pequeno"] Domínio sugerido, ainda não fechado como definitivo: rede de artigos científicos, nós `Artigo`, `Autor` e `Tema`, relações `ESCREVEU`, `CITA` e `TRATA_DE`, de 30 a 50 nós, dados montados à mão.
Consequência: usar Neo4j 5.21 ou mais novo, porque as aulas usam a sintaxe `SHORTEST` do GQL, e GDS por plugin no docker.

### [2026-11-15] Neo4j 5.26.33 em vez de 2026.10.2
O guia produzido para o trabalho recomendava a imagem `neo4j:2026.10.2` (a vigente no manual, com Cypher 25 como padrão). O JC mandou subir o banco e o IAM escolheu a `neo4j:5.26.33`. Motivo (do IAM, não dito pelo JC, que só respondeu "pode"): é a LTS mais próxima das aulas (Cypher 5, sem a troca para Cypher 25), a GDS 2.13 casa com ela, e a sintaxe `SHORTEST` já roda nela (testado). As duas tags existem no Docker Hub (conferido em 2026-11-15). Consequência: o guia diverge do compose e não foi editado. Se algum dia migrar para a 2026.10, usar `CYPHER 5` antes das consultas que falharem.

### [2026-11-16] Domínio: recomendação de filmes com MovieLens pequeno
Antes: rede de artigos científicos (`Artigo`, `Autor`, `Tema`; `ESCREVEU`, `CITA`, `TRATA_DE`), 30 a 50 nós montados à mão, sugestão do IAM em 15/11. Agora: sugestão (recomendação) de filmes com o MovieLens `ml-latest-small` (100836 avaliações, 9742 filmes, 610 usuários), nós `Usuario`, `Filme`, `Genero`, relações `AVALIOU` (com `nota` e `timestamp`) e `TEM_GENERO`. O escopo também cresce: o JC quer explorar o máximo do banco, então entram carga em massa, índices, `EXPLAIN` e `PROFILE`, recomendação por Cypher e por GDS, avaliação das recomendações e extras (ver ROADMAP).
Origem: o professor orientou o JC, em conversa de 2026-11-16, a apresentar um estudo feito com o banco usando um problema recorrente em bancos de dados. O JC citou a sugestão de filmes e disse que o objetivo é explorar o máximo do banco.
Dados: das 3 opções (MovieLens pequeno, só dados à mão, os dois), o JC escolheu o MovieLens pequeno. O motivo de ser essa a opção recomendada foi do IAM, e não dito pelo JC: dados reais dão significado a similaridade e a comunidades, e justificam `LOAD CSV` e índices. O JC não deu motivo próprio.
Consequências: o guia `docs/guia-neo4j` segue com a rede de artigos como exemplo didático e não foi editado. As aulas e os artigos de `docs/grafos-artigos` (da IC de um colega) continuam como apoio técnico, não como exigência do professor. A licença do MovieLens exige citar Harper e Konstan (2015) no PDF, ver `dados/LEIAME.md`. O `src/compose.yaml` terá de mapear `dados/` para o diretório de importação do container, mudança futura que depende do ok do JC.

### [2026-11-16] Entrega só em PDF, com o script como apêndice
Antes: plano de PDF mais um `.cypher` ou `.py` em `src/`, com a pergunta (a) aberta ("pode entregar só 1 PDF com o script dentro?"). Agora: o professor respondeu ao JC em 2026-11-16 que a entrega é só o PDF, e o script vira apêndice. Não há arquivo separado a submeter. O `src/` continua existindo para o script rodar e gerar as saídas, mas o que sobe é o PDF. A pergunta (b), estrutura do PDF contra o "Questão 01 a 04" do BASE.docx, segue aberta: o JC não disse que o professor definiu a estrutura.

### [2026-11-16] Estrutura do PDF em 3 partes e formato de cada passo
Ideia do JC, 2026-11-16. O PDF tem 3 partes, nesta ordem: (1) como o banco funciona, (2) para que ele geralmente é usado, (3) uma implementação com um problema clássico (a recomendação de filmes). Cada passo e cada consulta da implementação segue o padrão objetivo, código (listagem de texto), resultado (print da saída real) e interpretação. O motivo não foi dito pelo JC. A implementação cobre criar, inserir e consultar. Assumido, sem confirmação do JC: código em listagem de texto e print só dos resultados (ver TASK.md, pergunta (d)).

### [2026-11-16] Orçamento de tempo e divisão de trabalho
Antes: o ROADMAP contava cerca de 50 h de trabalho do JC (execução e escrita incluídas) em 21 dias. Agora: o JC gasta no máximo 1 h por dia e no máximo 15 h no total com o trabalho, sem contar o tempo de estudo. O teto vale só para o tempo dele ("só o meu tempo", resposta do JC). O Claude executa (script, carga, consultas, GDS, prints, LaTeX, rascunhos do texto), e o JC revisa, decide a modelagem, escolhe e aprova as consultas e aprova o texto do PDF.
Origem: a restrição de tempo e a divisão de trabalho foram ditas e escolhidas pelo JC em 2026-11-16. O estudo (ler guia, manual, aulas e rascunhos para poder explicar ao professor) fica fora do teto e aparece em coluna própria no plano.
Consequências: o plano usa 12,75 h do JC (núcleo 11,25 h, extras 1,5 h, reserva 2,25 h) e estima 21 h de estudo, com nenhum dia acima de 1 h do JC. A linha de corte de 30/11 passou a ser em horas do JC (extras caem se ele já gastou mais de 9,5 h ou o núcleo não está aprovado). A regra de texto autoral continua: o rascunho fica no chat e só vai para `latex/pages/` com um sim claro. O JC precisa conseguir explicar cada parte ao professor, então a revisão de cada etapa não é opcional. Estimativas de horas são minhas, sem medição.

### [2026-11-16] Plano aprovado, 1 h por dia só de trabalho
O JC aprovou o plano de 2026-11-16 como está (ROADMAP com 12,75 h do JC, 21 h de estudo, linha de corte em 30/11). Disse também que a "1 h por dia" é só de trabalho e que o estudo fica à parte, então o plano segue com cerca de 1 h de trabalho mais cerca de 1 h de estudo por dia. A proposta do Claude de cortar os extras E4 a E6 (APOC, FastRP e kNN, índice vetorial) foi recusada pelo JC por ora, motivo não dito, e os seis extras ficam mantidos. Origem: tudo dito pelo JC em 2026-11-16. Também registrado: os dados da capa (curso, disciplina, turma, professor) não são pergunta ao professor, o JC passa direto ao Claude.

### [2026-11-16] Prints em texto e script em Cypher por etapa
Perguntas (d) e (g) do TASK.md. (d) Prints: tabelas em texto, salvas direto da saída do `cypher-shell` sem edição, e imagem só para o grafo visual do Neo4j Browser e para o plano do `EXPLAIN`. (g) Script: arquivos `.cypher` por etapa com um `rodar.sh`, e Python só se a avaliação das recomendações exigir (hipótese do IAM, não verificada). A escolha entre as opções foi do JC. O motivo foi recomendação do IAM e não dito pelo JC: tabelas em texto ficam nítidas e copiáveis e provam saída real, e Cypher puro mantém o foco do PDF no Neo4j. Consequência: horas do JC inalteradas (12,75 h), estrutura de `src/` descrita no TASK.md.

## [2026-12-03] Modelo do PDF segue o relatório do Marco

- Decisão do JC: layout e tom do PDF do Marco (formal sem exagero, simples), com o logo da UEL só na capa e "Banco de Dados II" na capa. Sem cabeçalho de curso, disciplina e professor, sem referências. Dados: `neo4j-graph-examples/recommendations` (atores e diretores), com a origem mostrada por print do repositório.
- Motivo (JC): mais simples, sem formalidade desnecessária.
- Supera o visual de `modelo/` (Optima, faixas, cabeçalho no canto) e o esqueleto de `latex/`.

## [2026-12-03] Dataset oficial `recommendations`, sem apêndice, prints escuros

- **Decisão (JC):** usar o dump oficial `neo4j-graph-examples/recommendations` (atores e diretores) no lugar do MovieLens em CSV; PDF no formato do Marco (simples), sem referências e sem apêndice; prints do Neo4j Browser em tema escuro; PDF na raiz do projeto, gerado lá.
- **Motivo:** exemplo oficial diferente do dos colegas, com mais tipos de nó para consultas de caminho; o JC achou o formato do Marco mais leve; código e resultado aparecem juntos em cada print, então o apêndice com o script ficou redundante (o enunciado pede um único arquivo, e o PDF é esse arquivo). Os `.cypher` ficam em `src/consultas/`.
- Supera: decisão de 2026-11-16 (MovieLens e script em apêndice) e o visual de `modelo/`/`exemplo/` (movidos para a lixeira, recuperáveis).
- Nota: as notas do usuário `jc` (7 filmes) e o filme "Ainda Estou Aqui" são dados de exemplo inseridos pelo trabalho. "Daniel dos Santos Kaster" vem do `.context` do repo BD-2 (o JC escreveu "Daniel Santos Kaster").

## [2026-12-04] Todo código vira imagem; faixa verde em todas as páginas

- **Decisão (JC):** nenhum código em texto no PDF. Cypher aparece como print do editor do Neo4j Browser; comandos de terminal e o SQL de comparação aparecem como print do nvim. Nada de grafo desenhado à mão (a Figura 1 virou print do Neo4j). Faixa verde no topo e no pé de todas as páginas, com o número da página em círculo branco e número preto sobre a faixa de baixo. O texto do PDF não cita pastas nem scripts do projeto (o professor só recebe o PDF).
- **Como o nvim vira print:** o compositor da máquina (Hyprland com config em Lua) não aceitou abrir janela flutuante por `hyprctl dispatch exec`, e mexer nas janelas do JC enquanto ele usa a máquina foi descartado. O `src/prints/nvim.sh` roda o nvim real num tmux sem tela, captura com as cores e desenha o PNG com a fonte JetBrainsMono Nerd Font. É a tela real do nvim, desenhada por script, não uma captura de janela.

## [2026-12-04, 2] Visual igual ao do Marco; nvim em tamanho real

- **Decisão (JC):** tirar a faixa verde e o círculo do número; páginas no padrão do Marco (número simples embaixo, capa só com o logo). Os prints do nvim passam a ser captura real da janela, em tamanho real (não a versão grande desenhada por script). Plano B do JC, se não desse: trechos com o estilo de código do template LaTeX.
- **Como saiu:** o Hyprland 0.56 usa config em Lua. `hyprctl dispatch 'hl.exec_cmd("comando", {float=true, size="W H", move="X Y", no_initial_focus=true})'` abre a janela flutuante sem tomar o foco (o hyprctl devolve erro 7 mesmo executando). Supera a nota de 2026-12-04 sobre o tmux (o `ansi2png.py` foi apagado). Plano B não foi preciso.

## [2026-12-27] Cinedle v5: distância no grafo com diretor, sem o gênero IMAX

- **Decisão (JC, ao autorizar o modelo v5):** a distância entre filmes passa a contar ator e diretor (antes só ator) e "IMAX" sai da lista de gêneros do jogo.
- **Motivo:** vêm das mudanças de regra do modelo que o JC aceitou. IMAX é formato de exibição, não gênero (avaliação do Claude).
- O sorteio do modo Clássico manteve a fórmula antiga, então o filme do dia não mudou na troca de versão. A lista de filmes e a ordem também não mudaram, e por isso os palpites salvos em `cinedle:v1` (índices) continuam valendo.
