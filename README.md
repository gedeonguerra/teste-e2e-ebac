# EBAC Shop — Testes E2E com Cypress
> Projeto de estudo/exercício de curso — mantido como registro de aprendizado.

Testes E2E automatizados com Cypress sobre a [EBAC Shop](http://lojaebac.ebaconline.art.br/), uma loja WooCommerce fake usada para prática de automação, cobrindo login e o fluxo completo de compra (seleção de produto, variações, carrinho e checkout).

## Stack
- [Cypress](https://www.cypress.io/)
- EBAC Shop (WooCommerce, app fake para testes)

## Estrutura
```
cypress/
├── e2e/
│   ├── login.cy.js
│   └── exercicio-e2e.cy.js
├── fixtures/
│   ├── perfil.json
│   └── dadosCompra.json
└── support/
    ├── commands.js         # cy.login() customizado
    └── page_objects/
```

## Cenários cobertos
- Login com comando customizado e com fixture
- Fluxo de compra completo: seleção de produto e variações (tamanho/cor), carrinho, preenchimento de endereço de faturamento, aceite de termos e confirmação de pedido

## Como rodar
```bash
npm install
npx cypress open    # ou: npx cypress run
```
