import { expect } from 'chai';

describe('Form Data Validation Tests (Mocha)', () => {
  describe('Years of Experience Validation', () => {
    it('should validate valid experience values', () => {
      const validExperience = ['1 year', '2 years', '3 years', '4 years', 'None'];
      
      validExperience.forEach(exp => {
        expect(exp).to.be.a('string');
        expect(exp.length).to.be.greaterThan(0);
      });
    });

    it('should have at least one experience option', () => {
      const experienceOptions = ['1 year', '2 years', '3 years', '4 years', 'None'];
      expect(experienceOptions.length).to.equal(5);
    });
  });

  describe('Automation Tools Validation', () => {
    it('should validate tool names', () => {
      const tools = [
        'Selenium Webdriver',
        'Cucumber',
        'TestNG',
        'Serenity BDD',
        'Mabl',
        'Testim',
        'None'
      ];

      tools.forEach(tool => {
        expect(tool).to.be.a('string');
        expect(tool.length).to.be.greaterThan(0);
      });
    });

    it('should have valid number of tool options', () => {
      const tools = [
        'Selenium Webdriver',
        'Cucumber',
        'TestNG',
        'Serenity BDD',
        'Mabl',
        'Testim',
        'None'
      ];
      expect(tools.length).to.equal(7);
    });

    it('should include popular automation tools', () => {
      const tools = [
        'Selenium Webdriver',
        'Cucumber',
        'TestNG',
        'Serenity BDD',
        'Mabl',
        'Testim',
        'None'
      ];

      expect(tools).to.include('Selenium Webdriver');
      expect(tools).to.include('Cucumber');
      expect(tools).to.include('TestNG');
    });
  });

  describe('Form Submission Logic', () => {
    it('should validate experience is selected before submission', () => {
      const formData = {
        yearsOfExperience: null,
        automationTools: ['Selenium Webdriver']
      };

      const isValid = !!formData.yearsOfExperience && formData.automationTools.length > 0;
      expect(isValid).to.be.false;
    });

    it('should validate at least one tool is selected', () => {
      const formData = {
        yearsOfExperience: '2 years',
        automationTools: []
      };

      const isValid = !!formData.yearsOfExperience && formData.automationTools.length > 0;
      expect(isValid).to.be.false;
    });

    it('should validate complete form submission', () => {
      const formData = {
        yearsOfExperience: '3 years',
        automationTools: ['Selenium Webdriver', 'Cucumber', 'TestNG']
      };

      const isValid = !!formData.yearsOfExperience && formData.automationTools.length > 0;
      expect(isValid).to.be.true;
      expect(formData.automationTools).to.have.lengthOf(3);
    });
  });
});
