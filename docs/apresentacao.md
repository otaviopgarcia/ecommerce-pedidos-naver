# Roteiro de apresentação de Back-end

| Tempo | Demonstração |
|---|---|
| 0 a 1 min | Nome da equipe, objetivo da solução e matriz de contribuições confirmada pelos integrantes. |
| 1 a 5 min | Suba a API e a interface. Cadastre um cliente fictício e dois produtos. Mostre os dados na API e no banco, crie o pedido, simule recusa, tente de novo com Pix aprovado e confira a redução de estoque. |
| 5 a 7 min | Abra o diagrama técnico. Explique a composição de itens, o cálculo pelo servidor, o histórico de status e como a transação evita baixa duplicada. |
| 7 a 9 min | Mostre os resultados do Maven, JaCoCo, os commits da equipe e um PR que passou por revisão. Abra o histórico do workflow após a publicação. |
| 9 a 10 min | Apresente as limitações da demonstração e a participação de cada pessoa. |

Use a coleção Postman como demonstração alternativa de API. Em um H2 de arquivo, a inspeção SQL separada pode ser feita com a aplicação desligada. Na demonstração ao vivo, use o teste de integração ou faça a conferência pelos endpoints se o banco estiver em memória.

Preencha a matriz com as contribuições que cada pessoa efetivamente fez e consegue explicar. Para recuperar as evidências, use `git shortlog -sn --no-merges` e `git log --author="Nome" --oneline`, e confirme os PRs no GitHub.

| Integrante | Aulas ou módulos | Arquivos | Commits e PRs | O que demonstra |
|---|---|---|---|---|
| Otávio Pinheiro Garcia | A confirmar pela equipe | | | |
| Nykolas Guimarães Isler | A confirmar pela equipe | | | |
