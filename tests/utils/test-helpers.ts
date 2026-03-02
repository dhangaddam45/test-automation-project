import { expect } from 'chai';

/**
 * Utility functions for test automation
 */

export class TestUtils {
  /**
   * Validate email format
   */
  static validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  /**
   * Validate file upload size
   */
  static validateFileSizedated(file: File, maxSizeMB: number): boolean {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    return file.size <= maxSizeBytes;
  }

  /**
   * Format file size
   */
  static formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Validate form data
   */
  static validateFormData(data: any): boolean {
    return !!data.yearsOfExperience && 
           Array.isArray(data.automationTools) && 
           data.automationTools.length > 0;
  }

  /**
   * Mock API response
   */
  static createMockResponse(success: boolean, message: string, data?: any) {
    return {
      success,
      message,
      ...(data && { data }),
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Sleep function for test delays
   */
  static sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Retry function for flaky tests
   */
  static async retry<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await this.sleep(delay);
      }
    }
    throw new Error('Failed after retries');
  }

  /**
   * Generate random string
   */
  static generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}

export class TestAssertions {
  /**
   * Assert response status
   */
  static assertResponseStatus(status: number, expectedStatus: number) {
    expect(status).to.equal(expectedStatus);
  }

  /**
   * Assert response structure
   */
  static assertResponseStructure(data: any, requiredFields: string[]) {
    requiredFields.forEach(field => {
      expect(data).to.have.property(field);
    });
  }

  /**
   * Assert error response
   */
  static assertErrorResponse(data: any) {
    expect(data.success).to.be.false;
    expect(data.message).to.be.a('string');
  }

  /**
   * Assert success response
   */
  static assertSuccessResponse(data: any) {
    expect(data.success).to.be.true;
    expect(data.message).to.be.a('string');
  }

  /**
   * Assert array contains value
   */
  static assertArrayContains(array: any[], value: any) {
    expect(array).to.include(value);
  }

  /**
   * Assert array length
   */
  static assertArrayLength(array: any[], expectedLength: number) {
    expect(array).to.have.lengthOf(expectedLength);
  }
}
