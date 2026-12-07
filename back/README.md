# Desenvolvimento Back-End

O módulo Java e o `pom.xml` ficam em `back/ecommerce-pedidos-naver`. Nessa pasta, execute `mvn spring-boot:run "-Dspring-boot.run.profiles=local"` para iniciar a API com o console H2 local em `http://127.0.0.1:18081/h2-console`; use JDBC URL `jdbc:h2:mem:naver_web`, usuário `sa` e senha vazia. Execute `mvn verify` para rodar a suíte com JaCoCo. Consulte o [README principal](../README.md) e o [contrato da API](../docs/api.md) para configuração, endpoints e exemplos.
