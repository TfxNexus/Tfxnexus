# Johnny Tran, portfolio

Personal portfolio with live stats for the games I play.
Live at [tfxnexus.vercel.app](https://tfxnexus.vercel.app).

## Stack

- **Client** (`client/`): React 19, Vite, Tailwind CSS 4, Framer Motion, React Three Fiber. Hosted on Vercel.
- **Server** (`server/`): Express. Proxies and caches stats from osu!, Chess.com, YouTube, Clash Royale, Clash of Clans and Draftout. Hosted on Render.

```
browser ──> Vercel (static React app)
   │
   └─ /api/stats/* ──> Render (Express, 10 min in-memory cache) ──> third-party APIs
```

Every stats card ships with saved fallback numbers, so the site still works when the
server is asleep or an upstream API is down. Requests time out after 5 seconds.

## Chess

`/chess` is a full chess app (play the computer, pass and play, analysis board, PGN/FEN import). The
rules engine and AI are written from scratch and live in `client/src/chess/`, with perft tests in
`client/src/chess/perft.test.js`. It is also published as a standalone repo (Knightfall) with the
same source. The AI runs in a Web Worker, so it needs no server.

## Run locally

```bash
npm install            # root (concurrently)
npm install --prefix client
npm install --prefix server
cp server/.env.example server/.env   # fill in the keys you have
npm run dev            # client on :5173, server on :3001
```

Missing API keys only disable that one stats card.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Client and server together |
| `npm run lint` | ESLint on the client |
| `npm test` | Vitest for client and server |
| `npm run build` | Production build of the client (regenerates `sitemap.xml` first) |
| `npm run generate:seo --prefix client` | Rewrites `sitemap.xml` and `robots.txt` from `client/src/data/siteMeta.js` |
| `npm run generate:og --prefix client` | Renders the per-route social images in `client/public/og/` |
| `npm run test:e2e --prefix client` | Playwright end-to-end tests (desktop 1440px and mobile 390px) against the production build served with the real `vercel.json` headers. Run `npm run build` and `npx playwright install chromium` first |
| `npm run lighthouse --prefix client` | Lighthouse CI on `/`, `/projects` and `/resume`, desktop then mobile. Run `npm run build` first |
| `npm run generate:blog --prefix client` | Rebuilds `posts.json`, `postBodies.json` and `public/rss.xml` from `client/content/posts/*.md` (runs before dev and build) |
| `npm run generate:resume --prefix client` | Rebuilds `client/public/resume.pdf` from `resume.json` and `profile.json` |

## Configuration

| Where | Variable | Purpose |
| --- | --- | --- |
| client | `VITE_API_URL` | Base URL of the stats server (see `client/.env.production`) |
| server | `ALLOWED_ORIGINS` | Extra CORS origins, comma separated |
| server | `GITHUB_USERNAME` | Optional. GitHub account for `/api/github`, defaults to the one in `server/data/profile.json` |
| server | `GITHUB_TOKEN` | Optional. Read-only token with no scopes. Lifts GitHub's limit from 60 to 5000 requests per hour |
| server | `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` | Contact form email through Resend's free tier. `CONTACT_TO` is the inbox, `CONTACT_FROM` a verified sender (defaults to Resend's test sender, which only delivers to your own Resend account email). Without the key the form shows a fallback message |
| server | `EVENTS_ADMIN_TOKEN` | Optional. Enables `GET /api/events/summary` (send `Authorization: Bearer <token>`) |
| server | `OSU_CLIENT_ID`, `OSU_CLIENT_SECRET`, `YOUTUBE_API_KEY`, `CLASH_*`, `DRAFTOUT_USERNAME` | Third-party API credentials |

## Notes
- Contact form: `POST /api/contact` validates on the server, allows 5 messages per hour per IP, ignores submissions that fill the hidden honeypot field, and sends with Resend. Nothing is stored. The server sets `trust proxy` to 1 so rate limits see real visitor IPs behind Render.
- Analytics: Vercel Web Analytics (enable it in the Vercel project's Analytics tab) counts page views without cookies. Project, case study, resume download and contact events also go to `POST /api/events`, which writes one JSON line per event to the server log (Render's log stream) and keeps in-memory counts. No IPs or user agents are stored, and the client sends nothing when Do Not Track or Global Privacy Control is on.
- Language: English and Vietnamese live in `client/src/i18n/en.js` and `vi.js`. Add every new string to both files (a test checks the keys match). The choice is saved in `localStorage` and defaults to the browser language. Project descriptions, case studies, devlog posts, page titles in search results and the resume PDF stay in English.
- End-to-end tests and Lighthouse run on every pull request (`.github/workflows/e2e-lighthouse.yml`). The e2e server in `client/e2e/serve.mjs` applies the headers from `vercel.json`, so a CSP mistake fails the build. Desktop Lighthouse fails below 0.9 for performance and accessibility. Mobile fails on accessibility and warns on the rest.
- Project pages (`/projects/:id`) come from `client/src/data/caseStudies.js`, the same data as the resume case studies. Each entry can have `problem`, `solution`, `screenshots` and `links`; sections only render when the field exists. To add screenshots, put images in `client/public/screenshots/<id>/` and list them as `{ src, alt, caption }`. Add `projectId` to link a case study from its card on `/projects`.
- Devlog posts are Markdown files in `client/content/posts/` with `title`, `date` (YYYY-MM-DD), `description` (160 characters or fewer), `tags: [a, b]` and an optional `draft: true`. Run `generate:blog` and `generate:og`, then commit the generated files. Raw HTML in posts is escaped on purpose.
- `/api/github` caches for 30 minutes, serves the last good copy if GitHub fails, and falls back to a snapshot built from `projects.json`. The activity chart counts pushes from GitHub's public events feed, which only reaches back about 90 days.
- Accessibility is checked in tests: axe-core runs against each page in jsdom, and `src/a11y/contrast.test.js` checks the design tokens for WCAG AA in both themes. Real color contrast on rendered pages still needs a browser check (Lighthouse).

- `GET /health` exists so an uptime monitor can keep the free Render instance awake.
- `/api/*` is rate limited to 60 requests per minute per IP.
- Per-route titles, descriptions and social images live in `client/src/data/siteMeta.js`. To add a page, add an entry there, then run `generate:og` and commit the PNG. The sitemap is rebuilt on every build.
- The resume PDF is generated, not hand edited. After changing `resume.json` or `profile.json`, run `generate:resume` and commit `resume.pdf` and `client/scripts/resume.lock`. A test fails if they drift. Keep `server/data/resume.json` identical to the client copy.
- `client/vercel.json` sets a Content Security Policy, `X-Content-Type-Options` and `Referrer-Policy`. If you edit the inline theme script in `client/index.html`, update its `sha256` in the CSP (a test tells you the new value). New third party hosts (fonts, APIs, analytics) must be added to the CSP too.
- The 3D hero only loads on capable devices (no reduced motion, no Save-Data, more than 2 cores, WebGL available). Everyone else gets a static SVG backdrop.
- The fonts in `client/scripts/fonts/` are only used to render social images. They are SIL Open Font License.
- Content lives in `client/src/data/` (`projects.json`, `caseStudies.js`, `profile.json`, `resume.json`).
- Cover art is generated by `node scripts/generate-art.mjs` into `client/public/art/`. To use real screenshots or official art, drop a PNG/JPG there and change `imageUrl` in `client/src/data/projects.json`.
- CI (`.github/workflows/ci.yml`) runs lint, tests and a build on every push and pull request.
