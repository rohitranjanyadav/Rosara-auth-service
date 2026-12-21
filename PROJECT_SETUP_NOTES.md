# Professional Node.js Project Setup Notes

This is a short reusable guide based on the setup already completed in this `auth-service` project. It covers only the checked items from the initial setup checklist.

## 1. Git setup

**What it is:** Git records the history of a project.

**Why it is used:** It lets you work safely with branches, review changes, collaborate, and return to an earlier version when necessary. The `.gitignore` file prevents generated files and secrets from being committed.

**How to add it:**

```powershell
git init
git config user.name "Your Name"
git config user.email "you@example.com"
```

Create a `.gitignore` appropriate for Node.js. At a minimum, ignore `node_modules/`, `dist/`, `.env`, and log files. Then make the first commit:

```powershell
git add .
git commit -m "chore: initialize project"
```

**This project:** Git is initialized and `.gitignore` excludes dependencies, build output, environment files, logs, and tool caches.

## 2. Node.js version manager setup

**What it is:** A Node version manager installs and switches between Node.js versions.

**Why it is used:** Every developer and CI environment can use the same Node version. This avoids bugs caused by one machine using a different runtime.

**How to add it:** Install a version manager for your operating system. On Windows, use **nvm-windows**; on macOS/Linux, use **nvm**. Then choose and save the project version:

```powershell
nvm install 22.10.0
nvm use 22.10.0
Set-Content .nvmrc "v22.10.0"
```

When starting work, switch to the version in `.nvmrc` before installing or running packages.

**This project:** `.nvmrc` pins Node.js to `v22.10.0`.

## 3. Node.js project setup

**What it is:** `package.json` is the project manifest for a Node.js application.

**Why it is used:** It defines the project metadata, scripts, and dependencies. `package-lock.json` locks exact installed versions so installations are reproducible.

**How to add it:**

```powershell
npm init -y
npm install
```

Add useful scripts to `package.json`, for example format, lint, test, build, and development scripts. Use `npm install <package>` for runtime packages and `npm install -D <package>` for development-only tools.

**This project:** `package.json` contains development scripts for formatting and linting. It also has a `prepare` script, which enables Git hooks after `npm install`.

## 4. TypeScript setup

**What it is:** TypeScript adds static types to JavaScript and compiles `.ts` files to JavaScript.

**Why it is used:** It catches many mistakes before the application runs, makes refactoring safer, and improves editor autocomplete and documentation.

**How to add it:**

```powershell
npm install -D typescript @types/node
npx tsc --init
```

For a backend project, set `rootDir` to `./src`, `outDir` to `./dist`, enable `strict`, and compile with:

```powershell
npx tsc
```

**This project:** `tsconfig.json` compiles source from `src` to `dist`, creates source maps and declaration files, and enables strict type checking. The first TypeScript file is `src/server.ts`.

## 5. Prettier setup

**What it is:** Prettier automatically formats code into one consistent style.

**Why it is used:** It removes formatting debates and makes code reviews focus on logic instead of spacing, quotes, or indentation.

**How to add it:**

```powershell
npm install -D prettier
```

Create `.prettierrc` and `.prettierignore`, then add scripts:

```json
{
    "scripts": {
        "format:fix": "prettier . --write",
        "format:check": "prettier . --check"
    }
}
```

Run `npm run format:fix` to apply formatting and `npm run format:check` in CI or before pushing.

**This project:** `.prettierrc` uses single quotes and four-space indentation. Build and coverage folders are excluded through `.prettierignore`.

## 6. ESLint setup

**What it is:** ESLint analyzes code for likely errors and rule violations. TypeScript ESLint lets it understand TypeScript types and syntax.

**Why it is used:** It finds issues that formatting alone cannot find, such as unused variables, invalid patterns, and unsafe TypeScript code.

**How to add it:**

```powershell
npm install -D eslint @eslint/js typescript-eslint
```

Create `eslint.config.mjs`, configure JavaScript and TypeScript recommended rules, and add scripts:

```json
{
    "scripts": {
        "lint:check": "eslint .",
        "lint:fix": "eslint . --fix"
    }
}
```

Run `npm run lint:check` to report problems. Run `npm run lint:fix` to safely fix rules that ESLint can fix automatically.

**This project:** `eslint.config.mjs` uses ESLint's recommended rules plus `typescript-eslint` type-checked recommended rules. It ignores `dist`, `node_modules`, and its own config file.

## 7. Git hooks setup

**What it is:** Git hooks are commands that run automatically during Git actions. Husky manages hooks in a versioned `.husky` folder, and `lint-staged` runs commands only on staged files.

**Why it is used:** A pre-commit hook stops poorly formatted or lint-failing code from entering the repository, giving fast feedback before a commit is created.

**How to add it:**

```powershell
npm install -D husky lint-staged
npx husky init
```

Ensure `package.json` contains a `prepare` script and configure `lint-staged`:

```json
{
    "scripts": {
        "prepare": "husky"
    },
    "lint-staged": {
        "*.ts": ["prettier --write", "eslint --fix"]
    }
}
```

Set `.husky/pre-commit` to run:

```sh
npx lint-staged
```

Test it by staging a TypeScript file and committing it. The commit should stop if formatting or linting cannot be completed.

**This project:** Husky's `pre-commit` hook runs `npx lint-staged`. Its `lint-staged` configuration targets staged `*.ts` files and runs the project's formatting and lint-fix scripts.

---

## Completed checklist

- [x] Git setup
- [x] Node version manager setup
- [x] Node.js project setup
- [x] TypeScript setup
- [x] Prettier setup
- [x] ESLint setup
- [x] Git hooks setup

The remaining checklist items (application configuration, Express setup, logging, error handling, tests, and templates) are intentionally not covered yet.
