# Development guide

The portfolio has a React client (`client/`) and a small Express API (`server/`).

## Run
```bash
npm install
npm ci --prefix client
npm ci --prefix server
npm run dev        # client on :5173, API on :3001
```
Vite proxies `/api` to the local server, but the app calls `VITE_API_URL` or the hosted API. To use your local API, set `VITE_API_URL=http://localhost:3001` in `client/.env.development.local` (git-ignored).

Copy `server/.env.example` to `server/.env` for keys. `npm start` and `npm run dev` do not load that file by themselves; export the variables, or run `node --env-file=.env index.js` inside `server/`.

Planned work is in [ROADMAP.md](ROADMAP.md). See [ARCHITECTURE.md](ARCHITECTURE.md), [WORKFLOW.md](WORKFLOW.md) and [../AGENTS.md](../AGENTS.md).
