//import ConfirmationPage from "../../support/PageObject/ConfirmationPage"
class ConfirmationPage {

    sumbitOrder() {
        // Enter and select the delivery country
        cy.get('#country').type('India')
        // timeout is used to wait for the suggestions to appear before clicking on the desired option
        cy.contains(".suggestions a", 'India', {timeout: 10000}).should('be.visible').click()

        // Accept the terms and submit the purchase
        cy.get('.checkbox-primary').click({force:true})
        cy.get('input[type="submit"]').click()
    }

    AlertMessage() {
        return cy.get('.alert-success')
    }

}
export default ConfirmationPage