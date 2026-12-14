# IYI Studios Website — State

## Şu an
Active. Clean worktree, `main...origin/main`. Pushed (`669702c`); GitHub Pages deploys on push to `main`.

## Son yapılan
- Design refresh, SEO/structured data, `llms.txt`, robots, sitemap (hreflang), `check-dist` (`510a5d4`, `d95a158`, `55eaca5`).
- Redundant UI removed, CTAs unified (`3c4d93c`).
- Games titles centered again, card glow restored, demo bar prefixed "Gökbörü", Steam widget white strip fixed (`color-scheme: light` on iframe), navbar Gökbörü link removed, hero logo links to game page (`669702c`).
- Deploy workflow split into `build` + `deploy` jobs with artifact wait step (`28985e4`). Three push deploys in a row passed on first attempt.

## Sıradaki 3 adım
1. Close open placeholders listed in `PLACEHOLDERS.md`.
2. Finalize store row and Cloudflare config.
3. Verify chapter name "Haunted Trade Road" in the Demo 2.0 devlog; decide on AI training bots in `robots.txt`.

## Açık sorunlar
- Placeholders remain (store row, some media).
- Cloudflare/DNS config pending.
- `dist` is 197 MB: duplicate `hero-loop.mp4` (30.3 MB) and ~93 unreferenced files (~70 MB); needs approval before any removal.
- Design follow-ups: navbar "GAMES" always looks active; Games cards show store badges and "PLAY NOW"; mobile 375 px and `/tr/` hero status line not checked live.
- If a deploy fails with "No artifacts", use `workflow_dispatch`, not `rerun --failed`. Watch one more push deploy.
- `dist/404.html` warns about unresolved `/tr/404`.

## Kararlar
- Inner nested repo is canonical; outer folder and Backup are archive.
- No deploy or push without approval.
- Work is split into Manager + forked domain sessions (design, backend, content/SEO); other agents (Antigravity, OpenCode) may edit the same files, so re-read before editing.

## Son güncelleme
2026-12-14 · Claude Code · Sonnet 5.5
