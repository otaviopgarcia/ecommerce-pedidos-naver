# Documentação da API e do pipeline — Aula 15

## Identificação

| Campo | Valor |
|---|---|
| Equipe | NavEr |
| URL base local | `http://127.0.0.1:18081/api` |
| Cliente da API | Postman e MockMvc |
| Coleção | [NavEr — API Aula 15](naver.postman_collection.json) |
| Branch e PR | Preencher na publicação da equipe |

## Parte 1 — Endpoints

| Método | Rota relativa à URL base | Operação | Sucesso | Erros previstos |
|---|---|---|---|---|
| GET | /produtos | Lista produtos | 200 | |
| GET | /produtos/{id} | Detalha produto | 200 | 400, 404 |
| POST | /produtos | Cadastra produto | 201, Location | 400, 409 |
| PUT | /produtos/{id} | Edita produto | 200 | 400, 404, 409 |
| DELETE | /produtos/{id} | Exclui cadastro, preservando o histórico dos pedidos | 204 | 400, 404 |
| GET | /clientes | Lista clientes | 200 | |
| GET | /clientes/{id} | Detalha cliente | 200 | 400, 404 |
| POST | /clientes | Cadastra cliente | 201, Location | 400, 409 |
| PUT | /clientes/{id} | Edita cliente | 200 | 400, 404, 409 |
| DELETE | /clientes/{id} | Exclui cliente sem pedidos | 204 | 400, 404, 409 |
| GET | /pedidos | Lista pedidos | 200 | |
| GET | /pedidos/{id} | Detalha pedido e histórico | 200 | 400, 404 |
| POST | /pedidos | Cria pedido com itens | 201, Location | 400, 404, 409 |
| PUT | /pedidos/{id} | Substitui os dados de um pedido pendente | 200 | 400, 404, 409 |
| PATCH | /pedidos/{id} | Efetua transição de status | 200 | 400, 404, 409 |
| DELETE | /pedidos/{id} | Exclui pedido pendente ou cancelado | 204 | 400, 404, 409 |
| POST | /pagamentos | Registra tentativa simulada e retorna o pedido | 200 | 400, 404, 409 |

Os itens são informados na criação ou edição do pedido. O pagamento usa uma coleção de requisições de pagamento, com `pedidoId`, `metodo` (PIX, CARTAO, BOLETO) e `resultado` (APROVADO, RECUSADO, PENDENTE). O estado PAGO é atingido exclusivamente pela aprovação. Um pedido pendente pode ser cancelado, um pago pode ser enviado e um enviado pode ser entregue.

## Partes 2 e 3 — Erros

| Cenário | HTTP | Motivo |
|---|---|---|
| Produto, cliente ou pedido ausente | 404 | O recurso solicitado não existe. |
| Preço negativo, campos faltantes ou enum inválido | 400 | O corpo ou identificador precisa ser corrigido. |
| Produto duplicado, CPF duplicado ou cliente vinculado | 409 | A operação entra em conflito com o registro persistido. |
| Estoque insuficiente, pagamento recusado, pedido já pago ou transição inválida | 409 | A operação conflita com o estado ou resultado de negócio. |
| Falha do banco | 500 | A aplicação não conseguiu executar a operação. |

A API retorna `status`, `mensagem` e `campos` nas falhas tratadas. Erros de validação incluem o nome do campo. As exceções de negócio e integridade não devolvem SQL nem stack trace.

```json
{"status":400,"mensagem":"Verifique os campos informados.","campos":[{"campo":"preco","mensagem":"deve ser maior que ou igual a 0.01"}]}
```

## Parte 4 — Exemplos de uso

Importe a [coleção](naver.postman_collection.json) e execute na ordem em uma API de demonstração vazia. Ela tem exemplos para todos os endpoints, verifica os códigos retornados e guarda os IDs de criação.

```http
POST /api/produtos
Content-Type: application/json

{"nome":"Teclado","categoria":"Periféricos","preco":150.10,"estoque":5}
```

```http
HTTP/1.1 201 Created
Location: /api/produtos/1

{"id":1,"nome":"Teclado","descricao":null,"preco":150.10,"categoria":"Periféricos","estoque":5,"imagemUrl":null}
```

`GET /api/produtos/1` devolve o mesmo JSON em uma resposta 200. Um ID ausente devolve 404, por exemplo `{"status":404,"mensagem":"Produto 999999 não encontrado.","campos":[]}`.

## Partes 5 e 6 — Pipeline e evidências

O [workflow](../.github/workflows/ci.yml) executa em pushes e pull requests. A etapa Java usa Temurin, realiza `mvn verify` e salva JAR e JaCoCo. A etapa web instala o lockfile, executa ESLint, os testes de componentes e o build. A etapa de navegador valida a jornada contra H2 em memória, sem banco ou segredos externos.

As variáveis `DB_URL`, `DB_USER` e `DB_PASSWORD` configuram o processo. As credenciais de um eventual ambiente hospedado ficam no gerenciador de segredos desse ambiente.

| Evidência no GitHub Actions | Estado |
|---|---|
| Push e execução verde | Pendente de publicação |
| Teste quebrado de propósito e execução vermelha | Pendente de execução em branch de teste |
| Correção e novo push | Pendente da etapa anterior |
| Tempo médio | Medir após as execuções remotas |

A equipe pode usar o resultado do workflow como critério de integração de PRs. Os relatórios de teste locais e os logs remotos são evidências distintas.

## Partes 7 e 8 — Execução e fechamento

Siga o [README de execução](../README.md). Use o [relatório de arquitetura](arquitetura.md), o [manual](manual.md) e o [roteiro de apresentação](apresentacao.md) para a demonstração da Aula 16.
