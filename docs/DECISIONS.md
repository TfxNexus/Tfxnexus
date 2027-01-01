# Decisions

Why things are the way they are. Add an entry for each meaningful choice; never reuse a number. If one is replaced, say by which.
D-001 to D-006 were worked out from the code on 2026-12-22, so their reasons may be inferred.

| # | Decision | What it means |
|---|---|---|
| D-001 | Client and API are separate apps | The client must cope with a slow or missing API |
| D-002 | Content is JSON files, no database or CMS | An edit is a commit. Duplicate files need care |
| D-003 | Devlog is Markdown, built at build time | Raw HTML is escaped. Generated files are committed |
| D-004 | Strict security headers in `client/vercel.json` | New outside addresses must be listed |
| D-005 | Own small translation helper for `en` and `vi` | A missing key falls back to English |
| D-006 | Event counts without cookies or stored IPs, plus Vercel Analytics | Counts reset on restart |
| D-007 | Replaced by D-009 (Knightfall in a frame) | |
| D-008 | A daily GitHub Action saves stats to a committed file. Graphs are hand-made SVG | No database, no chart library, no keys in GitHub: it reads the live API |
| D-009 | Knightfall is linked, not embedded. `/chess` goes to its project page. Links to the playable games were removed on 2026-12-30 at the owner's request | Only `client/src/engine/` is kept, for the perft lab |
| D-010 | Page metadata is written at build time instead of server rendering | Link previews work without JavaScript |
| D-011 | Vercel is the only host for the client. GitHub Pages and its `gh-pages` branch are deleted | Its copy could not load its scripts |
| D-012 | Photos are the owner's own or Creative Commons, credited in `photoCredits.json` | No official game artwork. A test fails if a credit is missing |
| D-013 | The home page has a full 3D scene, at the owner's request | About 190 kB compressed. Skipped on weak devices, data saving and reduced motion |
| D-014 | The server uses Vitest 4, and `overrides` in `server/package.json` lifts `qs` past a vulnerable version | Remove the override once Express requires a fixed `qs` |
| D-015 | The API moved from Render to its own Vercel project. Render hours go to the Discord bot | Memory is per instance: caches, limits and counts reset more often |
| D-016 | `AGENTS.md` is one self-contained brief for AI. `ARCHITECTURE.md`, `PROJECT_SCOPE.md` and `WORKFLOW.md` were merged into it | An AI on a small plan reads one file, not nine. Keep it short |
| D-017 | `Scene3D.jsx` uses its own small `Stage` instead of `<Canvas>` | `<Canvas>` pulls in all of three.js. This made the scene's download 22% smaller |
| D-018 | No catch-all rewrite. Every known page is a file, the rest is a real 404 | A page must be in `ROUTES` in `siteMeta.js`, or opening it directly fails |
| D-019 | Graph data is fetched once a day into JSON files | Graphs work while the API or GitHub is down. Numbers can be a day old |
| D-020 | Vietnamese project text is in one file, `content.vi.js`, apart from the English data | Link previews and search results stay English. A test fails if a translation is missing |
