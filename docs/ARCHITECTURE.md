# Architecture

## Layout
```
client/
  src/pages/        one per route (lazy loaded except Home)
  src/components/   shared UI
  src/data/         JSON content, case studies, site metadata
  src/i18n/         en.js, vi.js, provider
  src/lib/, hooks/  helpers, useFetch, dark mode
  content/posts/    devlog Markdown
  scripts/          blog, sitemap, social image and resume generators
  e2e/              Playwright tests
  vercel.json       SPA rewrite and security headers
server/
  index.js          CORS, rate limit, routers, errors
  routes/           stats, github, contact, events (plus unmounted profile, projects, resume)
  data/             JSON used by the server
scripts/generate-art.mjs   cover art SVGs
```

## API
| Endpoint | Purpose |
|---|---|
| `GET /health` | Uptime check |
| `GET /api/stats/{draftout,osu,chess,clashroyale,clashofclans,youtube}` | Game stats, cached in memory |
| `GET /api/github` | Repos and activity, with fallback |
| `POST /api/contact` | Sends mail through Resend, with honeypot and validation |
| `POST /api/events`, `GET /api/events/summary` | Allow-listed event counts; summary needs a token |

Draftout stats are scraped from HTML and can break if that page changes.

## Environment variables (server)
`PORT`, `ALLOWED_ORIGINS`, `OSU_CLIENT_ID`, `OSU_CLIENT_SECRET`, `DRAFTOUT_USERNAME`, `YOUTUBE_API_KEY`, `CLASH_ROYALE_API_KEY`, `CLASH_OF_CLANS_API_KEY`, `CLASH_ROYALE_API_BASE`, `CLASH_OF_CLANS_API_BASE`, `GITHUB_USERNAME`, `GITHUB_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `EVENTS_ADMIN_TOKEN`.

Client: `VITE_API_URL`.
## Planned: stats history and graphs
Not built yet. A scheduled GitHub Action would write `client/src/data/history.json`; the client would draw SVG graphs from that file, so they work while the API is asleep.

## Chess
`/chess` frames the live Knightfall app. The URL is in `client/src/lib/knightfall.js` and its origin is in `frame-src` in `client/vercel.json`.
