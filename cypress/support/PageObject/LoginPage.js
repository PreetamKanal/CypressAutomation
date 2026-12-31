import productPage from './ProductPage'
class LoginPage {

    goToLoginPage(url) {
        cy.visit(url)
    }

    login(username, password) {
        cy.get('#username').type(username)
        cy.get('#password').type(password)
        cy.get('#signInBtn').click()
        return new productPage(); // Return an instance of the productPage class after successful login
    }

}
export default LoginPage