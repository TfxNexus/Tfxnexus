# Status

_Last reviewed: 2026-12-22 (state of the default branch on that day)._

## Verified

- Client: lint clean, 15 test files and 115 tests passed, build succeeds.
- Server: 4 test files and 23 tests passed.
- Playwright, Lighthouse and the live services were **not** run.

## Known issues

1. Build warns about chunks over 500 kB.
2. Two different API fallback URLs (see `AGENTS.md`).
3. `server/routes/profile.js`, `projects.js`, `resume.js` are not mounted.
4. The two `projects.json` copies differ.
5. `.kiro/` and `.vscode/` are ignored but present in the repo.
6. Embedded chess is behind the standalone repo.

## Next up (proposed, owner to confirm)

M1 in `ROADMAP.md`: cleanup.

## Session log

| Date | What happened |
|---|---|
| 2026-12-22 | Added AI handoff documentation. No code changed. |
