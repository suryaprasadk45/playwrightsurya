# Eshop Playwright Cucumber Project

A small UI automation project using Playwright, Cucumber, and Gherkin.

## Run the tests

```bash
npm install
npx playwright install chromium
npm test

```

## Project structure

- `features/` — Gherkin scenarios
- `features/step-definitions/` — code for each scenario step
- `features/support/` — browser setup
- `pages/` — page objects

## Scenarios

- Log in
- Add a product to the cart
- Place an order
