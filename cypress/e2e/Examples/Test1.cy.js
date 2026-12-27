describe('My first test', function(){

it('My first testCase', function()
{

    cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
    cy.get('.search-keyword').type('ca');
    cy.get('.search').click();

    // printing in log
    cy.get('.brand').then(function(logoelement)
    {
        cy.log(logoelement.text())

    })

    //Assert if log text is correctly displayed.
    cy.get('.brand').should('have.text', "GREENKART")
});

});