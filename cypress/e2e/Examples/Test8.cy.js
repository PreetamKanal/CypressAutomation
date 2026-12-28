describe('Handling child windows', () => { // Groups tests for links that open child tabs.
    it('handles a link that opens a child tab', () => { // Defines this child-tab test.
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/') // Opens the page with the child-tab link.
        cy.get('#opentab').invoke('removeAttr', 'target').click() // Removes the new-tab behavior and follows the link in this tab.
        cy.origin('https://www.qaclickacademy.com', () => { // Runs commands on the link's different origin.
            cy.get('#navbarSupportedContent a[href*="about"]').click() // Opens the About page.
            cy.get('.mt-50 h2').should('contain', 'QAClick Academy') // Verifies the About page content.
        }) // Ends the cross-origin command block.
    }) // Ends this test.
}) // Ends the test group.
