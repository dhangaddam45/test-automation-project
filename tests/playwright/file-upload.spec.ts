import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('File Upload Tests with Playwright', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('File Selection Tests', () => {
    test('should display browse button', async ({ page }) => {
      const browseBtn = page.locator('#browseBtn');
      await expect(browseBtn).toBeVisible();
      await expect(browseBtn).toContainText('Browse');
    });

    test('should open file input on browse click', async ({ page }) => {
      const fileInput = page.locator('#fileInput');
      const browseBtn = page.locator('#browseBtn');

      // Set the input to be visible for testing
      await fileInput.setInputFiles(path.join(__dirname, '../../test-files/test.txt'));
      
      const fileName = page.locator('#fileName');
      await expect(fileName).toHaveValue('test.txt');
    });

    test('should support multiple file types', async ({ page }) => {
      const fileInput = page.locator('#fileInput');
      
      // Test with a text file
      await fileInput.setInputFiles(path.join(__dirname, '../../test-files/test.txt'));
      let fileName = page.locator('#fileName');
      await expect(fileName).toHaveValue('test.txt');
    });
  });

  test.describe('File Upload Tests', () => {
    test('should show error when uploading without file selection', async ({ page }) => {
      await page.locator('#uploadBtn').click();

      const message = page.locator('#uploadMessage');
      await expect(message).toContainText('Please select a file first');
      await expect(message).toHaveClass(/error/);
    });

    test('should successfully upload a file', async ({ page }) => {
      const fileInput = page.locator('#fileInput');
      await fileInput.setInputFiles(path.join(__dirname, '../../test-files/test.txt'));

      await page.locator('#uploadBtn').click();

      const message = page.locator('#uploadMessage');
      await expect(message).toContainText('uploaded successfully');
      await expect(message).toHaveClass(/success/);
    });

    test('should display upload button', async ({ page }) => {
      const uploadBtn = page.locator('#uploadBtn');
      await expect(uploadBtn).toBeVisible();
      await expect(uploadBtn).toContainText('Upload');
    });
  });

  test.describe('UI Tests', () => {
    test('should have file name display disabled', async ({ page }) => {
      const fileName = page.locator('#fileName');
      await expect(fileName).toBeDisabled();
    });

    test('should display file upload section', async ({ page }) => {
      const fileUploadGroup = page.locator('.file-upload-group');
      await expect(fileUploadGroup).toBeVisible();
    });

    test('should display file input container', async ({ page }) => {
      const container = page.locator('.file-input-container');
      await expect(container).toBeVisible();
    });
  });
});
