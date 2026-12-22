# Roadmap (proposed)

From a review on 2026-12-22. The owner sets the order.

## M1: Cleanup
- [ ] One API base URL; remove unused `src/api/*` and unmounted server routes. **Done when:** tests pass and the site still loads data.
- [ ] Decide on `deploy.yml` (GitHub Pages) and remove it if unused.
- [ ] Untrack or un-ignore `.kiro/` and `.vscode/` so `.gitignore` matches reality.
- [ ] Sync or trim `server/data/projects.json`, with a test.

## M2: Chess
- [x] Bring the embedded chess up to date with `Knightfall-chess`, or link to it instead.

## M3: Polish
- [ ] Reduce build chunks over 500 kB.
- [ ] Add more devlog posts.
