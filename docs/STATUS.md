# Status

_Last reviewed: 2026-12-23._

## Verified
- Client (2026-12-23): lint clean, 15 test files and 116 tests passed, build succeeds.
- Server (2026-12-22, not re-run): 4 test files and 23 tests passed.
- Playwright (2026-12-22, not re-run): the two `/chess` tests passed; 46 others failed locally.
- Lighthouse, the live services and the new project links were **not** checked.

## Known issues
1. Build warns about chunks over 500 kB.
2. Two different API fallback URLs (see `AGENTS.md`).
3. `server/routes/profile.js`, `projects.js`, `resume.js` are not mounted.
4. The two `projects.json` copies differ; the server copy lacks Deepforge and Wildlands.
5. `.kiro/` and `.vscode/` are ignored but present in the repo.
6. Some Playwright tests fail locally: language button label, resume contrast, `getByLabel('Name')` matching several elements, and a CSP-blocked image.
7. Deepforge and Wildlands use placeholder art.

## Next up (proposed, owner to confirm)
R1 in `ROADMAP.md`, then R2 so stats history starts collecting.

## Session log

| Date | What happened |
|---|---|
| 2026-12-22 | Added AI handoff documentation. No code changed. |
| 2026-12-22 | `/chess` now frames the live Knightfall app; old copy removed. |
| 2026-12-23 | Added Deepforge and Wildlands project pages and two devlog posts. |
| 2026-12-23 | New roadmap (graphs, stats history, extras) and docs refresh. No code changed. |
