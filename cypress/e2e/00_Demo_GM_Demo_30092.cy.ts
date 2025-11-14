describe('Salesforce Login Demo', () => {
    it('passes', () => {
      cy.visit('https://login.salesforce.com');
  
        cy.get('#username').type(Cypress.env('usernamed'));
        cy.get('#password').type(Cypress.env('passwordd'), { log: false });
        cy.get('#Login').click();
        
          cy.wait(5000);
          //Open the App Launcher and click on Sales tab
          cy.get('button[title="App Launcher"]').click();
          
   //Search and select Sales App
   cy.get('input[placeholder="Search apps and items..."]').type('Sales{enter}');
   cy.wait(2000);
   //cy.get('a[data-label="Sales"]', { timeout: 20000 }).click();

  
    //Click on the tab GM DEMO 30092
    cy.get('one-app-nav-bar-item-root[data-target-selection-name="sfdc:TabDefinition.GM_Demo_30092"] a',
      { timeout: 30000 }).should('be.visible').click();
      cy.wait(5000);

  // Verify correct tab is open
  cy.url().should('include', '/lightning/n/GM_Demo_30092');
    cy.contains('GM Demo 30092').should('exist');

    //Vehicle Data 
    cy.contains('span.slds-radio_faux', 'New').click({ force: true });
    //cy.get('#dropdown-element-170').contains('2026').click();
    // cy.get('#combobox-button-170').should('be.visible').click();
    // cy.contains('span', '2026').click();

   //Pick a Dealer data 
cy.contains('City / State')
.parent()
.find('input[name="dealerCityState"]')
.should('be.visible')
.type('Pune');

cy.contains('label', 'ZIP Code')
  .parent()
  .find('input')
  .should('be.visible')
  .type('12345');

  cy.get('.dealer-search-btn button.slds-button_brand').click();
  cy.wait(2000);

  // Personal information
  
cy.contains('label', 'First Name')
.parent()
.find('input')
.should('be.visible')
.type('Sneha')

  
cy.contains('label', 'Last Name')
.parent()
.find('input')
.should('be.visible')
.type('Gupta')
  
cy.contains('label', 'Email Address')
.parent()
.find('input[name="email"]')
.should('be.visible')
.type('sneha@example.com');
 
cy.contains('label', 'Phone Number')
.parent()
.find('input[name="phone"]')
.should('be.visible')
.type('9673994567');

cy.contains('label', 'Date of Birth')
.parent()
.find('input[name="dob"]')
.should('be.visible')
.type('01-Jan-1988');
  
cy.contains('label', 'Social Security Number')
.parent()
.find('input[name="ssn"]')
.should('be.visible')
.type('123456789');

//Residential Address
cy.contains('label', 'Street Address')
.parent()
.find('input[name="street"]')
.should('be.visible')
.type('Royal Imperio');

cy.contains('label', 'Unit (optional)')
.parent()
.find('input[name="unit"]')
.should('be.visible')
.type('C-103');

cy.get('input[name="zip"]').type('12345');

cy.get('input[name="city"]').should('be.visible').type('Pune');


// cy.get('button[aria-label="State"]').click();
// // Wait for dropdown to be visible
// cy.get('lightning-base-combobox-item[data-value="AL"]', { force: true })
//   .should('be.visible')
//   .click();


  //Income Details 
  cy.get('input[name="income"]').should('be.visible').type('95000.00');
  cy.get('span.slds-checkbox_faux').first().click({ force: true });    

  // Submit Appliction
  cy.contains('button', 'SUBMIT APPLICATION').eq(0).click();
    });
});
