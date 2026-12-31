// End to End e-commerce test case
import LoginPage from '../../support/PageObject/LoginPage'
describe('End to End e-commerce test case', () => {

    // Load test data from the fixture before running the test
    // before() hook is used to ensure that the fixture data is available for all tests in this suite
    // before() is a Mocha hook that runs once before all tests in the block
    before(function(){
        cy.fixture('example').then((data) => {
                // Use a regular function to access 'this' context
            this.data = data
            this.loginPage = new LoginPage();

        })
    })

    // mocha is a test framework that provides the structure for writing tests in Cypress. It allows us to define
    // Submit an order and verify the success message
    it('submits an order successfully', function() {

        // Define the product to add to the cart
        const productName = this.data.productName;
        // Open the login page
        this.loginPage.goToLoginPage(Cypress.expose('url'))
        // Use 'this.data' to access the fixture data loaded in the before() hook
         const productPage= this.loginPage.login(this.data.username, this.data.password)
        productPage.pagevalidate()
        productPage.verifyCardLimit()
        productPage.selectProduct(productName)
        productPage.selectFirstProduct()         
        const cartPage = productPage.goTocheckout()
         cartPage.calculateTotalAmount().then((sum) => {
                        expect(sum).to.be.lessThan(200000)
         })
         const confirmationPage = cartPage.checkout()

         confirmationPage.sumbitOrder()
         confirmationPage.AlertMessage().should('contain.text','Success! Thank you! Your order will be delivered in next few weeks :-).')
    })
    
})

