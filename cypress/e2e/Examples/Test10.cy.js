// <reference types="cypress" />
// <reference types="cypress-iframe" />
describe('Calendar test',()=>
{
 
    it('Verify date selection',()=>{
 
        const monthNumber = "6";
        const date = "15";
        const year = "2027";
        const expectedList = [monthNumber,date,year];
 
        cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/offers");
        cy.wait(5000)
        //Click on the calendar input field to open the date picker
        cy.get(".react-date-picker__inputGroup").click();
        //Click on the calendar navigation label to switch to year selection mode
        cy.get(".react-calendar__navigation__label").click();
        //Click on the year button to open the year selection view
        cy.get(".react-calendar__navigation__label").click();
        //Click on the desired year, month, and date to select the date
        cy.contains("button",year).click();
        //Click on the desired month based on the month number (subtracting 1 for zero-based index)
        cy.get(".react-calendar__year-view__months__month").eq(Number(monthNumber)-1).click();
        //Click on the desired date to select it
        cy.contains("abbr",date).click();
 
        //Assertion to verify that the selected date is displayed correctly in the input field
        cy.get(".react-date-picker__inputGroup__input").each(($el,index)=>
        {
            //Assertion to verify that the selected date is displayed correctly in the input field
            cy.wrap($el).invoke('val').should('eq',expectedList[index]);
        }
        )     

    })
})