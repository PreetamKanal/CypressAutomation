describe('Handling Web table ', function() 
{
 
it('Web table handling',function() {
 
//Visit the page
cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
 // Get the table rows and iterate through each row to find the desired text
cy.get('tr td:nth-child(2)').each(($e1, index, $list) => {
 // Get the text of the current cell
    const text=$e1.text()
    // Check if the text includes "Python"
    if(text.includes("Python"))
    {
       // If it does, get the next cell in the same row and assert its text
        cy.get("tr td:nth-child(2)").eq(index).next().then(function(price)
        {
            // Get the text of the price cell and assert that it equals '26'
         const priceText=   price.text()
         expect(priceText).to.equal('25')
        })
    }
 
})
 
 
})
 
 
})
 
