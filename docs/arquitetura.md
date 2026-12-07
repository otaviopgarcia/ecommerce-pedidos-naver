# Relatório técnico — NavEr

## Fluxo de uma requisição

```mermaid
flowchart LR
    Tela["React Router e telas React"] --> Servico["Camada fetch em src/services/api.js"]
    Servico --> Http["Spring MVC: DTOs e validação"]
    Http --> Gestao["Serviço transacional GestaoPedidos"]
    Gestao --> Dominio["Domínio: Pedido, Produto e ProcessadorPagamento"]
    Gestao --> Jpa["Spring Data JPA"]
    Jpa --> Db[("H2")]
    Http --> Erro["ErrosApi: resposta JSON"]
```

## Decisões

| Decisão | Justificativa |
|---|---|
| Tailwind via npm | Reutiliza a ferramenta do projeto e concentra aparência de painéis, ações e campos em classes compartilhadas. Grades em um, dois e três cartões respondem às larguras de celular, tablet e desktop. |
| Context API para o carrinho | O estado precisa atravessar catálogo, menu e checkout. O armazenamento local conserva o carrinho após recarregar. Clientes, produtos e pedidos são consultados na API. |
| React Router | Catálogo, carrinho, checkout e gestão têm URLs próprias. Produto e pedido usam rotas dinâmicas. A rota curinga cobre endereços inexistentes no Vite. |
| Fetch e estados de consulta | A camada de serviço concentra URL, JSON e erros. As telas controlam carregamento, edição e feedback. O proxy de desenvolvimento e a imagem de deploy mantêm interface e API na mesma origem. |
| DTOs e entidades JPA separados | Mantém o contrato estável frente a mudanças no mapeamento e conserva o domínio Java existente, inclusive composição de itens e pagamento polimórfico. |
| Preço e estoque no servidor | A API calcula o total com BigDecimal e guarda preço e descrição de cada item na criação. Na aprovação, trava pedido e produtos em ordem estável, valida estoque e grava pagamento, baixa de estoque e histórico na mesma transação. |
| Exercício JDBC isolado | O esquema e os DAOs da Aula 13 ficam separados do banco JPA. O teste exercita item persistido, commit e rollback do estoque. |

## Modelo persistido

```mermaid
erDiagram
    CLIENTE ||--o{ PEDIDO : solicita
    PEDIDO ||--|{ ITEM_PEDIDO : compoe
    PEDIDO ||--|{ EVENTO_PEDIDO : registra
    PRODUTO ||..o{ ITEM_PEDIDO : referencia-historica
```

O item mantém um retrato do produto para consulta histórica após a exclusão do cadastro. Pedidos pendentes com um item removido recebem conflito no pagamento. Clientes vinculados a pedidos são protegidos pela chave estrangeira. A aplicação simula Pix, cartão e boleto com o mesmo contrato de processamento, sem coletar dados de cartão.
