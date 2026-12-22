# Express TypeScript Template: Setup Notes

This document describes the complete setup used by this repository. Follow the steps in order when creating a new service from the template.

## 1. Prerequisites

Install the Node.js version recorded in `.nvmrc`, then confirm it is active:

```powershell
nvm install 26
nvm use 26
node --version
npm --version
```

Clone the repository and install its locked dependencies:

```powershell
git clone <your-repository-url>
cd <your-repository-folder>
npm ci
```

Use `npm ci` for a clean, reproducible installation. Use `npm install <package>` only when intentionally adding a dependency.

## 2. Project files and Git

The repository includes `.gitignore` so secrets, dependencies, build output, logs, and tool caches are not committed. Keep `.env` local; commit only `.env.example`.

Start a feature with a branch and make small commits:

```powershell
git checkout -b feature/my-change
git status
git add <files>
git commit -m "feat: describe the change"
```

## 3. Environment configuration

Create your local environment file from the example:

```powershell
Copy-Item .env.example .env
```

`src/config/index.ts` loads environment variables with `dotenv` and supplies safe defaults:

- `PORT`: HTTP port; defaults to `3000`.
- `NODE_ENV`: runtime environment; defaults to `development`.

Do not put passwords, tokens, or API keys in `.env.example`.

## 4. TypeScript

`tsconfig.json` uses strict type checking, Node ESM (`nodenext`), Node and Jest types, and compiles source and tests into `dist`.

```powershell
npm run build
```

The server output is `dist/src/server.js`, which is why `npm start` uses that path. Keeping tests in the same TypeScript project lets the editor recognize `describe`, `it`, and `expect` without separate TypeScript configs.

## 5. Formatting and linting

Prettier keeps formatting consistent and ESLint checks JavaScript and type-aware TypeScript rules.

```powershell
npm run format:fix
npm run format:check
npm run lint:fix
npm run lint:check
```

Run the `:check` commands before opening a pull request. The configuration intentionally ignores generated `dist` files and dependencies.

## 6. Git hook

Husky is installed through the `prepare` script when dependencies are installed. Before each commit, `.husky/pre-commit` runs `lint-staged`, which formats and lints staged TypeScript files.

To reinstall hooks manually if needed:

```powershell
npm run prepare
```

## 7. Express application

The application is split so it is easy to test:

- `src/app.ts` creates the Express app and routes.
- `src/server.ts` starts HTTP listening.
- `src/config/index.ts` reads configuration.

Run locally with automatic reload:

```powershell
npm run dev
```

Verify the service in a second terminal:

```powershell
Invoke-RestMethod http://localhost:3000/
```

Expected response:

```json
{ "message": "Service is running" }
```

## 8. Logging and error handling

`src/config/logger.ts` provides Winston JSON logs. Logs are written to `logs/` and are muted while tests run. `src/app.ts` contains the global Express error handler; route code should pass errors to it with `next(error)`.

When adding a route, keep route logic small, use typed request data, and return a clear status code and JSON response. Do not send error stack traces to clients.

## 9. Tests

Jest runs TypeScript tests through `ts-jest`, and Supertest sends requests directly to the exported Express app.

```powershell
npm test
npm run test:watch
```

Place tests in `tests/` using the `*.spec.ts` name. `jest.config.js` ignores `dist` so compiled test files are never run a second time.

## 10. Full verification

Run this complete check before merging or publishing a template update:

```powershell
npm run format:check
npm run lint:check
npm run build
npm test -- --runInBand
```

All commands must exit with code `0`.

## 11. Build and run in production

```powershell
npm run build
npm start
```

Set `NODE_ENV=production` and the required environment values in the deployment platform. Do not deploy `node_modules`, `dist`, or `.env` from a development machine; let the platform install dependencies and build from the committed source.

## 12. Create and publish a new template repository

Create an empty repository on GitHub, then add it as a remote and push the current `main` branch:

```powershell
git remote add template git@github.com:<account>/<template-repository>.git
git push -u template main
```

Confirm the repository’s default branch is `main`, then mark it as a GitHub template repository in the repository settings if you want users to create projects from it.

## Completed checklist

- [x] Git and `.gitignore`
- [x] Node version management
- [x] Node project and locked dependencies
- [x] TypeScript
- [x] Prettier
- [x] ESLint
- [x] Husky and lint-staged
- [x] Environment configuration
- [x] Express application
- [x] Winston logging
- [x] Global error handling
- [x] Jest and Supertest tests
- [x] Reusable template documentation
