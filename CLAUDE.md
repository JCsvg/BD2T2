<!-- context-template v1.0.0 | CLAUDE.md -->

# CLAUDE.md

@.context/PROJECT.md
@.context/PROGRESS.md
@.context/CONVENTIONS.md

---

## Como trabalhar neste projeto

O conteúdo acima veio do `.context/`, a memória persistente deste projeto. Ele já está
carregado, você não precisa reler esses três arquivos.

Leia sob demanda:

- `.context/DECISIONS.md` quando o usuário perguntar o porquê de algo, ou antes de
  mudar uma escolha que já foi feita
- `.context/NOTES.md` quando o usuário mencionar bug, dívida técnica ou ideia
- `.context/INSTRUCTIONS.md` só se precisar de referência sobre como o `.context` funciona

## Ao iniciar

Responda a primeira mensagem confirmando, em exatamente três linhas, antes de qualquer
outra coisa:

```
Projeto: ...
Estado: ...
Próximo passo: ...
```

Se o `PROJECT.md` acima estiver vazio ou só com os comentários do template, analise o
projeto (estrutura, manifesto de dependências, configs, README) e preencha antes de
confirmar.

Depois pare e espere. Não comece tarefa por conta própria, não sugira refatoração que
ninguém pediu.

## Ao terminar uma tarefa

Atualize o `.context` (ou rode `/salvar`, que faz isso revisando a sessão inteira):

- **`PROGRESS.md`** sempre que algo for concluído. Data `[AAAA-MM-DD]`, resultado
  concreto, e reescreva o "Próximo passo"
- **`DECISIONS.md`** em toda decisão não-óbvia. Registre o **porquê**, não só o quê.
  Se não souber o motivo, pergunte
- **`NOTES.md`** em bug encontrado, dívida criada ou armadilha descoberta
- **`PROJECT.md`** só se a stack, a estrutura ou os comandos mudaram

Nunca apague entrada antiga. Se algo foi superado, marque `[SUPERADO]` e explique.

Ao alterar qualquer arquivo do `.context`, diga ao usuário o que mudou e onde.

## O que registrar

Só o que não dá pra recuperar lendo o código: por que uma abordagem foi escolhida e
outra descartada, o que já foi tentado e falhou, armadilhas, estado de trabalho em
andamento.

Não registre o que o código já diz sozinho: assinatura de função, o que um arquivo faz,
dependência que está no manifesto.

## Conflito

Se o `.context` contradisser o código real, pergunte antes de sobrescrever. O código é a
verdade, mas a divergência costuma ser informação em si.
