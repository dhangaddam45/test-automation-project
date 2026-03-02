import { test, expect } from '@playwright/test';

test.describe('Radio Button and CheckBox Tests with Playwright', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.describe('Radio Button Tests', () => {
    test('should select 1 year radio button', async ({ page }) => {
      const radio = page.locator('#experience_1');
      await radio.click();
      await expect(radio).toBeChecked();
    });

    test('should select 2 years radio button', async ({ page }) => {
      const radio = page.locator('#experience_2');
      await radio.click();
      await expect(radio).toBeChecked();
    });

    test('should select 3 years radio button', async ({ page }) => {
      const radio = page.locator('#experience_3');
      await radio.click();
      await expect(radio).toBeChecked();
    });

    test('should only allow one radio button selected', async ({ page }) => {
      const radio1 = page.locator('#experience_1');
      const radio2 = page.locator('#experience_2');

      await radio1.click();
      await expect(radio1).toBeChecked();

      await radio2.click();
      await expect(radio1).not.toBeChecked();
      await expect(radio2).toBeChecked();
    });
  });

  test.describe('CheckBox Tests', () => {
    test('should select Selenium checkbox', async ({ page }) => {
      const checkbox = page.locator('#tool_selenium');
      await checkbox.click();
      await expect(checkbox).toBeChecked();
    });

    test('should select multiple checkboxes', async ({ page }) => {
      const tools = ['#tool_selenium', '#tool_cucumber', '#tool_testng'];

      for (const tool of tools) {
        await page.locator(tool).click();
      }

      for (const tool of tools) {
        await expect(page.locator(tool)).toBeChecked();
      }
    });

    test('should uncheck a checkbox', async ({ page }) => {
      const checkbox = page.locator('#tool_mabl');
      await checkbox.click();
      await expect(checkbox).toBeChecked();

      await checkbox.click();
      await expect(checkbox).not.toBeChecked();
    });
  });

  test.describe('Form Submission Tests', () => {
    test('should show error when experience not selected', async ({ page }) => {
      await page.locator('#tool_selenium').click();
      await page.locator('#submitFormBtn').click();

      const message = page.locator('#formMessage');
      await expect(message).toContainText('Please select your years of experience');
    });

    test('should show error when tools not selected', async ({ page }) => {
      await page.locator('#experience_2').click();
      await page.locator('#submitFormBtn').click();

      const message = page.locator('#formMessage');
      await expect(message).toContainText('Please select at least one automation tool');
    });

    test('should successfully submit form with all fields', async ({ page }) => {
      await page.locator('#experience_3').click();
      await page.locator('#tool_selenium').click();
      await page.locator('#tool_cucumber').click();
      await page.locator('#submitFormBtn').click();

      const message = page.locator('#formMessage');
      await expect(message).toContainText('Form submitted successfully');
    });
  });
});
