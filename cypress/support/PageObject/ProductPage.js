import CartPage from './CartPage'
class ProductPage {

    pagevalidate() {
        cy.contains('Shop Name').should('be.visible')
    }

    verifyCardLimit() {
      cy.get('app-card').should('have.length', 4)

    }

    selectFirstProduct() {
                cy.get('app-card').eq(0).find('button', 'Add to Cart').click()
    }

    goTocheckout() {
                cy.contains('a','Checkout').click()
                return new CartPage(); // Return an instance of the CartPage class after clicking on Checkout
    }
    
    selectProduct(productName) {
        cy.get('app-card').filter(`:contains("${productName}")`)
        .then($el => {
            cy.wrap($el).should('have.length', 1)
            cy.wrap($el).find('button', 'Add to Cart').click()
        })
    }

}
export default ProductPage
