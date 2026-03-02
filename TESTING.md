# Test Automation Guide

## Quick Start

### 1. Installation
```bash
npm install
```

### 2. Start Server
```bash
npm run dev
```

### 3. Run Tests
Choose one or more testing frameworks:

```bash
# Cypress
npm run cypress:run

# Playwright  
npm run playwright

# Mocha (Unit & API)
npm test
npm run api:test

# Appium (Mobile)
npm run appium:test
```

## Testing Frameworks Overview

### Cypress
- **Purpose:** E2E testing with real browser
- **Best for:** UI interactions, form testing, user workflows
- **Files:** `cypress/e2e/*.cy.ts`
- **Command:** `npm run cypress:run`

**Key Features:**
- Time travel debugging
- Network stubbing
- Screenshot/video capture
- Real browser testing

**Example:**
```typescript
cy.visit('/');
cy.get('#tool_selenium').click();
cy.get('#submitFormBtn').click();
cy.get('#formMessage').should('contain', 'success');
```

### Playwright
- **Purpose:** Cross-browser E2E testing
- **Best for:** Multi-browser testing, performance testing
- **Files:** `tests/playwright/*.spec.ts`
- **Command:** `npm run playwright`

**Key Features:**
- Multi-browser support (Chrome, Firefox, Safari)
- Mobile emulation
- Network interception
- Fast execution

**Example:**
```typescript
await page.goto('/');
await page.locator('#tool_selenium').click();
await page.locator('#submitFormBtn').click();
await expect(page.locator('#formMessage')).toContainText('success');
```

### Mocha
- **Purpose:** Unit testing and API testing
- **Best for:** Logic testing, helper functions, API validation
- **Files:** `tests/mocha/*.test.ts` and `tests/api/*.test.ts`
- **Commands:** `npm test` and `npm run api:test`

**Key Features:**
- Flexible test organization
- Before/After hooks
- Parallel execution
- Integration with Chai assertions

**Example:**
```typescript
describe('Form Validation', () => {
  it('should validate required fields', () => {
    expect(formData.yearsOfExperience).to.exist;
  });
});
```

### Appium
- **Purpose:** Mobile app testing
- **Best for:** iOS/Android testing, mobile interactions
- **Files:** `tests/appium/*.test.ts`
- **Command:** `npm run appium:test`

**Key Features:**
- Cross-platform mobile testing
- Native app automation
- Touch gestures
- Device capabilities

**Example:**
```typescript
await driver.findElementById('experience_1').click();
await driver.findElementById('submitFormBtn').click();
```

## Test Organization

### Test Structure
```
tests/
├── mocha/              # Unit tests
├── api/                # API tests
├── playwright/         # Browser automation
├── appium/            # Mobile tests
└── utils/             # Test helpers
```

### Test Naming Conventions

**Describe blocks:** Feature or component name
```typescript
describe('Form Submission')
describe('File Upload')
describe('Radio Button Tests')
```

**It blocks:** Specific behavior
```typescript
it('should select radio button')
it('should show error without selection')
it('should submit valid form')
```

## Writing Tests

### Adding a New Cypress Test

1. Create file in `cypress/e2e/`
2. Import test dependencies
3. Write test cases

```typescript
describe('New Feature Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should perform action', () => {
    cy.get('#element').click();
    cy.get('#result').should('contain', 'expected');
  });
});
```

### Adding a New Playwright Test

1. Create file in `tests/playwright/`
2. Import test functions
3. Write test cases

```typescript
import { test, expect } from '@playwright/test';

test.describe('New Feature', () => {
  test('should perform action', async ({ page }) => {
    await page.goto('/');
    await page.locator('#element').click();
    await expect(page.locator('#result')).toContainText('expected');
  });
});
```

### Adding a New API Test

1. Create file in `tests/api/`
2. Setup axios client
3. Write test cases

```typescript
describe('New API Tests', () => {
  it('should call endpoint', async () => {
    const response = await api.get('/api/endpoint');
    expect(response.status).to.equal(200);
    expect(response.data).to.have.property('success').that.equals(true);
  });
});
```

### Adding a New Unit Test

1. Create file in `tests/mocha/`
2. Import test utilities
3. Write test cases

```typescript
describe('New Function Tests', () => {
  it('should validate input', () => {
    const result = myFunction('test');
    expect(result).to.be.true;
  });
});
```

## Selectors

### Common Selectors Used

```typescript
// By ID
'#submitFormBtn'
cy.get('#tool_selenium')
page.locator('#fileInput')

// By CSS Class
'.file-input-container'
cy.get('.message.success')
page.locator('.practice-section')

// By Name Attribute
'input[name="yearsOfExperience"]'
cy.get('input[name="automationTools"]')

// By Type
'input[type="radio"]'
cy.get('input[type="checkbox"]')
page.locator('input[type="file"]')

// By Label Text
cy.contains('label', 'Browse')
page.locator('label:has-text("Upload")')
```

## Test Data

### Files Location
- Unit test data: `tests/fixtures/` (Cypress) or `test-files/` (Playwright)
- API test data: Defined in test files

### Using Test Data

**Cypress:**
```typescript
cy.fixture('test.txt').then(content => {
  cy.get('#fileInput').selectFile({ contents: content, fileName: 'test.txt' });
});
```

**Playwright:**
```typescript
await page.locator('#fileInput').setInputFiles(path.join(__dirname, './test.txt'));
```

## Common Test Scenarios

### Scenario 1: Form Interaction
```typescript
// 1. Select radio button
// 2. Select multiple checkboxes  
// 3. Click submit
// 4. Verify success message
// 5. Verify form reset
```

### Scenario 2: File Upload
```typescript
// 1. Click browse button
// 2. Select file
// 3. Verify file name display
// 4. Click upload
// 5. Verify upload success
```

### Scenario 3: Form Validation
```typescript
// 1. Skip required fields
// 2. Click submit
// 3. Verify error message
// 4. Fill required fields
// 5. Verify success
```

### Scenario 4: API Testing
```typescript
// 1. Setup test data
// 2. Make API call
// 3. Verify response status
// 4. Verify response data structure
// 5. Validate response values
```

## Assertion Examples

### Cypress Assertions
```typescript
cy.get('#element').should('be.visible')
cy.get('#element').should('contain', 'text')
cy.get('input').should('have.value', 'expected')
cy.get('input').should('be.checked')
```

### Playwright Assertions
```typescript
await expect(page.locator('#element')).toBeVisible()
await expect(page.locator('#element')).toContainText('text')
await expect(page.locator('input')).toHaveValue('expected')
await expect(page.locator('input')).toBeChecked()
```

### Chai Assertions (Mocha)
```typescript
expect(value).to.equal(expected)
expect(value).to.be.true
expect(array).to.include('value')
expect(object).to.have.property('key')
```

## Debugging

### Cypress Debug
```bash
npm run cypress:open
# Uses interactive test runner with debugging capabilities
```

### Playwright Debug
```bash
npx playwright test --debug
# Step through tests with debugging tools
```

### Mocha Debug
```bash
node --inspect-brk ./node_modules/.bin/mocha --require ts-node/register tests/**/*.test.ts
# Debug in Chrome DevTools
```

### Console Output
```typescript
// Cypress
cy.log('Message')
console.log('Message')

// Playwright
console.log('Message')

// Mocha
console.log('Message')
```

## Best Practices

### 1. Test Independence
- Each test should be independent
- Clean up after tests
- Don't rely on test execution order

### 2. Clear Test Names
```typescript
// Good
it('should show error when experience is not selected')

// Bad
it('submission test')
```

### 3. Proper Waits
```typescript
// Cypress
cy.get('#message').should('contain', 'success')  // Auto-waits

// Playwright
await expect(page.locator('#message')).toContainText('success')  // Auto-waits

// Avoid
setTimeout(() => { /* ... */ }, 1000)
```

### 4. Page Objects (Advanced)
```typescript
class FormPage {
  selectExperience(years: string) { /* ... */ }
  selectTools(tools: string[]) { /* ... */ }
  submitForm() { /* ... */ }
}
```

### 5. Test Data Management
```typescript
const testData = {
  validForm: {
    experience: '2 years',
    tools: ['Selenium', 'Cucumber']
  },
  invalidForm: {
    experience: null,
    tools: []
  }
};
```

## Continuous Integration

### GitHub Actions
Tests run automatically on push/PR:
- Install dependencies
- Start server
- Run all test suites
- Report results

### Local Pre-commit
```bash
npm run build
npm test
npm run api:test
```

## Troubleshooting

### Test Timeout Issues
- Increase timeout in configuration
- Check server is running
- Verify element exists

### Selector Not Found
- Verify CSS/XPath selector is correct
- Check element is visible/loaded
- Use browser DevTools to inspect

### API Test Failures
- Start server before testing
- Verify endpoint exists
- Check request/response format

### File Upload Issues
- Use correct file path
- Verify file exists
- Check file permissions

## Performance Tips

1. **Run tests in parallel** when possible
2. **Use headless mode** for faster execution
3. **Avoid unnecessary waits** - use auto-wait features
4. **Cache dependencies** in CI/CD
5. **Use appropriate selectors** - avoid complex queries

## Resources

- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Mocha Best Practices](https://mochajs.org/#interfaces)
- [WebDriverIO Documentation](https://webdriver.io/)

## Additional Commands

```bash
# Run specific test file
npx cypress run --spec "cypress/e2e/form-interaction.cy.ts"

# Run tests with specific browser
npm run playwright -- --project=chromium

# Run tests with tags
npm run mocha -- --grep "Form"

# Generate test report
npm run cypress:run -- --reporter junit
```

---

For more information, refer to the main [README.md](./README.md)
