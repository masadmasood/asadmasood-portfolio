# Asad Masood — portfolio

Next.js (App Router) + TypeScript + Tailwind CSS portfolio running inside Figma Make, exported as a fully static site.

## Development Server

A Next.js development server (`next dev`, started by `.figma/make/dev`) is **already running** on `$PORT`. You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Commands

- Typecheck: `pnpm run typecheck` (strict TypeScript, `noUncheckedIndexedAccess`)
- Production build: `pnpm run build` — static export to `out/` (`output: 'export'`), which `.figma/make/deploy` publishes
- Format: `pnpm run format`

## Project Structure

Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/app/` — `layout.tsx` (document, metadata, intro boot script, structured data), `not-found.tsx` (outside the route group, carries its own logo link), generated `manifest.ts`, `robots.ts`, `sitemap.ts`, and `globals.css`
- `src/app/(site)/` — mandatory route group: `layout.tsx` is the site shell (header, brand intro, main, footer); `page.tsx` (home), `work/[slug]/page.tsx` (case studies via `generateStaticParams`), `resume/page.tsx` (noindex, linked from View Resume). New pages always go inside this group
- `src/components/sections/` — one file per page section (hero, work showcase, process, about, experience, FAQ, resume). Case studies are composed in `case-study.tsx` from `case-*.tsx` sections (each marked with `data-chapter` for the numbered chapters and the `case-chapters` rail), themed per project through CSS variables (`--cs-accent`, `--cs-soft`, `--cs-tint`, `--cs-deep`) from `project.identity` in `src/data/projects.ts`; each story mode has its own interactive centrepiece (`case-journey`, `case-lifecycle`, `case-migration`)
- `src/components/layout/` — shared structure: site header, brand intro, mobile menu, footer, skip link, smooth-scroll provider, service-worker registration (offline caching is switched off while testing: `src/lib/caching.ts` and `ENABLED` in `public/sw.js`)
- `src/components/visuals/` — illustrative device mockups: `laptop-frame`, `desktop-frame`, `phone-frame`, `scaled-screen` (renders a screen at its design size and scales it to the frame), `device-showcase`, and `screens/` (code-built interface recreations per project, registered in `screens/index.ts`). Client work is under NDA, so these use invented placeholder data that lives with the visuals and are labelled as recreations, never screenshots
- `src/components/ui/` — reusable primitives: `ButtonLink`, `RollLabel`, `ArrowRoll`, `Reveal`, `SplitText`, `LineReveal`, `SectionHeading`, `ScrollHighlight`, `LiveClock`, `CopyEmailButton`, `icons/`
- `src/data/` — all content and configuration (site/contact, navigation, projects, process, career, FAQs, section copy). Components read from here; do not hardcode content in components
- `src/hooks/` — reusable hooks (`useScrollFrame`, `useInViewOnce`, `useScrollLight`, `useLocalTime`, `usePrefersReducedMotion`, `useSectionNavigation`)
- `src/lib/` — integrations and utilities: Lenis smooth scrolling, shared scroll ticker, fonts, SEO/structured data, routes, Make site settings, `cn`
- `src/types/content.ts` — content types
- `public/` — static assets: `images/`, `logos/`, `icons/`, `fonts/`, and the offline service worker `sw.js`
- `.figma/make/site.json` — Figma Make site settings (indexing, title, description, language), read at build time by `src/lib/site-config.ts`; managed by the user, do not edit

## Conventions

- File names are kebab-case; components are PascalCase default exports, one component per file.
- Server Components by default; add `'use client'` only where state, effects or browser APIs are needed.
- Scroll-driven effects subscribe through `useScrollFrame` (one shared rAF-batched listener) and write styles directly instead of setting React state every frame.
- Images in `public/` are referenced by root-relative URL with explicit `width`/`height` (images are unoptimized for the static export).

## Styling

Tailwind CSS runs through `@tailwindcss/postcss` (`postcss.config.mjs`). `src/app/globals.css` imports Tailwind with `@import 'tailwindcss';` and defines the design tokens in `@theme`. Use Tailwind utility classes directly in JSX and put global CSS or theme customization in `globals.css`. No Tailwind config file is needed.

`globals.css` keeps a fixed order: imports (`tailwindcss`, `tw-animate-css`), `@theme inline` tokens (palette plus the semantic set: background, foreground, brand, primary, secondary, muted-foreground, accent, card, popover, destructive, border, input, ring), `@layer base` (element defaults and the reduced-motion block), feature styles, then `@utility` classes: `wrapper` (page width and gutters), `section-padding`, `section-title`, `card-title`, `eyebrow`, `eyebrow-sm`, `meta-label`, `card-lift`. Section comments use `/* ======= Explanation ======= */`. Use tokens and utilities instead of hardcoded colours or repeated class strings, and do not add new global CSS files.

Satoshi is self-hosted with `next/font/local` (`src/lib/fonts.ts`) and exposed to Tailwind as `--font-sans`.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
