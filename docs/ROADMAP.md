# Roadmap

Open work only, best first. The owner decides the order. Finished work is in `CHANGELOG.md`. Size: S = one sitting, M = a few.

## Clean-up
- [ ] Decide whether to keep `.kiro/`, `.vscode/` and `client/server/` in the repo (S)
- [ ] Remove or use the unused code listed in [STATUS.md](STATUS.md) (S)
- [ ] Reduce build files over 500 kB (M)

## Project pages
- [ ] "What I learned" and "What I would change" for the Pet Clinic, RMIT Store pipeline, RentXe and SQL case studies. The owner writes the text (S)
- [ ] Short demo clip per game, at `client/public/demos/<id>.mp4` (S each)
- [ ] Real screenshots for RentXe, the Discord bot, the SQL project and the first site (S)

## Graphs (rules in `AGENTS.md`, section 4)
- [ ] osu! accuracy and country rank: already saved in `history.json`, not shown yet (S)
- [ ] Chess results: win, draw, loss by colour, from the Chess.com monthly archives (S)
- [ ] Languages across repos: stacked bar from the GitHub languages endpoint (S)
- [ ] Skills used per project: grid from `projects.json` (S)
- [ ] Knightfall level strength: 5x5 heatmap from `docs/level-strength.json` in that repo (S)
- [ ] Deepforge pacing: ore over time, exported from `tools/sim.js` in that repo (M)

## Extras
- [ ] Hit-circle game with a personal best saved in the browser (M)
- [ ] Keep event counts when the API restarts, before drawing them (M)
- [ ] One devlog post per finished milestone (S each)

## Not planned
Accounts, a database, a CMS, tracking cookies, public visitor analytics, links to playable games.
