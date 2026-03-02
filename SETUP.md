# Setup and Configuration Guide

## Prerequisites Installation

### Windows Setup

#### 1. Node.js Installation
1. Download from [nodejs.org](https://nodejs.org)
2. Choose LTS version
3. Run installer with default settings
4. Verify installation:
```bash
node --version
npm --version
```

#### 2. Git Installation (Optional)
1. Download from [git-scm.com](https://git-scm.com)
2. Run installer with default settings
3. Verify:
```bash
git --version
```

#### 3. Visual Studio Code (Optional)
1. Download from [code.visualstudio.com](https://code.visualstudio.com)
2. Recommended extensions:
   - ES7+ React/Redux/React-Native snippets
   - TypeScript Vue Plugin
   - Debugger for Chrome
   - Cypress Snippets
   - Playwright Test for VSCode

### macOS Setup

```bash
# Using Homebrew
brew install node
brew install git
brew install --cask visual-studio-code
```

### Linux Setup (Ubuntu)

```bash
sudo apt update
sudo apt install nodejs npm git
```

## Project Setup

### 1. Clone/Create Project
```bash
# If cloning
git clone <repository-url>
cd "Test Automation"

# Or navigate to existing project
cd "Test Automation"
```

### 2. Install Dependencies
```bash
npm install
```

This installs all packages defined in `package.json`:
- Express.js (server)
- TypeScript (language)
- Cypress (E2E testing)
- Playwright (cross-browser testing)
- Mocha/Chai (unit testing)
- Axios (API testing)
- And more...

### 3. Environment Configuration

#### Create .env File
```env
PORT=3000
NODE_ENV=development
```

#### Environment Variables
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: development or production
- Can add more as needed

### 4. Verify Installation
```bash
# Check compiled files
npm run build
# Output: dist/server.js created

# Start server
npm run dev
# Output: Server is running on http://localhost:3000
```

## Framework-Specific Setup

### Cypress Setup

#### Configuration
- File: `cypress.config.js`
- Main settings:
  - Base URL: http://localhost:3000
  - Viewport: 1280x720
  - Timeouts: 5000ms

#### Open Cypress
```bash
npm run cypress:open
```

Steps:
1. Choose "E2E Testing"
2. Choose browser (Chrome, Firefox, etc.)
3. Select test file
4. Watch test execute

#### Cypress Features Used
- `cy.visit()` - Navigate to page
- `cy.get()` - Select elements
- `cy.click()` - Click actions
- `cy.should()` - Assertions
- `cy.fixture()` - Test data

### Playwright Setup

#### Configuration
- File: `playwright.config.ts`
- Projects: Chromium, Firefox, Safari
- Web server: Auto-starts Node server

#### Run Playwright
```bash
npm run playwright
```

Generates HTML report in `playwright-report/`

#### Playwright Features Used
- `page.goto()` - Navigate
- `page.locator()` - Select elements
- `await action()` - Click, fill, etc.
- `await expect()` - Assertions
- `.setInputFiles()` - File upload

### Mocha Setup

#### Configuration
- File: `.mocharc.json`
- Requires TypeScript via ts-node
- Reporter: spec (detailed output)
- Timeout: 10 seconds

#### Run Mocha
```bash
npm test              # All tests
npm run api:test      # API tests only
```

Features:
- `describe()` - Test suites
- `it()` - Individual tests
- `before/after hooks` - Setup/teardown

### Appium Setup

#### Prerequisites
```bash
# Install Appium globally
npm install -g appium

# Install UiAutomator2 driver (Android)
appium driver install uiautomator2

# Install XCUITest driver (iOS)  
appium driver install xcuitest
```

#### Configuration
- File: `appium.json`
- Android settings for emulator
- iOS settings for simulator

#### Setup Emulator

**Android:**
1. Download Android Studio
2. Create virtual device
3. Start emulator before tests

**iOS:**
1. Install Xcode (macOS only)
2. Create simulator
3. Start simulator before tests

#### Run Appium Tests
```bash
npm run appium:start  # Terminal 1 - Start Appium server
npm run appium:test   # Terminal 2 - Run tests
```

## Server Configuration

### Express.js Server
- File: `src/server.ts`
- Language: TypeScript
- Port: Configurable via .env

### Static Files
```
public/
├── index.html    # Main page
├── styles.css    # Styling
└── app.js        # Client-side JavaScript
```

### API Endpoints
```
GET /api/health           - Server health check
POST /api/form/submit     - Form submission
POST /api/file/upload     - File upload
```

### Middleware
- CORS support
- File upload handling (express-fileupload)
- JSON parsing
- Static file serving

## Database Configuration (Optional)

For production, consider adding:

### MongoDB
```bash
npm install mongodb mongoose
```

### PostgreSQL
```bash
npm install pg
```

### MySQL
```bash
npm install mysql2
```

## Docker Setup (Optional)

### Build Docker Image
```bash
docker build -t test-automation .
```

### Run with Docker
```bash
docker run -p 3000:3000 test-automation
```

### Docker Compose
```bash
docker-compose up
```

Starts:
- App service (port 3000)
- Appium service (port 4723)

## Configure IDE

### VS Code Settings

Create `.vscode/settings.json`:
```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

### VS Code Extensions
Recommended:
- ES7+ React/Redux/React-Native snippets
- Cypress Snippets
- Playwright Test for VSCode
- Thunder Client (API testing)
- REST Client

## Port Configuration

### Default Ports
```
Application: 3000
Appium: 4723
Cypress: Automatic
Playwright: Automatic
```

### Change Application Port
1. Edit `.env`:
```env
PORT=5000
```

2. Update `cypress.config.js`:
```javascript
baseUrl: 'http://localhost:5000'
```

3. Update `playwright.config.ts`:
```typescript
use: {
  baseURL: 'http://localhost:5000'
}
```

## Proxy Configuration (If Behind Corporate Proxy)

### NPM Proxy
```bash
npm config set proxy http://proxy:port
npm config set https-proxy http://proxy:port
npm config set registry https://registry.npmjs.org/
```

### Restore Default
```bash
npm config delete proxy
npm config delete https-proxy
```

## Troubleshooting Setup

### Port Already in Use

**Windows:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Dependencies Installation Failed

```bash
# Clear cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### TypeScript Compilation Error

```bash
# Clear compiled files
rm -rf dist

# Recompile
npm run build

# Check TypeScript version
npm list typescript
```

### Cannot Find Module Error

```bash
# Reinstall dependencies
npm install

# Clear TypeScript cache
npm run build -- --force

# Install missing package
npm install package-name
```

## Performance Optimization

### Disk Space
```bash
# Check node_modules size
du -sh node_modules

# Clean cache
npm cache clean --force
```

### Build Time
```bash
# Use incremental compilation
tsc --incremental

# Use watch mode
tsc --watch
```

### Test Execution
1. Run tests in parallel
2. Use headless mode
3. Cache dependencies in CI/CD

## Security Considerations

### Environment Variables
- Never commit `.env` file
- Use `.env.example` instead
- Keep sensible defaults

### Dependencies
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### TypeScript
- Use strict mode (enabled)
- Enable all checks
- Type all functions

## Useful Commands Reference

```bash
# Installation & Building
npm install                  # Install dependencies
npm run build              # Build TypeScript
npm run dev                # Start dev server

# Testing
npm test                   # Run Mocha tests
npm run api:test           # Run API tests
npm run cypress:run        # Run Cypress headless
npm run cypress:open       # Open Cypress UI
npm run playwright         # Run Playwright tests
npm run appium:test        # Run Appium tests

# Server
npm start                  # Start production server
npm run dev                # Start dev server

# Cleanup
npm cache clean --force    # Clear npm cache
rm -rf node_modules        # Remove dependencies
```

## Next Steps

1. ✅ Install Node.js and npm
2. ✅ Navigate to project directory
3. ✅ Run `npm install`
4. ✅ Configure environment variables
5. ✅ Run `npm run dev` to start server
6. ✅ Run test suites to verify setup
7. ✅ Start writing tests!

## Support Resources

- [Node.js Documentation](https://nodejs.org/en/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Cypress Documentation](https://docs.cypress.io/)
- [Playwright Documentation](https://playwright.dev/)
- [Mocha Documentation](https://mochajs.org/)
- [Appium Documentation](https://appium.io/)

## Change Log

Track updates and changes to your setup in this section.

---

Last Updated: March 2, 2026
