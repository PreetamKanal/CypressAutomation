describe('My second test case', function()
{
    it('second test case', function(){

            cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/');
            cy.get('.search-keyword').type('ca');
            cy.wait(2000);

            cy.get('.products').as('ProductLocator');

            cy.get('@ProductLocator').find('.product').each(($el, index, $list) =>{
                const textveg = $el.find('h4.product-name').text()

                if(textveg.includes('Cashews')){
                    $el.find('button').click();
                }
            })
            cy.get('.cart-icon > img').click()
            //it has direct words - we use contains
            cy.contains('PROCEED TO CHECKOUT').click()
            cy.contains('Place Order').click()

           // cy.get('[style="text-align: right; width: 100%; margin-top: 20px; margin-right: 10px;"] > :nth-child(14)').clcik()
    }

)}


)