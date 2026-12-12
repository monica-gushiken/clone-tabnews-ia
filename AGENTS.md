# clone-tabnews-ia

## Stack

- Next.js com App Router
- React
- JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm test`: sobe o banco no Docker, faz o build e roda os testes E2E

## Convenções

- Preferir a solução mais simples possível, com o mínimo de código, seguindo as
  convenções do Next.js.
- Manter o CSS em `app/globals.css`, fora dos componentes.
- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco
  de verdade, sem mocks.
