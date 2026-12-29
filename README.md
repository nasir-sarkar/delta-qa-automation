# GoodDeal-QA Test Automation

Automated UI tests for the [Delta-QA](https://delta-qa.com/playground/) demo store (GoodDeal), built with Playwright and JavaScript using the Page Object Model.

## Features

- 99 test cases, runnable on Chromium, Firefox and WebKit
- Page Object Model
- Data-driven tests
- End-to-end purchase flow
- Playwright HTML and Allure reports

## Tested Modules

Home, Product Details, Cart, Checkout, Login, Register, Contact, Request, Deals, Header & Footer, End-to-End

## Project Structure

```text
├── pages/                 # Page objects
├── tests/                 # Test files
├── testData/              # Test data
├── playwright.config.js   # Playwright configuration
└── .env.example           # Environment variables
```

## Setup

You need Node.js. Java is also needed for Allure reports.

```bash
git clone https://github.com/nasir-sarkar/delta-qa-automation.git
cd delta-qa-automation
npm ci
npx playwright install
cp .env.example .env
```

On Windows, use `copy .env.example .env` for the last step.

## Run Tests

```bash
npm test                  # All tests on Chromium
npx playwright test       # All tests on all three browsers
npm run test:checkout     # A single module
```

## Reports

```bash
npx playwright show-report   # HTML report
npm run allure:generate      # Generate Allure report
npm run allure:open          # Open Allure report
```

## Known Bugs

1. An expired card date is accepted at checkout.
2. On WebKit, the first "Place order" click is ignored.

Both are marked with `test.fail()` in `tests/Checkout.test.js`.

## Author

**Nasir Sarkar** — [Portfolio](https://nasir-sarkar.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/nasir-sarkar)
