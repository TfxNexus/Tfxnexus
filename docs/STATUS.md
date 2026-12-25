# Status

_Last reviewed: 2026-12-25._

## Verified
- Client (2026-12-25): lint clean, 21 test files and 124 tests passed, build succeeds.
- Server (2026-12-25): 5 test files and 27 tests passed.
- Playwright (2026-12-25): all 82 tests passed (desktop and mobile), using a sandbox Chromium build rather than Playwright's bundled one.
- Lighthouse, the live services and the new project links were **not** checked.

## Known issues
1. Build warns about chunks over 500 kB.
2. The two `projects.json` copies differ.
3. `.kiro/` and `.vscode/` are ignored but present in the repo.

## Next up (proposed, owner to confirm)
Left in R1: decide on `deploy.yml`, `.kiro/` and `.vscode/`, then reduce the large chunks.

## Session log

| Date | What happened |
|---|---|
| 2026-12-22 | Added AI handoff documentation. No code changed. |
| 2026-12-22 | `/chess` now frames the live Knightfall app; old copy removed. |
| 2026-12-23 | Added Deepforge and Wildlands project pages and two devlog posts. |
| 2026-12-23 | New roadmap (graphs, stats history, extras) and docs refresh. No code changed. |
| 2026-12-23 | One API URL; removed unused client API files and server routes. |
| 2026-12-25 | Clash endpoints now report why they fail. Live result not yet checked. |
| 2026-12-25 | Playwright suite passes; it can now be run by hand on GitHub. |
| 2026-12-25 | Owner confirmed game stats work. Added real screenshots to the Knightfall, Deepforge and Wildlands pages. |
