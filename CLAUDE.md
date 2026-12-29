# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Arcade Vault is an online platform for playing games and competing for the highest score. The repo is currently a fresh Create Next App scaffold (`app/layout.tsx`, `app/page.tsx` are still template code).

Development follows **Spec Driven Design** using the `/spec` and `/spec-impl` skills from `Klerith/fernando-skills` (install with `npx skills@latest add Klerith/fernando-skills`). Write or update the spec before implementing a feature.

## Commands

- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build (also type-checks)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)

No test runner is configured yet.

## Styles
Usa siempre el /frontend-design para diseñar la interfaz del usuario

## Playwright
Graba todos los screenshots de Playwright en `.playwright-screenshots/`: pasa siempre `filename: ".playwright-screenshots/<nombre-descriptivo>.png"` a `browser_take_screenshot` (sin `filename` se guardan en `.playwright-mcp/`).

## Stack and non-obvious configuration

- **Next.js 16.5 / React 19.3, App Router only** (`app/`). APIs differ from older Next.js — check `node_modules/next/dist/docs/` before using an API you are unsure of.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching`. With Cache Components, dynamic data must be either cached (`"use cache"`) or rendered inside `<Suspense>`; read the docs on this before fetching data in components.
- **Tailwind CSS v4** is wired through a Turbopack loader rule (`@tailwindcss/turbopack`) in `next.config.ts`, not PostCSS — there is no `postcss.config` or `tailwind.config`. Theme tokens live in `app/globals.css` via `@import "tailwindcss"` and `@theme inline`.
- Route prop types use Next's generated global helpers (e.g. `LayoutProps<"/">`, `PageProps<...>`), generated into `.next/types` by `next dev`/`next build`.
- Path alias `@/*` maps to the repo root.
