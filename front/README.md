# Frontend — NavEr

Interface web do sistema de gestão de pedidos, desenvolvida com React e Vite. Este módulo fica na pasta `front` e consome a API Spring Boot do projeto.

## Pré-requisitos

- Node.js 24
- npm 11

## Instalar e iniciar

Primeiro, inicie o backend em outro terminal conforme o [README do backend](../back/README.md). Depois, no PowerShell, a partir da raiz do repositório:

```powershell
cd .\front
npm ci
npm run dev
```

Abra [http://127.0.0.1:15173](http://127.0.0.1:15173). O servidor Vite encaminha as chamadas `/api` para `http://127.0.0.1:18081`.

Para usar outra URL de API durante o desenvolvimento, defina `NAVER_API_TARGET` antes de iniciar o Vite:

```powershell
$env:NAVER_API_TARGET = "http://127.0.0.1:18082"
npm run dev
```

O host e a porta do Vite são fixos em `127.0.0.1:15173`. Para encerrar, use `Ctrl+C` no terminal do Vite.

## Scripts disponíveis

Execute os scripts na pasta `front`:

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist` |
| `npm run preview` | Serve localmente o build de produção |
| `npm run lint` | Executa o ESLint |
| `npm run format` | Formata os arquivos de `src` e `e2e` com Prettier |
| `npm test` | Executa os testes de interface com Vitest |
| `npm run test:e2e` | Executa a jornada de compra e as verificações de acessibilidade no Playwright |

### Testes end-to-end

Os testes end-to-end precisam do backend ativo e usam a aplicação Vite em `127.0.0.1:15173`. Antes da primeira execução, instale o Chromium:

```powershell
npx playwright install chromium
npm run test:e2e
```

O teste cria dados de demonstração na API; use um banco local de teste, não dados reais.

## Organização do código

- `src/pages`: catálogo, carrinho, checkout, pedidos e gestão.
- `src/components`: componentes compartilhados e navegação.
- `src/contexts`: estado compartilhado do carrinho.
- `src/hooks`: hooks de consulta.
- `src/services/api.js`: comunicação HTTP com o backend.
- `src/assets` e `public`: imagens e arquivos estáticos.
- `e2e`: testes de navegador com Playwright e auditoria de acessibilidade.

## Documentação relacionada

- [README principal](../README.md)
- [Manual do usuário](../docs/manual.md)
- [Relatório de acessibilidade](../docs/acessibilidade.md)
