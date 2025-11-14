import { defineConfig } from "cypress";

export default defineConfig({
  projectId: 'bmx3xy',
  e2e: {
    baseUrl: "https://login.salesforce.com",
    specPattern: 'cypress/e2e/*.cy.ts',
    //experimentalSessionAndOrigin: true,
    chromeWebSecurity: false,        // required for Salesforce cross-origin
    // defaultCommandTimeout: 20000,    // wait longer for Lightning to load
    // pageLoadTimeout: 60000, 
    experimentalModifyObstructiveThirdPartyCode: true,
    includeShadowDom: true, // 👈 Enable this
     // wait for full page load (login redirect)
    setupNodeEvents(on, config) {
      // node event listeners if needed
    },
  },
  env: {
    username: 'sneha.gupta1723@agentforce.com',
    password: 'passw0rd',
    usernamed: 'sneha.gupta1@brillio.com',
    passwordd: 'passw0rd'
  },
  
});
