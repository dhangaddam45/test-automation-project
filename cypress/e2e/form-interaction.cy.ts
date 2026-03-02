describe('CheckBox & Radio Button Practice Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('Radio Button Tests - Years of Experience', () => {
    it('Should select "1 year" radio button', () => {
      cy.get('input[id="experience_1"]')
        .should('exist')
        .click()
        .should('be.checked');
    });

    it('Should select "2 years" radio button', () => {
      cy.get('input[id="experience_2"]')
        .click()
        .should('be.checked');
    });

    it('Should select "3 years" radio button', () => {
      cy.get('input[id="experience_3"]')
        .click()
        .should('be.checked');
    });

    it('Should select "4 years" radio button', () => {
      cy.get('input[id="experience_4"]')
        .click()
        .should('be.checked');
    });

    it('Should select "None" radio button', () => {
      cy.get('input[id="experience_none"]')
        .click()
        .should('be.checked');
    });

    it('Should only allow one radio button selected at a time', () => {
      cy.get('input[id="experience_1"]').click();
      cy.get('input[id="experience_1"]').should('be.checked');
      
      cy.get('input[id="experience_2"]').click();
      cy.get('input[id="experience_1"]').should('not.be.checked');
      cy.get('input[id="experience_2"]').should('be.checked');
    });
  });

  describe('CheckBox Tests - Automation Tools', () => {
    it('Should select Selenium Webdriver checkbox', () => {
      cy.get('input[id="tool_selenium"]')
        .click()
        .should('be.checked');
    });

    it('Should select multiple checkboxes', () => {
      cy.get('input[id="tool_selenium"]').click();
      cy.get('input[id="tool_cucumber"]').click();
      cy.get('input[id="tool_testng"]').click();

      cy.get('input[id="tool_selenium"]').should('be.checked');
      cy.get('input[id="tool_cucumber"]').should('be.checked');
      cy.get('input[id="tool_testng"]').should('be.checked');
    });

    it('Should uncheck a checkbox', () => {
      cy.get('input[id="tool_mabl"]').click();
      cy.get('input[id="tool_mabl"]').should('be.checked');
      cy.get('input[id="tool_mabl"]').click();
      cy.get('input[id="tool_mabl"]').should('not.be.checked');
    });

    it('Should select all automation tools', () => {
      const tools = ['selenium', 'cucumber', 'testng', 'serenity', 'mabl', 'testim', 'none'];
      
      tools.forEach(tool => {
        cy.get(`input[id="tool_${tool}"]`).click();
      });

      tools.forEach(tool => {
        cy.get(`input[id="tool_${tool}"]`).should('be.checked');
      });
    });
  });

  describe('Form Submission Tests', () => {
    it('Should show error when submitting without selecting experience', () => {
      cy.get('input[id="tool_selenium"]').click();
      cy.get('#submitFormBtn').click();
      cy.get('#formMessage').should('contain', 'Please select your years of experience');
    });

    it('Should show error when submitting without selecting tools', () => {
      cy.get('input[id="experience_2"]').click();
      cy.get('#submitFormBtn').click();
      cy.get('#formMessage').should('contain', 'Please select at least one automation tool');
    });

    it('Should successfully submit form with all required fields', () => {
      cy.get('input[id="experience_3"]').click();
      cy.get('input[id="tool_selenium"]').click();
      cy.get('input[id="tool_cucumber"]').click();
      cy.get('#submitFormBtn').click();

      cy.get('#formMessage').should('contain', 'Form submitted successfully');
      cy.get('#formMessage').should('contain', '3 years');
      cy.get('#formMessage').should('contain', 'Selenium Webdriver');
    });

    it('Should reset form after successful submission', () => {
      cy.get('input[id="experience_1"]').click();
      cy.get('input[id="tool_testng"]').click();
      cy.get('#submitFormBtn').click();

      cy.wait(1500);
      cy.get('input[id="experience_1"]').should('not.be.checked');
      cy.get('input[id="tool_testng"]').should('not.be.checked');
    });
  });
});
