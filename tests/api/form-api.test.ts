import { expect } from 'chai';
import axios, { AxiosInstance } from 'axios';

describe('API Testing with Mocha and Axios', () => {
  let api: AxiosInstance;

  before(() => {
    api = axios.create({
      baseURL: 'http://localhost:3000',
      timeout: 5000
    });
  });

  describe('Health Check Endpoint', () => {
    it('should return health status', async () => {
      try {
        const response = await api.get('/api/health');
        
        expect(response.status).to.equal(200);
        expect(response.data).to.have.property('success').that.equals(true);
        expect(response.data).to.have.property('message');
        expect(response.data).to.have.property('timestamp');
      } catch (error) {
        throw new Error(`Health check failed: ${error}`);
      }
    });

    it('should return 200 status code', async () => {
      const response = await api.get('/api/health');
      expect(response.status).to.equal(200);
    });
  });

  describe('Form Submission API Endpoint', () => {
    it('should accept valid form data', async () => {
      const formData = {
        yearsOfExperience: '3 years',
        automationTools: ['Selenium Webdriver', 'Cucumber']
      };

      const response = await api.post('/api/form/submit', formData);

      expect(response.status).to.equal(200);
      expect(response.data.success).to.be.true;
      expect(response.data.message).to.contain('successful');
      expect(response.data.data.yearsOfExperience).to.equal('3 years');
      expect(response.data.data.automationTools).to.be.an('array').that.includes('Selenium Webdriver');
    });

    it('should return error when experience is missing', async () => {
      const formData = {
        automationTools: ['Selenium Webdriver']
      };

      try {
        await api.post('/api/form/submit', formData);
        throw new Error('Should have thrown an error');
      } catch (error: any) {
        expect(error.response?.status).to.equal(400);
        expect(error.response?.data.success).to.be.false;
      }
    });

    it('should return error when automation tools are missing', async () => {
      const formData = {
        yearsOfExperience: '2 years'
      };

      try {
        await api.post('/api/form/submit', formData);
        throw new Error('Should have thrown an error');
      } catch (error: any) {
        expect(error.response?.status).to.equal(400);
        expect(error.response?.data.success).to.be.false;
      }
    });

    it('should handle multiple automation tools', async () => {
      const formData = {
        yearsOfExperience: '4 years',
        automationTools: ['Selenium Webdriver', 'Cucumber', 'TestNG', 'Serenity BDD', 'Mabl']
      };

      const response = await api.post('/api/form/submit', formData);

      expect(response.data.success).to.be.true;
      expect(response.data.data.automationTools).to.have.lengthOf(5);
    });

    it('should include timestamp in response', async () => {
      const formData = {
        yearsOfExperience: '1 year',
        automationTools: ['TestNG']
      };

      const response = await api.post('/api/form/submit', formData);

      expect(response.data.data).to.have.property('submittedAt');
      expect(response.data.data.submittedAt).to.match(/^\d{4}-\d{2}-\d{2}T/);
    });
  });

  describe('File Upload API Endpoint', () => {
    it('should return error when no file is uploaded', async () => {
      try {
        await api.post('/api/file/upload', {});
        throw new Error('Should have thrown an error');
      } catch (error: any) {
        expect(error.response?.status).to.equal(400);
        expect(error.response?.data.success).to.be.false;
        expect(error.response?.data.message).to.contain('No file uploaded');
      }
    });

    it('should handle server errors gracefully', async () => {
      try {
        // Test with invalid endpoint
        await api.get('/api/invalid-endpoint');
        throw new Error('Should have thrown an error');
      } catch (error: any) {
        expect(error.response?.status).to.be.oneOf([404, 500]);
      }
    });
  });

  describe('Response Data Structure', () => {
    it('should return consistent response structure', async () => {
      const response = await api.get('/api/health');

      expect(response.data).to.have.all.keys('success', 'message', 'timestamp');
      expect(response.data.success).to.be.a('boolean');
      expect(response.data.message).to.be.a('string');
      expect(response.data.timestamp).to.be.a('string');
    });

    it('should have proper error response structure', async () => {
      try {
        await api.post('/api/form/submit', {});
      } catch (error: any) {
        const data = error.response?.data;
        expect(data).to.have.all.keys('success', 'message');
        expect(data.success).to.be.false;
        expect(data.message).to.be.a('string');
      }
    });
  });
});
