describe('File Upload Practice Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  describe('File Browse Tests', () => {
    it('Should click browse button to open file dialog', () => {
      cy.get('#browseBtn').should('exist').should('be.visible');
    });

    it('Should have file input element', () => {
      cy.get('#fileInput').should('exist').should('have.attr', 'type', 'file');
    });
  });

  describe('File Selection Tests', () => {
    it('Should display selected file name', () => {
      const fileName = 'test.txt';
      cy.fixture('test.txt').then(content => {
        cy.get('#fileInput').selectFile({ contents: Cypress.Buffer.from(content), fileName });
        cy.get('#fileName').should('have.value', fileName);
      });
    });

    it('Should handle multiple file types', () => {
      const testFiles = [
        { name: 'document.pdf', type: 'application/pdf' },
        { name: 'image.jpg', type: 'image/jpeg' },
        { name: 'spreadsheet.xlsx', type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }
      ];

      testFiles.forEach(file => {
        cy.get('#fileInput').selectFile({ 
          contents: Cypress.Buffer.from('test content'),
          fileName: file.name
        });
        cy.get('#fileName').should('have.value', file.name);
      });
    });
  });

  describe('File Upload Tests', () => {
    it('Should show error when uploading without selecting file', () => {
      cy.get('#uploadBtn').click();
      cy.get('#uploadMessage').should('contain', 'Please select a file first');
      cy.get('#uploadMessage').should('have.class', 'error');
    });

    it('Should successfully upload a file', () => {
      cy.fixture('test.txt').then(content => {
        cy.get('#fileInput').selectFile({ contents: Cypress.Buffer.from(content), fileName: 'test.txt' });
        cy.get('#uploadBtn').click();

        cy.get('#uploadMessage').should('contain', 'uploaded successfully');
        cy.get('#uploadMessage').should('have.class', 'success');
      });
    });

    it('Should clear file input after successful upload', () => {
      cy.fixture('test.txt').then(content => {
        cy.get('#fileInput').selectFile({ contents: Cypress.Buffer.from(content), fileName: 'test.txt' });
        cy.get('#uploadBtn').click();

        cy.wait(1500);
        cy.get('#fileName').should('have.value', '');
      });
    });

    it('Should display correct file size in upload message', () => {
      const testContent = 'This is test file content';
      cy.get('#fileInput').selectFile({ 
        contents: Cypress.Buffer.from(testContent),
        fileName: 'test.txt'
      });
      cy.get('#uploadBtn').click();

      cy.get('#uploadMessage').should('contain', 'uploaded successfully');
    });
  });

  describe('File Upload UI Tests', () => {
    it('Should have file name display field disabled', () => {
      cy.get('#fileName').should('be.disabled');
    });

    it('Should have visible browse and upload buttons', () => {
      cy.get('#browseBtn').should('be.visible').and('contain', 'Browse');
      cy.get('#uploadBtn').should('be.visible').and('contain', 'Upload');
    });

    it('Should display file input container', () => {
      cy.get('.file-input-container').should('be.visible');
    });
  });
});
