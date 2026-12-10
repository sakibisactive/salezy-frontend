# Salezy Frontend

Salezy is a Next.js storefront with two templates.

## Requirements

- Node.js 20.9 or later
- npm

## Install

From the repository root, install the locked dependencies:

```bash
npm ci
```

## Run a template

Start the first template:

```bash
npm run dev:first
```

Start the second template:

```bash
npm run dev:second
```

The default command, `npm run dev`, also starts the second template.

Open [http://localhost:3000](http://localhost:3000). Stop the development
server with `Ctrl+C`.

In Windows PowerShell, select a template before running the default command:

```powershell
$env:ACTIVE_TEMPLATE = "first"
npm run dev
```

Use `"second"` to run the second template.

## Build and lint

```bash
npm run lint
npm run build
npm start
```

Run `npm start` after a successful production build.
