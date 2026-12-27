describe('Checks, radio buttons, Static Dropdown, Dyanmic Dropdown, Visible & invisible', function(){

    it('Test cases for check and uncheck', function(){

        // visiting the website 
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")

        //checking the Single button/box
        cy.get('[name="checkBoxOption1"]').check()
          // Asserting that it is checked or not 
          .should('be.checked')
          //checking it is option 1 or not  - and here we are asserting two time so we already used the should now we can use the And 
          .and('have.value', 'option1')

          // unchecking the button
         cy.get('[name="checkBoxOption1"]').uncheck()
         //asserting it is unchecked or not
         .should('not.be.checked')

         //checking more than one boxes 
         cy.get('input[type="checkbox"]').check(['option2', 'option3'])

    })


    it("Static Drop-Down", function(){
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")

        // drop-down --> .select('keyvalue' or name)
        cy.get('select').select('option3')
        // Assert
        .should('have.value', 'option3')
    })

    it('Daynamic Drop-down',function(){
       cy.visit("https://rahulshettyacademy.com/AutomationPractice/")

       //dyanmic dropdown
       //type -ind in drop down 
       cy.get('#autocomplete').type('ind')
       // itrate to each item
       cy.get('.ui-menu-item div').each(($e1, index,  $list) =>{

        if($e1.text()=='India')
            {
            $e1.click()
        }
       })
       //Assert
       cy.get('#autocomplete').should('have.value', 'India')

    })

    it("Visible and Invisible", function(){
       cy.visit("https://rahulshettyacademy.com/AutomationPractice/")

       cy.get('#show-textbox').click()
       cy.get('#displayed-text').should('be.visible')

       cy.get('#hide-textbox').click()
       cy.get('#displayed-text').should('not.be.visible')
       
    })

    it('Radio buttons', function(){
       cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
       cy.get('[value="radio2"]').check().should('be.checked')

    })
    
})