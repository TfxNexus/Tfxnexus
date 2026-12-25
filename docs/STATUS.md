# Status

_Last reviewed: 2026-12-25._

## Verified
- Client (2026-12-23): lint clean, 15 test files and 116 tests passed, build succeeds.
- Server (2026-12-22, not re-run): 4 test files and 23 tests passed.
- Playwright (2026-12-22, not re-run): the two `/chess` tests passed; 46 others failed locally.
- Lighthouse, the live services and the new project links were **not** checked.

## Known issues
1. Build warns about chunks over 500 kB.
2. The two `projects.json` copies differ; the server copy lacks Deepforge and Wildlands.
3. `.kiro/` and `.vscode/` are ignored but present in the repo.
4. Some Playwright tests fail locally: language button label, resume contrast, `getByLabel('Name')` matching several elements, and a CSP-blocked image.

## Next up (proposed, owner to confirm)
Next in R1: fix the failing Playwright tests. R2 history is already collecting.

## Session log

| Date | What happened |
|---|---|
| 2026-12-22 | Added AI handoff documentation. No code changed. |
| 2026-12-22 | `/chess` now frames the live Knightfall app; old copy removed. |
| 2026-12-23 | Added Deepforge and Wildlands project pages and two devlog posts. |
| 2026-12-23 | New roadmap (graphs, stats history, extras) and docs refresh. No code changed. |
| 2026-12-23 | One API URL; removed unused client API files and server routes. |
| 2026-12-25 | Clash endpoints now report why they fail. Live result not yet checked. |
| 2026-12-25 | Owner confirmed game stats work. Added real screenshots to the Knightfall, Deepforge and Wildlands pages. |
