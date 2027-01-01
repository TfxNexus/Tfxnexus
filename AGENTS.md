# AGENTS.md: project brief for AI assistants

This file alone is enough for most tasks. Do not read the whole repo. Open only the files your task needs (section 3).

**Project:** portfolio site of Johnny Tran (GitHub `TfxNexus`), an IT student and solo developer. Main audience: internship recruiters. English and Vietnamese. Explain steps to the owner clearly.
**Live:** https://tfxnexus.vercel.app | **API:** https://tfxnexus-api.vercel.app | **Repo:** https://github.com/TfxNexus/Tfxnexus (branch `main`)

**Read a file by link:** `https://raw.githubusercontent.com/TfxNexus/Tfxnexus/HEAD/<path>`. If you can't open links, ask the owner to paste that one file.

| Read only if | File |
|---|---|
| You need open problems or the next task | [docs/STATUS.md](https://raw.githubusercontent.com/TfxNexus/Tfxnexus/HEAD/docs/STATUS.md), then [docs/ROADMAP.md](https://raw.githubusercontent.com/TfxNexus/Tfxnexus/HEAD/docs/ROADMAP.md) |
| You want to change a past choice | [docs/DECISIONS.md](https://raw.githubusercontent.com/TfxNexus/Tfxnexus/HEAD/docs/DECISIONS.md) |

**Never read (large, generated or outdated):** `package-lock.json`, `client/src/data/postBodies.json`, `client/src/engine/`, `client/public/`. `README.md` is the public GitHub profile, not project docs. `CHANGELOG.md` is history only.

## 1. Rules

1. Never invent facts about the owner: stats, skills, dates, achievements.
2. Every UI string goes in both `client/src/i18n/en.js` and `vi.js` under the same key. Use it with `t('key')`.
3. Make the smallest change that works. One task at a time. No rewrites for style.
4. No new dependency without asking the owner. Record it in `docs/DECISIONS.md`.
5. Never say something works unless you ran it. Otherwise say "untested".
6. The site must still work when the API is down (saved data is shown instead).
7. Keep accessibility and contrast tests passing. Support light and dark mode, phone width and reduced motion.
8. Don't add links to the playable games (Knightfall, Deepforge). The owner removed them on purpose.
9. Commits are by the owner alone: no `Co-Authored-By` or AI credit lines.
10. Never commit secrets or `.env` files. `.kiro/` and `.vscode/` stay on the owner's computer only.
11. Every reply that changes code must end with the `Docs:` line (section 7).
12. If code and docs disagree, the code is right. Tell the owner and fix the doc.

## 2. How it works

- `client/`: React 19, Vite, Tailwind 4, React Router 7, Framer Motion, three.js. JavaScript, no TypeScript. Vercel project `tfxnexus`.
- `server/`: Express 4 API. Vercel project `tfxnexus-api`. No database: caches, rate limits and event counts are in memory and reset often.
- `client/` and `server/` have separate lockfiles. Pushing to `main` deploys both. Node 22.
- Content is JSON and Markdown bundled into the client. Only live game stats, GitHub activity, the contact form and event counts use the API.
- `.github/workflows/stats-history.yml` runs `client/scripts/snapshot-history.mjs` every day and commits the data files it writes to `client/src/data/`: `history`, `chess-history`, `chess-results`, `repo-info`, `languages` and `knightfall-levels`. Never edit those by hand. Pull before you push.
- After the build, `client/scripts/prerender-meta.mjs` writes one HTML file per route so link previews work. Page content still renders in the browser. Any other address gets `404.html` with status 404.

**Routes:** `/`, `/about`, `/projects`, `/projects/:id`, `/games`, `/blog`, `/blog/:slug`, `/contact`, `/resume`, `/history`. `/chess` and `/deepforge` redirect to project pages.

**API:** `GET /health`, `GET /api/stats/{osu,chess,youtube,draftout,mcsr,clashroyale,clashofclans}`, `GET /api/github`, `POST /api/contact` (Resend email), `POST /api/events`, `GET /api/events/summary` (needs token). Limit: 60 per minute per IP; contact: 5 per hour. Env variable names are in `server/.env.example` and the comments at the top of `server/routes/contact.js`, `events.js` and `github.js`.

## 3. Which file to open

Paths are inside `client/src/` unless they start with `server/`, `client/` or `docs/`.

| Task | Files |
|---|---|
| Routes, page frame | `App.jsx` |
| Home page | `pages/HomePage.jsx`, `pages/home.css` |
| 3D background | `components/Scene3D.jsx` (scene), `components/HeroBackdrop.jsx` (when it loads), `lib/capability.js` |
| Another page | `pages/<Name>Page.jsx` |
| Colours, fonts, buttons | `index.css` (CSS variables, light and `.dark`) |
| Menu, search box, footer | `components/NavBar.jsx`, `CommandPalette.jsx`, `Footer.jsx` |
| Projects and games list | `data/projects.json`, `components/ProjectCard.jsx`, `GameCard.jsx` |
| Case studies | `data/caseStudies.js` (`projectId` links it to a project) |
| Vietnamese text of projects, case studies and education | `data/content.vi.js`, read through `lib/localize.js` |
| Profile, resume | `data/profile.json`, `data/resume.json` |
| Live stats | `server/routes/stats.js`, `lib/statRows.js`, `hooks/useFetch.js`. Each label needs a `stat.<label>` string |
| Graphs | On Games: `components/StatGraphs.jsx`, `ChessResults.jsx`. On Projects: `SkillMap.jsx`, `LanguageBar.jsx`. On Knightfall: `LevelGrid.jsx`. Maths: `lib/charts.js`. Style: `components/graphs.css` |
| GitHub activity | `server/routes/github.js`, `components/GithubActivity.jsx` |
| Page titles, link previews | `data/siteMeta.js` (English), `components/RouteEffects.jsx` (Vietnamese tab titles) |
| Contact form | `pages/ContactPage.jsx`, `lib/contactValidation.js`, `server/routes/contact.js` |
| Demos on project pages | `components/IslandLab.jsx`, `components/PerftLab.jsx` |
| Security headers | `client/vercel.json`, `server/index.js` (CORS) |
| Tests | `*.test.js(x)` beside the code, `client/e2e/` (Playwright, API is faked) |

`en.js`, `vi.js`, `projects.json` and `caseStudies.js` are long. Search for the key or id instead of reading them whole.

## 4. Recipes

- **Text change:** edit the key in `en.js` and `vi.js`. For projects and case studies, edit the English file and `data/content.vi.js`.
- **New project:** add it to `data/projects.json`. If it has a repo, also add it to `server/data/projects.json` (tested). Add a 960x540 cover at `client/public/photos/<id>.webp`, with its source in `data/photoCredits.json` unless it is the owner's own image. A case study is optional. Add the Vietnamese text of both to `data/content.vi.js` (tested: same ids, same numbers).
- **New post:** add `client/content/posts/<slug>.md` with `title`, `date`, `description` (160 characters max) and `tags`. Vietnamese version: same file name in `posts/vi/`.
- **New page:** add the route in `App.jsx`, an entry in `ROUTES` in `data/siteMeta.js` and strings in both languages, then run `npm run generate:og`. A page missing from `ROUTES` answers 404 when opened directly.
- **Resume or profile:** edit it in `client/src/data/` (`profile.json` also in `server/data/`; education also in `content.vi.js`), run `npm run generate:resume`, and commit `public/resume.pdf` and `scripts/resume.lock`.
- **Demo video:** put a muted `.mp4` and a `.webp` poster in `client/public/demos/` and add `demo` to the case study (see Wildlands).
- **Home hero changed:** run `npm run generate:og-home` to refresh `public/og.jpg`.
- **New graph:** hand-made SVG with a table view, source and last update, and an empty state. Never fill gaps with made-up values.

Run `generate:*` scripts inside `client/`.

## 5. Traps

1. If you edit the inline script in `client/index.html`, update its sha256 in `client/vercel.json` (tested). Keep the meta tags there, because the build script replaces them.
2. A new outside address (API, image, font) is blocked until it is added to the CSP in `client/vercel.json`. A new site that calls the API must be added to `allowedOrigins` in `server/index.js`.
3. `data/posts.json`, `data/postBodies.json` and `public/rss.xml` are generated. Edit the Markdown posts instead.
4. The two `projects.json` files may differ: the site reads the client one, the server one only feeds the GitHub fallback.
5. The local site calls the hosted API unless `client/.env.development.local` has `VITE_API_URL=http://localhost:3001`.
6. The server does not load `server/.env` by itself. Run `node --env-file=.env index.js` inside `server/`.
7. `Scene3D.jsx` registers only the three.js parts it uses. A new kind of shape, light or material must be added to `extend({...})`. Automatic contrast tests can't see the canvas. Keep bright effects away from text and check by eye.
8. Draftout stats use an undocumented endpoint, so they can break without notice.
9. `git add` can fail quietly on a wrong path. Check `git status` before each commit.

## 6. Commands

```bash
npm install && npm ci --prefix client && npm ci --prefix server   # first time
npm run dev      # site :5173, API :3001
npm run lint
npm test         # client and server
npm run build
cd client && npm run test:e2e    # first time: npx playwright install chromium
```

GitHub runs lint, tests and build on every push. Playwright and Lighthouse run on pull requests or by hand.

## 7. Finish a task

1. Before coding, say the plan in a few sentences and list the files that will change.
2. If you can't edit files yourself, give full contents for new files and exact before/after text for edits, with paths.
3. Run lint, tests and build, plus `test:e2e` for UI changes. If you can't, give the owner the commands and what to look at.
4. Update `docs/STATUS.md` if a problem was fixed or found, tick or remove the `docs/ROADMAP.md` item, and add one line to `CHANGELOG.md`. Update this file only if something in it is no longer true.
5. Commit message: `type(scope): summary`, for example `fix(games): show saved stats when the API is down`.
6. **Required:** end every reply that changes code with a `Docs:` line, so the owner can see the docs were kept up to date. List each doc you really changed and what changed in it. If none needed a change, say why. Never list a doc you did not change.

```
Docs: updated docs/STATUS.md (removed issue 3), CHANGELOG.md (added a line)
Docs: no change needed (fixed a typo in a comment)
```

A new feature, page, file, command, API route, dependency, setting or fixed bug always needs a doc update, so "no change needed" is wrong for those. If you can't edit files, give the exact doc text to paste and write `Docs: owner to paste ...`.

## 8. Prompt for a new chat (owner: copy this)

```
Read https://raw.githubusercontent.com/TfxNexus/Tfxnexus/HEAD/AGENTS.md and follow it.
Don't read other files until you need them. If you can't open the link, tell me and I'll paste it.
End every reply that changes code with the "Docs:" line.
Task: <what I want>
```
