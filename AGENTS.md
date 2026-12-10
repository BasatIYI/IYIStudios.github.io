# IYI Studios Website — Agent Rules

React 18.3.1, Vite 6, TypeScript 5.6.3, Tailwind 3. Deployed to GitHub Pages on push to `main`.
Repo: `BasatIYI/IYIStudios.github.io.git`, `main`, clean.
Read root `D:\IYI\Developer\AGENTS.md` first; this file adds project detail only.

## Canonical path
`D:\IYI\Developer\Antigravity Workspace\iyistudios.com\IYIStudios.github.io-main\IYIStudios.github.io-main`
The outer `iyistudios.com` folder and `Backup\IYIStudiosSiteRework_Unedited` are archive. Do not work there.

## Commands (verified in package.json / README)
- `npm ci` — install.
- `npm run dev` — dev server (optimizes images first).
- `npm run build` — images -> type check -> client build -> SSR build -> prerender.
- `npm run preview` — serve `dist/`.
- `npm run images`, `npm run placeholders` — asset helpers; never overwrite originals.

## Key files
- `src/config/gokboru.ts` — Gökbörü links, IDs, media.
- `src/seo.ts` — titles, descriptions, prerendered routes.
- `src/image-presets.json` — image presets.
- `PLACEHOLDERS.md` — open placeholder list.
- `docs/HOSTING.md` — hosting/deploy.

## Rules
- Do not deploy, push, or change GitHub Pages/DNS without explicit approval (auth deferred).
- Do not commit `dist/`, `node_modules/`, or `public/optimized/` outputs.
- Keep TypeScript strict; do not silence type errors.
- Marketing facts on the site are a short subset; keep values consistent with Gökbörü `marketing-facts.json`.
- Do not write secrets, tokens, or API keys into code, logs, or docs.
- Commit only after explicit approval; use Conventional Commits.

## Session
- Read `STATE.md`, run `git status`, report any mismatch, then continue.
- Update `STATE.md` on handoff; keep it under 50 lines.
