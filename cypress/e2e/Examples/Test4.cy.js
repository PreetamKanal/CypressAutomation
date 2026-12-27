describe('Alert handling',function(){

    it('Alert handling',function(){
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        //Alert button click 
        cy.get('#alertbtn').click()
        //Confirm button click
        cy.get('#confirmbtn').click()

        //Alert handling - Cypress automatically handles alerts and confirms, so we can use the 'window:alert' and 'window:confirm' events to assert the alert text.
        cy.on('window:alert', (str) => {
            expect(str).to.equal('Hello , share this practice page and share your knowledge')
        })

        cy.on('window:confirm', (str) => {

            expect(str).to.equal('Hello , Are you sure you want to confirm?')
        })
    })
})