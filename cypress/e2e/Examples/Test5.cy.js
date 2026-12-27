describe('Handling Child Windows', () => {
    it('Should handle child window', () => {
      
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/");
 
        // Remove the 'target' attribute from the link to open it in the same tab
       cy.get("#opentab").invoke('removeAttr','target').click();
       // Use cy.origin to handle the new domain
       cy.origin("https://www.qaclickacademy.com",()=>
       {
        // Perform actions on the new domain
        cy.get("#navbarSupportedContent a[href*='about']").click();
        // Assert that the new page contains the expected content
        cy.get(".mt-50 h2").should('contain','QAClick Academy');
 
       })

    });
 
});