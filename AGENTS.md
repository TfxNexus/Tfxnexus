# AGENTS.md: Start here (humans and AI assistants)

> If you are an AI chatbot or coding assistant: **read this file fully, then follow the read order below before suggesting or writing any code.** These docs let you pick up the project at any point.

## 1. What this project is

Personal portfolio of Johnny Tran, and the GitHub profile README. React 19 + Vite + Tailwind 4 client, Express API for live stats, contact form and events. English and Vietnamese. Live: https://tfxnexus.vercel.app

- Owner: TfxNexus (Johnny Tran), solo developer and IT student. Explain steps clearly.
- Repo: https://github.com/TfxNexus/Tfxnexus
- Raw link to this file: https://raw.githubusercontent.com/TfxNexus/Tfxnexus/HEAD/AGENTS.md

## 2. Read order

| # | File | Why |
|---|------|-----|
| 1 | `AGENTS.md` | Rules, gotchas, how to work |
| 2 | `docs/STATUS.md` | What works, known issues, what is next |
| 3 | `docs/ROADMAP.md` | Milestones R1 to R6, graph ideas and acceptance criteria |
| 4 | `docs/ARCHITECTURE.md` | How the code works |
| 5 | `docs/PROJECT_SCOPE.md` | Vision, scope, non-goals |
| 6 | `docs/DECISIONS.md` | Why things are the way they are |
| 7 | `docs/WORKFLOW.md` | Setup, testing, git, deploy |
| 8 | `CHANGELOG.md` | History from the date these docs were added |
| 9 | `docs/DEVELOPMENT.md` | Quick local setup (linked from the README) |

If the code and these docs disagree, **the code is the truth**. Tell the owner and fix the docs.

## 3. Environment

- Node 22 (matches CI).
- Client: Vercel. API: Render free tier (sleeps when idle).
- Two apps with separate lockfiles: `client/` and `server/`.

## 4. Hard rules

- **Don't invent facts** about the owner: no made-up stats, skills, dates or achievements.
- **Every UI string goes in both** `client/src/i18n/en.js` and `vi.js`.
- **Keep accessibility and contrast tests passing.**
- **`README.md` is the public GitHub profile.** Edit with care.
- **Don't enable** `.kiro/hooks/auto-git-push.kiro.hook`. It commits everything and pushes on each save.
- **One task at a time.** Finish, test, commit, then start the next.
- **Make the smallest change** that meets the task. Don't rewrite working code for style.
- **Don't add dependencies** without asking the owner and recording it in `docs/DECISIONS.md`.
- **Never claim something works** unless you ran it. Otherwise say it is untested.
- **Commits are by the owner alone.** No `Co-Authored-By` or other AI credit lines.
- **Never commit secrets** (tokens, API keys, `.env` files).

## 5. Gotchas

1. Editing the inline script in `client/index.html` requires a new sha256 in `client/vercel.json` (a test checks it).
2. Any new external origin (API, image, font) must be added to the CSP in `client/vercel.json`, and new API origins to `allowedOrigins` in `server/index.js`.
3. `resume.json` or `profile.json` changes need `npm run generate:resume`; commit `public/resume.pdf` and `scripts/resume.lock`.
4. `client/src/data/resume.json` and `server/data/resume.json` must be identical (tested).
5. `projects.json` exists twice and the copies **differ**. The site reads the client copy; the server copy only feeds the GitHub activity fallback.
6. `posts.json`, `postBodies.json` and `rss.xml` are generated from `client/content/posts/`. Don't edit them by hand. `dev` and `build` rewrite them.
7. `/chess` redirects to `/projects/knightfall-chess`; the game itself lives in the `knightfall-chess` repo. Only the perft lab uses a copy of its engine (`client/src/engine/`).
8. The API URL comes from `client/src/lib/apiBase.js` only (`tfxnexus-api.vercel.app` unless `VITE_API_URL` is set, which it is in the Vercel project settings). Its origin must be in `connect-src` in `client/vercel.json`.
9. The build writes `dist/<route>/index.html` with each page's metadata (`client/scripts/prerender-meta.mjs`), so link previews work without JavaScript. If you change the meta tags in `client/index.html`, keep every tag that script replaces.

## 6. How to work on a task

1. Read `docs/STATUS.md`, then take the task the owner names or the top item in `docs/ROADMAP.md`.
2. Say the plan in a few sentences and list the files that will change.
3. Give complete contents for new files and clear before/after edits for existing ones, with exact paths.
4. Run the checks in `docs/WORKFLOW.md`, or give the owner the commands and a short manual test list.
5. Suggest a conventional commit message.
6. **Handoff (required):** update `docs/STATUS.md` and `CHANGELOG.md`, plus `ARCHITECTURE.md`, `ROADMAP.md` or `DECISIONS.md` if affected.

## 7. Definition of done

- [ ] `npm run lint` and `npm test` pass, and `npm run build` succeeds
- [ ] English and Vietnamese both updated
- [ ] Checked in light and dark mode, on a phone width
- [ ] Site still works if the API is asleep or down
- [ ] `docs/STATUS.md` and `CHANGELOG.md` updated
- [ ] Committed with a conventional commit message and pushed

## 8. Quick facts

| Thing | Value |
|---|---|
| Routes | `/`, `/about`, `/projects`, `/projects/:id`, `/games`, `/blog`, `/blog/:slug`, `/contact`, `/resume`, `/history` (`/chess` and `/deepforge` redirect to project pages) |
| Content | `client/src/data/`, `client/content/posts/` |
| API rate limit | 60 per minute per IP (contact: 5 per hour) |
| Languages | `en`, `vi` |

## 9. Starter prompt for a new AI chat

```
I'm working on my portfolio (Tfxnexus): https://github.com/TfxNexus/Tfxnexus
Read AGENTS.md first (https://raw.githubusercontent.com/TfxNexus/Tfxnexus/HEAD/AGENTS.md),
then docs/STATUS.md and docs/ROADMAP.md, and follow the rules there.
Then tell me the next task and walk me through it.
If you can't open links, tell me which files to paste.
```
