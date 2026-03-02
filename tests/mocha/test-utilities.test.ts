import { expect } from 'chai';
import { TestUtils, TestAssertions } from '../../tests/utils/test-helpers';

describe('Test Utilities Tests', () => {
  describe('TestUtils Class', () => {
    it('should generate random string', () => {
      const randomStr = TestUtils.generateRandomString(10);
      expect(randomStr).to.have.lengthOf(10);
      expect(randomStr).to.match(/^[A-Za-z0-9]+$/);
    });

    it('should format file size correctly', () => {
      expect(TestUtils.formatFileSize(0)).to.equal('0 Bytes');
      expect(TestUtils.formatFileSize(1024)).to.equal('1 KB');
      expect(TestUtils.formatFileSize(1048576)).to.equal('1 MB');
    });

    it('should validate form data', () => {
      const validData = {
        yearsOfExperience: '2 years',
        automationTools: ['Selenium', 'Cucumber']
      };

      const invalidData1 = {
        yearsOfExperience: null,
        automationTools: ['Selenium']
      };

      const invalidData2 = {
        yearsOfExperience: '2 years',
        automationTools: []
      };

      expect(TestUtils.validateFormData(validData)).to.be.true;
      expect(TestUtils.validateFormData(invalidData1)).to.be.false;
      expect(TestUtils.validateFormData(invalidData2)).to.be.false;
    });

    it('should create mock response', () => {
      const response = TestUtils.createMockResponse(true, 'Success', { test: 'data' });

      expect(response.success).to.be.true;
      expect(response.message).to.equal('Success');
      expect(response.data).to.deep.equal({ test: 'data' });
      expect(response.timestamp).to.exist;
    });

    it('should handle sleep function', (done) => {
      const start = Date.now();
      TestUtils.sleep(100).then(() => {
        const elapsed = Date.now() - start;
        expect(elapsed).to.be.at.least(100);
        done();
      });
    });
  });

  describe('TestAssertions Class', () => {
    it('should assert response status', () => {
      expect(() => {
        TestAssertions.assertResponseStatus(200, 200);
      }).to.not.throw();
    });

    it('should assert response structure', () => {
      const data = {
        success: true,
        message: 'Test',
        timestamp: '2023-01-01T00:00:00Z'
      };

      expect(() => {
        TestAssertions.assertResponseStructure(data, ['success', 'message', 'timestamp']);
      }).to.not.throw();
    });

    it('should assert error response', () => {
      const errorData = {
        success: false,
        message: 'Error occurred'
      };

      expect(() => {
        TestAssertions.assertErrorResponse(errorData);
      }).to.not.throw();
    });

    it('should assert success response', () => {
      const successData = {
        success: true,
        message: 'Success'
      };

      expect(() => {
        TestAssertions.assertSuccessResponse(successData);
      }).to.not.throw();
    });

    it('should assert array contains value', () => {
      const arr = ['Selenium', 'Cypress', 'Playwright'];

      expect(() => {
        TestAssertions.assertArrayContains(arr, 'Selenium');
      }).to.not.throw();
    });

    it('should assert array length', () => {
      const arr = [1, 2, 3, 4, 5];

      expect(() => {
        TestAssertions.assertArrayLength(arr, 5);
      }).to.not.throw();
    });
  });
});
