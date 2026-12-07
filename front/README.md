# Framework Front-end

Use Node.js 24 e npm 11. Execute `npm ci` e `npm run dev` em `front`. O Vite abre em [127.0.0.1:15173](http://127.0.0.1:15173) e encaminha `/api` ao Spring Boot em `127.0.0.1:18081`.

| Script | Uso |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `dist` |
| `npm run lint` | ESLint |
| `npm run format` | Prettier para o código e testes |
| `npm test` | Testes de componentes no Vitest |
| `npm run test:e2e` | Compra integrada e auditoria, com API e Vite ativos |

`src/pages` reúne as telas, `src/components` os elementos compartilhados, `src/hooks` as consultas e `src/contexts` o carrinho. Somente `src/services/api.js` faz requisições HTTP. Leia o [manual](../docs/manual.md) e o [README principal](../README.md).
