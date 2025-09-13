# Playwright JavaScript Automation Framework

This project is an end-to-end testing automation framework built with Playwright and JavaScript, following the Page Object Model design pattern.

## Features

- **Page Object Model (POM)**: Clean separation between test logic and page interactions
- **Allure Reporting**: Detailed test reporting with rich visualizations
- **Screenshot and Video Capture**: Automatic capture on test failures
- **API Testing Support**: Using Axios for HTTP requests
- **Environment Configuration**: Using dotenv for environment management
- **Custom Assertions and Actions**: Reusable helper functions
- **Test Case Management**: Integration with Jira/Zephyr using tags (e.g., @KIN-T2371)

## Prerequisites

- Node.js (latest LTS version recommended)
- npm

## Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd playwright-javascript
npm install
```

## Project Structure

```
├── pages/             # Page object models
├── tests/             # Test specs
│   └── fixtures.js    # Custom test fixtures
├── utils/             # Utility functions
│   ├── actions.js     # Common UI actions
│   ├── assertions.js  # Custom assertions
│   └── reportHelper.js # Reporting utilities
├── testdata/          # Test data files
├── screenshots/       # Screenshots of failed tests
├── videos/            # Videos of failed tests
├── allure-results/    # Allure report raw data
├── allure-report/     # Generated Allure HTML report
├── Zephyr/            # Zephyr test management files
├── reports/           # Other test reports
├── playwright.config.js # Playwright configuration
└── package.json       # Project dependencies and scripts
```

## Configuration

The framework is configured in `playwright.config.js`. Key configurations include:

- Test directory set to `./tests`
- Parallel test execution with 2 workers
- Screenshots captured only on test failures
- Videos retained only on test failures
- Trace collected on first retry
- Allure reporter configured
- Chromium browser configured for testing

## Running Tests

### Run all tests in headed mode

```bash
npm test
```

### Run tests with Playwright UI mode

```bash
npm run test:ui
```

### Run specific test files

```bash
npx playwright test tests/login_test.spec.js
```

### Run tests with specific tag

```bash
npx playwright test --grep "@KIN-T2371"
```

## Reporting

### Playwright HTML Report

```bash
npx playwright show-report
```

### Allure Reporting

Generate Allure report:

```bash
npx allure generate allure-results --clean
```

Open Allure report:

```bash
npx allure open allure-report
```

## Page Object Model

The framework follows the Page Object Model pattern:

```javascript
// Example of a Page Object
class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput_input = page.locator("//input[@id='email']");
        this.passwordInput_input = page.locator("//input[@id='pass']");
        this.loginBtn_button = page.locator("//button[normalize-space()='Login']");
    }

    async login(username, password) {
        await Actions.enterText(this.usernameInput_input, username);
        await Actions.enterText(this.passwordInput_input, password);
        await Actions.click(this.loginBtn_button);
    }
}
```

## Utility Functions

The framework includes utility classes for common actions and assertions:

```javascript
// Example of test using utilities
test('should login @KIN-T2371', async ({page}) => {
    let loginPage = new LoginPage(page);
    loginPage.navigateToLoginPage();
    await loginPage.login("username@example.com", "password");
    await Assertions.toBeVisible(someElement);
});
```

## CI/CD Integration

This framework is ready for CI/CD integration with:
- Retry mechanism on CI failures
- Parallel test execution
- Allure reporting for test results visualization

## Dependencies

- @playwright/test - Test runner and automation
- allure-playwright - Test reporting
- axios - HTTP client for API testing
- dotenv - Environment configuration
