# Backend — API NavEr

API REST do sistema de gestão de pedidos, construída com Java 17, Spring Boot, Spring Data JPA e H2. O módulo Maven está em `back/ecommerce-pedidos-naver`.

## Pré-requisitos

- JDK 17 ou superior
- Maven 3.9 ou superior

## Executar localmente

No PowerShell, na raiz do repositório:

```powershell
cd .\back\ecommerce-pedidos-naver
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```

O backend fica disponível em `http://127.0.0.1:18081`. A interface web usa essa URL por padrão para chamadas à API. Para ver os endpoints disponíveis, consulte o [contrato da API](../docs/api.md).

O perfil `local` habilita o console H2 em [http://127.0.0.1:18081/h2-console](http://127.0.0.1:18081/h2-console). Na tela de conexão, informe:

| Campo | Valor |
|---|---|
| JDBC URL | `jdbc:h2:mem:naver_web` |
| User Name | `sa` |
| Password | deixe em branco |

O banco padrão fica em memória e é recriado vazio quando a aplicação reinicia.

### Persistir os dados em arquivo

Para manter os dados entre inicializações, execute no PowerShell, ainda dentro de `back/ecommerce-pedidos-naver`:

```powershell
New-Item -ItemType Directory -Force .data
$env:DB_URL = "jdbc:h2:file:./.data/naver"
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```

As variáveis `DB_USER` e `DB_PASSWORD` permitem configurar as credenciais. A pasta `.data` é ignorada pelo Git. O console H2 é apenas para desenvolvimento local; não o habilite em ambientes publicados.

Para encerrar a aplicação, use `Ctrl+C` no terminal em que o Maven está rodando. Se a porta 18081 já estiver ocupada, encerre a outra aplicação que a utiliza antes de iniciar este backend.

## Testes

Na pasta `back/ecommerce-pedidos-naver`, execute:

```powershell
mvn verify
```

O comando compila a aplicação, executa os testes unitários e de integração e gera o relatório JaCoCo em `target/site/jacoco/index.html`.

## Organização do código

- `src/main/java/com/ecommerce/pedidos/naver/modelo`: entidades e modelos de domínio.
- `src/main/java/com/ecommerce/pedidos/naver/web`: endpoints, contratos e repositórios da API.
- `src/main/java/com/ecommerce/pedidos/naver/servico`: regras de negócio e pagamentos.
- `src/main/java/com/ecommerce/pedidos/naver/persistencia`: exercícios e acesso JDBC legado.
- `src/main/resources`: configuração Spring e script SQL de exercício.
- `src/test/java`: testes de domínio, persistência, fluxo e API.

O Hibernate cria e atualiza o esquema conforme as entidades. O `schema.sql` é mantido como exercício JDBC e não é executado automaticamente pela aplicação principal.

## Documentação relacionada

- [README principal e execução integrada](../README.md)
- [Manual do usuário](../docs/manual.md)
- [Contrato e exemplos da API](../docs/api.md)
