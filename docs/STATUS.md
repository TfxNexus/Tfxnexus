# Status

_Last reviewed: 2026-12-29._

## Verified
- Client (2026-12-29): lint clean, 20 test files and 111 tests passed, build succeeds.
- Server (2026-12-29): 5 test files and 27 tests passed.
- Playwright (2026-12-29): all 90 tests passed (desktop and mobile).
- Lighthouse was **not** run. The new caching, rewrite and link previews are checked locally and on Vercel.

## Known issues
1. Build warns about chunks over 500 kB.
2. The two `projects.json` copies differ.
3. `.kiro/` and `.vscode/` are ignored but present in the repo.
4. Project descriptions and case studies are English only.

## Next up (proposed, owner to confirm)
Left in R1: decide on `.kiro/` and `.vscode/`, then reduce the large chunks.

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
| 2026-12-29 | Site review: fixed resume, projects list, saved stats, link previews, gallery, caching and docs; removed the old chess copy and `deploy.yml`. |
| 2026-12-29 | Replaced generated cover art with real, credited photos. |
| 2026-12-29 | Visual redesign of the home page and shared styles (`client/src/pages/home.css`, `.page-title` and `.btn` in `index.css`). |
| 2026-12-29 | New 3D home scene, home link preview, phone fixes and package security updates. |
| 2026-12-30 | Removed links to the playable games at the owner's request. |
| 2026-12-30 | Moved the API from Render to Vercel (D-015). |
| 2026-12-30 | Commit credits cleaned up, so every commit hash on `main` changed. Clone again instead of pushing from an older copy. |
