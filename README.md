# Test Automation Practice Application

A comprehensive test automation learning platform built with **TypeScript**, **Cypress**, **Playwright**, **Mocha**, **Appium**, and **API Testing**.

## Project Overview

This application provides hands-on practice for test automation including:
- **CheckBox & Radio Button Practice** - XPath, element locators, and form interactions
- **File Upload Practice** - File input handling and validation
- **API Testing** - RESTful API endpoint testing
- **Mobile Testing** - Appium for iOS and Android automation

## Technologies Used

- **Backend:** Express.js, TypeScript
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **E2E Testing:** Cypress, Playwright
- **Unit Testing:** Mocha, Chai
- **API Testing:** Axios, Mocha
- **Mobile Testing:** Appium, WebDriverIO
- **Build Tools:** TypeScript Compiler, ts-node

## Project Structure

```
Test Automation/
├── src/
│   └── server.ts                 # Express server
├── public/
│   ├── index.html               # Main HTML page
│   ├── styles.css               # Styling
│   └── app.js                   # Frontend JavaScript
├── tests/
│   ├── mocha/
│   │   └── form-validation.test.ts
│   ├── api/
│   │   └── form-api.test.ts
│   ├── playwright/
│   │   ├── form-interaction.spec.ts
│   │   └── file-upload.spec.ts
│   ├── appium/
│   │   └── mobile-tests.test.ts
│   └── utils/
│       └── test-helpers.ts
├── cypress/
│   ├── e2e/
│   │   ├── form-interaction.cy.ts
│   │   └── file-upload.cy.ts
│   └── fixtures/
│       └── test.txt
├── package.json
├── tsconfig.json
├── cypress.config.js
├── playwright.config.ts
├── .mocharc.json
├── appium.json
└── .env
```

## Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Appium Server** (for mobile testing)
- **Android Emulator** or **iOS Simulator** (for Appium tests)

## Installation

1. **Clone or navigate to the project:**
   ```bash
   cd "Test Automation"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   - Edit `.env` file if needed
   - Default PORT is 3000

## Running the Application

### Start the Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Running Tests

### Cypress E2E Tests

**Open Cypress Interactive Mode:**
```bash
npm run cypress:open
```

**Run Cypress Headless:**
```bash
npm run cypress:run
```

### Playwright Tests

```bash
npm run playwright
```

Playwright tests include:
- Form interaction tests
- File upload tests
- Multi-browser testing (Chrome, Firefox, Safari)

### Mocha Unit Tests

```bash
npm test
```

Mocha tests include:
- Form data validation
- Utility function tests

### API Tests

```bash
npm run api:test
```

API tests include:
- Health check endpoint
- Form submission endpoint
- File upload endpoint
- Error handling
- Response validation

### Appium Mobile Tests

1. **Start Appium server:**
   ```bash
   npm run appium:start
   ```

2. **Run mobile tests:**
   ```bash
   npm run appium:test
   ```

## Test Coverage

### Form Interaction Tests

- ✅ Radio button selection
- ✅ Checkbox selection
- ✅ Multiple checkbox selection
- ✅ Radio button mutual exclusivity
- ✅ Form validation
- ✅ Form submission
- ✅ Error handling
- ✅ Success messages

### File Upload Tests

- ✅ File selection
- ✅ File name display
- ✅ File upload
- ✅ Multiple file type support
- ✅ Error handling
- ✅ Upload success validation

### API Tests

- ✅ Health check endpoint
- ✅ Form submission API
- ✅ File upload API
- ✅ Error response validation
- ✅ Data structure validation
- ✅ Status code validation

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server status and timestamp.

### Form Submission
```
POST /api/form/submit
Content-Type: application/json

{
  "yearsOfExperience": "3 years",
  "automationTools": ["Selenium Webdriver", "Cucumber"]
}
```

### File Upload
```
POST /api/file/upload
Content-Type: multipart/form-data

file: <file>
```

## Writing Custom Tests

### Cypress Example

```typescript
describe('Custom Form Test', () => {
  it('should select and submit form', () => {
    cy.visit('/');
    cy.get('#experience_2').click();
    cy.get('#tool_selenium').click();
    cy.get('#submitFormBtn').click();
    cy.get('#formMessage').should('contain', 'success');
  });
});
```

### Playwright Example

```typescript
test('custom file upload test', async ({ page }) => {
  await page.goto('/');
  await page.locator('#browseBtn').click();
  // Complete the test...
});
```

### Mocha API Test Example

```typescript
describe('Custom API Test', () => {
  it('should test custom endpoint', async () => {
    const response = await api.post('/api/form/submit', {
      yearsOfExperience: '2 years',
      automationTools: ['TestNG']
    });
    
    expect(response.status).to.equal(200);
  });
});
```

## Test Execution Flow

1. **Start Server:** `npm run dev`
2. **Run Tests in Parallel:**
   - Terminal 1: `npm run cypress:run`
   - Terminal 2: `npm run playwright`
   - Terminal 3: `npm run api:test`
3. **Check Results:** Review test reports and HTML coverage

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Test Automation

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - run: npm run dev &
      - run: npm run cypress:run
      - run: npm run playwright
      - run: npm run api:test
```

## Debugging Tests

### Cypress Debug
```bash
npm run cypress:open
# Use the Cypress UI for debugging
```

### Playwright Debug
```bash
npx playwright test --debug
```

### Mocha Debug
```bash
node --inspect-brk ./node_modules/.bin/mocha --require ts-node/register tests/**/*.test.ts
```

## Best Practices

1. **Organize tests** by feature and functionality
2. **Use descriptive test names** that explain what is being tested
3. **Implement Page Object Model** for complex applications
4. **Use test utilities** for common operations
5. **Handle async operations** properly in all frameworks
6. **Clean up** resources after tests (database, sessions)
7. **Use environment variables** for configuration
8. **Implement retry logic** for flaky tests

## Troubleshooting

### Port Already in Use
```bash
# Change port in .env or kill existing process
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tests Timing Out
- Increase timeout in test configuration
- Check if server is running
- Verify network connectivity

### Appium Connection Issues
- Ensure Appium server is running on port 4723
- Verify device/emulator is connected
- Check device capabilities match configuration

## Performance Optimization

- Run tests in parallel when possible
- Use headless browser mode for CI/CD
- Implement efficient selectors
- Use proper waits instead of fixed delays
- Cache dependencies in CI/CD pipeline

## Contributing

1. Create feature branches
2. Add tests for new features
3. Ensure all tests pass
4. Follow code style conventions
5. Document complex test scenarios

## Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Playwright Documentation](https://playwright.dev)
- [Mocha Documentation](https://mochajs.org)
- [Appium Documentation](https://appium.io)
- [Express.js Documentation](https://expressjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## License

MIT License - Feel free to use this project for learning purposes.

## Support

For issues or questions, please refer to the respective framework documentation:
- Cypress: https://docs.cypress.io
- Playwright: https://playwright.dev
- Mocha: https://mochajs.org
- Appium: https://appium.io

---

Happy Testing! 🚀
