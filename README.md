# Asad Masood portfolio

A personal portfolio built with Next.js, TypeScript, and Tailwind CSS. Static assets and the site’s Satoshi typeface live in `public/`. The Timesheet interface recreations load Poppins from Google Fonts.

## Run locally

Use Node.js 26 LTS (26.13+) or 24 LTS (24.15+) with npm 12.2.3 or newer. The `.nvmrc` file pins Node.js 26.15.0. From the project folder, run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `npm.cmd` if local execution policy blocks `npm.ps1`.

## Build and publish

```sh
npm run typecheck
npm run build
```

The build produces `out/`. Run `npm run start` to preview the export at http://localhost:3000. For deployment, serve the contents of `out/` from the root of a static HTTP host and configure `404.html` as the error page.

Site metadata and crawler settings live in `src/data/site.ts`. See [AGENTS.md](AGENTS.md) for code conventions and project structure.
