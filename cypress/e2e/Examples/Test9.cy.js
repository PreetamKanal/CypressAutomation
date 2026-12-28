// handling Frames in Cypress
// reference types="cypress" />
// reference types="cypress-iframe" />

import 'cypress-iframe'

// Cypress does not have built-in support for handling frames, 
// but you can use the `cy.frameLoaded()` and `cy.iframe()` commands from the `cypress-iframe` plugin to interact with frames.
describe('Handling Frames in Cypress', () => {
    // This test demonstrates how to handle frames using the `cypress-iframe` plugin.
    it('Handles a frame', () => {
        // Visit the page that contains the frame.
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/') 
        // Load the frame and interact with its content.
        cy.frameLoaded('#courses-iframe')
        // Use `cy.iframe()` to access the frame's content and perform actions.
        cy.iframe().find("a[href*='mentorship']").eq(0).click()
        // Verify that the frame's content has changed as expected.
        cy.iframe().find("h1[class*='pricing-title']").should('have.length',2)
    })
})
