describe('Salesforce Login Demo', () => {
    it('passes', () => {
      cy.visit('https://login.salesforce.com');
  
        cy.get('#username').type(Cypress.env('usernamed'));
        cy.get('#password').type(Cypress.env('passwordd'), { log: false });
        cy.get('#Login').click();
        
          cy.wait(60000);
  //         //Open the App Launcher and click on Sales tab
  //         cy.get('button[title="App Launcher"]').click();
          
  //  //Search and select Sales App
  //  cy.get('input[placeholder="Search apps and items..."]').type('Sales{enter}');
  //  cy.wait(2000);
  //  cy.get('a[data-label="Sales"]', { timeout: 20000 }).click();
  
    //Click on the tab GM DEMO 30092
    cy.get('one-app-nav-bar-item-root[data-target-selection-name="sfdc:TabDefinition.GMF_Demo_666"] a',
      { timeout: 30000 }).should('be.visible').click();
      cy.wait(5000);

  // Verify correct tab is open
  cy.url().should('include', '/lightning/n/GMF_Demo_666');
    cy.contains('GM Demo 30092').should('exist');

//Pick a Vehicle from the list
    
cy.get('button[aria-label="Year"]').click();
cy.get('lightning-base-combobox-item[data-value="2026"]').click();
cy.wait(2000);
cy.get('button[aria-label="Brand"]').click();
cy.get('lightning-base-combobox-item[data-value="Chevrolet"]').click();
cy.wait(2000);
cy.get('button[aria-label="Model"]').click();
cy.get('lightning-base-combobox-item[data-value="Equinox"]').click();
cy.wait(2000);
cy.get('button[aria-label="Trim"]').click();
cy.get('lightning-base-combobox-item[data-value="LS"]').click();
cy.wait(2000);
cy.get('button[aria-label="Type"]').click();
cy.get('lightning-base-combobox-item[data-value="Sedan"]').click();
cy.wait(2000);

//Pick a Dealer
cy.get('input[name="dealer.city"]').should('be.visible').type('Pune');
cy.get('button[aria-label="State"]').first().click();
cy.get('lightning-base-combobox-item[data-value="AL"]').click();
cy.wait(2000);
cy.get('input[name="dealer.zip"]').should('be.visible').type('12345');

//Personal Information
cy.contains('label', 'First Name')
.parent()
.find('input')
.should('be.visible')
.type('Kaira');

cy.contains('label', 'Last Name')
.parent()
.find('input')
.should('be.visible')
.type('Gupta');

cy.contains('label', 'Email')
.parent()
.find('input[name="personal.email"]')
.should('be.visible')
.type('kaira@example.com');

cy.contains('label', 'Confirm Email')
.parent()
.find('input[name="personal.confirmEmail"]')
.should('be.visible')
.type('kaira@example.com');

cy.contains('label', 'Phone')
.parent()
.find('input[name="personal.phone"]')
.should('be.visible')
.type('9673994567');

cy.contains('label', 'Date of Birth')
.parent()
.find('input[name="personal.dob"]')
.should('be.visible')
.type('01-Jan-1988');
  
cy.contains('label', 'Social Security Number')
.parent()
.find('input[name="personal.ssn"]')
.should('be.visible')
.type('023456789');

// Residence address
cy.get('button[aria-label="Residence Type"]').first().click();
cy.get('lightning-base-combobox-item[data-value="Own / No Mortgage"]').click();
cy.wait(2000);

cy.contains('label', 'Street Address')
.parent()
.find('input[name="residence.street"]')
.should('be.visible')
.type('Royal Imperio');

cy.contains('label', 'Unit')
.parent()
.find('input[name="residence.unit"]')
.should('be.visible')
.type('C-103');

cy.get('input[name="residence.zip"]').type('12345');
cy.get('input[name="residence.city"]').should('be.visible').type('Pune');

// cy.get('button[aria-label="State"]').click();
// // Wait for dropdown to be visible
// cy.get('lightning-base-combobox-item[data-value="AL"]')
//   .should('be.visible')
//   .click();

  cy.get('input[name="residence.monthly"]').should('be.visible').type('95000.00');
  cy.get('button[aria-label="Time at Address"]').first().click();
cy.get('lightning-base-combobox-item[data-value="2 to 3 Years"]').click();
cy.wait(2000);

// Income Details
// cy.get('button[aria-label="Employment Status"]').first().click();
// cy.get('lightning-base-combobox-item[data-value="Full Time"]').click();
// cy.wait(2000);

cy.contains('label', 'Job Title')
.parent()
.find('input[name="income.title"]')
.should('be.visible')
.type('QA Manager');

cy.contains('label', 'Employer Name')
.parent()
.find('input[name="income.employer"]')
.should('be.visible')
.type('GMF Financial');

cy.contains('label', 'Employer Phone')
.parent()
.find('input[name="income.employerPhone"]')
.should('be.visible')
.type('9967399453');

cy.get('input[name="income.monthly"]').should('be.visible').type('100000.00');

// cy.get('button[aria-label="Length of Employment"]')
// cy.contains('lightning-base-combobox-item[data-value="2+ Years"]')
//   .should('be.visible')
//   .click();

  //Disclosures
  cy.get('span.slds-checkbox_faux').first().click({ force: true }); 

  // Submit button 
  
cy.get('button.slds-button.slds-button_brand')
.contains('Submit')
.should('be.visible')
.click();
cy.wait(5000);


cy.get('a.slds-context-bar__label-action.dndItem')
      .contains('Loan Appss Raw Data')
      .click();

    // Optional: Verify that the tab content loaded
    cy.url().should('include', '/lightning/o/Loan_App_Raw_Data__c/home')
    
    // Step: Wait for the list to load and get the first record
    cy.get('table')
      .find('a.slds-truncate')
      .first()
      .should('be.visible')
      .then(($link) => {
        const recordUrl = $link.attr('href');
        cy.log(`Opening newly created record: ${recordUrl}`);
        cy.visit(recordUrl!);
      });

    // Step: Verify the record page loaded
    cy.url().should('include', '/lightning/r/');
    cy.get('h1').should('exist');

    });
});