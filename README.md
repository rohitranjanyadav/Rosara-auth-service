# Rosara Express Template

A minimal, production-ready starting point for an Express service using TypeScript.

## Requirements

- Node.js `22` (see `.nvmrc`)

## Start

```bash
npm install
copy .env.example .env
npm run dev
```

The service starts at `http://localhost:3000`. `GET /` returns a health response.

## Commands

```bash
npm run format:check
npm run lint:check
npm test
npm run build
npm start
```

`npm run build` writes compiled files to `dist/`. Husky runs formatting and linting on staged TypeScript files.
