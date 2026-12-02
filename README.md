# Playwright + TypeScript E2E & REST API Automation Framework

[![Playwright Tests](https://github.com/zain-paracha/playwright-typescript-e2e-api-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/zain-paracha/playwright-typescript-e2e-api-framework/actions/workflows/playwright.yml)

Production-grade end-to-end Web UI and REST API test automation framework architected with **Playwright**, **TypeScript**, **Page Object Model (POM)**, and **GitHub Actions CI/CD**.

## Architecture & Folder Structure
\\\	ext
├── .github/workflows/playwright.yml   # Automated CI pipeline on push & PR
├── pages/                             # Page Object Model (POM) classes
│   ├── LoginPage.ts
│   └── InventoryPage.ts
├── tests/
│   ├── ui/                            # Functional & negative UI E2E scenarios
│   │   └── auth-and-cart.spec.ts
│   └── api/                           # REST API contract & status assertions
│       └── posts-api.spec.ts
└── playwright.config.ts               # Multi-browser execution, retries & trace config
\\\

## Key Features
- **Page Object Model (POM):** Clean separation of locators, page actions, and assertions for maintainable test suites.
- **Hybrid UI + API Coverage:** Validates both browser workflows and backend REST API responses (\GET\, \POST\) in a single unified framework.
- **Cross-Browser & Mobile Ready:** Configured for Chromium, Firefox, and WebKit execution with automated trace/screenshot capture on failure.
- **CI/CD Integration:** Automated GitHub Actions workflow runs the full suite on every commit with HTML report artifacts.

## Quick Start
\\\ash
pnpm install
pnpm exec playwright install
pnpm exec playwright test
pnpm exec playwright show-report
\\\

---
**Author:** [Zain Ali Paracha](https://github.com/zain-paracha) — Software QA Automation Engineer
