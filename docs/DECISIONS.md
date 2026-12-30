# Decision log

Add an entry for every meaningful choice. Don't delete entries; mark them *Superseded by D-xxx*.

D-001 onward were **reconstructed from the code and README** on 2026-12-22. The choices are real, but the stated reasons may be inferred. Owner: correct anything wrong.

## D-001: Separate client and API
- **Decision:** Static client on Vercel, Express on Render. *Hosting superseded by D-015.*
- **Consequences:** Client must tolerate a slow or sleeping API.

## D-002: JSON files as content
- **Decision:** No database or CMS.
- **Consequences:** Edits are commits; duplicates need care.

## D-003: Markdown devlog built at build time
- **Decision:** Raw HTML is escaped.
- **Consequences:** Generated files are committed.

## D-004: Strict security headers
- **Decision:** CSP in `client/vercel.json`.
- **Consequences:** New origins must be listed.

## D-005: Own i18n
- **Decision:** Small translate helper for `en` and `vi`.
- **Consequences:** Missing keys fall back to English.

## D-006: No-cookie analytics events
- **Decision:** Allow-listed events, no IPs stored in logs; Vercel Analytics also used.
- **Consequences:** Counts reset on restart.

## D-007: Chess is the live Knightfall app in a frame
*Superseded by D-009.*
- **Decision:** `/chess` is an iframe of the deployed Knightfall app. The old copy in `client/src/chess/` is removed.
- **Consequences:** Updates arrive with each Knightfall deploy. The CSP lists its origin in `frame-src`. Games and settings saved by the old copy are not visible in the framed app.

## D-008: Stats history as a committed file
- **Decision:** A scheduled GitHub Action snapshots stats into JSON; graphs are hand-built SVG.
- **Source:** The job reads the deployed `/api/stats/*`, so it needs no keys.
- **Consequences:** No database or new library. History starts when the job starts, and adds a commit per run.


## D-009: Knightfall is linked, not embedded
- **Decision:** `/chess` redirects to the Knightfall project page, which links to the source. Links to the playable games were removed on 2026-12-30 at the owner's request. The old copy in `client/src/chess/` is deleted.
- **Consequences:** Only `client/src/engine/` (used by the perft lab) is kept here, with the six-position perft tests.

## D-010: Page metadata written at build time
- **Decision:** A small build script writes per-route HTML instead of adding server rendering.
- **Consequences:** Link previews work without JavaScript. Page content is still rendered in the browser.

## D-011: Vercel is the only host for the client
- **Decision:** `deploy.yml` (GitHub Pages) is removed. Its copy could not load its scripts.
- **Consequences:** The old copy and its `gh-pages` branch were deleted on 2026-12-30. Vercel had tried to build that branch and failed each time, because it has no `client/` folder.

## D-012: Openly licensed photos with credits
- **Decision:** Covers in `client/public/photos/` are my own screenshots and video frames, or Creative Commons photos listed in `client/src/data/photoCredits.json` and shown in the footer.
- **Consequences:** Official game artwork is not copied. A test fails if a photo has no credit.

## D-013: The home page keeps its 3D scene
- **Decision:** `client/src/components/Scene3D.jsx` is a full scene (chessboard, game pieces, stars), at the owner's request, using the libraries already installed.
- **Consequences:** About 245 kB compressed, loaded after the page is ready. Skipped on weak devices, with data saving or reduced motion. Keep bright ripples away from text, because the automatic contrast tests cannot see the canvas.
- `npm run generate:og-home` photographs the page for `client/public/og.jpg`. Run it after changing the hero.

## D-014: Server test tool and qs override
- **Decision:** The server uses Vitest 4 like the client, and `overrides` in `server/package.json` lifts `qs` past the vulnerable version Express asks for.
- **Consequences:** The override can go once Express requires a fixed `qs`.

## D-015: API on Vercel
- **Decision:** The Express server runs as its own Vercel project, `tfxnexus-api`, instead of on Render. Its free Render hours go to the Discord bot, which has to stay awake.
- **Consequences:** No code change was needed: Vercel runs the app exported by `server/index.js`. Caches, rate limits and event counts live in memory per instance, so they reset more often and are not shared between instances.
