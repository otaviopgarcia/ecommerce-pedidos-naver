# NavEr — Gestão de pedidos para e-commerce

Projeto integrado das UCs **Desenvolvimento Back-End** e **Framework Front-end** do curso de Análise e Desenvolvimento de Sistemas da Faculdade SENAI Antonio Adolpho Lobbe.

Equipe registrada no histórico do projeto: Otávio Pinheiro Garcia ([otaviopgarcia](https://github.com/otaviopgarcia)) e Nykolas Guimarães Isler ([NykolasDev](https://github.com/NykolasDev)).

## Como executar

Pré-requisitos: JDK 17+, Maven 3.9+, Node.js 24 e npm 11. Execute os comandos a partir de um clone do repositório.

**Terminal 1 — API e banco isolado**

```powershell
cd back/ecommerce-pedidos-naver
mvn spring-boot:run
```

A API responde em [127.0.0.1:18081/api/produtos](http://127.0.0.1:18081/api/produtos). Por padrão, o H2 fica em memória e inicia vazio. Para conservar os dados após reiniciar, crie uma pasta `.data` dentro desse módulo e defina `DB_URL=jdbc:h2:file:./.data/naver` no ambiente do processo. `DB_USER` e `DB_PASSWORD` configuram as credenciais. O perfil local usa `sa` e senha vazia. O Hibernate cria o esquema novo. O `schema.sql` permanece como exercício JDBC da Aula 13, executado isoladamente na sua suíte de testes.

**Terminal 2 — interface**

```powershell
cd front
npm ci
npm run dev
```

Abra [127.0.0.1:15173](http://127.0.0.1:15173). Cadastre um cliente fictício e dois produtos, adicione-os ao carrinho e simule o pagamento. Confira o histórico do pedido e o estoque na gestão de produtos. O aplicativo foi configurado para uso acadêmico em loopback. Em demonstrações use dados fictícios.

## Testes

- Backend: `mvn verify` dentro de `back/ecommerce-pedidos-naver`. Abra `target/site/jacoco/index.html` para o relatório.
- Frontend: `npm run lint`, `npm test` e `npm run build` dentro de `front`.
- Navegador: com a API e o Vite em execução em um banco de demonstração, rode `npx playwright install chromium` e `npm run test:e2e` em `front`. O teste cadastra registros fictícios.
- O [workflow do GitHub Actions](.github/workflows/ci.yml) executa as verificações em pushes e PRs e publica o JAR e o relatório do JaCoCo.

## Documentação

- [Manual do usuário](docs/manual.md)
- [Relatório técnico](docs/arquitetura.md)
- [Relatório de acessibilidade](docs/acessibilidade.md)
- [Contrato da API e pipeline — Aula 15](docs/api.md)
- [Coleção Postman](docs/naver.postman_collection.json)
- [Roteiro para a apresentação](docs/apresentacao.md)

## Publicação

O `Dockerfile` reúne a interface compilada e a API no mesmo host. Para uma demonstração local com Docker: `docker build -t naver .`, seguido de `docker run --rm -p 127.0.0.1:18081:18081 naver`. Em hospedagem web, a versão acadêmica deve ficar atrás de controle de acesso e usar base de demonstração. A URL hospedada é preenchida depois da publicação do ambiente da equipe.
