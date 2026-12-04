<!-- context-template v1.0.0 | README.md -->

# .context

> Memória persistente deste projeto entre sessões do Claude.
>
> **Você (Claude) acabou de ler este arquivo. Agora:**
> 1. Leia todos os outros `.md` desta pasta que existirem
> 2. Se `PROJECT.md` não existir ou estiver desatualizado, analise o projeto e crie/atualize
> 3. Confirme ao usuário com um resumo de 3 linhas: **projeto**, **estado atual**, **próximo passo**
>
> Não faça mais nada além disso até o usuário pedir. Nada de sugerir refatorações ou começar tarefas por conta própria.

---

## Arquivos

| Arquivo | Quando ler |
|---|---|
| `PROJECT.md` | Sempre. Visão geral, stack, estrutura de pastas |
| `PROGRESS.md` | Sempre. O que foi feito, o que está em andamento, o que falta |
| `CONVENTIONS.md` | Sempre, se existir. Regras invioláveis deste projeto |
| `DECISIONS.md` | Se o usuário perguntar o porquê de algo, ou antes de mudar algo já decidido |
| `NOTES.md` | Se o usuário mencionar bug, ideia ou dívida técnica |
| `ESCRITA.md` | Sempre que for escrever texto ou diagramar. Padrões de texto de IA a evitar |

Crie os arquivos conforme a necessidade, não todos de uma vez. Só `PROJECT.md` é obrigatório desde a primeira sessão.

---

## Regras de atualização

- **Ao concluir qualquer tarefa:** atualize `PROGRESS.md`
- **Ao tomar decisão de arquitetura ou não-óbvia:** registre em `DECISIONS.md` com o motivo
- **Ao encontrar bug ou dívida técnica:** registre em `NOTES.md`
- **Nunca apague** entradas antigas. Adicione, ou marque como `[SUPERADO]` explicando o que mudou
- **Se o `.context` contradizer o código real:** pergunte antes de sobrescrever. O código é a verdade, mas a divergência pode ser um bug
- **Sempre informe** ao usuário o que foi alterado em qual arquivo

---

## O que registrar (e o que não)

Registre o que **não** dá pra recuperar lendo o código:
- Por que uma abordagem foi escolhida e outra descartada
- O que já foi tentado e falhou
- Armadilhas e comportamentos não-óbvios
- Estado de trabalho em andamento

Não registre o que o código já diz sozinho: assinaturas de função, o que um arquivo faz, lista de dependências que está no `package.json`.

---

## Protocolo completo

Ver `INSTRUCTIONS.md`. Só é necessário se você precisar de referência sobre como o sistema funciona.
