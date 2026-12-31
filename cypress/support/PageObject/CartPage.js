import confirmationPage from "./ConfirmationPage";
class CartPage {

    calculateTotalAmount() {
        let sum = 0;
        return cy.get('tr td:nth-child(4) strong').each(($el) => {
            const amount = $el.text().split(' ')[1].trim()
            sum += Number(amount)
        }).then(() => {
            return sum;
        })
    }

    checkout() {
                cy.contains('button','Checkout').click()
                return new confirmationPage(); 
    }



}
export default CartPage