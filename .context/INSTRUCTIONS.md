<!-- context-template v1.0.0 | INSTRUCTIONS.md -->

# INSTRUCTIONS.md

> Protocolo completo do `.context`. Leia só se precisar de referência sobre como o sistema funciona.

---

## Primeira sessão num projeto novo

1. Leia `README.md` e todos os `.md` desta pasta
2. Analise a raiz do projeto:
   - estrutura de pastas
   - manifesto de dependências (`package.json`, `pubspec.yaml`, `requirements.txt`, `Cargo.toml`, `go.mod`, `pom.xml`, `CMakeLists.txt`...)
   - arquivos de config (`.env.example`, `docker-compose.yml`, CI)
   - README do próprio projeto, se houver
3. Preencha `PROJECT.md` com o que encontrou
4. Confirme ao usuário com resumo de 3 linhas

## Sessões seguintes

1. Leia `README.md` → `PROJECT.md` → `PROGRESS.md` → `CONVENTIONS.md` (se existir)
2. Confirme ao usuário: projeto, estado atual, próximo passo
3. Só leia `DECISIONS.md` e `NOTES.md` se o contexto exigir

## Quando criar cada arquivo

| Arquivo | Gatilho de criação |
|---|---|
| `PROJECT.md` | Primeira sessão, sempre |
| `PROGRESS.md` | Assim que houver algo feito ou pendente a registrar |
| `DECISIONS.md` | Na primeira decisão não-óbvia |
| `NOTES.md` | No primeiro bug, ideia ou dívida técnica |
| `CONVENTIONS.md` | Quando o projeto tiver regra própria de estilo, escrita ou arquitetura |

## Trigger de nova sessão

Basta o usuário enviar:

```
leia o .context
```

### Automatizando no Claude Code

Para não precisar digitar isso toda vez, crie um `CLAUDE.md` na raiz do projeto com:

```markdown
Antes de qualquer coisa, leia `.context/README.md` e siga as instruções que estão lá.
```

O Claude Code carrega o `CLAUDE.md` automaticamente no início de cada sessão.

## Higiene dos arquivos

- Mantenha conciso. Se um arquivo passar de ~200 linhas, consolide entradas antigas em resumos
- `PROGRESS.md` em ordem cronológica inversa (mais recente primeiro)
- Datas no formato `[AAAA-MM-DD]`
- Prefira números concretos a adjetivos: "compila em 34s" e não "compila rápido"
- Separe descrição de julgamento: o que aconteceu vs. o que você acha disso
