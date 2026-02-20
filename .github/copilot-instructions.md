<!-- Copilot instructions for AI coding agents working in this repository -->

# Repo Snapshot

- **Project type**: Salesforce DX app (SFDX) with Lightning Web Components (LWC).
- **Source root**: `force-app/main/default` (see `sfdx-project.json`).
- **LWC location**: `force-app/main/default/lwc/*` (components follow the `c/<name>` module pattern).
- **Tests**: Jest for LWC via `@salesforce/sfdx-lwc-jest`. Tests live next to components under `__tests__` and use `*.test.js`.

# Quick commands

- Run unit tests: `npm run test:unit` (uses `sfdx-lwc-jest`).
- Run tests in watch mode: `npm run test:unit:watch`.
- Run ESLint for Aura/LWC JS: `npm run lint`.
- Run Prettier formatting: `npm run prettier` and verify with `npm run prettier:verify`.
- Husky + lint-staged are configured; pre-commit will run formatting, ESLint, and related jest tests.

# Architecture & important paths

- Components (LWC): `force-app/main/default/lwc/<componentName>/` with files like `component.html`, `component.js`, `component.js-meta.xml` and `__tests__/`.
  - Example: `force-app/main/default/lwc/gearSet/gearSet.js` and `__tests__/gearSet.test.js`.
- Apex classes: `force-app/main/default/classes/`.
- Static resources, layouts, aura components: under the same `force-app/main/default/` tree.
- Package and API versioning: `sfdx-project.json` sets `sourceApiVersion` (currently `65.0`).

# Testing and linting specifics

- Jest config extends `@salesforce/sfdx-lwc-jest` (`jest.config.js`) and ignores `<rootDir>/.localdevserver`.
- ESLint config (`eslint.config.js`) uses Salesforce LWC/Aura rules; note test-file override that disables `@lwc/lwc/no-unexpected-wire-adapter-usages` for `**/lwc/**/*.test.js`.
- `lint-staged` runs:
  - Prettier on many file types
  - `eslint` on `**/{aura,lwc}/**/*.js`
  - `sfdx-lwc-jest -- --bail --findRelatedTests --passWithNoTests` on changed `lwc` files (this is important: tests are run only for related changed files in pre-commit hooks).

# Patterns and conventions for agent actions

- When editing LWC components, update both the `.js` and `.html` files in the same component directory.
- Tests live in `__tests__` next to the component; imports use `import X from 'c/<componentName>'`.
- Keep test files named `*.test.js` and prefer the existing testing pattern (createElement + append to `document.body`).
- Follow code style via `prettier` and `eslint` — rely on the existing `npm run` scripts.

# Suggested prompts & responsibilities for the agent

- If changing component behavior, run `npm run test:unit -- --findRelatedTests <path/to/file>` locally or run full `npm run test:unit` when unsure which tests are affected.
- For formatting/linting checks, run `npm run prettier:verify` and `npm run lint` before proposing a patch.
- Do not change the `sfdx-project.json` `sourceApiVersion` without explicit instruction.

# Merge guidance (if this file already exists)

- Preserve any human-authored guidance sections. Update commands, versions, or paths only when you have validated changes by reading `package.json`, `jest.config.js`, or `sfdx-project.json`.

# Files to reference when reasoning about changes

- `package.json` (scripts, devDependencies)
- `sfdx-project.json` (source roots and API version)
- `jest.config.js`, `eslint.config.js`
- Representative component: `force-app/main/default/lwc/gearSet/*`

---
If anything here is unclear or you want more detail about CI, deployment flows, or org-specific commands (auth/aliases), tell me which area to expand.
