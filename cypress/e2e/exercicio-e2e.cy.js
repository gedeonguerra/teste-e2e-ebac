/// <reference types="cypress" />

describe('Automação E2E - Fluxo de Compra Completo', () => {

    beforeEach(() => {
        // Login usando comando customizado e fixture
        cy.fixture('dadosCompra').then((dados) => {
            cy.login(dados.usuario, dados.senha)
        })
    })

    it('Deve realizar uma compra completa de ponta a ponta', () => {
        // 1. Ir para página de produtos
        cy.visit('produtos')

        // 2. Selecionar o segundo produto da lista
        cy.get('.product-block').eq(1).click()

        // 3. Escolher variações do produto (tamanho e cor)
        cy.get("[title='XS']").click()
        cy.get("[title='Yellow']").click()

        // 4. Adicionar ao carrinho
        cy.get('.single_add_to_cart_button').click()

        // 5. Ir para o carrinho pelo botão da mensagem
        cy.get('.woocommerce-message > .button').should('be.visible').click()

        // 6. Finalizar compra
        cy.get('.checkout-button').click()

        // 7. Preencher dados de faturamento usando fixture
        cy.fixture('dadosCompra').then((dados) => {
            cy.get('#billing_first_name').clear().type(dados.nome)
            cy.get('#billing_last_name').clear().type(dados.sobrenome)
            cy.get('#billing_company').clear().type(dados.empresa)
            
            // Selecionar país
            cy.get('#select2-billing_country-container').click()
            cy.get('.select2-search__field').type('Brasil{enter}')
            
            cy.get('#billing_address_1').clear().type(dados.endereco)
            cy.get('#billing_address_2').clear().type(dados.numero)
            cy.get('#billing_city').clear().type(dados.cidade)
            
            // Selecionar estado
            cy.get('#select2-billing_state-container').click()
            cy.get('.select2-search__field').type('São Paulo{enter}')
            
            cy.get('#billing_postcode').clear().type(dados.cep)
            cy.get('#billing_phone').clear().type(dados.telefone)
            cy.get('#billing_email').clear().type(dados.usuario)
        })

        // 8. Aceitar termos e finalizar pedido
        cy.get('#terms').check()
        cy.get('#place_order').click()

        // 9. Validar pedido realizado com sucesso
        cy.get('.woocommerce-notice')
            .should('contain', 'Obrigado. Seu pedido foi recebido.')
    })
})