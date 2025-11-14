import 'cypress-shadow-dom';
import 'cypress-xpath';

Cypress.Commands.add('login', () => {
    cy.session('login', () => {
      cy.visit('https://login.salesforce.com');
  
      cy.get('#username').type(Cypress.env('username'));
      cy.get('#password').type(Cypress.env('password'), { log: false });
      cy.get('#Login').should('be.visible').click();
  
      cy.origin('https://orgfarm-298113ae95-dev-ed.develop.lightning.force.com', () => {
        cy.url().should('include', '/lightning');
      });
    });
  });
  
  // cypress/support/commands.ts
Cypress.Commands.add('openAppLauncher', () => {
    // Wait for Lightning UI to load
    cy.url().should('include', '/lightning');
  
    // Click App Launcher button (force in case hidden)
    cy.get('button[aria-label="App Launcher"]', { timeout: 15000 })
      .should('be.visible')
      .click({ force: true });
  
    // Click "View All" if it exists
    cy.contains('button', 'View All').then($btn => {
      if ($btn.length) {
        cy.wrap($btn).click({ force: true });
      }
    });
  });

  