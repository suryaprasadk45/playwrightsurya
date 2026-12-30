# BioTime Cloud 2.0 Automation Framework

A simple Playwright, JavaScript, and Cucumber BDD framework for BioTime Cloud 2.0.

## Architecture

```text
features/
  *.feature                  Cucumber scenarios
  step-definitions/
    login.steps.js           Login steps
    dashboard.steps.js       Dashboard steps
    company.steps.js         Company steps
    employee.steps.js        Employee steps
    device.steps.js          Device steps
    reports.steps.js         Reports steps
  support/hooks.js           Browser setup and failure screenshots

pages/
  LoginPage.js               Login actions
  DashboardPage.js           Dashboard actions
  CompanyPage.js             Company actions
  EmployeePage.js            Employee actions
  DevicePage.js              Device actions
  ReportsPage.js             Reports actions
```

## Interview Summary

- **BDD:** business-readable `.feature` files
- **POM:** reusable locators and actions in page objects
- **Hooks:** browser lifecycle and screenshot handling
- **Tags:** `@smoke`, `@regression`, `@read-only`, `@positive`, `@negative`
- **Environment:** credentials supplied through `.env`
- **Reporting:** Cucumber JSON plus HTML report
- **CI/CD:** GitHub Actions workflow
- **Safety:** no existing customer data is modified

## Setup

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

Add authorized test values to `.env`:

```dotenv
BASE_URL=https://biotime.mx
HEADLESS=true
TEST_USERNAME=
TEST_PASSWORD=
TEST_COMPANY=
```

Never commit `.env`.

## Run Tests

```powershell
npm run test:login
npm run test:dashboard
npm run test:company
npm run test:employee
npm run test:device
npm run test:reports
npm run test:smoke
npm run test:regression
npm run report
```

Headed mode:

```powershell
npm run test:login:headed
npm run test:dashboard:headed
npm run test:company:headed
npm run test:employee:headed
npm run test:device:headed
npm run test:reports:headed
```

Open `reports/cucumber-html-report.html`.

## Module Coverage

| Module | Current status |
|---|---|
| Login | Automated and module-isolated |
| Dashboard | Explored and automated with reported login dependency |
| Company | Explored read-only; write actions require approval |
| Employee | Skeleton; write actions require approval |
| Device | Skeleton; read-only only |
| Reports | Skeleton; exploration required |

## Writing Test Actions

Feature file:

```gherkin
Scenario: Dashboard loads
  Given I am signed in to BioTime
  When I open the dashboard
  Then the dashboard title should be visible
```

Step definition:
- connects Gherkin text to JavaScript

Page object:
- contains locators and browser actions

Hook:
- starts and closes the browser
- captures a screenshot after a failed scenario

## Safety Rules

- No hardcoded credentials
- No existing data deletion
- Employee deletion is allowed only for test-created records after approval
- Write operations are not included in read-only module runs
