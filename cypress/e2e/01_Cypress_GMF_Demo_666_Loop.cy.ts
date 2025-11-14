
describe('Salesforce Loan Application Flow', () => {
    beforeEach(() => {
      cy.fixture('loan_application_test_cases.json').then((data) => {
        cy.wrap(data).as('testCases');
      });
    });
    
    it.only('should run both positive and negative flows', function () {
    cy.visit('https://login.salesforce.com');
    
          cy.get('#username').type(Cypress.env('usernamed'));
          cy.get('#password').type(Cypress.env('passwordd'), { log: false });
          cy.get('#Login').click();
            cy.wait(30000); 
            cy.get('one-app-nav-bar-item-root[data-target-selection-name="sfdc:TabDefinition.GMF_Demo_666"] a')
            .should('be.visible')
            .click();
    
          cy.url().should('include', '/lightning/n/GMF_Demo_666');
          cy.contains('GM Demo 30092').should('exist');
    
        this.testCases.forEach((test) => {      
        // Vehicle selection
        cy.get('button[aria-label="Year"]').click();
        cy.get(`lightning-base-combobox-item[data-value="${test.vehicle.year}"]`).click();
//         cy.get('button[aria-label="Year"]').click();
//          cy.get('lightning-base-combobox-item[data-value="${test.vehicle.year}]').click();
        cy.wait(2000);
        cy.get('button[aria-label="Brand"]').click();
        cy.get(`lightning-base-combobox-item[data-value="${test.vehicle.brand}"]`).click();
        cy.get('button[aria-label="Model"]').click();
        cy.get(`lightning-base-combobox-item[data-value="${test.vehicle.model}"]`).click();
        cy.get('button[aria-label="Trim"]').click();
        cy.get(`lightning-base-combobox-item[data-value="${test.vehicle.trim}"]`).click();
        cy.get('button[aria-label="Type"]').click();
        cy.get(`lightning-base-combobox-item[data-value="${test.vehicle.type}"]`).click();
  
        // Dealer info
        cy.get('input[name="dealer.city"]').type(test.dealer.city);
        cy.get('button[aria-label="State"]').first().click();
        cy.get(`lightning-base-combobox-item[data-value="${test.dealer.state}"]`).click();
        cy.get('input[name="dealer.zip"]').type(test.dealer.zip);
  
        // Personal Info
        cy.get('input[name="personal.email"]').type(test.personalInfo.email);
        cy.get('input[name="personal.confirmEmail"]').type(test.personalInfo.confirmEmail);
        cy.get('input[name="personal.phone"]').type(test.personalInfo.phone);
        cy.get('input[name="personal.dob"]').type(test.personalInfo.dob);
        cy.get('input[name="personal.ssn"]').type(test.personalInfo.ssn);
  
        cy.contains('label', 'First Name').parent().find('input').type(test.personalInfo.firstName);
        cy.contains('label', 'Last Name').parent().find('input').type(test.personalInfo.lastName);
  
        // Residence Info
        cy.get('button[aria-label="Residence Type"]').first().click();
        cy.get(`lightning-base-combobox-item[data-value="${test.residence.type}"]`).click();
        cy.get('input[name="residence.street"]').type(test.residence.street);
        cy.get('input[name="residence.unit"]').type(test.residence.unit);
        cy.get('input[name="residence.zip"]').type(test.residence.zip);
        cy.get('input[name="residence.city"]').type(test.residence.city);
        cy.get('input[name="residence.monthly"]').type(test.residence.monthly);
        cy.get('button[aria-label="Time at Address"]').first().click();
        cy.get(`lightning-base-combobox-item[data-value="${test.residence.timeAtAddress}"]`).click();
  
        // Income Info
        // cy.get('button[aria-label="Employment Status"]').click();
        // cy.get(`lightning-base-combobox-item[data-value="${test.employmentStatus}"]`).click();
        cy.get('input[name="income.title"]').type(test.income.title);
        //cy.contains('label', 'Job Title').parent().find('input[name="income.title"]').should('be.visible').type(test.income.title);
        cy.get('input[name="income.employer"]').type(test.income.employer);
        cy.get('input[name="income.employerPhone"]').type(test.income.employerPhone);
        cy.get('input[name="income.monthly"]').type(test.income.monthly);
        cy.wait(2000);
        // Disclosures
        cy.get('span.slds-checkbox_faux').first().click({ force: true });           
          cy.wait(1000);
        // Submit
        cy.get('button.slds-button.slds-button_brand')
          .contains('Submit')
          .should('be.visible')
          .click();
  
        cy.wait(5000);
    });
        // Post-submission check
        cy.get('a.slds-context-bar__label-action.dndItem')
          .contains('Loan Appss Raw Data')
          .click();
  
        cy.url().should('include', '/lightning/o/Loan_App_Raw_Data__c/home');
    });
    });
