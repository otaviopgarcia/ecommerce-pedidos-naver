# NavEr — Sistema de Gestão de Pedidos para E-commerce

Projeto integrador das unidades curriculares **Desenvolvimento Back-End** e **Framework Front-end** do curso de Análise e Desenvolvimento de Sistemas da Faculdade de Tecnologia SENAI Antonio Adolpho Lobbe.

O NavEr permite gerenciar produtos, clientes e pedidos em uma aplicação web. A interface React consome uma API REST em Spring Boot, que persiste os dados em um banco H2.

## Equipe

| Nome | GitHub | Atuação |
|---|---|---|
| Otávio Pinheiro Garcia | [otaviopgarcia](https://github.com/otaviopgarcia) | Desenvolvimento |
| Nykolas Guimarães Isler | [NykolasDev](https://github.com/NykolasDev) | Desenvolvimento |

## Matriz de contribuições

| Integrante | Aulas / módulos sob responsabilidade | Classes e arquivos principais | Evidências (commits e PRs incorporados) | O que demonstra na apresentação |
|---|---|---|---|---|
| Otávio Pinheiro Garcia | Aulas 01–04 (configuração, utilitários e modelo inicial, em colaboração), 07–09 (relacionamentos, pagamento polimórfico e exceções), 14 e extensão (Spring Boot, API REST, integração e CI). | `PedidoUtils.java`, `Cliente.java`, `ItemPedido.java`, `Pedido.java`, `ProcessadorPagamento.java`, pacote `excecao/`, `NaverApplication.java`, `ApiPedidos.java`, `GestaoPedidos.java`, repositórios JPA, `front/src/services/api.js`, `ApiPedidosIT.java`, `front/e2e/compra.spec.js`, `.github/workflows/ci.yml`. | 9 commits sem merges na `main`. [`cfa594f`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/cfa594f) (configuração); [`b15b6fd`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/b15b6fd) ([#2](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/2)); [`595252d`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/595252d) e [`e55c09f`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/e55c09f) ([#3](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/3)); [`23db5c0`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/23db5c0) ([#8](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/8)); [`dc33180`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/dc33180) ([#9](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/9)); [`0fba1fc`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/0fba1fc) ([#10](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/10)); [`79e6c95`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/79e6c95) e [`895c713`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/895c713) ([#15](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/15)). | Explica composição e polimorfismo; demonstra criação de pedido, recusa e aprovação do pagamento, API Spring Boot e integração; mostra o PR #15 e a configuração da CI. |
| Nykolas Guimarães Isler | Aulas 01–06 (ambiente, utilitários, modelo, encapsulamento e herança, em colaboração), 10–11 (testes e cobertura), 12–13 (persistência JDBC e transações); frontend inicial e documentação. | `Produto.java`, `PedidoUtils.java`, `Pessoa.java`, `Cliente.java`, `Funcionario.java`, `FormaPagamento.java`, `Pix.java`, `Boleto.java`, `CartaoCredito.java`, `ProdutoTest.java`, `PedidoTest.java`, `PagamentoFluxoIT.java`, `PedidoFluxoIT.java`, `pom.xml`, `ConexaoFactory.java`, `ProdutoDao.java`, `PedidoTransacaoDao.java`, `schema.sql`, `front/src/`, READMEs. | 14 commits sem merges na `main`. [`085a8e2`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/085a8e2) e [`127e14e`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/127e14e) ([#1](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/1)); [`a48106e`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/a48106e) ([#2](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/2)); [`cadc1fd`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/cadc1fd) ([#4](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/4)); [`7b8235f`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/7b8235f) ([#5](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/5)); [`a8ecafd`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/a8ecafd) ([#6](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/6)); [`e7dcf40`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/e7dcf40) ([#11](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/11)); [`44dfb10`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/44dfb10) ([#13](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/13)); [`5f8b840`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/5f8b840) ([#14](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/14)); [`d2fbbf7`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/d2fbbf7) ([#12](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/12)); [`2b0d2b8`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/2b0d2b8) e [`c40b756`](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/commit/c40b756) ([#16](https://github.com/otaviopgarcia/ecommerce-pedidos-naver/pull/16)). | Demonstra catálogo e cadastro de cliente/produtos, consulta SQL e baixa de estoque; explica JDBC, transações, encapsulamento e herança; apresenta JUnit, Mockito e JaCoCo. |

**Base das evidências:** histórico local da branch `main`, commit `95304fa`, com `git shortlog -sn --no-merges HEAD`. Foram agrupadas as variações de nome de cada integrante (incluindo `NykolasDev`): 23 commits sem merges, sendo 9 de Otávio e 14 de Nykolas. A contagem exclui commits exclusivos de outras branches e merges. Os PRs listados têm merges registrados no histórico; a autoria de revisões formais e a proteção da `main` devem ser verificadas no GitHub antes da apresentação. Os módulos compartilhados não implicam autoria exclusiva. A divisão da demonstração é uma proposta a confirmar pelos dois integrantes.

## Funcionalidades

- Cadastro, edição e consulta de produtos, clientes e pedidos.
- Catálogo com busca e filtros, carrinho persistido no navegador e checkout.
- Simulação de pagamentos por Pix, cartão ou boleto.
- Acompanhamento e atualização do status dos pedidos e do estoque.
- API REST com validação, tratamento de erros e persistência relacional.
- Testes automatizados de backend, interface e jornada no navegador.

## Checklist do projeto

- [x] Modelos de domínio para produtos, clientes, pedidos e itens.
- [x] Cadastro, consulta, edição e exclusão de produtos e clientes pela API.
- [x] Criação e acompanhamento de pedidos, incluindo transições de status.
- [x] Validação de dados, regras de estoque e tratamento de erros da API.
- [x] Pagamentos demonstrativos por Pix, cartão e boleto.
- [x] Interface web com catálogo, carrinho, checkout e telas de gestão.
- [x] Persistência H2, com opção de banco em arquivo para desenvolvimento.
- [x] Console H2 habilitado apenas no perfil local.
- [x] Testes automatizados de backend, componentes e jornada end-to-end.
- [x] Workflow de CI no GitHub Actions e execução integrada via Docker.

## Tecnologias

- **Back-end:** Java 17, Spring Boot, Spring Data JPA, Maven e H2.
- **Front-end:** React, Vite, JavaScript e Tailwind CSS.
- **Testes:** JUnit, Mockito, JaCoCo, Vitest e Playwright.
- **Automação:** GitHub Actions.

## Estrutura do repositório

```text
ecommerce-pedidos-naver/
├── .github/
│   └── workflows/
│       └── ci.yml                         # Verificações automatizadas
├── back/
│   ├── README.md
│   └── ecommerce-pedidos-naver/
│       ├── pom.xml                        # Dependências e build Maven
│       └── src/
│           ├── main/
│           │   ├── java/com/ecommerce/pedidos/naver/
│           │   │   ├── excecao/           # Exceções de negócio
│           │   │   ├── modelo/            # Entidades e formas de pagamento
│           │   │   ├── persistencia/      # Acesso JDBC legado
│           │   │   ├── servico/           # Regras de negócio
│           │   │   ├── util/              # Utilitários
│           │   │   ├── web/               # API, contratos e repositórios
│           │   │   └── NaverApplication.java
│           │   └── resources/
│           │       ├── application.properties
│           │       ├── application-local.properties
│           │       └── schema.sql
│           └── test/java/com/ecommerce/pedidos/naver/
│               ├── fluxo/                 # Testes de fluxo
│               ├── modelo/                # Testes de domínio
│               ├── persistencia/          # Testes de persistência
│               ├── util/                  # Testes de utilitários
│               └── web/                   # Testes da API
├── docs/                                  # Manuais, relatórios e capturas
├── front/
│   ├── e2e/                               # Testes end-to-end
│   ├── public/                            # Arquivos públicos
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── services/                      # Comunicação com a API
│   ├── package.json                       # Scripts e dependências npm
│   └── README.md
├── Dockerfile
└── README.md
```

## Como clonar e executar

### Pré-requisitos

- Git
- JDK 17 ou superior
- Maven 3.9 ou superior
- Node.js 24 e npm 11

Clone o repositório e entre na pasta do projeto:

```powershell
git clone https://github.com/otaviopgarcia/ecommerce-pedidos-naver.git
cd ecommerce-pedidos-naver
```

### 1. Inicie a API e o banco

Em um terminal PowerShell:

```powershell
cd .\back\ecommerce-pedidos-naver
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```

Quando o servidor iniciar, a API estará disponível em [http://127.0.0.1:18081](http://127.0.0.1:18081). O perfil `local` também habilita o console H2 somente para desenvolvimento local.

### 2. Inicie a interface

Abra um segundo terminal PowerShell na raiz do repositório:

```powershell
cd .\front
npm ci
npm run dev
```

Abra [http://127.0.0.1:15173](http://127.0.0.1:15173). A interface encaminha as chamadas `/api` para o backend em `127.0.0.1:18081`.

Para experimentar o fluxo, cadastre produtos e um cliente, adicione produtos ao carrinho e conclua um checkout de demonstração. Use apenas dados fictícios.

## Como consultar o banco H2

Com a API em execução pelo perfil `local`, abra [http://127.0.0.1:18081/h2-console](http://127.0.0.1:18081/h2-console) e conecte com:

| Campo | Valor |
|---|---|
| JDBC URL | `jdbc:h2:mem:naver_web` |
| User Name | `sa` |
| Password | deixe em branco |

O banco padrão fica em memória: começa vazio e os dados são apagados quando a API é encerrada. Para manter os dados entre inicializações, configure um banco em arquivo no terminal do backend, antes de executar o Maven:

```powershell
New-Item -ItemType Directory -Force .data
$env:DB_URL = "jdbc:h2:file:./.data/naver"
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```

O usuário e a senha podem ser configurados pelas variáveis `DB_USER` e `DB_PASSWORD`. A pasta `.data` é ignorada pelo Git. O console H2 é destinado somente ao desenvolvimento local; não o habilite em ambientes publicados.

## Testes e verificações

Execute os comandos dentro da pasta indicada:

| Módulo | Comandos |
|---|---|
| Backend (`back/ecommerce-pedidos-naver`) | `mvn verify` |
| Frontend (`front`) | `npm run lint`, `npm test` e `npm run build` |
| Testes end-to-end (`front`) | Com a API e a interface em execução: `npx playwright install chromium` e `npm run test:e2e` |

O relatório JaCoCo do backend é gerado em `back/ecommerce-pedidos-naver/target/site/jacoco/index.html`.

## Documentação

- [Manual do usuário](docs/manual.md)
- [Arquitetura](docs/arquitetura.md)
- [Acessibilidade](docs/acessibilidade.md)
- [API e pipeline](docs/api.md)
- [Coleção Postman](docs/naver.postman_collection.json)
- [Roteiro da apresentação](docs/apresentacao.md)
- [README do backend](back/README.md)
- [README do frontend](front/README.md)

## Docker

Para construir e iniciar a aplicação integrada localmente:

```powershell
docker build -t naver .
docker run --rm -p 127.0.0.1:18081:18081 naver
```

O container serve a interface e a API na mesma porta. O console H2 não é habilitado nessa execução.
