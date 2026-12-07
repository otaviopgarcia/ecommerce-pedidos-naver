# Verificação de acessibilidade

O teste `front/e2e/compra.spec.js` navegou no Chrome com backend e interface em execução. O axe-core verificou o catálogo com as regras WCAG 2 A, AA e WCAG 2.1 AA selecionadas.

| Largura | Resultado automatizado | Evidência |
|---|---|---|
| 390 px | 0 violações sinalizadas. Sem rolagem horizontal. | [Catálogo em celular](capturas/catalogo-390.png) |
| 768 px | 0 violações sinalizadas. Sem rolagem horizontal. | [Catálogo em tablet](capturas/catalogo-768.png) |
| 1280 px | 0 violações sinalizadas. Sem rolagem horizontal. | [Catálogo em desktop](capturas/catalogo-1280.png) |

A interface usa `lang="pt-BR"`, rótulos ligados aos controles, regiões semânticas, foco visível, texto alternativo nas fotos, nomes acessíveis para os botões de quantidade e regiões vivas para feedback. O laranja dos botões principais e da navegação foi escurecido para melhorar o contraste. O teste automatizado cobre o catálogo nas três larguras. A conformidade completa exige avaliação manual com teclado e leitor de tela nas demais telas.
