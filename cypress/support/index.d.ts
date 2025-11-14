declare namespace Cypress {
    interface Chainable {
      login(): Chainable<void>;
    }
  }
 
  declare namespace Cypress {
    interface Chainable {
      openAppLauncher(): Chainable<void>;
    }
  }

  declare namespace Cypress {
    interface Chainable {
      selectPicklist(option: string): Chainable<void>;
    }
    }
