# Roadmap

Written 2026-12-23. **Proposed:** the owner sets the order. Do one task at a time.

Effort: S (one sitting), M (a few), L (a larger milestone).

## Order

| # | Milestone | Why now | Effort |
|---|-----------|---------|--------|
| R1 | Fix the foundations | Graphs need clean data | S |
| R2 | Stats history | History cannot be back-filled unless a source provides it | M |
| R3 | Graphs | The most visible improvement | M |
| R4 | Project pages | What recruiters read | M |
| R5 | Cool extras | Personality | S to L |
| R6 | Writing and reach | Ongoing | S each |

## R1: Fix the foundations
- [x] One API base URL; remove unused `src/api/*` and unmounted server routes. **Done when:** tests pass and live stats load. *(Done 2026-12-23; owner confirmed stats load.)*
- [x] Fix game stats: Draftout, MCSR Ranked, Clash Royale, Clash of Clans. **Done when:** all four show "Live" on the site. *(Done 2026-12-25; owner confirmed.)*
- [x] Add Deepforge and Wildlands to `server/data/projects.json`, with a test that every client repo URL is there. **Done when:** the GitHub fallback lists them.
- [x] Add screenshots to the Knightfall, Deepforge and Wildlands pages and replace the placeholder art.
- [x] Fix the failing Playwright tests listed in `STATUS.md`. *(2026-12-25: all 82 passed in a clean clone; no code fix was needed.)*
- [x] Decide on `deploy.yml`. *(Removed, see D-011.)*
- [ ] Decide on tracking `.kiro/` and `.vscode/`.
- [ ] Reduce build chunks over 500 kB.

## R2: Stats history
- [ ] A scheduled GitHub Action appends one dated snapshot a day to `client/src/data/history.json` (no database). **Done when:** a week of entries exists and a failed source is skipped, not written as zero.
- [ ] Record: osu! rank, pp and accuracy; Chess.com bullet, blitz and rapid; YouTube subscribers and views.
- [x] No keys in GitHub: the job reads the site's own API.

*Job written 2026-12-23. Tick the first two items after a week of entries.*

## R3: Graphs

| Graph | Type | Data source | Needs |
|-------|------|-------------|-------|
| osu! global and country rank | Line, lower is better | osu! API `rank_history` (check it is returned), then R2 | M |
| osu! pp and accuracy | Line | R2 | S after R2 |
| Chess ratings | Three lines | Chess.com monthly game archives | M |
| Chess results | Win, draw, loss bar by colour | Same archives | S after ratings |
| YouTube growth | Line with milestones | R2 | S after R2 |
| Weekly pushes | Bars or heatmap | `/api/github` (12 weeks); extend the existing section | S |
| Languages across repos | Stacked bar | GitHub languages endpoint | S |
| Knightfall level strength | 5x5 heatmap | `docs/level-strength.json` in Knightfall | S |
| Deepforge pacing | Ore over time, active vs idle, log scale | Export from `tools/sim.js` | M |
| Skills used per project | Matrix | `projects.json` | S |

Every graph: built with SVG (no new library without a decision), has a text or table alternative, labels its source and last update, works in light and dark, in `en` and `vi`, and shows a clear empty state.

**Done when (first graph):** chess ratings render on `/projects` with the API asleep, using saved data.

## R4: Project pages
- [ ] Short demo clip or GIF per game.
- [ ] "What I learned" and "What I would change" on each case study, written by the owner.
- [x] Filter projects by technology.
- [ ] Version and latest release on each page, from GitHub.
- [x] Add the two games to the resume and profile README.

## R5: Cool extras
- [x] **Island previewer** (L): type a seed and see a Wildlands-style island on a canvas. A JavaScript copy of the generator will not match the game exactly unless the noise is ported; label it as a demo.
- [x] **Perft visualiser** (M): pick a depth and watch the node count grow. Run it in a Web Worker.
- [ ] **Play Deepforge in a frame** (S). Needs a CSP `frame-src` entry.
- [ ] **Hit-circle leaderboard** (M): personal best saved in the browser first.
- [x] **Journey map** (M): Bangkok to Ho Chi Minh City on the history page.
- [x] **Achievements** (S): small unlocks for exploring the site, stored locally.
- [x] **Command palette additions** (S): jump to any post or project.

## R6: Writing and reach
- [x] One devlog post per finished milestone. Ideas: Knightfall matchmaking and Elo, drawing a graph in SVG, what broke in online play.
- [x] Tags and filtering on the devlog.
- [x] Vietnamese versions of posts.
- [ ] Keep events durably before charting them (counts reset on restart).

## Not planned
Accounts or a database on the portfolio, tracking cookies, public visitor analytics.
