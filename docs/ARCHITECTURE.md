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
  routes/           stats, github, contact, events
  data/             JSON used by the server
scripts/generate-art.mjs   cover art SVGs
```

## API
| Endpoint | Purpose |
|---|---|
| `GET /health` | Uptime check |
| `GET /api/stats/{draftout,osu,chess,clashroyale,clashofclans,youtube,mcsr}` | Game stats, cached in memory |
| `GET /api/github` | Repos and activity, with fallback |
| `POST /api/contact` | Sends mail through Resend, with honeypot and validation |
| `POST /api/events`, `GET /api/events/summary` | Allow-listed event counts; summary needs a token |

Draftout stats come from the undocumented JSON endpoint behind its profile pages, so they can break without notice. Failed Draftout and Clash requests include a short `reason` in the response.

## Environment variables (server)
`PORT`, `ALLOWED_ORIGINS`, `OSU_CLIENT_ID`, `OSU_CLIENT_SECRET`, `DRAFTOUT_USERNAME`, `MCSR_USERNAME`, `YOUTUBE_API_KEY`, `CLASH_ROYALE_API_KEY`, `CLASH_OF_CLANS_API_KEY`, `CLASH_ROYALE_API_BASE`, `CLASH_OF_CLANS_API_BASE`, `GITHUB_USERNAME`, `GITHUB_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `EVENTS_ADMIN_TOKEN`.

Client: `VITE_API_URL`.
## Stats history
`.github/workflows/stats-history.yml` runs `client/scripts/snapshot-history.mjs` daily and commits `client/src/data/history.json`. The graphs on `/games` draw from that file, and stat cards show its newest entry while the API is asleep.

## Link previews and caching
After `vite build`, `client/scripts/prerender-meta.mjs` writes one HTML file per known route with its own title, description, canonical link and social image. Unknown pages still use the SPA rewrite. Hashed files in `/assets/` are cached for a year; missing ones return 404.

## Chess
The site no longer embeds Knightfall; `/chess` redirects to its project page. The perft lab there uses a copy of the engine in `client/src/engine/`.
