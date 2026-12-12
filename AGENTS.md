# Asad Masood portfolio

This Next.js App Router project uses TypeScript and Tailwind CSS and builds to a static site.

## Development

Use Node.js 26 LTS (26.13+) or 24 LTS (24.15+) and npm 12.2.3 or newer. The default Node.js version is pinned in `.nvmrc`. Run `npm ci` to install from the lockfile and `npm run dev` to start Next.js locally.

- `npm run typecheck` generates route types and checks TypeScript.
- `npm run build` exports the production site to `out/`.

## Structure

- `src/app/layout.tsx` defines the shared document, fonts, and metadata.
- `src/app/(site)/(portfolio)/` contains the home page and case studies. Its layout owns the site header, footer, brand intro, and smooth scrolling.
- `src/app/(site)/resume/` contains the standalone Resume, which is excluded from the sitemap and uses noindex metadata.
- `src/components/` contains homepage sections, case-study chapters, shared layout and UI, and device mockups. Client work uses labelled interface recreations and invented sample data.
- `src/data/` holds content and configuration, including publishing metadata in `site.ts`. Keep portfolio content here and share route paths through `src/lib/routes.ts`.
- `public/` holds static images, icons, and the Satoshi fonts. Use root-relative URLs for these assets. The Timesheet interface recreations use Poppins from Google Fonts.

Use Server Components by default. Put state, effects, and browser APIs in Client Components. Keep scroll-driven updates on the shared `useScrollFrame` ticker and apply per-frame visual updates directly to styles. Pass only the content an interactive component needs.

Use design tokens and utilities from `src/app/globals.css`. Keep element defaults in `@layer base` so utility classes can override them. Use kebab-case filenames and default exports for components.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
