describe('mouse hover',function(){

    it('mouse hover',function(){
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        //Mouse hover
        cy.get('.mouse-hover-content').invoke('show')
        //Click on the link that appears after hovering and force the click action
        // Use {force: true} to click on the link even if it's not visible
        cy.contains('Top').click({force:true})
        //Assert that the URL includes 'top'
        cy.url().should('include','top')
})
})
