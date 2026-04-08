# AGENTS.md

## Commands
- Use `npm` in this repo. The lockfile is `package-lock.json`.
- Start the dev server with `npm run dev`.
- Type-check with `npx tsc --noEmit`. There is no dedicated `typecheck` script.
- Build with `npm run build`.
- There are no `test` or `lint` scripts configured. Do not assume Jest/Vitest/ESLint are available.
- For a normal verification pass, run `npx tsc --noEmit` then `npm run build`.

## Structure
- This is a single-package Vite app, not a monorepo.
- `src/main.tsx` is the only client entrypoint.
- `src/App.tsx` is the top-level page composition; the feature sections live in `src/components/*`.
- The `@` import alias points to `src` via `tsconfig.json` and `vite.config.ts`.

## Tooling Quirks
- Tailwind is configured through `@tailwindcss/vite` and `@import "tailwindcss"` in `src/index.css`. There is no Tailwind config file to edit.
- `vite-plugin-singlefile` is enabled. Production builds inline the JS and CSS into `dist/index.html`.
- Static files under `public/` are still emitted as separate assets in `dist/` and are referenced with root-relative URLs such as `/images/romantic-bg.jpg`.

## Editing Notes
- Keep changes aligned with the current single-page structure instead of introducing new app shells or routing.
- Shared visual utilities live in `src/index.css` and `src/utils/cn.ts`; prefer reusing those before adding new styling helpers.
