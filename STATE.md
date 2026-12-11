# IYI Studios Website — State

## Şu an
Active. Clean worktree, `main...origin/main`. Pushed; GitHub Pages deploys on push to `main`.

## Son yapılan
Design refresh, SEO/structured data, `llms.txt`, robots, sitemap (hreflang) and a post-build `check-dist` pushed (`510a5d4`, `d95a158`, `55eaca5`). Deployed via manual run and verified live. Deploys of `f2c5d28` and `55eaca5` failed once at the Pages deploy step ("No artifacts found"); a fresh `workflow_dispatch` run passed. Watch `dist` size (197 MB).

## Sıradaki 3 adım
1. Close open placeholders listed in `PLACEHOLDERS.md`.
2. Finalize store row and Cloudflare config.
3. Verify chapter name "Haunted Trade Road" in the Demo 2.0 devlog; decide on AI training bots in `robots.txt`.

## Açık sorunlar
- Placeholders remain (store row, some media).
- Cloudflare/DNS config pending.
- Recurring Pages deploy artifact error; re-run with `workflow_dispatch`, not `rerun --failed`.
- `dist/404.html` warns about unresolved `/tr/404`.

## Kararlar
- Inner nested repo is canonical; outer folder and Backup are archive.
- No deploy or push without approval.
- Work is split into Manager + forked domain sessions (design, backend, content/SEO); other agents (Antigravity, OpenCode) may edit the same files, so re-read before editing.

## Son güncelleme
2026-12-12 · Claude Code · Sonnet 5.5
