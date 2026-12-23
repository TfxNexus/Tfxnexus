# Status

_Last reviewed: 2026-12-22 (state of the default branch on that day)._

## Verified

- Client: lint clean, 13 test files and 93 tests passed (the 22 removed belonged to the old chess copy), build succeeds.
- Server: 4 test files and 23 tests passed.
- Playwright: the two `/chess` tests pass. 46 other tests fail the same way with or without the chess change (local Chromium, Vercel Analytics errors ignored).
- Lighthouse and the live services were **not** run.

## Known issues

1. Build warns about chunks over 500 kB.
2. Two different API fallback URLs (see `AGENTS.md`).
3. `server/routes/profile.js`, `projects.js`, `resume.js` are not mounted.
4. The two `projects.json` copies differ.
5. `.kiro/` and `.vscode/` are ignored but present in the repo.
6. Some Playwright tests fail locally: language button label, resume contrast, `getByLabel('Name')` matching several elements, and a CSP-blocked image.

## Next up (proposed, owner to confirm)

M1 in `ROADMAP.md`: cleanup.

## Session log

| Date | What happened |
|---|---|
| 2026-12-22 | Added AI handoff documentation. No code changed. |
| 2026-12-22 | `/chess` now frames the live Knightfall app; old copy removed. |

## 2026-12-23

Added Deepforge and Wildlands project pages and two devlog posts; refreshed the Knightfall description. Lint, unit tests and build passed. Not checked in a browser.
