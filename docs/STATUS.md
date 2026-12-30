# Status

Current state only. History is in `CHANGELOG.md`. Replace old lines instead of adding to them.

**Updated:** 2026-12-30. **State:** live and working. No task in progress. Next work: [ROADMAP.md](ROADMAP.md).

## Last checks
- 2026-12-30: 112 client tests, 27 server tests and 90 Playwright tests passed. Lint and build passed. All API routes answered.
- Not checked: Lighthouse, a real phone.

## Known issues
1. The build warns about files over 500 kB. The largest is the 3D scene, which loads late and only on capable devices.
2. Project descriptions and case studies are English only.
3. Unknown pages show "not found" but return status 200.
4. Unused code: `client/src/components/HitCircleGame.jsx`, and `profile.js`, `projects.js` and `resume.js` in `server/routes/`. `README.md` still mentions the mini-game.
5. `.kiro/`, `.vscode/` and `client/server/` are in the repo but the site doesn't use them.
6. Some code comments still say Render. The API is on Vercel.
