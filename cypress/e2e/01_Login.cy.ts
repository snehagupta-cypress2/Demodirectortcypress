describe('Salesforce Login', () => {
  it('passes', () => {
    cy.visit('https://login.salesforce.com');

      cy.get('#username').type(Cypress.env('username'));
      cy.get('#password').type(Cypress.env('password'), { log: false });
      cy.get('#Login').click();

      // Click on the Accounts tab
      cy.get('one-app-nav-bar-item-root[data-id="Account"]')
      .shadow()
      .find('a') // or whatever the clickable element is
      .click();    

      //Open the new Account Creation
      cy.get('div[title="New"]').should('be.visible').click();

      // Fill in the account details
      const randomNum = Math.floor(Math.random() * 10000);
      const accountName = `DEMO${randomNum}`;
      cy.get('input[name="Name"]').type(accountName);
      cy.get('input[name="Phone"]').type('1234567890');
      cy.get('input[name="AccountNumber"]').type('Acc12345');
      cy.get('input[name="Website"]').type('www.testaccount.com');      
      cy.get('button[name="SaveEdit"]').click();
     cy.wait(6000); // wait for 6 seconds to ensure the account is created

  //cy.visit('https://orgfarm-298113ae95-dev-ed.develop.lightning.force.com/Account');

     // Wait for the page to load and capture the current URL
      cy.url().then((url) => {
      cy.log(`Account URL: ${url}`); // Log the account URL for debugging

      // Ensure we are on the "Related" tab
      cy.contains('Related', { timeout: 10000 }).should('be.visible');

      // Navigate to the "Contacts" section
      cy.get('span[title="Contacts"]').click();

      // Click on "New Contact"
cy.get('button[name="NewContact"]').should('be.visible').eq(1).click(); // Click the New button
  
      // Fill in the contact details
      const contactLastName = `TestContact ${randomNum}`;
      const contactFirstName = `FirstName${randomNum}`;
      cy.get('input[name="lastName"]').type(contactLastName);
      cy.get('input[name="firstName"]').type(contactFirstName);
      cy.get('input[name="Phone"]').type('9876543210');
      cy.get('input[name="Email"]').type(`test${randomNum}@example.com`);
  
      // Save the new contact
      cy.get('button[name="SaveEdit"]').should('be.visible').click();
      // Verify that the contact was created successfully
      cy.contains(contactLastName).should('be.visible');

      // Click on the Accounts tab and enter the created account
            cy.get('one-app-nav-bar-item-root[data-id="Account"]')
            .shadow()
            .find('a') // or whatever the clickable element is
            .click();  
    
            cy.get('input.slds-input[type="search"]').type(accountName + '{enter}', { force: true });
            
              cy.contains('a.slds-truncate', accountName).click();

              
}); 
});
});