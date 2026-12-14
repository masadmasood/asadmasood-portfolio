# Asad Masood portfolio

A static Astro portfolio with TypeScript, React islands, and Tailwind CSS. Static assets and the site’s Satoshi typeface live in `public/`. The Timesheet interface recreations load Poppins from Google Fonts.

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

## Structure

- `src/pages/` defines the home page, static case studies (`work/[slug].astro`), standalone resume, 404, manifest, sitemap and robots file.
- `src/layouts/document.astro` owns the HTML document and metadata. `portfolio.astro` adds the header, signature intro, footer and motion for portfolio pages only.
- `src/components/` contains reusable UI. Astro renders the markup at build time and hydrates interactive React sections using `client:load`, `client:idle` or `client:visible`.
- `src/animations/animation.css` contains keyframes, transitions and reduced-motion rules. `portfolio.ts` coordinates motion; `hero.ts` and `project-sheets.ts` use the shared scroll ticker.
- `src/data/` holds content, including publishing metadata and crawler settings in `site.ts`. Keep route paths centralized in `src/lib/routes.ts`.
