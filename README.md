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
| `npm run build` | Production build of the client |

## Configuration

| Where | Variable | Purpose |
| --- | --- | --- |
| client | `VITE_API_URL` | Base URL of the stats server (see `client/.env.production`) |
| server | `ALLOWED_ORIGINS` | Extra CORS origins, comma separated |
| server | `OSU_CLIENT_ID`, `OSU_CLIENT_SECRET`, `YOUTUBE_API_KEY`, `CLASH_*`, `DRAFTOUT_USERNAME` | Third-party API credentials |

## Notes

- `GET /health` exists so an uptime monitor can keep the free Render instance awake.
- `/api/*` is rate limited to 60 requests per minute per IP.
- Content lives in `client/src/data/` (`projects.json`, `caseStudies.js`, `profile.json`, `resume.json`).
- CI (`.github/workflows/ci.yml`) runs lint, tests and a build on every push and pull request.
