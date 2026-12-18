# Portfolio client

React 19 + Vite + Tailwind CSS v4, with Framer Motion and a Three.js hero.

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

Profile, resume and project content is bundled from `src/data/*.json` (a copy of `server/data`, keep both in sync).
Only the live game stats come from the Express API in `../server`. Set `VITE_API_URL` to point at it.
